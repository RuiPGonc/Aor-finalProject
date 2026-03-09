package bean;

import dao.*;
import dto.MessagesDto;
import dto.NotificationsDto;
import entity.*;
import enumClass.EmailType;
import jakarta.ejb.EJB;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.enterprise.context.RequestScoped;
import jakarta.inject.Inject;
import jakarta.jws.soap.SOAPBinding;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import sendMail.TLSEmail;

import javax.management.Notification;
import java.io.Serializable;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.*;

@ApplicationScoped
public class NotificationBean implements Serializable {

    private static final long serialVersionUID = 1L;
    @Inject
    AppManagement appBean;
    @EJB
    UserDao userDao;
    @EJB
    SessionDao sessionDao;
    @EJB
    NotificationDao notificationDao;
    @EJB
    TimerBean timerBean;
    @EJB
    IncidentDao incidentDao;
    @EJB
    ProjectDao projectDao;
    @EJB
    StateDao stateDao;
    @EJB
    EmailNotificationDao emailNotificationDao;


    DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");

    private static final Logger logger = LogManager.getLogger(NotificationBean.class);

    public String createURL_and_sendEmail(User user, EmailType emailType) {
        EmailType typeRegis = EmailType.NEWREGISTER;
        EmailType typePassw = EmailType.NEWPASSWORD;

        // criar uma notificação na classe emailNotifications
        EmailNotification notif = new EmailNotification(emailType);
        // definição do URL com token
        String urlToken = notif.getToken();
        int urlUserId = user.getUserId();

        String urlTokenLink = "";
        if (emailType.equals(typeRegis)) {
            urlTokenLink = "http://localhost:3000/accountValidation/" + urlUserId + "&" + urlToken;
        } else if (emailType.equals(typePassw)) {
            urlTokenLink = "http://localhost:3000/newPasswordValidation/" + urlUserId + "&" + urlToken;
        }
        try {
            emailNotificationDao.persistNewEmailNotif(notif);
        } catch (Exception e) {
            logger.error("Error on creating Url and sending email " + e);
            return "500";
        }
        String sendMail = send_Mail(user, emailType, urlTokenLink);
        if (sendMail.equals("200")) {
            logger.info("Url created and email sent successfuly. ");
            return "200";
        } else {
            return "400";
        }
    }

    public String send_Mail(User user, EmailType emailType, String urlTokenLink) {
        EmailType typeRegis = EmailType.NEWREGISTER;
        EmailType typePassw = EmailType.NEWPASSWORD;

        // envio de email
        //  System.out.println("preparar envio");
        TLSEmail tlsEmail = new TLSEmail();

        if (emailType.equals(typeRegis)) {
            tlsEmail.sendRegistrationEmail(urlTokenLink, user);
        } else if (emailType.equals(typePassw)) {
            tlsEmail.sendNewPasswordEmail(urlTokenLink, user);
        }
        // System.out.println("enviado");
        logger.info("Registration email sent");

        return "200";

    }

    //Re-enviar email para validação da conta ou password
    public String reSendValidation(String email, String validationType) {
        String response = "";
        try {
            User user = userDao.getUserByEmail(email);
            EmailType emailType = EmailType.valueOf(validationType);
            response = createURL_and_sendEmail(user, emailType);
        } catch (Exception e) {
            response = "500";
        }

        return response;
    }

    public String inviteMemeber(User owner, User invited, Project proj) {

        System.out.println("//////////// ENTRA NO INVITE  (notif) ///////////////////");

        String title = "Invitation to Project n." + proj.getId();
        String body = "You were invited by " + owner.getFirstName() + " " + owner.getLastName() + " to integrate the project " + proj.getName() +
                "\n Do you wish to accept the invitation?" +
                "\n\n Note: If, at this moment, you're a member of another project and would like to accept this invitation, you must leave your that project first.";
        int user_to = invited.getUserId();
        try {
            Notifications notif = new Notifications(title, body, user_to, owner);

            System.out.println("//////////// NOTIFICATION TITLE : " + title);
            System.out.println("//////////// NOTIFICATION BODY : " + body);
            System.out.println("//////////// NOTIFICATION USER TO : " + user_to);
            System.out.println("//////////// NOTIFICATION OWNER : " + owner);


            notificationDao.persist(notif);

            System.out.println("//////////// FAZ O PERSIST DA NOTIFICAÇÃO ///////////////////");

            logger.info("User " + user_to + " was invited to project nº" + proj.getId());

            updateNotif_WS(user_to, notif);

            return "200";
        } catch (Exception e) {
            logger.error(e);
        }
        return "400";
    }

