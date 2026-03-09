package bean;

import com.mysql.cj.log.Log;
import dao.*;
import dto.*;
import entity.*;
import enumClass.EmailType;
import jakarta.ejb.EJB;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.enterprise.context.RequestScoped;
import jakarta.inject.Inject;
import org.apache.commons.codec.digest.DigestUtils;

import java.io.Serializable;
import java.lang.reflect.Array;
import java.time.ZoneOffset;
import java.time.format.DateTimeFormatter;
import java.util.*;

import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

@ApplicationScoped
public class UserBean implements Serializable {
    private static final long serialVersionUID = 1L;

    @EJB
    UserDao userDao;
    @EJB
    SessionDao sessionDao;
    @EJB
    ContestDao contestDao;
    @Inject
    NotificationBean notificationBean;
    @EJB
    EmailNotificationDao emailNotificationDao;
    @EJB
    LocalDao localDao;
    @EJB
    MessageDao messageDao;
    @EJB
    ChannelDao channelDao;
    @EJB
    NotificationDao notificationDao;

    private static final Logger logger = LogManager.getLogger(UserBean.class);
    DateTimeFormatter dateFormatter = DateTimeFormatter.ofPattern("dd/MM/yyyy HH:mm");
    long currentTime = Calendar.getInstance().getTimeInMillis();

    //validar login
    public TokenDto validateLogin(String email, String passwordLoged, String ip_adress) {
        logger.info("IP " + ip_adress + " Prepair Login of " + email);
        TokenDto response = new TokenDto();
        String password = DigestUtils.md5Hex(passwordLoged).toUpperCase();

        if (password.isBlank() || password.isEmpty() || email.isBlank() || email.isEmpty()) {
            response.setStatus("401");
            return response;
        }
        User user = userDao.getUserByEmail(email);
        if (user != null) {
            if (user.isAutenticated()) {
                if (user.getPassword().equals(password)) {
                    // quando a Sessão é criada é definido um timer para a mesma
                    LoginSession newSession = new LoginSession(user);
                    sessionDao.persist(newSession);

                    String token = newSession.getToken();

                    response.setNickName(user.getNickname());
                    response.setStatus("200");
                    response.setToken(token);
                    response.setUserId(user.getUserId());

                    //true se for gestor de um concurso
                    response.setContestmanager(user.isContestManager());

                    //true se o perfil de user contiver as informações obrigatórias preenchidas
                    if (user.getFirstName() != null && user.getLastName() != null && user.getWorkPlace() != null) {
                        response.setProfileComplete(true);
                    }

                } else {
                    response.setStatus("400");
                }
            } else {
                logger.info("user not authenticated");
                response.setStatus("401"); // user não autenticado
            }
        } else {
            response.setStatus("400");
        }

        return response;
    }

    // LOGOUT
    public boolean logout(String token) {
        LoginSession s = sessionDao.findSessionByToken(token);
        System.out.println(s.getToken());
        if (s != null) {
            //s.setToken(null);
            logger.info("Logout " + s.getToken() + " successfuly. ");
            sessionDao.remove(s);
            return true;
        }
        logger.error("Logout error");
        return false;

    }

    //AUTENTICAR SESSÃO
    public String authenticateUser(String token) {
        String response = "";

        checkAllSessions();

        if (token.isEmpty() || token == null || token.isBlank()) {
            response = "401";
        } else {

            boolean sessionTime = checkSessionTime(token); // verifica se o session Time está ativo
            if (sessionTime) {
                LoginSession sessionLoged = sessionDao.findSessionByToken(token);

                if (sessionLoged != null) {
                    User logedUser = sessionLoged.getSessionOwner();

                    if (logedUser != null) {
                        response = "200";
                    }
                } else {
                    response = "403";
                }
            } else {
                response = "402";
            }
            //	timerBean.setToken(token);
            //timerBean.automaticTimeOut();
        }
        return response;
    }

    public void checkAllSessions() {//verifica a tabela inteira. se houverem sessoes expiradas remove-as
        List<LoginSession> sessionsList = sessionDao.findAll();
        int count = 0;

        for (LoginSession s : sessionsList) {
            if (s.getTimeSessionLoged() < currentTime || s.getToken() == null || s.getTimeSessionLoged() == 0) {
                sessionDao.remove(s);
                count++;
            }
        }
        logger.info("Removed " + count + " sessions expired");
    }

