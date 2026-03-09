package bean;

import dao.*;
import dto.*;
import entity.*;
import jakarta.ejb.EJB;
import jakarta.enterprise.context.RequestScoped;
import jakarta.inject.Inject;
import jakarta.persistence.*;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.io.Serializable;
import java.lang.reflect.Member;
import java.sql.Timestamp;
import java.time.Duration;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@RequestScoped
public class ProjectBean implements Serializable {
    private static final long serialVersionUID = 1L;

    @Inject
    NotificationBean notificationBean;
    @Inject
    ContestBean contestBean;
    @Inject
    AppManagement appManage;
    @EJB
    ProjectDao projectDao;
    @EJB
    UserDao userDao;
    @EJB
    SkillDao skillDao;
    @EJB
    StateDao stateDao;
    @EJB
    InterestDao interestDao;
    @EJB
    SkillCategoryDao skillCategoryDao;
    @EJB
    LocalDao localDao;
    @EJB
    ChannelDao channelDao;
    @EJB
    MessageDao messageDao;
    @EJB
    IncidentDao incidentDao;
    @EJB
    NotificationDao notificationDao;
    @EJB
    TaskDao taskDao;
    @EJB
    ContestDao contestDao;

    private static final Logger logger = LogManager.getLogger(ProjectBean.class);
    DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");

    DateTimeFormatter dateFormatter2 = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm");

    DateTimeFormatter dateFormatter3 = DateTimeFormatter.ofPattern("yyyy-MM-dd");

    public String authenticateUser(int projectId, int userId) {
        Project proj = projectDao.getProjectById(projectId);
        List<User> projectUsers = proj.getMembers();
        User user = userDao.getUserById(userId);

        for (User u : projectUsers) {
            if (u.getUserId() == user.getUserId()) {
                return "200";
            }
        }
        return "404"; //o user não pertence ao projeto
    }

    public String authenticateContestManager(int userId) {
        User user = userDao.getUserById(userId);

        if (user.isContestManager()) {
            return "200";
        }
        return "404"; //o user não é ContestManager
    }

    public String authenticateUserManager(int projectId, int userId) {

        Project proj = projectDao.getProjectById(projectId);
        List<User> managersListProject = proj.getManagerList();
        User user = userDao.getUserById(userId);

        for (User u : managersListProject) {
            if (u.getUserId() == user.getUserId()) {
                return "200";
            }
        }
        return "404"; //o user não é manager do projeto
    }

    public boolean checkContestWinner(int projId) {
        List<Contest> allContest = contestDao.findAll();
        try {
            for (Contest c : allContest) {
                if (c.getProjectWinner().getId() == projId) {
                    return true;
                }
            }
        } catch (NullPointerException n) {
            logger.info(n);
        }
        return false;
    }

    public ProjectDto getProjectInfo(int projectId) {

        ProjectDto projDto = new ProjectDto();
        Project project = projectDao.getProjectById(projectId);

        projDto.setIdProjeto(project.getId());
        projDto.setName(project.getName());
        projDto.setDescription(project.getDescription());
        projDto.setKeyWords(project.getKeyWords());
        projDto.setState(String.valueOf(project.getState().getId()));
        projDto.setWorkPlace(project.getWorkPlace().getLocal());
        projDto.setCreationDate(project.getCreationTime().toString());
        projDto.setNumMembers(project.getNumMembers());
        projDto.setWinner(checkContestWinner(project.getId()));

        List<String> resorsesDto = new ArrayList<>();
        List<String> resourseList = project.getResources();
        if (resourseList.size() != 0) {
            for (String r : resourseList) {
                resorsesDto.add(r);
            }
            projDto.setResources(resorsesDto);
        }


        List<String> skillsDto = new ArrayList<>();
        List<Skill> skillList = project.getSkillsList();
        if (skillList.size() != 0) {
            for (Skill s : skillList) {
                skillsDto.add(s.getSkillName());
            }
            projDto.setSkillsList(skillsDto);
        }


        ArrayList<ProjectMembersInfoDto> members_Info = new ArrayList<>();
        List<User> members = project.getMembers();
        for (User u : members) {
            ProjectMembersInfoDto user = new ProjectMembersInfoDto();
            user.setFirstname(u.getFirstName());
            user.setLastName(u.getLastName());
            user.setUserId(u.getUserId());
            user.setPhotoUrl(u.getPhotoUrl());
            user.setNickname(u.getNickname());

            if (u.isProfile_visibility()) {
                user.setPhotoUrl(u.getPhotoUrl());
            }
            String manager = authenticateUserManager(projectId, u.getUserId());
            if (manager.equals("200")) {
                user.setManager(true);
            } else {
                user.setManager(false);
            }
            members_Info.add(user);
        }
        projDto.setMemberInfo(members_Info);


        long duration = projectDuration(projectId);
        projDto.setDuration(duration);

        String startTasksDate = getfirstTaskDate(projectId);
        projDto.setStartTasksDate(startTasksDate);

        logger.info("user get info about project " + projectId);
        return projDto;
    }

    public long projectDuration(int projectId) {
        try {
            Project proj = projectDao.getProjectById(projectId);
            List<Task> projTasks = proj.getTaskList();

            LocalDateTime latestDate = null;
            LocalDateTime firstDate = null;
            for (Task t : projTasks) {
                LocalDateTime start = t.getStartTime();
                LocalDateTime end = start.plusDays(t.getDuration());

                if (latestDate == null || end.isAfter(latestDate)) {
                    latestDate = end;
                }

                if (firstDate == null || start.isBefore(firstDate)) {
                    firstDate = start;
                }
            }
            long duration = ChronoUnit.DAYS.between(firstDate, latestDate);
            return duration;
        } catch (Exception e) {
            logger.info(e);
            return 0;
        }
    }

    public String getfirstTaskDate(int projectId) {
        Project proj = projectDao.getProjectById(projectId);
        try {
            List<Task> projTasks = proj.getTaskList();

            LocalDateTime firstDate = null;
            for (Task t : projTasks) {
                LocalDateTime start = t.getStartTime();

                if (firstDate == null || start.isBefore(firstDate)) {
                    firstDate = start;
                }
            }
            try {
                return firstDate.toString();
            } catch (NullPointerException e) {
                logger.info(e);
            }
            return proj.getCreationTime().toString();
        } catch (Exception e) {
            logger.info(e);
            return proj.getCreationTime().toString();
        }
    }

    public List<ProjectDto> getAllProjectsInfo() {
        List<Project> list = projectDao.findAll();
        List<ProjectDto> result = new ArrayList<>();

        for (Project proj : list) {
            ProjectDto projDto = getProjectInfo(proj.getId());
            result.add(projDto);
        }
        return result;
    }

    public List<ProjectMembersInfoDto> getProjectMembersInfo(int projectId) {
        Project proj = projectDao.getProjectById(projectId);
        List<User> members = proj.getMembers();
        List<User> managersList = proj.getManagerList();
        List<ProjectMembersInfoDto> membersInfoDto = new ArrayList<>();

        for (User u : members) {
            ProjectMembersInfoDto m = new ProjectMembersInfoDto();
            m.setFirstname(u.getFirstName());
            m.setLastName(u.getLastName());
            m.setNickname(u.getNickname());
            m.setUserId(u.getUserId());
            m.setPhotoUrl(u.getPhotoUrl());
            for (User manager : managersList) {//verificar se o user é manager
                if (u.getUserId() == manager.getUserId()) {
                    m.setManager(true);
                    //break;
                }
            }
            membersInfoDto.add(m);
        }
        System.out.println(membersInfoDto.size());
        return membersInfoDto;
    }

    public List<ProjectMembersInfoDto> getProposedProjectMembersInfo(int projectId) {
        List<ProjectMembersInfoDto> candidatesList = new ArrayList<>();
        List<Notifications> allNotif = notificationDao.findAll();
        List<Notifications> filteredNotif = getInvite_and_ProposalNotif(allNotif, projectId);

        try {

            String invite = "Invitation to Project n." + projectId;
            int userId = 0;
            for (Notifications n : filteredNotif) {
                ProjectMembersInfoDto member = new ProjectMembersInfoDto();
                if (!n.isResponse()) {//se a notificação ainda não tiver sido repsondida lsitar o user
                    if (n.getTitle().equals(invite)) {
                        userId = n.getTo_userId();

                        member.setInvite(true);
                    } else {//se o user foi proposto
                        userId = n.getOwnerNotif().getUserId();


                        member.setPropose(true);
                    }
                }

                if (userId != 0) {
                    User u = userDao.getUserById(userId);
                    member.setFirstname(u.getFirstName());
                    member.setLastName(u.getLastName());
                    member.setUserId(u.getUserId());
                    member.setNickname(u.getNickname());
                    member.setPhotoUrl(u.getPhotoUrl());
                    member.setManager(false);

                    candidatesList.add(member);
                }
            }
            return candidatesList;

        } catch (Exception e) {
            logger.info("Proposal list to proj " + projectId + " is empty.");
            return null;
        }
    }

    public List<Notifications> getInvite_and_ProposalNotif(List<Notifications> allNotif, int projectId) {
        List<Notifications> response = new ArrayList<>();
        for (Notifications n : allNotif) {
            String invite = "Invitation to Project n." + projectId;
            String propose = "New member application to Project n." + projectId;
            if (!n.isResponse() && (n.getTitle().equals(invite)) || n.getTitle().equals(propose)) {
                response.add(n);
            }
        }
        return response;
    }