    public String cancelInviteMemeber(User owner, User invited, Project proj) {
        String title = "Canceled invitation to Project n." + proj.getId();
        String body = "Unfortunately, the invitation to integrate project " + proj.getName() + " was canceled.";
        int user_to = invited.getUserId();
        try {
            Notifications notif = new Notifications(title, body, user_to, owner);
            notificationDao.persist(notif);
            logger.info("Invitation for user " + user_to + " to integrate project nº" + proj.getId() + " was canceled.");

            updateNotif_WS(user_to, notif);

            return "200";
        } catch (Exception e) {
            logger.error(e);
        }
        return "400";
    }

    public String proposeInviteMemeber(User owner, User manager, Project proj) {
        String title = "New member application to Project n." + proj.getId();
        String body = "The user " + owner.getFirstName() + " " + owner.getLastName() + " would like to integrate your project." +
                "\n To accept or reject the application, go to the project page and manage its members.";
        int user_to = manager.getUserId();
        try {
            Notifications notif = new Notifications(title, body, user_to, owner);
            notificationDao.persist(notif);
            logger.info("User " + owner.getUserId() + " applied to integrate the project nº" + proj.getId());

            updateNotif_WS(user_to, notif);


            return "200";
        } catch (Exception e) {
            logger.error(e);
        }
        return "400";
    }

    public String notifyMembers_ProjectCancelled(List<User> projMembers, Project proj, int managerId) {
        String title = "Project n." + proj.getId() + "";
        String body = "We would like to inform you that the project n." + proj.getId() + " was cancelled." +
                "\n You can search and apply for other projects.";
        User manager = userDao.getUserById(managerId);
        for (User u : projMembers) {
            int user_to = u.getUserId();
            try {
                Notifications notif = new Notifications(title, body, user_to, manager);
                notificationDao.persist(notif);

                updateNotif_WS(user_to, notif);


            } catch (Exception e) {
                logger.error(e);
                return "400";
            }
        }
        return "200";
    }

    public String inviteResponseNotif(User user, Project proj, boolean response) {

        String title = "Invitation response on Project n."+proj.getId();
        String body;
        if (response) {
            body = "The user " + user.getFirstName() + " " + user.getLastName() + " accepted the invitation." +
                    "\n You have a new member on your project!";
        } else {
            body = "The user " + user.getFirstName() + " " + user.getLastName() + " rejected your invitation.";
        }

        try {
            List<User> managersList = proj.getManagerList();
            for (User m : managersList) {
                int userTo_id = m.getUserId();
                Notifications notificat = new Notifications(title, body, userTo_id, user);
                notificationDao.persist(notificat);

                updateNotif_WS(userTo_id, notificat);

            }
            logger.info("Invitation response: notifications to project manager's sent.");
            return "200";
        } catch (Exception e) {
            logger.error(e);
            return "400";
        }
    }

    public String responseRequestNotif(int userId, Project proj, boolean response, User userManager) {

        String title = "New integration on Project n."+proj.getId();
        String body;
        if (response) {
            body = "Congrats! Your application was accepted!" +
                    "\n You are the Project's    newest member!";
        } else {
            body = "Unfortunately your application to integrate the project " + proj.getId() + " was not accepted! " +
                    "\n We wish you the best of lucks!";
        }

        try {
            Notifications notificat = new Notifications(title, body, userId, userManager);
            notificationDao.persist(notificat);

            updateNotif_WS(userId, notificat);


            logger.info("Invitation response: Notification sent.");
            return "200";
        } catch (Exception e) {
            logger.error(e);
            return "400";
        }
    }