    public boolean checkSessionTime(String token) {// verifica se o session Time está ativo
        LoginSession s = sessionDao.findSessionByToken(token);
        boolean res = false;

        if (s != null) {
            long sessionTimeOut;

            if (s.getTimeSessionLoged() != 0) {
                sessionTimeOut = s.getTimeSessionLoged();
            } else {
                sessionTimeOut = 0;
            }
            if (sessionTimeOut != 0 && sessionTimeOut > currentTime) {
                res = true;
            }
            if (!res) {
                sessionDao.remove(s);
            }
        }
        logger.info("Check SessionTime successfuly. ");

        return res;
    }

    // novo utilizador Não Autenticado
    public String registerNewUser(NewUserRegisterDto newUser, String password) {

        // verificar se existe outro user com o mesmo email
        String ckeck_Email = checkEmail(newUser.getEmail());

        if (ckeck_Email.equals("200")) {
            String pass = DigestUtils.md5Hex(password).toUpperCase(); // encripta a password
            String email = newUser.getEmail();

            User user = new User(email, pass);
            try {
                userDao.persistNewUser(user);
            } catch (Exception e) {
                //System.out.println("Error on persist " + e);
                logger.error("Persist error " + e);
                return "500";
            }
            EmailType emailType = EmailType.NEWREGISTER;
            String resp = "";
            resp = notificationBean.createURL_and_sendEmail(user, emailType);
            return resp;

        } else if (ckeck_Email.equals("408")) {
            return "408";
        } else if (ckeck_Email.equals("409")) {
            return "409";
        }

        return "500";
    }


    public String checkEmail(String email) {
        List<User> userList = userDao.getAllUsers();
        for (User u : userList) {
            if (email.equals(u.getEmail())) {
                return "409";
            }
        }
        logger.info("checkEmail successfuly. ");
        return "200";
    }

    public String validateNewUser(String urlToken, int userId, EmailType emailType) {
        String response;
        try {

            boolean authUser = alreadyAuthenticated(userId);
            if (authUser) {
                return "403"; //caso o utilizador já tenha sido validado
            }
            EmailNotification notif = emailNotificationDao.getNotification(urlToken);
            EmailType notifType = notif.getNotificationType();

            if (notifType.equals(emailType)) {
                boolean operationTime = checkOperationTime(notif);


                if (operationTime) {
                    try {
                        User validateUser = userDao.getUserById(userId);
                        validateUser.setAutenticated(true);
                        userDao.merge(validateUser);
                        emailNotificationDao.remove(notif);
                        response = "200";
                        logger.info("User validated successfuly. ");
                    } catch (Exception e) {// caso não encontre o user ou não consiga persistir a nova info
                        response = "400";// failed
                        logger.info("User validation failed. ");
                    }
                } else {
                    // se o tempo de sessão expirou o token é apagado
                    emailNotificationDao.remove(notif);
                    response = "402";// unauthorized - tempo de operação expirado
                    logger.info("User validation sessionTime expired. ");
                }
            } else {
                response = "401";// unauthorized
            }
        } catch (Exception e) {
            logger.error("validateNewUser error " + e);
            response = "500";
        }
        return response;
    }

    public boolean alreadyAuthenticated(int userId) {
        User uEnt = userDao.find(userId);
        if (uEnt.isAutenticated()) {
            return true;
        } else {
            return false;
        }
    }

    // verifica se o tempo de operação ainda está válido
    public boolean checkOperationTime(EmailNotification notif) {
        boolean res = false;
        long operationTime;

        long currentTime = Calendar.getInstance().getTimeInMillis();
        if (notif.getOperationTime() != 0) {
            operationTime = notif.getOperationTime();
        } else {
            operationTime = 0;
        }
        if (operationTime != 0 && operationTime > currentTime) {
            res = true;
        }
        return res;
    }