    public String createProject(int userId, ProjectDto projectDto) {
        User user = userDao.getUserById(userId);

        //verificar se o user não está noutro projeto ou é manager
        boolean checkOthersProjects = checkProjectsUsers(user);

        if (!checkOthersProjects) {

            String name = projectDto.getName();
            String workPlaceDto = projectDto.getWorkPlace();
            Local workPlace = localDao.getLocalByName(workPlaceDto);
            String description = projectDto.getDescription();
            List<String> key_words = projectDto.getKeyWords();

            if (name == null || workPlace == null || description == null || key_words.size() == 0) {
                return "404";
            }
            int numMembers = projectDto.getNumMembers();
            List<User> members = new ArrayList<>();
            members.add(user); //ao criar o projeto, este só tem um membro
            List<User> managerList = new ArrayList<>();
            managerList.add(user); //o membro único é manager

            List<String> resources = projectDto.getResources();


            List<Skill> skillList = new ArrayList<>();
            try {
                List<String> skillDto = projectDto.getSkillsList();

                if (skillDto != null) {
                    List<Skill> allSkills = skillDao.findAll();
                    //Assunção: na criação do projeto todas as skills que são aqui recebidas já existem em BD.
                    //Caso o manager queira adicionar novas terá de ser tratado, antes, num outro endpoint
                    for (String s : skillDto) {
                        for (Skill sDao : allSkills) {
                            if (sDao.getSkillName().equals(s)) {
                                skillList.add(sDao);
                            }
                        }
                    }
                }
            } catch (Exception e) {
                logger.error(e);
            }

            boolean i = false;
            for (String kw : key_words) {
                for (Interest interest : interestDao.findAll()) {
                    if (kw.equals(interest.getInterest())) {
                        i = true;
                    }
                }
                if (!i) {
                    Interest newInte = new Interest(kw);
                    interestDao.persist(newInte);
                }
            }

            State state = stateDao.getStatebyName("Planning");

            Project newProj = new Project(name, description, key_words, state, numMembers, resources, skillList, workPlace);
            newProj.setMembers(members);
            newProj.setManagerList(managerList);

            int n_ofProj = projectDao.findAll().size() + 1;
            newProj.getChannel().setId("ChatProj_" + n_ofProj);
            channelDao.merge(newProj.getChannel());
            projectDao.persist(newProj);
            logger.info("new project created: " + newProj.getName());

            Incident newIncident = new Incident("project created by userId " + userId, newProj);
            incidentDao.persist(newIncident);
            logger.info("New incident created");

            user.getProjectHistory().add(newProj);
            userDao.merge(user);
            return String.valueOf(newProj.getId());
        } else {
            return "406";
        }
    }

    public List<MessagesDto> mewMessage(int userId, int projectId, String message) {
        Project proj = projectDao.getProjectById(projectId);
        System.out.println(proj.getName());
        User userFrom = userDao.getUserById(userId);
        System.out.println(userFrom.getFirstName());
        List<User> usersTo = proj.getMembers();
        System.out.println(usersTo.size());
        Channel channel = proj.getChannel();
        System.out.println(channel.getId());

        try {
            message = message.replace("\"", "");
            Message newMessage = new Message(message, userFrom, channel);
            messageDao.persist(newMessage);

            notificationBean.updateMessage_Group_WS(usersTo, newMessage);

            notificationBean.notifNewMessage_Group(usersTo, userFrom, proj);

            logger.info("Message sent to chat project by user Id:" + userId);
        } catch (Exception e) {
            logger.error(e);
            return null;
        }
        List<MessagesDto> projectMessages = new ArrayList<>();
        //getProjectMessage(projectId);

        return projectMessages;
    }

    public List<IncidentDto> getProjectIncidents(int projectId) {
        Project proj = projectDao.getProjectById(projectId);
        List<Incident> incidents = incidentDao.findIncidentsByProjectId(projectId);

        List<IncidentDto> result = new ArrayList<>();
        for (Incident i : incidents) {
            IncidentDto incidentDto = new IncidentDto();
            incidentDto.setId(i.getId());
            incidentDto.setTimeMark(i.getTimeMark().format(dateFormatter2));
            incidentDto.setIncidentText(i.getIncidentText());
            incidentDto.setProjectId(projectId);
            incidentDto.setFirstName(i.getFirstName());
            incidentDto.setLastName(i.getLastName());

            result.add(incidentDto);
        }
        return result;
    }

    public List<MessagesDto> getProjectMessage(int projectId) {
        Project proj = projectDao.getProjectById(projectId);
        List<MessagesDto> response = new ArrayList<>();
        Channel channel = proj.getChannel();
        List<Message> messages = messageDao.findMessagesByChannelId(channel.getId());

        for (Message m : messages) {
            MessagesDto msg = new MessagesDto();
            msg.setIdChannel(m.getChannel().getId());
            msg.setTimeMark(m.getTimeMark().toString());
            msg.setTimeMark(m.getTimeMark().format(dateFormatter));
            msg.setBody(m.getMessage());
            msg.setUserIdOwner(m.getOwnerMessage().getUserId());
            msg.setPhotoUrl(m.getOwnerMessage().getPhotoUrl());

            response.add(msg);
        }
        return response;
    }

    public List<IncidentDto> createIncident(int projectId, IncidentDto newIncident, int userId) {
        Project proj = projectDao.getProjectById(projectId);
        String incidentText = newIncident.getIncidentText();
        User u = userDao.getUserById(userId);

        Incident newInc = new Incident(incidentText, proj, u.getFirstName(), u.getLastName());
        incidentDao.persist(newInc);
        logger.info("New incident registered on project " + projectId + " by user " + userId);
        List<IncidentDto> incList = getProjectIncidents(projectId);
        return incList;
    }

    public String inviteMember(int userId, int projectId, int userIdInvitedMember) {

        System.out.println("//////////// ENTRA NO INVITE MEMBER ///////////////////");
        System.out.println("//////////// USER ID : " + userId);
        System.out.println("//////////// PROJECT ID : " + projectId);
        System.out.println("//////////// INVITED USER ID : " + userIdInvitedMember);


        User userOwner = userDao.getUserById(userId);
        User userInvited = userDao.getUserById(userIdInvitedMember);
        Project proj = projectDao.getProjectById(projectId);

        if (userInvited.isContestManager()) {
            return "407"; // o user é gestor de concurso
        }
        boolean checkInvites = checkOtherInvites_and_Proposals(proj, userId);

        if (!checkInvites) {
            if (proj.getMembers().size() < proj.getNumMembers()) {

                String notif = notificationBean.inviteMemeber(userOwner, userInvited, proj);
                return "200";
            } else {
                return "405"; // se o nº o projeto já tiver o nº máximo de users
            }
        } else {
            return "406"; // existem outros convites ou propostas em aberto para o projeto em questão.
        }
    }

    public String cancelInviteMember(int userId, int projectId, int userIdInvitedMember) {
        User userOwner = userDao.getUserById(userId);
        User userInvited = userDao.getUserById(userIdInvitedMember);
        Project proj = projectDao.getProjectById(projectId);

        String title = "Invitation to Project n." + proj.getId();

        List<Notifications> notifList = notificationDao.findAll();

        for (Notifications n : notifList) {
            if (n.getTitle().equals(title) && n.getTo_userId() == userIdInvitedMember && !n.isResponse()) {

                n.setResponse(true);
                notificationDao.merge(n);
                String notif = notificationBean.cancelInviteMemeber(userOwner, userInvited, proj);//notificar o user do cancelamento

                if (notif.equals("200"))
                    return "200";
                else {
                    return notif;//400
                }
            }
        }


        return "405";//notificação não encontrada
    }

    public String editProject(int managerId, int projectId, Project_NameLocalStateDto info) {
        //receber semrpe a info toda de frontend. Se o user não a preencher, envia a antiga
        Project proj = projectDao.getProjectById(projectId);

        String newName = "";
        String newLocal = "";
        String newState = "";
        System.out.println(proj.getState().getState());

        Incident newInc = new Incident();
        newInc.setTimeMark(LocalDateTime.now());
        if (proj.getState().getState().equals("Planning")) {
            if (info.getProjectName() != null) {
                newName = info.getProjectName();
            }
            if (info.getLocal() != null) {
                newLocal = info.getLocal();//em String
            }
            if (info.getState() != null) {
                newState = info.getState();//nome String
            }

            newInc.setProject(proj);
            if (!newName.equals("")) {
                proj.setName(newName);
                newInc.setIncidentText("New Project name: " + newName);
                logger.info("New Project name: " + newName);

            }
            if (!newLocal.equals("")) {
                Local newWorkplace = localDao.getLocalByName(newLocal);
                proj.setWorkPlace(newWorkplace);
                newInc.setIncidentText("New Project WorkPlace: " + newLocal);
                logger.info("New Project WorkPlace: " + newLocal);

            }
        }

        if (!proj.getState().getState().equals("")) {
            System.out.println("************* --  1 -> " + info.getState());
            if (info.getState().equals("Ready")) {//Passagem a Ready
                boolean infoComplete = projectInfoCompleted(proj);
                if (infoComplete) {
                    State newStat = stateDao.getStatebyName(info.getState());
                    proj.setState(newStat);
                    newInc.setIncidentText("New Project state: " + info.getState());
                    logger.info("New Project state: " + info.getState());

                } else {
                    return "405";//informação do projeto não está compelta
                }
            } else if (info.getState().equals("In Progress")) {//passagem a In Progress
                System.out.println("************* --  2");
                System.out.println("next state -- " + info.getState());
                State actualState = proj.getState();

                if (actualState.getState().equals("Approved for Contest")) {
                    State newStat = stateDao.getStatebyName(info.getState());
                    proj.setState(newStat);
                    newInc.setIncidentText("New Project state: " + info.getState());

                    Contest cont = contestBean.findProjectContest(projectId, "Approved for Contest");//muda o estado do proj nas lsitas do concurso
                    contestBean.changeStatusOnContestList(cont, info.getState(), projectId);
                } else {
                    return "406";//o estado atual do proj não permite mudar para In Progress
                }
            } else if (info.getState().equals("Finished")) {//passagem a Finished
                System.out.println("************* --  3");
                System.out.println("next state -- " + info.getState());
                State actualState = proj.getState();

                if (actualState.getState().equals("In Progress")) {
                    System.out.println("#######3");
                    boolean tasksCompleted = checkCompletedTasks(proj);
                    System.out.println(tasksCompleted);
                    if (tasksCompleted) {

                        State newStat = stateDao.getStatebyName(info.getState());
                        proj.setState(newStat);
                        proj.setFinishTime(LocalDateTime.now());
                        newInc.setIncidentText("New Project state: " + info.getState());

                        Contest cont = contestBean.findProjectContest(projectId, "In Progress");//muda o estado do proj nas listas do concurso
                        contestBean.changeStatusOnContestList(cont, info.getState(), projectId);
                    } else {
                        return "409"; //as tarefas não se encontram todas concluidas
                    }
                } else {
                    return "406";//o estado atual do proj não permite mudar para Finished
                }
            } else if (info.getState().equals("Cancelled")) {
                State newStat = stateDao.getStatebyName("Cancelled");
                proj.setState(newStat);
                newInc.setIncidentText("New Project state: Cancelled");

                //Ações para cancelar o projeto
                cancellProject(proj, managerId);
                logger.info("New Project state: " + newState);
            }
        }
        incidentDao.persist(newInc);
        projectDao.merge(proj);
        return "200";
    }

    public boolean checkCompletedTasks(Project proj) {
        List<Task> taskList = proj.getTaskList();
        for (Task t : taskList) {
            if (!t.getState().getState().equals("Finished")) {
                return false;
            }
        }
        return true;
    }

