package bean;

import dao.*;
import dto.*;
import entity.*;
import jakarta.ejb.EJB;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.inject.Inject;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.glassfish.jaxb.core.v2.TODO;

import java.io.Serializable;
import java.text.SimpleDateFormat;
import java.time.*;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.time.temporal.ChronoUnit;
import java.util.*;

@ApplicationScoped
public class ContestBean implements Serializable {
    private static final long serialVersionUID = 1L;
    @EJB
    UserDao userDao;
    @EJB
    TaskDao taskDao;
    @EJB
    LocalDao localDao;
    @EJB
    SkillDao skillDao;
    @EJB
    StateDao stateDao;
    @EJB
    SessionDao sessionDao;
    @EJB
    InterestDao interestDao;
    @EJB
    SkillCategoryDao skillCategoryDao;
    @EJB
    ContestDao contestDao;
    @EJB
    ProjectDao projectDao;
    @EJB
    IncidentDao incidentDao;
    @Inject
    NotificationBean notificationBean;
    @Inject
    ProjectBean projectBean;

    private static final Logger logger = LogManager.getLogger(ContestBean.class);
    DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");
    DateTimeFormatter dateFormatter3 = DateTimeFormatter.ofPattern("yyyy-MM-dd");

    //long currentTime = Calendar.getInstance().getTimeInMillis();
    // LocalDateTime timeNow = LocalDateTime.now();
    //  long currentTime = timeNow.atZone(ZoneId.systemDefault()).toInstant().toEpochMilli();
    public List<ContestDto> getAllContestsInfo(int contestId) {
        List<Contest> list = contestDao.findAll();
        List<ContestDto> result = new ArrayList<>();

        if (contestId == 0) {
            for (Contest contest : list) {
                ContestDto contestDto = getContestInfo(contest.getId());
                result.add(contestDto);
            }
        } else {
            for (Contest contest : list) {
                if (contest.getId() == contestId) {
                    ContestDto contestDto = getContestInfo(contest.getId());
                    result.add(contestDto);
                }
            }
        }
        return result;
    }