    public String restorePassword(String email) {
        String response = "";
        email=email.replace("\"","");
        try {
            User user = userDao.getUserByEmail(email);

            if (user.isAutenticated()) {
                EmailType emailType = EmailType.NEWPASSWORD;
                response = notificationBean.createURL_and_sendEmail(user, emailType);
            } else {
                response = "401"; // se o user não estiver autenticado
            }
        } catch (Exception e) {
            response = "500";
        }
        logger.info("Email to validate Password sent.");

        return response;
    }

    public String create_newPassword(int userId, String urlToken, String password) {
        String response = "";
        System.out.println("****************XX**************");
        System.out.println(password);
        try {
            EmailNotification notif = emailNotificationDao.getNotification(urlToken);
            EmailType notifType = notif.getNotificationType();
            EmailType emailType = EmailType.NEWPASSWORD;

            if (notifType.equals(emailType)) {
                boolean operationTime = checkOperationTime(notif);
                if (operationTime) {
                    try {
                        User user = userDao.getUserById(userId);
                        String newPass = DigestUtils.md5Hex(password).toUpperCase(); // encripta a password
                        user.setPassword(newPass);
                        userDao.merge(user);
                        emailNotificationDao.remove(notif);
                        response = "200";
                    } catch (Exception e) {// caso não encontre o user ou não consiga pressistir a nova info
                        response = "400";// failed
                        logger.error("User not found or not persisted. error " + e);
                    }
                } else {
                    // se o tempo de sessão expirou o token é apagado
                    emailNotificationDao.remove(notif);
                    response = "402";// unauthorized - tempo de operação expirado
                    logger.info("Session Time expired");
                }
            } else {
                response = "401";// unauthorized
                logger.info("unauthorized");
            }
        } catch (Exception e) {
            logger.error("Error creating new password " + e);
            response = "500";
        }
        return response;
    }

    public TokenDto editProfileInfo(int userId, UserRegisterDto userInfo, String token) {
        TokenDto response = new TokenDto();

        User user = userDao.getUserById(userId);

        if (user != null) {
            String firstname = userInfo.getFirstName();
            String lastName = userInfo.getLastName();
            String photoUrl = userInfo.getPhotoUrl();
            String biography = userInfo.getBiography();
            String nickName = userInfo.getNickname();
            boolean visibility = userInfo.isProfile_visibility();

            String workPlace_string = userInfo.getWorkPlace();
            Local workPlace = new Local();
            List<Local> workPlaces = localDao.findAll();
            for (Local l : workPlaces) {
                if (l.getLocal().equals(workPlace_string)) {
                    workPlace = l;
                }
            }

            user.setFirstName(firstname);
            user.setLastName(lastName);
            user.setBiography(biography);
            user.setPhotoUrl(photoUrl);
            user.setNickname(nickName);
            user.setWorkPlace(workPlace);
            user.setProfile_visibility(visibility);

//para a resposta:
            response.setUserId(user.getUserId());
            response.setToken(token);
            response.setNickName(nickName);
            response.setStatus("200");
            if (!user.getFirstName().equals("") && !user.getLastName().equals("") && user.getWorkPlace() != null) {
                response.setProfileComplete(true);
                user.setProfileComplete(true);
            }
        }
        userDao.merge(user);
        return response;
    }

    public String changePassword(int userId, UserRegisterDto pass, String token) {
        try {
            System.out.println(pass.getPassword());
            User user = userDao.getUserById(userId);
            String password = pass.getPassword();
            String newPass = DigestUtils.md5Hex(password).toUpperCase(); // encripta a password
            user.setPassword(newPass);

            userDao.merge(user);
            logger.info("Password of user " + user.getUserId() + " was changed by himself");
            return "200";
        } catch (Exception e) {
            logger.error(e);
        }
        return "400";
    }

    public List<Skill> getUserSkills(int userId) {
        User user = userDao.getUserById(userId);
        return user.getSkillsList();
    }

    public List<Interest> getUserInterests(int userId) {
        User user = userDao.getUserById(userId);
        return user.getInterestsList();
    }