    public String editProject_Description(int userId, int projectId, String newDescription) {
        Project proj = projectDao.getProjectById(projectId);
        if (proj.getState().getState().equals("Planning")) {
            if (newDescription.equals("")) {
                return "405";
            }
            try {
                newDescription = newDescription.replace("\"", "");
                proj.setDescription(newDescription);
                projectDao.merge(proj);
                Incident inc = new Incident("Manager " + userId + " update the project's description ", proj);
                incidentDao.persist(inc);
                logger.info("Manager " + userId + " update the project's description to: " + newDescription);
            } catch (Exception e) {
                logger.info(e);
                return "400";
            }
        } else {
            return "408";
        }
        return "200";
    }

    public String addProject_keyWord(int userId, int projectId, String keyWord) {
        // Assunção: Interesses == Palavra-chave
        Project proj = projectDao.getProjectById(projectId);
        List<String> keys = proj.getKeyWords();
        if (proj.getState().getState().equals("Planning")) {
            for (String k : keys) {
                if (k.equals(keyWord)) {
                    return "406";//a keyword já existe na lsita do projeto
                }
            }
            keyWord = keyWord.replace(("\""), "");
            List<Interest> InterestsList = interestDao.findAll();
            for (Interest i : InterestsList) { //verifica se a palavra-chave existe na lsita de interesse. Se existir adiciona-a ao projeto
                if (i.getInterest().equals(keyWord)) {
                    try {
                        keys.add(keyWord);
                        projectDao.merge(proj);
                        Incident inc = new Incident("Manager " + userId + " update the project's key-words", proj);
                        incidentDao.persist(inc);
                        logger.info("Manager " + userId + " update the project's key-words");
                        return "200";
                    } catch (Exception e) {
                        logger.info(e);
                        return "400";
                    }
                }
            }
            Interest newInterest = new Interest(keyWord);
            try {
                keys.add(keyWord);
                projectDao.merge(proj);
                Incident inc = new Incident("Manager " + userId + " update the project's key-words", proj);
                incidentDao.persist(inc);
                logger.info("Manager " + userId + " update the project's key-words");
                interestDao.persist(newInterest);
            } catch (Exception e) {
                logger.info(e);
                return "400";
            }
        } else {
            return "408"; //o projeto não está no estado Planning
        }
        return "200";
    }

    public String removeProject_keyWord(int userId, int projectId, String keyWord) {
        Project proj = projectDao.getProjectById(projectId);
        List<String> keys = proj.getKeyWords();

        if (proj.getState().getState().equals("Planning")) {


            int sizeList = keys.size();
            if (sizeList == 1) {
                return "406";//a lista não pode ter menos que 1a palavra-chave
            }
            keyWord = keyWord.replace("\"", "");
            System.out.println(keyWord);
            try {
                int c = 0;
                for (String k : keys) {
                    System.out.println(k);
                    System.out.println(k.equals(keyWord));
                    if (k.equals(keyWord)) {
                        proj.removeKeyWords(k);
                        break;
                    }
                    c++;
                }
                projectDao.merge(proj);
                Incident inc = new Incident("Manager " + userId + " remove the project's key-word: " + keyWord, proj);
                incidentDao.persist(inc);
                logger.info("Manager " + userId + " remove the project's key-word: " + keyWord);
            } catch (Exception e) {
                logger.info(e);
                return "400";
            }
        } else {
            return "408"; //o projeto não está no estado Planning
        }
        return "200";

    }

    public String addProject_resources(int userId, int projectId, String resource) {
        Project proj = projectDao.getProjectById(projectId);
        List<String> resourceList = proj.getResources();

        if (proj.getState().getState().equals("Planning")) {


            for (String k : resourceList) {
                if (k.equals(resource)) {
                    return "406";//o recurso já existe
                }
            }
            resource = resource.replace("\"", "");
            try {
                resourceList.add(resource);
                projectDao.merge(proj);
                Incident inc = new Incident("Manager " + userId + " update the project's resources", proj);
                incidentDao.persist(inc);
                logger.info("Manager " + userId + " update the project's resources");
            } catch (Exception e) {
                logger.info(e);
                return "400";
            }
        } else {
            return "408"; //o projeto não está no estado Planning
        }
        return "200";

    }

    public String removeProject_Resources(int userId, int projectId, String resource) {
        Project proj = projectDao.getProjectById(projectId);
        List<String> resourceList = proj.getResources();

        if (proj.getState().getState().equals("Planning")) {
            try {
                int c = 0;
                for (String k : resourceList) {

                    if (k.equals(resource)) {
                        proj.removeResources(k);
                        break;
                    }
                    c++;
                }
                projectDao.merge(proj);
                Incident inc = new Incident("Manager " + userId + " remove the project's resource: " + resource, proj);
                incidentDao.persist(inc);
                logger.info("Manager " + userId + " remove the project's resource: " + resource);
            } catch (Exception e) {
                logger.info(e);
                return "400";
            }
        } else {
            return "408"; //o projeto não está no estado Planning
        }
        return "200";

    }

    public String addNewSkill(int userId, int projectId, NewSkillDto skillPackage) {
        Project proj = projectDao.getProjectById(projectId);
        List<Skill> skillsList = skillDao.findAll();

        if (proj.getState().getState().equals("Planning")) {


            String checkProjSkills = appManage.checkSkillList(proj.getSkillsList(), skillPackage);
            if (checkProjSkills.equals("405")) {
                return "405";
            }
            for (Skill s : skillsList) { //verifica se a skill existe. Se existir adiciona-a ao Projeto
                if (s.getSkillName().equals(skillPackage.getSkillName())) {
                    proj.getSkillsList().add(s);
                    projectDao.merge(proj);

                    Incident inc = new Incident("New skill added to the project: " + s.getSkillName(), proj);
                    incidentDao.persist(inc);
                    logger.info("New skill added to the project: " + s.getSkillName());
                    return "200";
                }
            }
            //encontrar a categoria
            SkillCategory category = null;
            List<SkillCategory> categories = skillCategoryDao.findAll();
            for (SkillCategory cat : categories) {
                if (cat.getSkillCategory().equals(skillPackage.getCategoryname())) {
                    category = cat;
                }
            }
            if (category != null) {
                Skill newSkill = new Skill(skillPackage.getSkillName(), category);
                try {
                    skillDao.persist(newSkill);

                    proj.getSkillsList().add(newSkill);
                    projectDao.merge(proj);
                    Incident inc = new Incident("New skill added to the project: " + newSkill.getSkillName(), proj);
                    incidentDao.persist(inc);
                    logger.info("New skill added to the project: " + newSkill.getSkillName());
                    return "200";
                } catch (Exception e) {
                    logger.error(e);
                }
                return "400";
            } else {
                return "404";
            }
        } else {
            return "408"; //o projeto não está no estado Planning
        }
    }

    public String removeSkill(int userId, int projectId, String skill) {
        Project proj = projectDao.getProjectById(projectId);

        if (proj.getState().getState().equals("Planning")) {
            List<Skill> skillsList = proj.getSkillsList();
            if (skillsList.size() == 1) {
                return "405";
            }
            int c = 0;
            for (Skill s : skillsList) {
                if (s.getSkillName().equals(skill)) {
                    proj.getSkillsList().remove(c);
                    projectDao.merge(proj);
                    Incident inc = new Incident("Manager " + userId + " remove the Project Skill " + s.getSkillName(), proj);
                    incidentDao.persist(inc);
                    logger.info("Manager " + userId + " remove the Project Skill " + s.getSkillName());

                    return "200";
                }
                c++;
            }
            return "400";
        } else {
            return "408"; //o projeto não está no estado Planning
        }
    }

    public void cancellProject(Project proj, int managerId) {
        List<User> projMembers = proj.getMembers();
        List<User> projManagers = proj.getManagerList();
        int i = 0;
        String notif = notificationBean.notifyMembers_ProjectCancelled(projMembers, proj, managerId);
       /* do {//remover Users
            projMembers.remove(i);
            i++;
        } while (projMembers.size() > 0);

        i = 0;*/
        do {//remover managers
            projManagers.remove(i);
            i++;
        } while (projManagers.size() > 0);

        projectDao.merge(proj);
    }

    public boolean projectInfoCompleted(Project proj) {
        String name = proj.getName();
        String description = proj.getDescription();
        List<String> keyWords = proj.getKeyWords();
        List<User> members = proj.getMembers();
        List<String> resources = proj.getResources();
        List<Skill> skillsList = proj.getSkillsList();
        List<Task> taskList = proj.getTaskList();
        Local workPlace = proj.getWorkPlace();

        /*System.out.println(!name.equals("") );
        System.out.println(!description.equals(""));
        System.out.println(members.size() != 0);
        System.out.println(resources.size() != 0);
        System.out.println(workPlace != null );
        System.out.println(taskList.size() != 0);
        System.out.println(keyWords.size() != 0);
        System.out.println(skillsList.size() != 0);*/
       /* if (!name.equals("") && !description.equals("") && members.size() != 0 && resources.size() != 0 && workPlace != null && taskList.size() != 0 && keyWords.size() != 0 && skillsList.size() != 0) {
            return true;
        }*/
//TODO após concluir as Tasks, eliminar o if abaixo e descomentar o de cima
        if (!name.equals("") && !description.equals("") && members.size() != 0 && resources.size() != 0 && workPlace != null && keyWords.size() != 0 && skillsList.size() != 0) {
            return true;
        }
        return false;
    }

    public int getProjId(String title) {
        String[] arrayTitle = title.split("\\.");

        // Verificar se a divisão foi bem-sucedida
        if (arrayTitle.length == 2) {
            String idString = arrayTitle[1];

            int projectId = Integer.parseInt(idString);
            logger.info("getting the id project " + projectId);
            return projectId;

        } else {
            logger.error("Id project not parsed");
        }
        return 0;
    }