    public void notif_finishTimeToApply(Contest contest) {

        Map<Project, State> projectList = contest.getProjectList();
        for (Map.Entry<Project, State> entry : projectList.entrySet()) {
            Project proj = entry.getKey();
            for (User projManager : proj.getManagerList()) {
                System.out.println("************************  2   *******************************");

                notif_finishTimeToApply_ProjectManagers(projManager, contest);
                System.out.println("************************  10   *******************************");

            }
            Incident inc = new Incident("The applications for Contest n.\"+contest.getId()+\" are now closed!", proj);
            incidentDao.persist(inc);
        }

        //notif gestores de concursos
        List<User> contestManagers = appBean.getContestManagers();
        for (User manager : contestManagers) {
            System.out.println("************************  11   *******************************");

            notif_finishTimeToApply_ContestManagers(manager, contest);
        }
    }

    public void notif_2daysToCloseContest(Contest contest) {
        Map<Project, State> projectList = contest.getProjectList();
        for (Map.Entry<Project, State> entry : projectList.entrySet()) {
            Project proj = entry.getKey();
            State state = entry.getValue();

            if (state.getState().equals("Approved for Contest") || state.getState().equals("In Progress")) {
                for (User projManager : proj.getManagerList()) {
                    notif_2daysToCloseContest_ProjectManagers(projManager, contest);
                }
            }
        }

    }

    public void notif_ContestFinish(Contest contest) {
        Map<Project, State> projectList = contest.getProjectList();
        boolean finishedProjects = false;

        Set<Project> proj_manager_to_remove=new HashSet<>();

        for (Map.Entry<Project, State> entry : projectList.entrySet()) {
            Project proj = entry.getKey();
            State state = entry.getValue();
/*
     for (Map.Entry<Project, State> entry : projectList.entrySet()) {
                Project proj = entry.getKey();
                State state = entry.getValue();
                if (proj.getId() == projectId) {
                    if (state.getState().equals("Proposed for Contest")) {

 */
            for (User projManager : proj.getManagerList()) {

                switch (state.getState()) {
                    case "Approved for Contest":
                        notif_ContestFinish_ProjManager(projManager, contest);
                        Incident inc = new Incident("Contest n." + contest.getId() + " is finished!", proj);
                        incidentDao.persist(inc);

                        State cancelled = stateDao.getStatebyName("Cancelled");
                        proj.setState(cancelled);
                        proj_manager_to_remove.add(proj);
                        projectDao.merge(proj);
                        break;
                    case "In Progress":
                        notif_ContestFinish_ProjManager(projManager, contest);
                        Incident inc_ = new Incident("Contest n." + contest.getId() + " is finished!", proj);
                        incidentDao.persist(inc_);

                        State cancelled_ = stateDao.getStatebyName("Cancelled");
                        proj.setState(cancelled_);
                        proj_manager_to_remove.add(proj);
                        projectDao.merge(proj);
                        break;
                    case "Finished":
                        notif_ContestFinish_waitWinner(projManager, contest);
                        finishedProjects = true;
                        //notif gestores de concursos
                        List<User> contestManagers = appBean.getContestManagers();
                        for (User manager : contestManagers) {
                            notif_ContestFinish_Managers(manager, contest, finishedProjects);
                        }
                        break;
                    case "Proposed for Contest" :// pode dar-se o caso de o projeto ficar pendurado até ao final, sem ser selecionado ou rejeitado
                        notif_ContestFinish_ProjRefused(projManager, contest);
                        State refused = stateDao.getStatebyName("Refused for Contest");
                        proj.setState(refused);
                        proj_manager_to_remove.add(proj);
                        projectDao.merge(proj);
                        break;
                }

            }
        }


        if (!finishedProjects) { // se não existir nenhum projeto no estado concluded
            List<User> contestManagers = appBean.getContestManagers();
            for (User manager : contestManagers) {
                notif_ContestFinish_Managers(manager, contest, finishedProjects);
            }
        }
        if(proj_manager_to_remove.size()!=0){
            for(Project p: proj_manager_to_remove){
                p.getManagerList().clear();
            }
        }
    }