    public String removeInterest(int userId, InterestDto interest_dto) {
        User user = userDao.getUserById(userId);
        List<Interest> interestsList = getUserInterests(userId);
        int c = 0;
        String interest = interest_dto.getInterestName();
        System.out.println(interest);
        for (Interest i : interestsList) {
            if (i.getInterest().equals(interest)) {
                user.getInterestsList().remove(c);
                userDao.merge(user);
                logger.info("user: " + user.getUserId() + " remove the interest " + i.getInterest());
                return "200";
            }
            c++;
        }
        return "400";
    }

    public String removeSkill(int userId, String skill) {
        User user = userDao.getUserById(userId);
        List<Skill> skillsList = getUserSkills(userId);

        int c = 0;
        for (Skill s : skillsList) {

            if (s.getSkillName().equals(skill)) {
                user.getSkillsList().remove(c);
                userDao.merge(user);
                logger.info("user: " + user.getUserId() + " remove the skill " + s.getSkillName());

                return "200";
            }
            c++;
        }
        return "400";
    }

    public List<MessagesDto> getChatMessages(int userId, int userTo) {
        List<Message> allMessages = messageDao.findAll();

        List<MessagesDto> chatMessages = new ArrayList<>();
        for (Message msg : allMessages) {
            try {
                if (((msg.getOwnerMessage().getUserId() == userId && msg.getUsers_To().get(0).getUserId() == userTo) || (msg.getOwnerMessage().getUserId() == userTo && msg.getUsers_To().get(0).getUserId() == userId)) && msg.getChannel() == null) {


                    MessagesDto msgDto = new MessagesDto();
                    msgDto.setBody(msg.getMessage());
                    msgDto.setTimeMark(msg.getTimeMark().format(dateFormatter));
                    msgDto.setUserIdOwner(msg.getOwnerMessage().getUserId());
                    msgDto.setPhotoUrl(msg.getOwnerMessage().getPhotoUrl());
                    chatMessages.add((msgDto));
                }
                logger.info("message list (id/id): " + userId + " - " + userTo + " accessed");
            } catch (Exception e) {
                logger.error(e);
            }
        }
        return chatMessages;
    }

    public List<UserChatMessageDto> getChatUsers(int userId) {
        List<User> allUsers = userDao.findAll();

        List<UserChatMessageDto> usersList = new ArrayList<>();

        for (User u : allUsers) {
            try {
                if(u.isProfileComplete()) {
                    UserChatMessageDto userListDto = new UserChatMessageDto();

                    userListDto.setFirstName(u.getFirstName());
                    userListDto.setLastName(u.getLastName());
                    userListDto.setNickname(u.getNickname());
                    userListDto.setUserId(u.getUserId());
                    userListDto.setPhotoUrl(u.getPhotoUrl());

                    usersList.add((userListDto));
                }
            } catch (Exception e) {
                logger.error(e);
            }
        }
        HashSet<UserChatMessageDto> uniqueUsersSet = new HashSet<>(usersList);
        List<UserChatMessageDto> filteredList = new ArrayList<>(uniqueUsersSet);

        Collections.sort(filteredList, Comparator.comparing(UserChatMessageDto::getFirstName));
        /*
         List<Task> projTaskList = proj.getTaskList();
                List<Task> taskList = new ArrayList<>(projTaskList);
                Collections.sort(taskList, Comparator.comparing(Task::getStartTime));
                Set<Task> sortedTaskSet = new LinkedHashSet<>(taskList);

         */


        return filteredList;
    }

    public List<MessagesDto> sendChatMessages(int userId, int userIdTo, MessagesDto newMessage) {
        String body = newMessage.getBody();
        try {
            User userOwner = userDao.getUserById(userId);
            User userTo = userDao.getUserById(userIdTo);
            List<User> userlistTo = new ArrayList<>();
            userlistTo.add(userTo);
            Message newMsg = new Message(body, userOwner, userlistTo, null);

            messageDao.persist(newMsg);
            logger.info("new message sent from " + userId + " to user " + userIdTo);

        // enviar notificação de mensagem nova
            notificationBean.notifNewMessage(userIdTo,userOwner);

            notificationBean.updateMessage_Group_WS(userlistTo,newMsg);

        } catch (Exception e) {
            logger.error(e);
        }
        List<MessagesDto> allMessages = new ArrayList<>();
        try {
            allMessages = getChatMessages(userId, userIdTo);
        } catch (Exception e) {
            logger.error(e);
        }

        return allMessages;
    }