    public ContestDto getContestInfo(int contestId) {
        Contest c = contestDao.getContestById(contestId);
        ContestDto contestDto = new ContestDto();

        contestDto.setContestId(c.getId());
        contestDto.setDetails(c.getDetails());
        contestDto.setRules(c.getRules());
        contestDto.setTitle(c.getTitle());
        contestDto.setOpenTimeContest(c.getOpenTimeContest().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm")));
        if (c.getCloseTimeContest() != null) {
            contestDto.setCloseTimeContest(c.getCloseTimeContest().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm")));
        }
        if (c.getOpenTimeContest() != null) {
            contestDto.setOpenTimeContest(c.getOpenTimeContest().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm")));
        }
        if (c.getCloseTimeApply() != null) {
            contestDto.setCloseTimeApply(c.getCloseTimeApply().format(DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm")));
        }
        contestDto.setNum_of_projects(c.getNum_of_projects());
        contestDto.setState(c.getState().getState());
        if (c.getProjectWinner() != null) {
            contestDto.setProjectWinner_id(c.getProjectWinner().getId());
        }
        contestDto.setProjectList_Ids(convert_ProjectList_toId(c.getProjectList()));

        return contestDto;
    }

    public ArrayList<ProjectList_ContestDto> convert_ProjectList_toId(Map<Project, State> contestProjList) {
        ArrayList<ProjectList_ContestDto> result = new ArrayList<>();
        for (Map.Entry<Project, State> entry : contestProjList.entrySet()) {
            Project proj = entry.getKey();
            State state = entry.getValue();
            ProjectList_ContestDto element = new ProjectList_ContestDto();
            element.setProjId(proj.getId());

            //  element.setState(state.getState());
            element.setState(proj.getState().getState());

            element.setTitle(proj.getName());
            DateTimeFormatter formatter = DateTimeFormatter.ofPattern("dd-MM-yyyy");
            element.setCreationDate(proj.getCreationTime().format(formatter));


            result.add(element);
        }

        return result;
    }

    public boolean validateContestManager(int userId) {
        User u = userDao.getUserById(userId);
        if (u.isContestManager()) {
            return true;
        }
        return false;
    }

    public String createContest(ContestDto contestInfo) {
        //a única info obrigatória na criação do concurso é o titulo

        String title = contestInfo.getTitle();
        System.out.println("**********  TITLE **********");
        System.out.println(title);
        if (title.equals("")) {
            return "405";
        }
        State planning = stateDao.getStatebyName("Planning");

        Contest contest = new Contest();
        contest.setTitle(title);
        contest.setState(planning);
        //  contest.setOpenTimeContest();
        try {
            contestDao.persist(contest);
            logger.info("New contest created: " + title);
        } catch (Exception e) {
            logger.error(e);
            return "400";
        }
        //String completeInfo = editContest(contest.getId(), contestInfo, true);
//------------------------------------------------------------------------------------------------------
        try {
                    String details = contestInfo.getDetails();
                    if (!details.equals("")) {
                        contest.setDetails(details);
                    }

                contest.setTitle(title);

                LocalDateTime timeNow = LocalDateTime.now();
                LocalDateTime closeTimeApply = null;
                if (contestInfo.getCloseTimeApply() != null) {
                    System.out.println(contestInfo.getCloseTimeApply());
                    LocalDate date = LocalDate.parse(contestInfo.getCloseTimeApply(),DateTimeFormatter.ofPattern("dd-MM-yyyy"));
                    closeTimeApply = date.atTime(LocalTime.now()).plusNanos(1L);

                    if (closeTimeApply.isBefore(timeNow)) {
                        return "407";//foi introduzida uma data anterior à de hoje
                    }
                    contest.setCloseTimeApply(closeTimeApply);
                }

                LocalDateTime closeTime = null;
                if (contestInfo.getCloseTimeContest() != null) {
                    //LocalDate date = LocalDate.parse(contestInfo.getCloseTimeContest(), DateTimeFormatter.ISO_LOCAL_DATE);
                    LocalDate date = LocalDate.parse(contestInfo.getCloseTimeContest(),DateTimeFormatter.ofPattern("dd-MM-yyyy"));

                    closeTime = date.atTime(LocalTime.now()).plusNanos(1L);
                    if (closeTime.isBefore(timeNow)) {
                        return "407";//foi introduzida uma data anterior à de hoje
                    }
                    contest.setCloseTimeContest(closeTime);
                }
                LocalDateTime openContestTime = null;
                if (contestInfo.getOpenTimeContest() != null) {
                    //  LocalDate date = LocalDate.parse(contestInfo.getOpenTimeContest(), DateTimeFormatter.ISO_LOCAL_DATE);
                    LocalDate date = LocalDate.parse(contestInfo.getOpenTimeContest(),DateTimeFormatter.ofPattern("dd-MM-yyyy"));

                    openContestTime = date.atTime(LocalTime.now()).plusNanos(1L);
                    if (openContestTime.isBefore(timeNow)) {
                        return "407";//foi introduzida uma data anterior à de hoje
                    }
                    contest.setOpenTimeContest(openContestTime);
                }

                int num_of_proj = contestInfo.getNum_of_projects();
                contest.setNum_of_projects(num_of_proj);

                contestDao.merge(contest);

        } catch (Exception e) {
            logger.error(e);
            return "400";
        }
        return String.valueOf(contest.getId());

    }

    public String editdetails_and_rules(int contestId, ContestDto contestInfo, boolean edit_details) {
        try {
            Contest contest = contestDao.getContestById(contestId);
            if (contest.getState().getState().equals("Planning")) {
//edição do concurso bloqueada após o estado "PLANNING". assim que muda para OPEN não deve ser mais possivel edita-lo

                if (edit_details) {

                    String details = contestInfo.getDetails();
                    if (!details.equals("")) {
                        contest.setDetails(details);
                    }
                } else {
                    String rules = contestInfo.getRules();
                    if (!rules.equals("")) {
                        contest.setRules(rules);
                    }
                }
                contestDao.merge(contest);

            } else {
                return "405";//o concurso não se encontra no estado Planning, onde a edição é possivel
            }
        } catch (Exception e) {
            logger.error(e);
            return "400";
        }
        return "200";
    }

    public String editContest(int contestId, ContestDto contestInfo, boolean editDetails) {

        try {
            Contest contest = contestDao.getContestById(contestId);
            if (contest.getState().getState().equals("Planning")) {
//edição do concurso bloqueada após o estado "PLANNING". assim que muda para OPEN não deve ser mais possivel edita-lo

                if (editDetails) {
                    String details = contestInfo.getDetails();
                    if (!details.equals("")) {
                        contest.setDetails(details);
                    }
                }

                String title = contestInfo.getTitle();
                contest.setTitle(title);

                LocalDateTime timeNow = LocalDateTime.now();
                LocalDateTime closeTimeApply = null;
                if (contestInfo.getCloseTimeApply() != null) {
                    System.out.println(contestInfo.getCloseTimeApply());
                    LocalDate date = LocalDate.parse(contestInfo.getCloseTimeApply());
                    closeTimeApply = date.atTime(LocalTime.now()).plusNanos(1L);

                    if (closeTimeApply.isBefore(timeNow)) {
                        return "407";//foi introduzida uma data anterior à de hoje
                    }
                    contest.setCloseTimeApply(closeTimeApply);
                }

                LocalDateTime closeTime = null;
                if (contestInfo.getCloseTimeContest() != null) {
                    //LocalDate date = LocalDate.parse(contestInfo.getCloseTimeContest(), DateTimeFormatter.ISO_LOCAL_DATE);
                    LocalDate date = LocalDate.parse(contestInfo.getCloseTimeContest());

                    closeTime = date.atTime(LocalTime.now()).plusNanos(1L);
                    if (closeTime.isBefore(timeNow)) {
                        return "407";//foi introduzida uma data anterior à de hoje
                    }
                    contest.setCloseTimeContest(closeTime);
                }
                LocalDateTime openContestTime = null;
                if (contestInfo.getOpenTimeContest() != null) {
                    //  LocalDate date = LocalDate.parse(contestInfo.getOpenTimeContest(), DateTimeFormatter.ISO_LOCAL_DATE);
                    LocalDate date = LocalDate.parse(contestInfo.getOpenTimeContest());

                    openContestTime = date.atTime(LocalTime.now()).plusNanos(1L);
                    if (openContestTime.isBefore(timeNow)) {
                        return "407";//foi introduzida uma data anterior à de hoje
                    }
                    contest.setOpenTimeContest(openContestTime);
                }

                int num_of_proj = contestInfo.getNum_of_projects();
                contest.setNum_of_projects(num_of_proj);

                contestDao.merge(contest);
            } else {
                return "405";//o concurso não se encontra no estado Planning, onde a edição é possivel
            }
        } catch (Exception e) {
            logger.error(e);
            return "400";
        }
        return "200";
    }

    public StatisticDto contestStatistic(int contestId) {
        Contest c = contestDao.getContestById(contestId);
        StatisticDto statistic = new StatisticDto();

        statistic.setName(c.getTitle());
        statistic.setStartDate(c.getOpenTimeContest().format(dateFormatter3));
        statistic.setEndDate(c.getCloseTimeContest().format(dateFormatter3));

        double average_timeToFinish_projects = average_daysToFinishProject(c);
        statistic.setAverage_timeToFinish_projects(average_timeToFinish_projects);

        double av_numMembers = take_averageNumMembers(c);

        String formattedPercent = String.format("%.2f", av_numMembers);
        formattedPercent = formattedPercent.replace(",", ".");
        double avNum_formated =Double.parseDouble(formattedPercent);

        if (Double.isNaN(avNum_formated)) {
            avNum_formated = 0;
        }


        statistic.setAverage_num_members(avNum_formated);
        ArrayList<Statistic_LocalDto> statss = new ArrayList<>();

        List<Local> WorkPlaces = localDao.findAll();
        for (Local local : WorkPlaces) {
            Statistic_LocalDto stat_Local = new Statistic_LocalDto();
            stat_Local.setLocal(local.getLocal());

            stat_Local.setNumProj(take_projectsByLocal(c, local.getLocal()));
            stat_Local.setNumProj_percent(take_projByLocal_percent(c, local.getLocal()));
            stat_Local.setAcceptedProj(cont_Projs_byState(local.getLocal(), c, "accepted"));
            stat_Local.setAcceptedProj_percent(take_STATE_Proj_byLocal_percent(c, local.getLocal(), "accepted"));
            stat_Local.setFinishProj(cont_Projs_byState(local.getLocal(), c, "finish"));
            stat_Local.setFinishProj_percent(take_STATE_Proj_byLocal_percent(c, local.getLocal(), "finish"));
            statss.add(stat_Local);
        }
        statistic.setStats_by_local(statss);
        return statistic;
    }

    public double take_STATE_Proj_byLocal_percent(Contest c, String local, String projState) {
        int proj_accepted_local = cont_Projs_byState(local, c, projState);
        int total_proj_accepted = total_proj_accepted(c, projState);

        double percent = ((double) proj_accepted_local / (double) total_proj_accepted) * 100;
        String formattedPercent = String.format("%.2f", percent);
        formattedPercent = formattedPercent.replace(",", ".");
        double percent_formated =Double.parseDouble(formattedPercent);

        if (Double.isNaN(percent_formated)) {
            percent_formated = 0;
        }

        return percent_formated;
    }

    public int total_proj_accepted(Contest contest, String state) {
        int c = 0;
        Map<Project, State> projList = contest.getProjectList();
        for (Map.Entry<Project, State> entry : projList.entrySet()) {
            State stat = entry.getValue();
            if (state.equals("accepted")) {
                if ((stat.getState().equals("Approved for Contest") || stat.getState().equals("In Progress") || stat.getState().equals("Finished"))) {
                    c++;
                }
            } else if (state.equals("finish")) {
                if (stat.getState().equals("Finished")) {
                    c++;
                }
            }
        }
        return c;
    }

    public int cont_Projs_byState(String workplaceId, Contest c, String projState) {
        Map<Project, State> projList = c.getProjectList();
        int count = 0;
        for (Map.Entry<Project, State> entry : projList.entrySet()) {
            Project project = entry.getKey();
            State state = entry.getValue();
            if (projState.equals("accepted")) {
                if (project.getWorkPlace().getLocal().equals(workplaceId) && (state.getState().equals("Approved for Contest") || state.getState().equals("In Progress") || state.getState().equals("Finished"))) {
                    count++;
                }
            } else if (projState.equals("finish")) {
                if (project.getWorkPlace().getLocal().equals(workplaceId) && (state.getState().equals("Finished"))) {
                    count++;
                }
            }
        }
        return count;
    }

    //nº de projetos em determinado local, percentagem
    public double take_projByLocal_percent(Contest c, String local) {

        int numProj = c.getProjectList().size();//num projetos do concurso
        int proj_local = take_projectsByLocal(c, local);

        double num = ((double) proj_local / (double) numProj * 100);

        String formattedPercent = String.format("%.2f", num);
        formattedPercent = formattedPercent.replace(",", ".");
        double formated_num = Double.parseDouble(formattedPercent);

        if (Double.isNaN(formated_num)) {
            formated_num = 0;
        }

        System.out.println("proj por local % ");
        System.out.println(proj_local);
        System.out.println(numProj);
        System.out.println(num);
        System.out.println("---------------");
        return formated_num;
    }

    //obter o numero de projetos do concurso em determinado local
    public int take_projectsByLocal(Contest c, String local) {
        int count = 0;

        Map<Project, State> projList = c.getProjectList();

        for (Map.Entry<Project, State> entry : projList.entrySet()) {
            Project project = entry.getKey();
            //State state = entry.getValue();
            if (project.getWorkPlace().getLocal().equals(local)) {
                count++;
            }
        }
        return count;
    }

    public double average_daysToFinishProject(Contest c) {
        Map<Project, State> projList = c.getProjectList();
        double numProjFinish = 0;
        double averagedaysToFinish = 0;
        for (Map.Entry<Project, State> entry : projList.entrySet()) {
            Project project = entry.getKey();
            State state = entry.getValue();
            if (state.getState().equals("Finished")) {
                numProjFinish++;
            }
        }

        for (Map.Entry<Project, State> entry : projList.entrySet()) {
            Project project = entry.getKey();
            State state = entry.getValue();
            if (state.getState().equals("Finished")) {
                LocalDateTime start = project.getCreationTime();
                LocalDateTime end = project.getFinishTime();
                long duration = ChronoUnit.DAYS.between(start.toLocalDate(), end.toLocalDate());
                averagedaysToFinish += duration / numProjFinish;
            }
        }
        return averagedaysToFinish;
    }

    public double take_averageNumMembers(Contest c) {
        Map<Project, State> projList = c.getProjectList();
        int totalProjMembers = 0;
        for (Map.Entry<Project, State> entry : projList.entrySet()) {
            Project project = entry.getKey();
            totalProjMembers += project.getMembers().size();
        }
        double count = 0;
        count += (double) totalProjMembers / projList.size();
        return count;
    }

    public String createFastContest(ContestDto contestInfo) {
        String newCOntest = createContest(contestInfo);
        if (newCOntest.equals("200")) {
            List<Contest> allContests = contestDao.findAll();
            //localizar o último elemento da lista e obter o id do concurso
            int idContest = allContests.get(allContests.size() - 1).getId();
            String open = openContest(idContest);
            if (open.equals("200")) {
                return "200";
            } else {
                return open;
            }
        } else {
            return newCOntest;
        }
    }

    public String openContest(int contestId) {
        Contest contest = null;
        String title = "";
        String details = "";
        State Planning = null;
        State state = null;
        String rules = "";
        int numProj = 0;
        LocalDateTime closeTime = null;
        LocalDateTime closeTimeApply = null;
        try {
            contest = contestDao.getContestById(contestId);
            title = contest.getTitle();
            details = contest.getDetails();
            Planning = stateDao.getStatebyName("Planning");
            state = contest.getState();
            rules = contest.getRules();
            numProj = contest.getNum_of_projects();
            closeTime = contest.getCloseTimeContest();
            closeTimeApply = contest.getCloseTimeApply();
        } catch (NullPointerException e) {
            return "405"; //existe info em falta para concluir o concurso
        }
        if (contest == null || title == null || details == null || rules == null || closeTime == null || closeTimeApply == null) {
            return "405";
        }
        // boolean checkOpenContest = check_Open_Contest();
      /*  if (checkOpenContest) {
            return "406"; // já existe um outro concurso no estado OPEN
        }*/
        // TODO:  assunção-> podem ocorrer vários concursos ao mesmo tempo, no entanto o projeto é feito apra um concurso em especifico


        if (!state.getState().equals(Planning.getState()) || title.equals("")
                || details.equals("") || rules.equals("") || numProj == 0
                || closeTime.toString().equals("") || closeTimeApply.toString().equals("")) {
            return "405"; //existe info em falta para concluir o concurso
        } else {
            LocalDateTime openTime = LocalDateTime.now();
            contest.setOpenTimeContest(openTime); //definir data de abertura
            State Open = stateDao.getStatebyName("Open");
            contest.setState(Open);
            contestDao.merge(contest);
            logger.info("The status of Contest Id " + contestId + "changed to Open");
        }
        return "200";
    }

    public void printContest(Contest contest) {
        System.out.println(contest.getTitle());
        System.out.println(contest.getDetails());
        System.out.println(contest.getRules());
        System.out.println(contest.getNum_of_projects());
        System.out.println(contest.getCloseTimeContest().toString());
        System.out.println(contest.getCloseTimeContest().toString());
    }

    public boolean check_Open_Contest() {
        List<Contest> allContests = contestDao.findAll();
        State open = stateDao.getStatebyName("Open");
        for (Contest c : allContests) {
            if (c.getState().equals(open)) {
                return true;
            }
        }
        return false;
    }

    public Contest getOpenContestByID(int contestId) {
        List<Contest> allContests = contestDao.findAll();
        State open = stateDao.getStatebyName("Open");
        for (Contest c : allContests) {
            if (c.getState().getState().equals(open.getState()) && c.getId() == contestId) {
                return c;
            }
        }
        return null;//não encontrou nenhum concurso aberto
    }

    public String formatTime(String time) {

        String t = time.replace("-", "/").replace("T", " ");
        return t;

    }

    public LocalDateTime convert_ToLocalDateTime(String time) {
        LocalDateTime convertedDateTime = null;
        if (time != null) {
            try {

                convertedDateTime = LocalDateTime.parse(time, dateFormatter).withSecond(0);

            } catch (DateTimeParseException dateTimeParseException) {
                System.out.println(dateTimeParseException);
                logger.error("Dates in the wrong format " + dateTimeParseException);

                System.out.println("Entrada de Data no Formato incorrecto ou em falta, será assumida data e hora null");
            }
        }
        return convertedDateTime;
    }

    public String applyToContest(int projectId, int contestId) {
        Contest openContest = getOpenContestByID(contestId);
        if (openContest == null) {

            return "407";//o concurso selecionado não está no estado Open
        }

        Project proj = projectDao.getProjectById(projectId);
        // boolean checkOtherContests = checkProject_in_other_Contestes(proj);
        if (proj.getState().getState().equals("Ready")) {

            List<Task> taskList=proj.getTaskList();
            for(Task t:taskList){
                LocalDateTime deadlineTask=t.getStartTime().plusDays(t.getDuration());
                LocalDateTime finalDateContest=openContest.getCloseTimeContest();
                if(deadlineTask.isAfter(finalDateContest)){
                    return "408";// o projeto tem tarefas que ultrapassam a data final do concurso
                }
            }


            State newState = stateDao.getStatebyName("Proposed for Contest");
            proj.setState(newState);
            projectDao.merge(proj);

            openContest.addElement_ProjectList(proj, newState);
            contestDao.merge(openContest);
            logger.info("Project " + projectId + " apply for contest to contestId " + openContest.getId() + " to be appreciated.");

            Incident inc = new Incident("Project " + projectId + " apply for contest to contestId " + openContest.getId() + " to be appreciated.", proj);
            incidentDao.persist(inc);

        } else if (proj.getState().getState().equals("Proposed for Contest")) {
            return "406";//o projeto atual já é concorrente de um projeto

        } else {

            return "405"; //o projeto não está num estado que lhe permita candidatar-se
        }

        return "200";
    }

    public int checkApprovedProjects(Contest contest) {
        return contest.getProjectList().size();
    }

    /*  public boolean checkProject_in_other_Contestes(Project proj) {
          //verificar se o projeto está presente noutro concurso e nesse concurso encontra-se no estado aprovado
          List<Contest> allContests = contestDao.findAll();

          for (Contest c : allContests) {
              if (c.getProjectList().containsKey(proj.getId()) &&
                      c.getProjectList().get(proj.getId()).getState().equals("Approved for Contest")) {
                  return true;
              }
          }
          return false;
      }*/
    public void check_ContestsTimers() {
        List<Contest> allContests = contestDao.findAll();

        for (Contest c : allContests) {
            LocalDateTime timeNow = LocalDateTime.now();
            long currentTime = timeNow.atZone(ZoneOffset.UTC).toInstant().toEpochMilli();


            long millis = 0;
            long timeDiference = 0;
            if (c.getState().getState().equals("Open")) {//verificar se o horário final da candidatura foi ultrapassado
                millis = c.getCloseTimeApply().atZone(ZoneOffset.UTC).toInstant().toEpochMilli();
                timeDiference = millis - currentTime;
                System.out.println("Close Time Apply  -> " + millis);
                System.out.println("currentTime  -> " + currentTime);
                System.out.println("timeDiference  -> " + timeDiference);

                if (timeDiference < 0) { // se o tempo para candidatura for ultrapassado
                    //notifica candidatos
                    // notifica gestores do concurso para selecionar projetos aprovados
                    System.out.println("************************  1   *******************************");
                    notificationBean.notif_finishTimeToApply(c);
                    //muda status
                    contestStatus_to_OnGoing(c, "OnGoing");
                    System.out.println("************************  12   *******************************");

                }


            } else if (c.getState().getState().equals("OnGoing")) {
                millis = c.getCloseTimeContest().atZone(ZoneOffset.UTC).toInstant().toEpochMilli();
                System.out.println(c.getCloseTimeContest().atZone(ZoneOffset.UTC));
                System.out.println(millis);
                timeDiference = millis - currentTime;

                if (timeDiference < 172800000 && !c.isNotif_2daysToClose()) { // faltarem menos de 2 dias para o fecho do concurso
                    //notifica projetos
                    notificationBean.notif_2daysToCloseContest(c);

                    c.setNotif_2daysToClose(true);//definir a valiável de notificação como true para que os users não sejam notificados multiplas vezes
                    contestDao.merge(c);
                }
                System.out.println("timeDiference ******** " + timeDiference);
                if (timeDiference < 0) { // se o tempo de fecho de concurso for ultrapassado
                    //notifica projetos
                    // notifica gestores do concurso para selecionar projeto vencedor
                    notificationBean.notif_ContestFinish(c);
                    //muda status
                    contestStatus_to_OnGoing(c, "Concluded");

                }
            }
            System.out.println("************************  13   *******************************");

        }
    }

    public void contestStatus_to_OnGoing(Contest contest, String newState) {
        State state = stateDao.getStatebyName(newState);
        contest.setState(state);
        contestDao.merge(contest);

    }

    public String changeProjectStatus_InProgress(int projectId) {
        Project proj = projectDao.getProjectById(projectId);
        if (proj.getState().getState().equals("Approved for Contest")) {
            State inProgress = stateDao.getStatebyName("In Progress");
            proj.setState(inProgress);
            projectDao.merge(proj);
            return "200";
        } else {
            return "405";//Para transitar para o estado "InProgress" o projeto precisa de estar no estado "Approved for Contest"
        }
    }

    public String selectProtject_toContest(int contestId, int projectId, boolean accepted) {

        Contest contest = contestDao.getContestById(contestId);
        Map<Project, State> projectList = contest.getProjectList();

        if (contest.getState().getState().equals("OnGoing")) {//esta acção é feita após a mudança de estado para OnGoing

            for (Map.Entry<Project, State> entry : projectList.entrySet()) {
                Project proj = entry.getKey();
                State state = entry.getValue();
                if (proj.getId() == projectId) {
                    if (state.getState().equals("Proposed for Contest")) {

                        if (accepted) {
                            int numOfParticipants = getNumberOfProjectsAccepted(contest);
                            int numMax = contest.getNum_of_projects();
                            if (numOfParticipants < numMax) {
                                State approved = stateDao.getStatebyName("Approved for Contest");
                                projectList.put(proj, approved);
                                proj.setState(approved);

                                //criar a tarefa final do projeto "Apresentação do projeto"
                                LocalDateTime startTime = contest.getCloseTimeContest().minusDays(1);
                                System.out.println("*************");
                                System.out.println(startTime);//2023-07-13T12:21:11.119950
                                DateTimeFormatter formatter = DateTimeFormatter.ofPattern("yyyy-MM-dd");
                                String formattedStartTime = startTime.format(formatter);
                                ;
//String formattedStartTime=formatar_data(startTime.toString());


                                System.out.println(formattedStartTime);

                                long duration = 1;
                                int taskId = 10000 + proj.getId();
                                int userId_responsible = proj.getManagerList().get(0).getUserId();
                                Set<Integer> preceedTaskList_id = new HashSet<>();
                                Set<String> executor_List = new HashSet<>();
                                TaskDto lastTask = new TaskDto(taskId, "Project Presentation", "Project presentation to jury", "Planned", formattedStartTime, duration, preceedTaskList_id, userId_responsible, executor_List, proj.getId());
                                System.out.println(lastTask.getTitle());
                                projectBean.addNewTask(lastTask);
                                System.out.println("+++++++++++++++++++   6    ++++++++++++++++++++");

                            } else {
                                return "407";//já não é possivel aceitar mais projetos.
                            }
                        } else {

                            State refused = stateDao.getStatebyName("Refused for Contest");
                            projectList.put(proj, refused);

                            proj.setState(refused);

                            removerProjManagers(proj);



                        }
                        projectDao.merge(proj);
                        contestDao.merge(contest);
                        //notifica o projeto
                        notificationBean.notif_NextPhaseContest_Managers(proj, contest, accepted);
                        return "200";

                    } else {
                        return "406";//o projeto já não se encontra no estado "Proposed for Contest"
                    }
                }
            }
        } else {
            return "405";//o concurso não está no estado onde é possivel a escolha de projetos
        }
        return "400";
    }

    public String formatar_data(String inputDate) {
        String outputPattern = "dd-MM-yyyy";

        try {
            // Converte a string de entrada para um objeto Date
            SimpleDateFormat inputFormat = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss.SSSSSS");
            Date date = inputFormat.parse(inputDate);

            // Formata a data para a string de saída desejada
            SimpleDateFormat outputFormat = new SimpleDateFormat(outputPattern);
            String outputDate = outputFormat.format(date);

            System.out.println(outputDate);
            return outputDate;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return null;
    }

    public int getNumberOfProjectsAccepted(Contest contest) {
        int i = 0;
        Map<Project, State> projectList = contest.getProjectList();

        for (Map.Entry<Project, State> entry : projectList.entrySet()) {
            State state = entry.getValue();
            if (state.getState().equals("Approved for Contest")) {
                i++;
            }
        }
        return i;
    }

    public Contest findProjectContest(int projectId, String stateProj) {
        List<Contest> allContests = contestDao.findAll();
        for (Contest c : allContests) {
            Map<Project, State> projectList = c.getProjectList();
            for (Map.Entry<Project, State> entry : projectList.entrySet()) {
                Project proj = entry.getKey();
                State state = entry.getValue();

                System.out.println(proj.getName());
                System.out.println(proj.getState().getState());

                if (state.getState().equals(stateProj) && proj.getId() == projectId) {
                    System.out.println(proj.getName());
                    return c;
                }
            }
        }
        return null;
    }

    public void changeStatusOnContestList(Contest cont, String newState, int projId) {

        Map<Project, State> projectList = cont.getProjectList();
        for (Map.Entry<Project, State> entry : projectList.entrySet()) {
            Project proj = entry.getKey();
            if (proj.getId() == projId) {
                State newState_ = stateDao.getStatebyName(newState);
                projectList.put(proj, newState_);

                // proj.setState(newState_);

                contestDao.merge(cont);
                return;
            }
        }
    }

    public String selectWinner_toContest(int contesId, int projectId) {
        Contest contest = contestDao.getContestById(contesId);
        //  Project winner = contest.getProjectWinner();
        Project proj = projectDao.getProjectById(projectId);
        if (contest.getProjectWinner() == null) {
            if (proj.getState().getState().equals("Finished")) {
                contest.setProjectWinner(proj);
                contestDao.merge(contest);
                notifyProjects(proj, contest);
                removerManagers(contest);
                cancellProjects(contest);
                return "200";
            } else {
                return "406";//o projeto selecionado não pode ser o vencedor do concurso
            }
        } else {
            return "405";//o concurso já tem um vencedor atribuido
        }
    }

    public void cancellProjects(Contest c) {
        Map<Project, State> projectList = c.getProjectList();
        State cancel = stateDao.getStatebyName("Cancelled");

        for (Map.Entry<Project, State> entry : projectList.entrySet()) {
            Project proj = entry.getKey();
            State stateProj_conteste = entry.getValue();
            if (!stateProj_conteste.getState().equals("Finished")) {
                proj.setState(cancel);
                entry.setValue(cancel);
            }
        }
    }

    public void removerManagers(Contest contest) { // remove os managers dos projetos do concurso para que fiquem libertos para outros projetos
        logger.info("remove os managers dos projetos do concurso para que fiquem libertos para outros projetos");
        System.out.println(" remover os managers");
        Map<Project, State> projectList = contest.getProjectList();
        for (Map.Entry<Project, State> entry : projectList.entrySet()) {
            Project proj = entry.getKey();
            State stateProj_conteste = entry.getValue();
            int i = 0;
            do {//remover managers
                proj.getManagerList().remove(i);
                i++;
                projectDao.merge(proj);
            } while (proj.getManagerList().size() > 0);
        }
        //  contestDao.merge(contest);
    }

    public void removerProjManagers(Project proj) { // remove os managers do projeto para que fiquem libertos para outros projetos

        int i = proj.getManagerList().size();
        do {//remover managers
            proj.getManagerList().remove(0);
            i--;
        } while (i> 0);
    }

    public void notifyProjects(Project winner, Contest contest) {
//notificar vencedor e vencidos
        notificationBean.notif_ContestWinner(winner, contest, true);

        Map<Project, State> projectList = contest.getProjectList();

        for (Map.Entry<Project, State> entry : projectList.entrySet()) {
            Project proj = entry.getKey();
            State state = entry.getValue();
            if (state.getState().equals("Concluded")) {
                if (proj.getId() != winner.getId()) {
                    //notifica vencidos
                    notificationBean.notif_ContestWinner(winner, contest, false);
                }
            }
        }
    }

    public Contest checkProjectOnContest(Project project) {
        //verificar se o projeto faz parte de um concurso no estado OnGoing ou Open
        List<Contest> allContests = contestDao.findAll();
        for (Contest c : allContests) {

            if (c.getState().getState().equals("OnGoing") || c.getState().getState().equals("Open")) {

                Map<Project, State> projectList = c.getProjectList();
                for (Map.Entry<Project, State> entry : projectList.entrySet()) {
                    Project proj = entry.getKey();
                    State state = entry.getValue();
                    if (project.getId() == proj.getId() && (state.getState().equals("Proposed for Contest") || state.getState().equals("Approved for Contest") || state.getState().equals("In Progress"))) {
                        return c;
                    }
                }
            }
        }
        return null;
    }

    public List<ContestDto> getContestWinners() {
        List<Contest> allContests = contestDao.findAll();

        List<ContestDto> result = new ArrayList<>();
        for (Contest c : allContests) {
            if (c.getState().getState().equals("Concluded")) {
                ContestDto c_dto = new ContestDto();

                c_dto.setContestId(c.getId());
                c_dto.setTitle(c.getTitle());
                try {
                    c_dto.setProjectWinner_id(c.getProjectWinner().getId());
                }catch (Exception e){
                    logger.info(e);
                }
                result.add(c_dto);
            }
        }
        return result;
    }
}