    public void notif_finishTimeToApply_ProjectManagers(User manager, Contest contest) {

        String title = "Applications for Contest n." + contest.getId() + " are now closed";
        String body = "We would like to inform you that applications are now closed. The jury will decide which projects will be approved";

        User ownerNotif = appBean.getSomeContestManager();

        try {
            System.out.println("************************  3 "+manager.getFirstName()+"   *******************************");

            Notifications notif = new Notifications(title, body, manager.getUserId(), ownerNotif);
            notificationDao.persist(notif);

            updateNotif_WS(manager.getUserId(), notif);
            System.out.println("************************  9   *******************************");


        } catch (Exception e) {
            logger.error(e);
        }
    }

    public void notif_finishTimeToApply_ContestManagers(User manager, Contest contest) {

        String title = "Applications for Contest n." + contest.getId() + " are now closed";
        String body = "Applications Closed! Proceed with the selection of candidates for Contest n." + contest.getId();

        User ownerNotif = appBean.getSomeContestManager();

        try {
            Notifications notif = new Notifications(title, body, manager.getUserId(), ownerNotif);
            notificationDao.persist(notif);
            System.out.println("************************  12 "+manager.getFirstName()+"   *******************************");

            updateNotif_WS(manager.getUserId(), notif);


        } catch (Exception e) {
            logger.error(e);
        }
    }

    public void notif_2daysToCloseContest_ProjectManagers(User manager, Contest contest) {

        String title = "Countdown to Contest n." + contest.getId() + " closing";
        String body = "There are only 2 days remaining to close the contest n." + contest.getId() + "\n" +
                "For the jury appreciate your project, it must be finished before contest's close time.\n" +
                "You should set the project status to \"Finished\" until " + contest.getCloseTimeContest().format(dateFormatter);

        User ownerNotif = appBean.getSomeContestManager();
        try {
            Notifications notif = new Notifications(title, body, manager.getUserId(), ownerNotif);
            notificationDao.persist(notif);

            updateNotif_WS(manager.getUserId(), notif);


        } catch (Exception e) {
            logger.error(e);
        }
    }

    public void notif_ContestFinish_ProjManager(User manager, Contest contest) {

        String title = "Contest n." + contest.getId() + " is now finished";
        String body = "Unfortunately, since you haven't finished your project on time, you'll not be evaluated." +
                "\n Thank you for your interest and participation in this Contest.";

        User ownerNotif = appBean.getSomeContestManager();
        try {
            Notifications notif = new Notifications(title, body, manager.getUserId(), ownerNotif);
            notificationDao.persist(notif);

            updateNotif_WS(manager.getUserId(), notif);


        } catch (Exception e) {
            logger.error(e);
        }
    }
    public void notif_ContestFinish_ProjRefused(User manager, Contest contest) {

        String title = "Contest n." + contest.getId() + " is now finished";
        String body = "Unfortunately, your contest wasn't chosen for contest. The newest state is \"Refused for Contest\"";

        User ownerNotif = appBean.getSomeContestManager();
        try {
            Notifications notif = new Notifications(title, body, manager.getUserId(), ownerNotif);
            notificationDao.persist(notif);

            updateNotif_WS(manager.getUserId(), notif);


        } catch (Exception e) {
            logger.error(e);
        }
    }

    public void notif_ContestFinish_waitWinner(User manager, Contest contest) {

        String title = "Contest n." + contest.getId() + " is now finished";
        String body = "Congratulations! You finished your project on time!\n Please wait for the jury evaluation.";

        User ownerNotif = appBean.getSomeContestManager();
        try {
            Notifications notif = new Notifications(title, body, manager.getUserId(), ownerNotif);
            notificationDao.persist(notif);

            updateNotif_WS(manager.getUserId(), notif);


        } catch (Exception e) {
            logger.error(e);
        }
    }