    public UserRegisterDto getUserInfo(int userId) {
        User u = userDao.getUserById(userId);
        UserRegisterDto uDto = new UserRegisterDto();
        uDto.setFirstName(u.getFirstName());
        uDto.setLastName(u.getLastName());
        uDto.setNickname(u.getNickname());
        uDto.setWorkPlace(u.getWorkPlace().getLocal());
        uDto.setPhotoUrl(u.getPhotoUrl());
        uDto.setBiography(u.getBiography());
        uDto.setAccountValidate(u.isAutenticated());
        uDto.setProfile_visibility(u.isProfile_visibility());

        return uDto;
    }

    public List<ProjectsUserDto> getUserProjects(int userId) {
        User u = userDao.getUserById(userId);
        List<ProjectsUserDto> projectsDto = new ArrayList<>();
        List<Project> projects = u.getProjectHistory();

        for (Project p : projects) {
            ProjectsUserDto projDto = new ProjectsUserDto();
            projDto.setProjectId(p.getId());
            projDto.setState(p.getState().getState());

            DateTimeFormatter format_Date = DateTimeFormatter.ofPattern("yyyy/MM/dd");
            String dateFormataded = p.getCreationTime().format(format_Date);
            projDto.setCreationDate(dateFormataded);

            projDto.setProjectName(p.getName());
            for (User user : p.getMembers()) {
                System.out.println(p.getState().getState());
                if (user.getUserId() == userId && !p.getState().getState().equals("Cancelled") && !p.getState().getState().equals("Finished") && !p.getState().getState().equals("Refused for Contest")) {
                    projDto.setActual(true);
                }
            }
            projectsDto.add(projDto);
        }

        return projectsDto;
    }

    public RoleDto getUserRole(int userId) {
        User u = userDao.getUserById(userId);
        List<ProjectsUserDto> projectsDto = new ArrayList<>();
        List<Project> projects = u.getProjectHistory();
        RoleDto role = new RoleDto();
        boolean normal = true;
        for (Project p : projects) {
            if(!p.getState().getState().equals("Cancelled") && !p.getState().getState().equals("Refused for Contest") &&  !p.getState().getState().equals("Finished")){

                for (User user : p.getManagerList()) {
                if (user.getUserId() == userId) {
                    role.setRole("manager");
                    normal = false;
                    return role;
                }
            }
                for(User member:p.getMembers()){
                    if(member.getUserId()==userId){
                        role.setRole("member");
                    return role;
                    }
                }
            }
        }
        if (normal) {
            role.setRole("normal");
        }
        return role;
    }

    public List<NotificationsDto> getUserNotifs(int userId) {

        List<NotificationsDto> result = new ArrayList<>();
        try {
            List<Notifications> userNotifs = notificationDao.getUserNotifsById(userId);

            for (Notifications n : userNotifs) {
                NotificationsDto n_dto = new NotificationsDto();
                n_dto.setId(n.getId());
                n_dto.setBody(n.getBody());
                n_dto.setTitle(n.getTitle());
                long timeInstant=(n.getTimeMark()).atZone(ZoneOffset.UTC).toInstant().toEpochMilli();
                n_dto.setTimeMark(String.valueOf(timeInstant));
                n_dto.setRead(n.isRead());
                n_dto.setResponse(n.isResponse());

                result.add(n_dto);
            }
        } catch (Exception e) {
            logger.error(e);
        }
        return result;
    }

    public String readUserNotifs(int userId, int notifId) {
        try {

            if (notifId == 0) {
                List<Notifications> userNotifs = notificationDao.getUserNotifsById(userId);

                for (Notifications n : userNotifs) {
                    n.setRead(true);
                    notificationDao.merge(n);
                }
            } else {
                Notifications notif_read = notificationDao.getNotifById(notifId);
                notif_read.setRead(true);

                notificationDao.merge(notif_read);
            }
            return "200";
        } catch (Exception e) {
            logger.error(e);
        }
        return "400";
    }
}