    public String responseInvite(int userId, int notifId, boolean response) {
        int projId = 0;
        Notifications notif;
        try {
            notif = notificationDao.getNotifById(notifId);
            projId = getProjId(notif.getTitle());
            if (projId == 0) {
                return "404";//notif não encontrada
            }
        } catch (Exception e) {
            logger.error(e);
            return "404";//notif não encontrada
        }
        if (!notif.isResponse()) {
            if (response) {
                Project proj = projectDao.getProjectById(projId);
                if (proj.getMembers().size() < proj.getNumMembers()) {
                    User newUser = userDao.getUserById(userId);

                    //verificar se o user não está noutro projeto
                    boolean checkOthersProjects = checkProjectsUsers(newUser);
                    if (!checkOthersProjects) {

                        List<User> memberList = new ArrayList<>(proj.getMembers());
                        memberList.add(newUser);
                        proj.setMembers(memberList);

                        newUser.getProjectHistory().add(proj);
                        userDao.merge(newUser);

                        projectDao.merge(proj);

                        Incident inc = new Incident("User " + userId + " accepted the invite to integrate the project", proj);
                        incidentDao.persist(inc);

                        notif.setResponse(true);
                        notificationDao.merge(notif);

                        String messageToMembers = "Hi! I'am " + newUser.getFirstName() + ", the newest project member!";
                        mewMessage(userId, proj.getId(), messageToMembers);

                        logger.info("User " + userId + " accepted the invite to integrate the project " + proj.getId());
                        String notifOwnerInvite = notificationBean.inviteResponseNotif(newUser, proj, response);
                        projectDao.merge(proj);
                        if (notifOwnerInvite.equals("200")) {

                            return "200";
                        } else {
                            return "201"; //convite aceite, mas notificação ao manager falhou
                        }
                    } else {
                        return "406";//o user faz parte de outro projeto
                    }
                } else {//nº membros do projeto completo
                    return "405";
                }
            } else {//responde que não
                Project proj = projectDao.getProjectById(projId);
                User newUser = userDao.getUserById(userId);
                String notifOwnerInvite = notificationBean.inviteResponseNotif(newUser, proj, response);

                notif.setResponse(true);
                notificationDao.merge(notif);

                if (notifOwnerInvite.equals("200")) {
                    return "200";
                } else {
                    return "201"; //convite rejeitado, mas notificação ao manager falhou
                }
            }
        } else {//a notif já foi respondida
            return "407";
        }
    }

    public boolean checkProjectsUsers(User user) {
        //verificar se o user está noutro projeto (com state <> de finished ou cancelled) ou é manager de um concurso
        List<Project> projectsList = projectDao.findAll();
        State cancelled = stateDao.getStatebyName("Cancelled");
        State finished = stateDao.getStatebyName("Finished");

        if (user.isContestManager()) {
            return true;
        }
        for (Project proj : projectsList) {
            if (!proj.getState().getState().equals("Cancelled") && !proj.getState().getState().equals("Finished") && !proj.getState().getState().equals("Refused for Contest")) {
                for (User u : proj.getMembers()) {
                    if (u.getUserId() == user.getUserId()) {
                        return true;
                    }
                }
            }
        }
        return false;
    }

    public boolean checkProjectManager(int userId, Project proj) {
        List<User> managerList = proj.getManagerList();
        for (User u : managerList) {
            if (u.getUserId() == userId) {
                return true;
            }
        }
        return false;
    }

    public String exitProjectMember(int userId, int projectId) {
        User u = userDao.getUserById(userId);
        Project proj = projectDao.getProjectById(projectId);

        int num_of_members_now = proj.getMembers().size();
        if (num_of_members_now == 1) {
            return "405"; // o projeto só tem um membro. Para sair tem de alterar o estado para cancelado
        } else {
            boolean manager = checkProjectManager(userId, proj);
            if (manager) {
                int num_of_managers = proj.getManagerList().size();
                if (num_of_managers == 1) {
                    //o user é o único manager. Não pode sair do projeto sem nomear outro gestor.
                    return "406";
                } else {
                    removeUserFormProject_Manager(proj, userId);

                }
            }
            removeUserFormProject_Members(proj, userId);


            Incident inc = new Incident("User " + userId + " left the project", proj);
            incidentDao.persist(inc);
            logger.info("User " + userId + " left the project");
            projectDao.merge(proj);
            projectDao.merge(proj);

            return "200";
        }
    }

    public String removeProjectMember(int projectId, int userIdRemoved) {
        Project proj = projectDao.getProjectById(projectId);

        boolean manager = checkProjectManager(userIdRemoved, proj);
        if (manager) {
            int num_of_managers = proj.getManagerList().size();
            if (num_of_managers == 1) {
                //o user é o único manager. Não pode sair do projeto sem nomear outro gestor.
                return "406";
            } else {
                removeUserFormProject_Manager(proj, userIdRemoved);
            }
        }
        removeUserFormProject_Members(proj, userIdRemoved);

        Incident inc = new Incident("User " + userIdRemoved + " were removed from project", proj);
        incidentDao.persist(inc);
        logger.info("User " + userIdRemoved + " were removed from project");
        projectDao.merge(proj);
        projectDao.merge(proj);

        return "200";
    }

    public String changeMemberRole(int projectId, int userId) {
        Project proj = projectDao.getProjectById(projectId);

        boolean checkUser = checkUserOnProject(proj, userId);
        System.out.println(checkUser);
        if (checkUser) {
            boolean manager = checkProjectManager(userId, proj);
            System.out.println(manager);
            if (manager) {
                removeUserFormProject_Manager(proj, userId);
                logger.info("User " + userId + " role on project " + projectId + ": normal");
                Incident inc = new Incident("User " + userId + " role on project " + projectId + ": normal", proj);
                incidentDao.persist(inc);
                return "200";
            } else {
                user_toProjectManager(proj, userId);
                logger.info("User " + userId + " role on project " + projectId + ": manager");
                Incident inc = new Incident("User " + userId + " role on project " + projectId + ": manager", proj);
                incidentDao.persist(inc);
                return "200";
            }
        }
        return "405";//o user não é membro do projeto, não pode ser manager sem sem membro
    }

    public boolean checkUserOnProject(Project proj, int userId) {
        List<User> memberList = new ArrayList<>(proj.getMembers());
        for (User u : memberList) {
            if (u.getUserId() == userId) {
                return true;
            }
        }
        return false;
    }

    public String removeUserFormProject_Members(Project proj, int userId) {
        List<User> memberList = new ArrayList<>(proj.getMembers());
        int c = 0;
        for (int i = 0; i < memberList.size(); i++) {
            if (memberList.get(i).getUserId() == userId) {
                c = i;
            }
        }
        memberList.remove(c);
        proj.setMembers(memberList);
        projectDao.merge(proj);
        return "200";
    }

    public String user_toProjectManager(Project proj, int userId) {
        List<User> memberList = new ArrayList<>(proj.getManagerList());
        User u = userDao.getUserById(userId);
        memberList.add(u);
        proj.setManagerList(memberList);
        projectDao.merge(proj);
        return "200";
    }

    public String removeUserFormProject_Manager(Project proj, int userId) {
        List<User> managerList = new ArrayList<>(proj.getManagerList());
        int c = 0;
        for (int i = 0; i < managerList.size(); i++) {
            if (managerList.get(i).getUserId() == userId) {
                c = i;
            }
        }
        System.out.println("indice " + c);
        managerList.remove(c);
        proj.setManagerList(managerList);
        projectDao.merge(proj);
        return "200";
    }

    public String proposeProjectInvite(int userId, int projectId) {
        Project proj = projectDao.getProjectById(projectId);
        User u = userDao.getUserById(userId);
        boolean checkUserInAllProjects = checkProjectsUsers(u);

        if (!checkUserInAllProjects) {

            boolean checkUserOnProject = checkUserOnProject(proj, userId);
            if (checkUserOnProject) {
                return "404";
            }

            boolean checkInvites = checkOtherInvites_and_Proposals(proj, userId);
            if (!checkInvites) {
                if (proj.getMembers().size() < proj.getNumMembers()) {

                    User userOwner = userDao.getUserById(userId);
                    List<User> managerList = proj.getManagerList();
                    for (User manager : managerList) {
                        String notif = notificationBean.proposeInviteMemeber(userOwner, manager, proj);
                    }

                    return "200";
                } else {
                    return "405"; // se o nº o projeto já tiver o nº máximo de users
                }
            } else {
                return "406"; // existem outros convites ou propostas em aberto para o projeto em questão.
            }
        } else {
            return "407"; //o User é membro de outro projeto
        }
    }

    public boolean checkOtherInvites_and_Proposals(Project proj, int userId) {
        String invite = "Invitation to Project n." + proj.getId();
        String propose = "New member application to Project n." + proj.getId();
        List<Notifications> notifs = notificationDao.findAll();

        for (Notifications n : notifs) {
            if (!n.isResponse() && (n.getTitle().equals(invite) && n.getBody().equals(propose)) && (n.getOwnerNotif().getUserId() == userId || n.getId() == userId)) {
                return true;
            }
        }
        return false;
    }

    public String responseRequestPropose(int userId, int projectId, boolean response, int newUserId) {
        List<Notifications> notificationsList = notificationDao.findAll();
        List<Notifications> filteredNotif = filterNotifications(notificationsList, newUserId, projectId);

        if (filteredNotif.size() >= 1) {
            boolean allresponsed = true;

            for (int i = 0; i < filteredNotif.size(); i++) {
                if (!filteredNotif.get(i).isResponse()) {
                    allresponsed = false;
                }
            }
            if (allresponsed) {
                return "405"; //a notificação já foi respondida por um manager
            }

            Project proj = projectDao.getProjectById(projectId);
            if (proj.getMembers().size() < proj.getNumMembers()) {
                User newUser = userDao.getUserById(newUserId);
                User ManagerUser = userDao.getUserById(userId);
                if (response) {
                    //verificar se o user não está noutro projeto
                    boolean checkOthersProjects = checkProjectsUsers(newUser);
                    if (!checkOthersProjects) {

                        List<User> memberList = new ArrayList<>(proj.getMembers());
                        memberList.add(newUser);
                        proj.setMembers(memberList);
                        User u = userDao.getUserById(newUserId);
                        u.getProjectHistory().add(proj);
                        userDao.merge(u);
                        projectDao.merge(proj);

                        Incident inc = new Incident("User " + newUser.getUserId() + " integrate the project.", proj);
                        incidentDao.persist(inc);

                        setNotif_as_responsed(filteredNotif);

                        String messageToMembers = "Hi! I'am " + newUser.getFirstName() + ", the newest project member!";
                        mewMessage(newUser.getUserId(), proj.getId(), messageToMembers);

                        logger.info("User " + newUser.getUserId() + " integrate the project " + proj.getId());

                        String notifOwnerInvite = notificationBean.responseRequestNotif(newUser.getUserId(), proj, response, ManagerUser);
                        projectDao.merge(proj);
                        if (notifOwnerInvite.equals("200")) {
                            return "200";
                        } else {
                            return "201"; //convite aceite, mas notificação ao candidato falhou
                        }
                    } else {
                        return "407";//o user faz parte de outro projeto
                    }

                } else {//responde que não
                    setNotif_as_responsed(filteredNotif);
                    String notifOwnerInvite = notificationBean.responseRequestNotif(newUser.getUserId(), proj, response, ManagerUser);
                    return "200";
                }

            } else {
                return "406"; //o projeto tem o número limite de users
            }
        }
        return "400";//outra falha
    }

    public void setNotif_as_responsed(List<Notifications> filteredNotif) {
        for (Notifications notif : filteredNotif) {
            notif.setResponse(true);
            notificationDao.merge(notif);
        }
    }