    public void notif_ContestFinish_Managers(User manager, Contest contest, boolean finishedProjects) {

        String title = "Contest n." + contest.getId() + " is now finished";
        String body = "";
        if (finishedProjects) {
            body = "Contest " + contest.getId() + " is now finished! Proceed with the selection of a winner.";
        } else {
            body = "Contest " + contest.getId() + " is now finished! There aren't any Concluded projects.\n" +
                    "The award value will be donated to some charity institution.";
        }
        User ownerNotif = appBean.getSomeContestManager();
        try {
            Notifications notif = new Notifications(title, body, manager.getUserId(), ownerNotif);
            notificationDao.persist(notif);

            updateNotif_WS(manager.getUserId(), notif);


        } catch (Exception e) {
            logger.error(e);
        }
    }

    public void notif_NextPhaseContest_Managers(Project proj, Contest contest, boolean accepted) {

        for (User manager : proj.getManagerList()) {
            notif_projectsToContest(manager, contest, accepted,proj.getId());
        }
        if (accepted) {
            Incident inc = new Incident("The project was selected for the next phase of Contest n." + contest.getId() + "!", proj);
            incidentDao.persist(inc);
        } else {
            Incident inc_ = new Incident("The project wasn't selected for the next phase of Contest n." + contest.getId() + "!", proj);
           // incidentDao.persist(inc_);
            incidentDao.persist(inc_);
        }
    }

    public void notif_projectsToContest(User manager, Contest contest, boolean accepted,int projId) {

        String title = "Next phase of Contest n." + contest.getId()+" for Project n."+projId;
        String body = "";
        if (accepted) {
            body = "Congratulations! Your project was approved for Contest " + contest.getId() + "." +
                    "\n You can set your project status to \"In Progress\" and start it.";
        } else {
            body = "Unfortunately, your project wasn't selected for the next phase." +
                    "\n Thank you for your interest and participation on this Contest.";
            ;
        }
        User ownerNotif = appBean.getSomeContestManager();
        try {
            Notifications notif = new Notifications(title, body, manager.getUserId(), ownerNotif);
            notificationDao.persist(notif);

            updateNotif_WS(manager.getUserId(), notif);


        } catch (Exception e) {
            logger.error(e);
        }
    }

    public void notif_ContestWinner(Project proj, Contest contest, boolean win) {
        for (User manager : proj.getManagerList()) {
            notif_WinnerProject_Manager(manager, contest, win);
        }
        if (win) {
            Incident inc = new Incident("This project is the winner of Contest n." + contest.getId() + "! Congratulations!", proj);
            incidentDao.persist(inc);
        } else {
            Incident inc_ = new Incident("This project wasn't the winner of Contest n." + contest.getId() + "!", proj);
            incidentDao.persist(inc_);
            incidentDao.persist(inc_);
        }
    }

    public void notif_WinnerProject_Manager(User manager, Contest contest, boolean win) {

        String title = "Results of Contest n." + contest.getId();
        String body = "";
        if (win) {
            body = "Congratulations your project was the winner of Contest n." + contest.getId() + "!!" +
                    "\n You won the double of nothing! Enjoy your award!";
        } else {
            body = "Unfortunately,your project wasn't the winner of Contest n." + contest.getId() +
                    "\n Anyway, congratulations on your work and thank you for your interest and participation.";
            ;
        }
        User ownerNotif = appBean.getSomeContestManager();
        try {
            Notifications notif = new Notifications(title, body, manager.getUserId(), ownerNotif);
            notificationDao.persist(notif);

            updateNotif_WS(manager.getUserId(), notif);


        } catch (Exception e) {
            logger.error(e);
        }
    }

    //todo notificações de chegada de mensagens