    public List<Notifications> filterNotifications(List<Notifications> list, int userIdFrom, int projectId) {
        String title = "New member application to Project n." + projectId;
        List<Notifications> newList = new ArrayList<>();
        for (Notifications n : list) {
            if (n.getTitle().equals(title) && n.getOwnerNotif().getUserId() == userIdFrom) {
                newList.add(n);
            }
        }
        return newList;
    }

    public String addNewTask(TaskDto taskdto) {
        int projId = taskdto.getProjectId();
        System.out.println("+++++++++++++++++++   1    ++++++++++++++++++++");
        // String deadline = taskdto.getDeadline();
        String startTime = taskdto.getStartTime();
        System.out.println(startTime);//2023-07-04
        long duration = taskdto.getDuration();
        System.out.println("+++++++++++++++++++   2    ++++++++++++++++++++");

        String projectAbelToEdit = checkState_and_contestsProjetct(projId, startTime, duration);
        System.out.println(projectAbelToEdit);
        System.out.println("+++++++++++++++++++   3    ++++++++++++++++++++");

        if (projectAbelToEdit.equals("200")) {

            try {

                String title = taskdto.getTitle();
                String details = taskdto.getDetails();
                int userId = taskdto.getUserId_responsible();

                if (title != null && details != null && startTime != null && userId != 0 && projId != 0 && duration != 0) {
                    System.out.println("+++++++++++++++++++   4    ++++++++++++++++++++");

                    Task taskEntity = createEntity_Task(taskdto);
                    System.out.println(taskEntity.getTitle());
                    if (taskEntity != null) {
                        //VALIDAR SE OS PRAZOS DA TAREFA QUE ESTÁ A SER CRIADA COINCIDEM COM UMA PRECEDENTE! -> coloquei aqui para ter um código de retorno personalizado
                        boolean checkPreceedents = checkPreceedList(taskEntity);
                        System.out.println(checkPreceedents);
                        System.out.println("+++++++++++++++++++   5    ++++++++++++++++++++");

                        if (!checkPreceedents) {
                            return "410";// existem tarefas precedentes que acabam depois da data da nova tarefa
                        }

                        Project proj = projectDao.getProjectById(projId);
                        taskDao.persist(taskEntity);

                        List<Task> projList = proj.getTaskList();
                        projList.size();
                        System.out.println(projList.size());
                        projList.add(taskEntity);
                        System.out.println(projList.size());

                        //proj.setTaskList(projList);
                        projectDao.merge(proj);
                        System.out.println("+++++++++++++++++++   resp: 200    ++++++++++++++++++++");

                        return "200";
                    } else {
                        return "406";//não foi possivel obter a taskEntity
                        //Causas possiveis: - o user responsável, não é membro do projeto
                        //- o startTime é anterior à data do atual
                    }
                }
                System.out.println("Erro: há informação da tarefa nula.");
                logger.error("There are mandatory info nul ");

                return "405";
            } catch (NullPointerException e) {
                logger.error("addTask error. There are mandatory info null " + e);

                System.out.println("NullPointerException: existe informacao obrigatoria enviada como null");
                return "400";
            }
        } else {
            return projectAbelToEdit;
        }

    }

    public boolean checkPreceedList(Task taskEntity) {
        try {
            System.out.println("XXXXXXXXXXXXXXXXXXXXSSSSSSSSSSSSS");
            if (!taskEntity.getPreceedList().isEmpty()) {
                List<Task> preceedList = taskEntity.getPreceedList();
                LocalDateTime newTaskStart = taskEntity.getStartTime();
                System.out.println(newTaskStart);
                for (Task t : preceedList) {
                    LocalDateTime preceedEnd = t.getStartTime().plusDays(t.getDuration());
                    System.out.println(preceedEnd);
                    System.out.println(!newTaskStart.isBefore(preceedEnd));
                    if (newTaskStart.isBefore(preceedEnd)) {
                        return false;
                    }
                }
            }
        } catch (Exception e) {
            logger.error(e);
        }
        return true;
    }

    public Task createEntity_Task(TaskDto newTask) {

        String title = newTask.getTitle();
        String details = newTask.getDetails();
        System.out.println(title);
        System.out.println(details);


        LocalDateTime statTime = null;
        if (newTask.getStartTime() != null) {
            LocalDate date = LocalDate.parse(newTask.getStartTime(), DateTimeFormatter.ISO_LOCAL_DATE);
            //String startTimeFormated = formatTime2(newTask.getStartTime());
            LocalDateTime timeNow = LocalDateTime.now();
            statTime = date.atTime(LocalTime.now()).plusNanos(1L).withHour(0).withMinute(0).withSecond(0);
            System.out.println("  startTime  -" + statTime);
            if (!statTime.isAfter(timeNow)) {
                return null;
            }
        }
        long duration = newTask.getDuration();
        System.out.println("duration -" + duration);

        State state = stateDao.findStatebyId(12);//Planned
        System.out.println("state -" + state.getState());

        Project proj = null;
        if (newTask.getProjectId() != 0) {
            proj = projectDao.getProjectById(newTask.getProjectId());
            System.out.println("proj name -" + proj.getName());
        }
        System.out.println(newTask.getUserId_responsible());
        User u = null;
        if (newTask.getUserId_responsible() != 0) {
            u = userDao.getUserById(newTask.getUserId_responsible());
            System.out.println(u.getFirstName());

            boolean member = check_user_isMember(u, proj);
            if (!member) {
                return null;
            }
        }
//-**********************************
        Set<String> executorsList = new HashSet<>();
        if (newTask.getExecutorList() != null) {
            if (!newTask.getExecutorList().isEmpty()) {
                //listar os participantes da tarefa - podem ser membros do projeto ou não
                Set<String> recived_executorsList = new HashSet<>(newTask.getExecutorList());
                for (String exct : recived_executorsList) {
                    if (exct.contains("userId#")) {//userId#3
                        int id = Integer.parseInt((exct.substring(7)));
                        User u_executor = userDao.getUserById(id);
                        String executor = id + "#" + u_executor.getFirstName() + " " + u_executor.getLastName(); //3#Joana Oliveira
                        executorsList.add(executor);
                    } else {
                        executorsList.add(exct);
                    }
                }
            }
        }
//-**********************************

        List<Task> preceedList = null;
        if (!newTask.getPreceedTaskList_id().isEmpty()) {
            preceedList = setPreceedList(newTask.getPreceedTaskList_id());
            System.out.println("preceedList");
            System.out.println(newTask.getPreceedTaskList_id().size());
        }
        System.out.println("task " + newTask.getTitle());
        logger.info("Task " + newTask.getTitle() + " is created successfuly. ");
        Task task = new Task(title, details, state, statTime, duration, preceedList, u, executorsList, proj);

        return task;
    }

    public boolean check_user_isMember(User u, Project proj) {
        for (User projMember : proj.getMembers()) {
            if (projMember.getUserId() == u.getUserId()) {
                return true;
            }
        }
        return false;
    }

    public String checkState_and_contestsProjetct(int projectId, String startTime, long duration) {
        Project project = null;
        try {
            project = projectDao.getProjectById(projectId);
        } catch (NullPointerException e) {
            logger.error(e);
            return "409";//projeto não encontrado
        }
        //String startTimeFormated = formatTime2(newTask.getStartTime());
        LocalDate date = LocalDate.parse(startTime, DateTimeFormatter.ISO_LOCAL_DATE);
        LocalDateTime statTime = date.atStartOfDay();

        // String startTimeFormated = formatTime2(startTime);
        LocalDateTime deadline_localDateTime = statTime.plusDays(duration);


        if (project.getState().getState().equals("Cancelled") || project.getState().getState().equals("Finished") || project.getState().getState().equals("Refused for Contest")) {
            return "407"; // não pode editar o projeto
        } else {
            Contest c = contestBean.checkProjectOnContest(project);
            if (c != null) {
                boolean datesOk = checkDates(c, deadline_localDateTime);
                if (datesOk) {
                    return "200";
                } else {
                    return "408"; //deadline igual ou posterior à data final do concurso
                }
            }
            //Todo: quando um projeto se candidata a um concurso tem de se verificar se as datas das tarefas cabem nas datas do concurso
            return "200";//não está num concurso, pode criar a tarefa
        }

    }

    public String editTask(int projectId, int taskId, TaskDto taskdto) {
        Project project = null;
        try {
            project = projectDao.getProjectById(projectId);
        } catch (NullPointerException e) {
            logger.error(e);
            return "409";//projeto não encontrado
        }
        //  Task task = taskDao.getTaskById(taskId);
        if (project.getState().getState().equals("Cancelled") || project.getState().getState().equals("Finished") || project.getState().getState().equals("Refused for Contest")) {
            return "407"; // não pode editar o projeto
        }


        Project proj = projectDao.getProjectById(projectId);

        String edit = editTaskInfo(taskId, taskdto, proj);

        if (!edit.equals("200")) {
            return edit;
        }
        return "200";
    }


    public String editTaskInfo(int taskId, TaskDto taskdto, Project proj) {
        Task task = taskDao.getTaskById(taskId);

        String newTitle = taskdto.getTitle();
        //  System.out.println("novo titulo " + newTitle);
        int newUserId = taskdto.getUserId_responsible();
        // System.out.println("novo responsavel " + newUserId);
        long newDuration = taskdto.getDuration();
         System.out.println("nova duracao " + newDuration);
        String newStartTime = taskdto.getStartTime();
          System.out.println("newStart " + newStartTime);
        String newDetails = taskdto.getDetails();
        //  System.out.println("new details " + newDetails);


        Set<String> recived_executorsList = new HashSet<>(taskdto.getExecutorList());
        Set<String> newExecutorsList = new HashSet<>();
        for (String exct : recived_executorsList) {
            if (exct.contains("userId#")) {//userId#3
                int id = Integer.parseInt((exct.substring(7)));
                User u_executor = userDao.getUserById(id);
                String executor = id + "#" + u_executor.getFirstName() + " " + u_executor.getLastName(); //3#Joana Oliveira
                newExecutorsList.add(executor);
            } else {
                newExecutorsList.add(exct);
            }
        }


        Set<Integer> newPreceedList = taskdto.getPreceedTaskList_id();
        String newState = taskdto.getState();


        try {
            if (newTitle != null) {
                task.setTitle(newTitle);
            }
            if (newUserId != 0) {
                User u = userDao.getUserById(newUserId);
                task.setTaskResponsible(u);
            }
            LocalDateTime startTime = null;
            //-----------------------mudanças no startTime------------------------------------------------
            if (newStartTime != null && !newStartTime.equals(task.getStartTime().format(dateFormatter3))) { //valida se a edição é relativa ao startTime
                //  String startTimeFormated = formatTime2(newStartTime);
                LocalDate date = LocalDate.parse(newStartTime, DateTimeFormatter.ISO_LOCAL_DATE);
                LocalDateTime timeNow = LocalDateTime.now();
                startTime = date.atTime(LocalTime.now()).plusNanos(1L);


                if (startTime.isBefore(timeNow)) {
                    return "408";
                }

                System.out.println("*****************    3  *********************");
                System.out.println("task.getStartTime() " + task.getStartTime().withHour(0).withMinute(0).withSecond(0).withNano(0));
                System.out.println("startTime " + startTime.withHour(0).withMinute(0).withSecond(0).withNano(0));

                double dif_ = Duration.between(task.getStartTime().withHour(0).withMinute(0).withSecond(0).withNano(0), startTime.withHour(0).withMinute(0).withSecond(0).withNano(0)).toDays();
                task.setStartTime(startTime.withHour(0).withMinute(0).withSecond(0).withNano(0));
                System.out.println("DIF   = " + dif_);
                long dif_x = (long) dif_;//cnverter double para long
                // System.out.println(dif_x);
                String val = "";
                String avaliar_Preced_Subseq = "";

                if (dif_ > 0) {//adia a data inicial
                    val = validatePrecedences(proj, task, dif_x);
                    //avaliar_Preced_Subseq = ver_sucedentes(proj, task, dif_x);


                } else {// atrasa data inicial
                    val = validateSucedences(proj, task, dif_x);
                }
                System.out.println(val);
                System.out.println("*****************    4  *********************");

                if (!val.equals("200")) {
                    return val;//a alteração na tarefa produz a ultrapassagem da data final do concurso
                }
            }

            //-----------------------mudanças na duration------------------------------------------------
            if (newDuration != 0 && newDuration != task.getDuration()) { //valida se a edição é relativa à duração
                long dif_duration = newDuration - task.getDuration();
                task.setDuration(newDuration);
                System.out.println("nova Duracao ->" + newDuration);
                String val = validatePrecedences(proj, task, dif_duration);
                System.out.println("val " + val);
                if (!val.equals("200")) {
                    return val;//a alteração na tarefa produz a ultrapassagem da data final do concurso
                }
            }
            //----------------------------------------------------------------------------------------


            System.out.println("*****************    5  *********************");

            if (newDetails != null) {
                task.setDetails(newDetails);
            }
            System.out.println("*****************   6  *********************");

            if (newState != null) {
                State s = stateDao.getStatebyName(newState);
                task.setState(s);
            }
            System.out.println("*****************    7  *********************");

            if (newExecutorsList != null) {
                task.setExecutorsList(newExecutorsList);
            }
            System.out.println("*****************    8  *********************");

            if (newPreceedList != null) {
                task.setPreceedList(setPreceedList(newPreceedList));
            }
            System.out.println("*****************    9  *********************");

            taskDao.merge(task);
            System.out.println("*****************    10  *********************");

            projectDao.merge(proj);
            System.out.println("sai no 200");
            return "200";
        } catch (Exception e) {
            System.out.println("sai no 400");

            return "400";
        }

    }
/*
    public String ver_sucedentes(Project proj, Task editedTask, long dif_x) {
        Contest c = null;
        if (proj.getState().getState().equals("Approved for Contest") || proj.getState().getState().equals("In Progress")) {
            c = contestBean.findProjectContest(proj.getId(), proj.getState().getState());
        }

        List<Task> lista_sucedentes = obterTodas_as_sucedentes(proj, editedTask);

        for (Task t : lista_sucedentes) {
            boolean conflitos_datas = overlappingDates_foward(editedTask, t);
            if (conflitos_datas) {
                LocalDateTime newStart = t.getStartTime().plusDays(dif_x);
                if (c != null) {
                    boolean check_ContestDates = checkCOntestDates(c, newStart, t);
                    if (check_ContestDates) {
                        return "400";//estoira a data final do concurso
                    }
                }
                t.setStartTime(newStart.withHour(0).withMinute(0).withSecond(0).withNano(0));
                ver_sucedentes(proj, editedTask, dif_x);
            }
            taskDao.merge(t);
        }

        return "200";

    }

    public boolean checkCOntestDates(Contest c, LocalDateTime startTime, Task t) {
        LocalDateTime finishTask = (startTime.plusDays(t.getDuration()));
        if (finishTask.isAfter(c.getCloseTimeContest())) {
            System.out.println("estoira a data do concurso - id"+t.getId());

            return true;
        }
        return false;
    }

    public boolean overlappingDates_foward(Task editedTask, Task ts) {
        System.out.println("overlappingDates_foward-----------------");
        LocalDate endA = LocalDate.from(editedTask.getStartTime().plusDays(editedTask.getDuration()));
        LocalDate startB = LocalDate.from(ts.getStartTime());

        boolean teste = endA.isAfter(startB);
        if (teste) {
            System.out.println("conflito "+editedTask.getId()+" e "+ts.getId());
            return true;
        }


        return false;

    }

    public List<Task> obterTodas_as_sucedentes(Project proj, Task editedTask) {
//lsita de tarefas do proj
        List<Task> projList = proj.getTaskList();
        System.out.println("obterTodas_as_sucedentes---------------");
        //list resultado para pesquisar tasks subsequentes
        List<Task> lsita_resultado_sucedentes = new ArrayList<>();
        //verificar que tarefas tem a "editedTask" como precedente
        for (Task ts : projList) {
            if (ts.getId() != editedTask.getId()) {//não é necessário verificar a lista da própria
                //ver a lsita de precedencias de cada ts
                List<Task> preceed_TaskList_ts = ts.getPreceedList();
                for (Task prec : preceed_TaskList_ts) {
                    if (prec.getId() == editedTask.getId()) {
                        //adicionar a tarefa numa lista para guardar o resultado da pesquisa
                        lsita_resultado_sucedentes.add(prec);
                    }
                }
            }
        }
//!lista_resultado_sucedentes.contains(ts)
        System.out.println("2a parte-----");
        //aqui já tenho a lista de todas as tarefas que tem as "editedTask" como precedente.
        //Há que verificar todas as tarefas da lista que resultou da pesquisa anterior e ver quem são as tarefas das quais essas são precedentes
        int i = 0;
        do {
            i = 0;
            for (Task suc_task : lsita_resultado_sucedentes) {
                for (Task ts : projList) {
                    if (ts.getId() != editedTask.getId() && ts.getId() != suc_task.getId()) {//não é necessário verificar a lista da própria
                        //ver a lsita de precedencias de cada ts
                        List<Task> preceed_TaskList_ts = ts.getPreceedList();
                        for (Task prec : preceed_TaskList_ts) {
                            if (prec.getId() == suc_task.getId()) {
                                System.out.println("aquii " +i);
                                lsita_resultado_sucedentes.add(suc_task);
                                i++;
                            }
                        }
                    }
                }

            }
            System.out.println("i = "+i);
        } while (i > 0);
        System.out.println("size lsita "+lsita_resultado_sucedentes.size());
        //sem tarefas duplicadas, just in case
        Set<Task> listaComDuplicados = new HashSet<>(lsita_resultado_sucedentes);
        List<Task> listaLimpa = new ArrayList<>(listaComDuplicados);

        System.out.println("lsita de sucedentes------------");
        for(Task x:listaLimpa){
            System.out.println(x.getId() +"  "+x.getTitle());
        }
        System.out.println("-----------------");
        return listaLimpa;
    }*/

    public String validatePrecedences(Project proj, Task task, long dif_duration) {
        System.out.println("Avaliar Precedencias *****");
        //  LocalDateTime finishTime = startTime.plusDays(duration);
        int taskId = task.getId();
        // long dif_duration = duration - task.getDuration();

        List<Task> taskList = proj.getTaskList();//lista de tarefas do projeto

        List<Task> todas_as_prec = new ArrayList<>();

        List<Task> lista_PRECED = preceedTasks_List(taskList, taskId); // lista de precedencias da tarefa em questão
        todas_as_prec.addAll(lista_PRECED);
        List<Task> subList = new ArrayList<>();
        int i = 0;
        do {
            System.out.println("aqui*******++++++ tamanho da lsita de prec- " + subList.size());
            subList.clear();
            if (i < lista_PRECED.size()) {
                subList = preceedTasks_List(taskList, lista_PRECED.get(i).getId());
            }
            todas_as_prec.addAll(subList);
            i++;
        } while (subList.size() != 0);
        /*
          System.out.println("aqui*******++++++ tamanho da lsita de prec- "+lista_PRECED.size());
        if(lista_PRECED.size()!=0) {
            for(Task t: lista_PRECED){
            List<Task> subList = preceedTasks_List(list_To_analize, t.getId());
            todas_as_prec.addAll(subList);
        }}
         */


        System.out.println("tamanho da lista de precedencias da tarefa a alterar = " + lista_PRECED.size());

        Set<Task> listaComDuplicados = new HashSet<>(todas_as_prec);
        List<Task> listaLimpa = new ArrayList<>(listaComDuplicados);
        //ordenar a lista por data de inicio
        listaLimpa.sort(Comparator.comparing(Task::getStartTime));
        System.out.println("taamanho da lista de precedencias da tarefa a alterar_ORDENADA = " + lista_PRECED.size());

        List<Task> changeList_Tasks = new ArrayList<>();
        changeList_Tasks.add(task);

        System.out.println("--------------------");
        System.out.println(task.getStartTime());
        System.out.println(task.getDuration());
        System.out.println("--------------------");

        do {
            changeList_Tasks = changeTasks(listaLimpa, dif_duration, proj, changeList_Tasks, true);
            System.out.println("resultado changeLsit_Task  ->" + changeList_Tasks);
            if (changeList_Tasks == null) {
                return "406";//a alteração na tarefa produz a ultrapassagem da data final do concurso
            }
        } while (changeList_Tasks.size() != 0);

        for (Task t : listaLimpa) {//para persistir as alterações. Não pode estar no método acima porque há a possibildiade de serem persistidas alterações e entretanto surgir uma tarefa que estoira a data limite do concurso
            taskDao.merge(t);
            // projectDao.merge(proj);
        }
        return "200";
    }