    public String notifNewMessage(int userId_To, User userFrom) {

        String title = "New message in your chatbox from user n."+userFrom.getUserId()+"!";
        String body;

            body = "You have a new message from "+userFrom.getFirstName()+" "+userFrom.getLastName()+"!";

        try {
            Notifications notificat = new Notifications(title, body, userId_To, userFrom);
            notificationDao.persist(notificat);

            updateNotif_WS(userId_To, notificat);

            logger.info("New message on chatbox. User "+userId_To);
            return "200";
        } catch (Exception e) {
            logger.error(e);
            return "400";
        }
    }
    public String notifNewMessage_Group(List<User> userList_to_send, User userFrom,Project proj) {

        String title = "New message in your Project n."+proj.getId()+" chatbox from user n."+userFrom.getUserId()+"!";
        String body;

        body = "You have a new message from "+userFrom.getFirstName()+" "+userFrom.getLastName()+" in Project \""+proj.getName()+"\" chatbox!";

        try {
            for(User u_To: userList_to_send) {
                if (u_To.getUserId() != userFrom.getUserId()) {
                    Notifications notificat = new Notifications(title, body, u_To.getUserId(), userFrom);
                    notificationDao.persist(notificat);

                    updateNotif_WS(u_To.getUserId(), notificat);
                }
            }
            logger.info("New message on Project n."+proj.getId()+" chatbox from User "+userFrom.getUserId());

            return "200";
        } catch (Exception e) {
            logger.error(e);
            return "400";
        }
    }

    public String updateNotif_WS(int userId_To, Notifications notif) {
        try {
            // System.out.println("************************  updateNotif_WS");
            System.out.println("************************  4   *******************************");

            String token_To = sessionDao.findTokenByUserId(userId_To);// token do user de destino
            NotificationsDto notifDto = convertSINGLENotification_to_Dto(notif);
            System.out.println("************************  5   *******************************");

            timerBean.notificationUpdate(notifDto, token_To);

        } catch (Exception e) {
            System.out.println("Something went wrong with WebSocket");
            logger.error("updateNotif_WS error " + e);

            return "400";
        }
        return "200";
    }

    public NotificationsDto convertSINGLENotification_to_Dto(Notifications notif) {
        NotificationsDto notif_dto = new NotificationsDto();

        notif_dto.setTitle(notif.getTitle());
        long timeInstant = (notif.getTimeMark()).atZone(ZoneOffset.UTC).toInstant().toEpochMilli();
        notif_dto.setTimeMark(String.valueOf(timeInstant));
        notif_dto.setBody(notif.getBody());
        notif_dto.setRead(notif.isRead());
        notif_dto.setResponse(notif.isResponse());
        notif_dto.setId(notif.getId());

        return notif_dto;
    }

    /*public String updateMessage_WS(int userId_To, Message msg) {
        try {
            // System.out.println("************************  updateNotif_WS");

            String token_To = sessionDao.findTokenByUserId(userId_To);// token do user de destino
            MessagesDto msgDto = convertSINGLEMessagen_to_Dto(msg);

            timerBean.messageUpdate(msgDto, token_To);

        } catch (Exception e) {
            System.out.println("Something went wrong with WebSocket");
            logger.error("updateMessage_WS error " + e);

            return "400";
        }
        return "200";
    }
*/
    public MessagesDto convertSINGLEMessagen_to_Dto(Message msg) {
        MessagesDto msgDto = new MessagesDto();

        msgDto.setPhotoUrl(msg.getOwnerMessage().getPhotoUrl());
        msgDto.setUserIdOwner(msg.getOwnerMessage().getUserId());
        msgDto.setBody(msg.getMessage());
        msgDto.setTimeMark(msg.getTimeMark().format(dateFormatter));
       // msgDto.setIdChannel(msg.getChannel().getId());
        return msgDto;
    }

    public String updateMessage_Group_WS(List<User> usersList, Message msg) {
        try {
            System.out.println("************************  updateNotif_WS");
            for (User projMember : usersList) {
                String token_To = sessionDao.findTokenByUserId(projMember.getUserId());// token do user de destino
                if (token_To != null) {
                    MessagesDto msgDto = convertSINGLEMessagen_to_Dto(msg);

                    timerBean.messageUpdate(msgDto, token_To);
                }
            }
        } catch (Exception e) {
            System.out.println("Something went wrong with WebSocket");
            logger.error("updateMessage_WS error " + e);

            return "400";
        }


        return "200";
    }
}