    public String validateSucedences(Project proj, Task task, long dif_duration) {
        System.out.println("Avaliar sucedencias");
        int taskId = task.getId();

        // List<Task> taskList = proj.getTaskList();
        List<Task> lista_PRECED = succeedTasks_List(task);
        Set<Task> listaComDuplicados = new HashSet<>(lista_PRECED);
        List<Task> listaLimpa = new ArrayList<>(listaComDuplicados);

        //------------------------------------


        for (Task tp : listaLimpa) {
            LocalDateTime end_Tp = tp.getStartTime().plusDays(tp.getDuration() - 1);
            if (task.getStartTime().isBefore(end_Tp)) {
                return "410";
            }
        }


        //------------------------------------


        //ordenar a lista por data de inicio, da mais recente para a menos
        listaLimpa.sort(Comparator.comparing(Task::getStartTime).reversed());

        System.out.println("+++YYYY++++");
        List<Task> changeList_Tasks = new ArrayList<>();
        changeList_Tasks.add(task);

        do {
            changeList_Tasks = changeTasks(listaLimpa, dif_duration, proj, changeList_Tasks, false);
            if (changeList_Tasks == null) {
                return "406";//a alteração na tarefa produz a ultrapassagem da data final do concurso ou de uma data anterior à data atual do sistema
            }
        } while (changeList_Tasks.size() != 0);

        for (Task t : listaLimpa) {//para persistir as alterações. Não pode estar no método acima porque há a possibildiade de serem persistidas alterações e entretanto surgir uma tarefa que estoira a data limite do concurso
            taskDao.merge(t);
            // projectDao.merge(proj);
        }
        return "200";
    }

    public List<Task> changeTasks(List<Task> listaLimpa, long dif_duration, Project proj, List<Task> changeList_Tasks, boolean upDownDate) { //upDownDate-true se a data estiver a ser adiada, false se antecipada
        System.out.println("metodo changeTasks  **************************");
        System.out.println(changeList_Tasks.size());

        for (Task taskChanged : changeList_Tasks) {//na primeira volta esta lista só tem um elemento -> a tarefa editada
            System.out.println("analisar task " + taskChanged.getId());
            System.out.println("tamanho da lista limpa (lista de precedencias ordenada)  -> " + listaLimpa.size());

            for (Task t : listaLimpa) {
                System.out.println("xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx");
                System.out.println(t.getId());
                System.out.println(taskChanged.getId());

                System.out.println(t.getId() != taskChanged.getId());
                if (t.getId() != taskChanged.getId()) {

                    boolean overlapping = checkOverlappingDates(taskChanged, t, upDownDate); //verificar cruzamento de datas

                    //todo: validar se as datas das tarefas alteradas e das subsequentes se cruzam
                    System.out.println("overlapping task " + taskChanged.getId() + " e task " + t.getId() + " " + overlapping);
                    System.out.println("task a alterar: " + t.getId());

                    if (overlapping) {
                        System.out.println("DIF  -  " + dif_duration);

                        if (!t.getState().getState().equals("Finished")) {//se o estado NÃO for Finished
                            LocalDateTime newStart = t.getStartTime().plusDays(dif_duration);
                            t.setStartTime(newStart.withHour(0).withMinute(0).withSecond(0).withNano(0));
                            System.out.println("Tarefa alterada " + t.getId() + " " + newStart);
                            changeList_Tasks.add(t);

                            if (proj.getState().getState().equals("Approved for Contest") || proj.getState().getState().equals("In Progress")) {
                                Contest c = contestBean.findProjectContest(proj.getId(), proj.getState().getState());
                                LocalDateTime newFinish = newStart.plusDays(t.getDuration());

                                System.out.println("new Finish --> " + newFinish);
                                System.out.println(c.getCloseTimeContest());
                                if (!newFinish.isBefore(c.getCloseTimeContest())) {
                                    return null;//a alteração na tarefa produz a ultrapassagem da data final do concurso
                                }
                                if (newStart.isBefore((LocalDateTime.now()))) {
                                    return null;//a alteração na tarefa produz a uma data anterior à data do sistema
                                }
                            }
                        }
                    }
                }
            }
            //Se a lista de tarefas precedentes(lsita limpa) for vazia, analisa-se somente a tarefa a alterar
            if (listaLimpa.size() == 0) {
                if (proj.getState().getState().equals("Approved for Contest") || proj.getState().getState().equals("In Progress")) {
                    Contest c = contestBean.findProjectContest(proj.getId(), proj.getState().getState());

                    System.out.println("duracao da task--> " + changeList_Tasks.get(0).getDuration());
                    System.out.println("dif_duration " + dif_duration);

                    System.out.println("close Time COntest --> " + c.getCloseTimeContest());

                    LocalDateTime startTime=changeList_Tasks.get(0).getStartTime();
                    LocalDateTime endTime=startTime.plusDays(changeList_Tasks.get(0).getDuration());
                    if (endTime.isAfter(c.getCloseTimeContest().withHour(0).withMinute(0).withSecond(0).withNano(0)) || endTime.isEqual(c.getCloseTimeContest().withHour(0).withMinute(0).withSecond(0).withNano(0))) {
                        System.out.println("!newFinish.isBefore");
                        return null;//a alteração na tarefa produz a ultrapassagem da data final do concurso
                    }
                    if (startTime.isBefore((LocalDateTime.now()))) {
                        System.out.println("!newStart.isAfter");
                        return null;//a alteração na tarefa produz a uma data anterior à data do sistema
                    }

                }
            }


            System.out.println("Saiu aqui ***************");
            changeList_Tasks.remove(taskChanged);
            return changeList_Tasks;
        }
        System.out.println("sai null");
        return null;
    }

    public boolean checkOverlappingDates(Task task_A, Task task_subseq, boolean upDowDate) {
// para avaliar se é necessário mexer na tarefa B(subsequente)
        //true se for necessário, false se não for necessário
        LocalDateTime start_TA = task_A.getStartTime().withHour(0).withMinute(0).withSecond(0).withNano(0);
        LocalDateTime finish_TA = task_A.getStartTime().plusDays(task_A.getDuration()).withHour(0).withMinute(0).withSecond(0).withNano(0);
        System.out.println("start A -id " + task_A.getId() + " " + start_TA);
        System.out.println("finishA " + finish_TA);

        LocalDateTime start_TB = task_subseq.getStartTime().withHour(0).withMinute(0).withSecond(0).withNano(0);
        LocalDateTime finish_TB = task_subseq.getStartTime().plusDays(task_subseq.getDuration()).withHour(0).withMinute(0).withSecond(0).withNano(0);

        System.out.println("start B-id " + task_subseq.getId() + " " + start_TB);
        System.out.println("finishB " + finish_TB);

        boolean finishA_after_startB = finish_TA.isAfter(start_TB);
        boolean startA_after_startB = start_TA.isAfter(start_TB);
        System.out.println("startA_after_startB " + startA_after_startB);

        System.out.println(task_subseq.getId());
        System.out.println("finishA_after_startB " + finishA_after_startB);
//não basta ver se as datas se cruzam. Há que ver se há relação entre as tarefas
        if (finishA_after_startB) {
           /* if (upDowDate) {
                System.out.println("finishA_after_startB - upDown Date adiar");
                return true;
            }*/
            for (Task t : task_subseq.getPreceedList()) {
                if (t.getId() == task_A.getId()) { //a tarefa A é subsequente de B?
                    return true;
                }
            }
        }
        if (startA_after_startB) {
          /*  if (upDowDate) {
                System.out.println("startA_after_startB - upDown Date adiar");
                return true;
            }*/
            for (Task t : task_subseq.getPreceedList()) {
                if (t.getId() == task_A.getId()) {  //a tarefa A é subsequente de B?
                    return true;
                }
            }
        }
        return false; //se false não é necessário mexer na task B
    }

    /**
     * @param list_To_analize lista de tarefas do proejto
     * @param taskId
     * @return
     */
    public List<Task> preceedTasks_List(List<Task> list_To_analize, int taskId) {
        List<Task> lista_PRECED = new ArrayList<>();
//pretendo saber se a tarefa editada é precedente de alguma outra para a frente, assim como se as seguintes tb tem outras precedentes
        int c = 0;
        for (Task t : list_To_analize) {
            if (t.getId() != taskId) {//não é necessário ver a própria tarefa
                List<Task> preceedList = t.getPreceedList();

                for (Task task_preceed : preceedList) {//verificar a lista de precedencias de todas as tarefas
                    if (task_preceed.getId() == taskId) {//verificar se a tarefa alterada precede a tarefa analisada
                        lista_PRECED.add(t);//a tarefa t tem como precedente a tarefa alterada
                        c++;
                    }
                }
            }
        }

        return lista_PRECED;
    }

    public List<Task> succeedTasks_List(Task task) {
        List<Task> lista_PRECED = new ArrayList<>();
        List<Task> precedTaskList = task.getPreceedList();

        for (Task t : precedTaskList) {//verificar a lista de precedencias de cada tarefas precedente de Task
            List<Task> preceedList = t.getPreceedList();
            lista_PRECED.add(t);//ver as precedencias de t
            succeedTasks_List(t);
            // lista_PRECED.addAll(subList);
        }
        return lista_PRECED;
    }

    public String deleteTask(int projectId, int taskId) {
        Project proj = projectDao.getProjectById(projectId);
        if (proj.getState().getState().equals("Cancelled")) {
            return "407";//o projeto está cancelado, não podem ser apagadas tarefas
        }
        List<Task> taskList = proj.getTaskList();
        Task deleteTask = taskDao.getTaskById(taskId);
        if (taskId > 10000) {
            Contest proj_onContest = contestBean.checkProjectOnContest(proj);//verificar se o proj faz parte de um concurso ativo
            if (proj_onContest != null) {
                return "405";// a task é uma task final. Não pode ser apagada
            }
        }
        for (Task t : taskList) {
            for (Task preceedTasks : t.getPreceedList()) {
                if (preceedTasks.getId() == taskId) {
                    return "406"; // a tarefa selecionada precede outra(s). não pode ser apagada sem resolver os conflitos
                }
            }
        }
        try {
            proj.removeTaskFromProject(deleteTask);

            projectDao.merge(proj);

            taskDao.remove(deleteTask);
            //  projectDao.merge(proj);
            logger.info("The task " + taskId + " was deleted.");
            return "200";
        } catch (Exception e) {
            logger.error(e);
        }
        return "400";
    }


    public List<TaskDto> preceedTaskList(int taskId, int projectId) {//obter a lista de tarefas da qual a taskId é precedente
        Project proj = projectDao.getProjectById(projectId);
        List<Task> taskList = proj.getTaskList();

        Set<TaskDto> setList = new HashSet<>();
        for (Task t : taskList) {
            for (Task preceedTasks : t.getPreceedList()) {
                if (preceedTasks.getId() == taskId) {
                    TaskDto task = new TaskDto();
                    task.setTaskId(t.getId());
                    task.setTitle(t.getTitle());

                    // Verifica se a tarefa já existe na lista
                    boolean taskExists = false;
                    for (TaskDto existingTask : setList) {
                        if (existingTask.getTaskId() == task.getTaskId()) {
                            taskExists = true;
                            break;
                        }
                    }

                    // Adiciona a tarefa à lista somente se ainda não existir
                    if (!taskExists) {
                        setList.add(task);
                    }
                }
            }
        }
        return new ArrayList<>(setList);
    }

    public String formatTime(String time) {

        String t = time.replace("T", " ").replace("-", "/");
        return t;

    }

    public String formatTime2(String time) {

        String t = time.replace("-", "/");
        return t;

    }

    public List<Task> setPreceedList(Set<Integer> preceedListDto) {
        List<Task> taskList = new ArrayList<>();
        for (Integer id : preceedListDto) {
            try {
                Task t = taskDao.getTaskById(id);
                taskList.add(t);
            } catch (Exception e) {
                logger.info(e);
            }
        }
        return taskList;
    }

    public Set<Integer> getPreceedListDto(List<Task> preceedList) {
        Set<Integer> taskList = new HashSet<>();
        for (Task t : preceedList) {
            taskList.add(t.getId());
        }
        return taskList;
    }

    public boolean checkDates(Contest c, LocalDateTime deadline) {
        LocalDateTime finalContest = c.getCloseTimeContest();
        LocalDateTime timeNow = LocalDateTime.now();

        System.out.println(deadline.isBefore(finalContest));
        System.out.println(deadline.isAfter(timeNow));
        System.out.println(deadline);
        System.out.println(timeNow);

        if (deadline.isBefore(finalContest) && deadline.isAfter(timeNow)) {
            return true;
        }
        return false;
    }

    public String authenticateTaskResponsable(int taskId, int userId) {
        Task task = taskDao.getTaskById(taskId);
        int responsableID = task.getTaskResponsible().getUserId();

        if (responsableID == userId) {
            return "200";
        }
        return "404";
    }

    public String authenticateProjectMember(int projectId, int userId) {
        Project proj = projectDao.getProjectById(projectId);
        List<User> projectMembers = proj.getMembers();
        for (User u : projectMembers) {
            if (u.getUserId() == userId) {
                return "200";
            }
        }
        return "404";
    }

    public String changeTaskStatus(int projectId, int taskId, int state) {
        //state: 1 - Planned; 2- In Progress; 3 - Finished
        Project proj = projectDao.getProjectById(projectId);

        if (proj.getState().getState().equals("In Progress")) {
            Task task = taskDao.getTaskById(taskId);
            State actualState = task.getState();
            Contest contest = null;
            try {
                contest = contestBean.findProjectContest(projectId, "In Progress");
            } catch (Exception e) {
                logger.info("Contest is null");
            }
            if (contest == null) {
                return "409"; //concurso não encontrado
            }
            switch (state) {
                case 1:
                    if (actualState.getState().equals("Finished")) {
                        return "408"; //a tarefa já foi concluida, este estado não pode ser revertido
                    }
                    State planned = stateDao.getStatebyName("Planned");
                    task.setState(planned);
                    break;
                case 2:
                    if (actualState.getState().equals("Finished")) {
                        return "408"; //a tarefa já foi concluida, este estado não pode ser revertido
                    }
                    //ver se tarefas precedentes estão completas
                    List<Task> preceedTasks = task.getPreceedList();
                    for (Task t : preceedTasks) {
                        if (!t.getState().getState().equals("Finished")) {
                            return "407";//existem tarefas precedentes que não estão concluidas
                        }
                    }
                    boolean check_Duration = checkTimeDuration(contest, task.getDuration());
                    if (check_Duration) {
                        task.setStartTime(LocalDateTime.now().withHour(0).withMinute(0).withSecond(0).withNano(0));
                        State inProg = stateDao.getStatebyName("In Progress");
                        task.setState(inProg);
                    } else {
                        return "410";//iniciar a tarefa agora com a duração rpevista irá ultrapassar a data final do concurso. edite a duração antes de iniciar a tarefa
                    }
                    break;
                case 3:
                    if (actualState.getState().equals("Finished")) {
                        return "408"; //a tarefa já foi concluida, este estado não pode ser revertido
                    }
                    //ver se tarefas precedentes estão completas
                    List<Task> preceedTasks_ = task.getPreceedList();
                    for (Task t : preceedTasks_) {
                        if (!t.getState().getState().equals("Finished")) {
                            return "407";//existem tarefas precedentes que não estão concluidas
                        }
                    }
                    task.setDeadline(LocalDateTime.now());
                    State finished = stateDao.getStatebyName("Finished");
                    task.setState(finished);
                    break;
                default:
                    return "406";//o estado indicado não existe
            }
            taskDao.merge(task);
            return "200";
        } else {
            return "405";//o projeto não se encontra no estado In Progress. A tarefa não pode ser alterada
        }
    }

    public boolean checkTimeDuration(Contest contest, long duration) {
        LocalDateTime now = LocalDateTime.now();
        LocalDateTime endTime = now.plusDays(duration);
        if (endTime.isBefore(contest.getCloseTimeContest())) {
            return true;
        }
        return false;
    }

    public List<TaskDto> getProjectTasks(int projectId, int taskId) {
        Project proj = projectDao.getProjectById(projectId);
        List<TaskDto> result = new ArrayList<>();
        try {
            if (taskId == 0) {
                List<Task> projTaskList = proj.getTaskList();
                List<Task> taskList = new ArrayList<>(projTaskList);
                Collections.sort(taskList, Comparator.comparing(Task::getStartTime));
                Set<Task> sortedTaskSet = new LinkedHashSet<>(taskList);

                int i = 1;
                if (projTaskList.size() > 0) {
                    for (Task t : sortedTaskSet) {
                        result.add(convertTask_toDto(t, projectId, i));
                        i++;
                    }
                }
            } else {
                Task t = taskDao.getTaskById(taskId);
                result.add(convertTask_toDto(t, projectId, 0));
            }
        } catch (Exception e) {
            logger.error(e);
        }

        return result;
    }

    public TaskDto convertTask_toDto(Task task, int projectId, int counter) {
        TaskDto taskDto = new TaskDto();

        taskDto.setTaskId(task.getId());
        taskDto.setTitle(task.getTitle());
        taskDto.setDetails(task.getDetails());
        //taskDto.setProjectId(task.getProject().getId());
        taskDto.setProjectId(projectId);

        taskDto.setUserId_responsible(task.getTaskResponsible().getUserId());
        taskDto.setUserName(task.getTaskResponsible().getFirstName() + " " + task.getTaskResponsible().getLastName());
        taskDto.setStartTime(task.getStartTime().format(dateFormatter3));
        taskDto.setDuration(task.getDuration());
        taskDto.setState(task.getState().getState());
        taskDto.setExecutorList(task.getExecutorsList());
        taskDto.setPreceedTaskList_id(getPreceedListDto(task.getPreceedList()));
        taskDto.setManagerIds(obtainManagersIds(task.getProject().getManagerList()));


        taskDto.setOrder(counter);
        return taskDto;
    }

    public List<Skill> getProjectSkills(int projectId) {
        Project proj = projectDao.getProjectById(projectId);
        return proj.getSkillsList();
    }

    public List<Integer> obtainManagersIds(List<User> managerList) {
        List<Integer> list = new ArrayList<>();
        for (User m : managerList) {
            list.add(m.getUserId());
        }
        return list;
    }

    public boolean checkUserOnProj(User user, Project proj) {
        List<User> membersList = proj.getMembers();

        for (User u : membersList) {
            if (u.getUserId() == user.getUserId()) {
                return true;
            }
        }
        return false;
    }

    public String cloneProject(int projectId, int userId) {
        User manager = userDao.getUserById(userId);

        boolean checkOthersProjects = checkProjectsUsers(manager);

        if (!checkOthersProjects) {
            Project originalProj = projectDao.getProjectById(projectId);

            boolean checkUserOnProj = checkUserOnProj(manager, originalProj);
            if (checkUserOnProj) {
                State plan = stateDao.getStatebyName("Planning");

                Project clone = new Project();

                clone.setName(originalProj.getName());
                clone.setDescription(originalProj.getDescription());
                clone.setState(plan);
                clone.setKeyWords(originalProj.getKeyWords());
                clone.setNumMembers(originalProj.getNumMembers());

                List<User> members = new ArrayList<>();
                members.add(manager); //ao criar o projeto, este só tem um membro
                List<User> managerList = new ArrayList<>();
                managerList.add(manager); //o membro único é manager
                clone.setMembers(members);
                clone.setManagerList(managerList);

                clone.setResources(originalProj.getResources());
                clone.setWorkPlace(originalProj.getWorkPlace());
                clone.setSkillsList(originalProj.getSkillsList());
                clone.setCreationTime(LocalDateTime.now());


                int n_ofProj = projectDao.findAll().size() + 1;
                clone.getChannel().setId("ChatProj_" + n_ofProj);
                channelDao.merge(clone.getChannel());
                projectDao.persist(clone);

                //clone das tasks
                List<Task> tasksOriginal = originalProj.getTaskList();
                List<Task> clone_taskList = new ArrayList<>();
                State planned = stateDao.getStatebyName("Planned");
                for (Task t : tasksOriginal) {

                    Task clone_task = new Task(t.getTitle(), t.getDetails(), planned, t.getStartTime(), t.getDuration(), t.getPreceedList(), manager, t.getExecutorsList(), clone);

                    // clone_task.setTitle(t.getTitle());
                    //clone_task.setDetails(t.getDetails());
                    //clone_task.setStartTime(t.getStartTime());
                    // clone_task.setState(planned);


                        List<Task> lista_precedencias = new ArrayList<>();
                    for (Task t_prec_orig : t.getPreceedList()) {
                        if (clone_taskList.size() > 0) {
                            for (Task tasks_clone : clone_taskList) {
                                if (tasks_clone.getTitle().equals(t_prec_orig.getTitle())) {
                                  if(!lista_precedencias.contains(tasks_clone)) { // se a lista não contiver a task. sem esta linha adiciona a última task duplicada
                                      lista_precedencias.add(tasks_clone);
                                  }
                                }
                            }
                        }
                    }
                    clone_task.setPreceedList(lista_precedencias);

                    //lista de executores -> para limpar os executores membros do projeto anterior
                    Set<String> execut_clone=new HashSet<>();
                    Set<String> excut_list=t.getExecutorsList();
                    for(String exc:excut_list){
                        if(!exc.contains("#")){
                            excut_list.add(exc);
                        }
                    }
                     clone_task.setExecutorsList(execut_clone);



                    taskDao.persist(clone_task);
                    clone_taskList.add(clone_task);
                }
                clone.setTaskList(clone_taskList);

                projectDao.merge(clone);


                Incident newIncident = new Incident("project Cloned by userId " + userId, clone);
                incidentDao.persist(newIncident);

                manager.getProjectHistory().add(clone);

                userDao.merge(manager);

                return String.valueOf(clone.getId());//devolve o id do projeto
            } else {
                return "408";//o user não fez parte do projeto
            }
        } else {
            return "406";//user noutro projeto
        }
    }
}
