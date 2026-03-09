package service;

import java.io.File;
import java.io.FileNotFoundException;
import java.io.FileOutputStream;
import java.lang.reflect.Array;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

import bean.*;
import dao.SkillCategoryDao;
import dto.*;
import entity.*;
import enumClass.EmailType;
import jakarta.inject.Inject;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;
import jakarta.ws.rs.Consumes;
import jakarta.ws.rs.DELETE;
import jakarta.ws.rs.GET;
import jakarta.ws.rs.HeaderParam;
import jakarta.ws.rs.POST;
import jakarta.ws.rs.PUT;
import jakarta.ws.rs.Path;
import jakarta.ws.rs.PathParam;
import jakarta.ws.rs.Produces;
import jakarta.ws.rs.core.Context;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import jakarta.xml.bind.JAXBContext;
import jakarta.xml.bind.JAXBException;
import jakarta.xml.bind.Marshaller;
import jakarta.xml.bind.Unmarshaller;
import jdk.swing.interop.SwingInterOpUtils;

@Path("/criticalApp")
public class ManageService {

    @Inject
    AppManagement appManage;
    @Inject
    UserBean userBean;
    @Inject
    SuperAdminBean adminBean;
    @Inject
    NotificationBean notificationBean;
    @Inject
    ProjectBean projectBean;
    @Inject
    ContestBean contestBean;

    String failed = "failed!";
    String unauthorized = "unauthorized!";
    String success = "success!";
    String userAlreadyRegisted = "Username already registed!";
    String forbiden = "forbidden!";

    // System.setProperty("javax.net.ssl.keyStore", "C:\Users\Utilizador\Documents\AoR 22_23\Projeto Final\assets\keystore.jks");
    //System.setProperty("javax.net.ssl.keyStorePassword", "123456789");


    @GET
    @Path("/loadBD")
    @Produces(MediaType.APPLICATION_XML)
    public void setWorkPlaces() {
        appManage.readWorkPlacesFromFile();
        appManage.readStatesFromFile();
        appManage.addSkillCategories();
    }


    /**
     * método de login
     *
     * @return de objeto com informações para segmentar o tipo de utilizador, assim como o token para navegar pela aplicação
     */
    //LOGIN NORMAL USER
    @POST
    @Path("/login")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response login(@HeaderParam("password") String password, @HeaderParam("email") String email) {

        // Obter o endereço IP do cliente
        String ipAddress = request.getRemoteAddr();

        TokenDto loginResponse = userBean.validateLogin(email, password, ipAddress);

        String status = loginResponse.getStatus();
        switch (status) {
            case "400":
                return Response.status(400).entity(failed).build();
            case "401":
                return Response.status(401).entity(unauthorized).build();// user não autenticado
            default:
                return Response.status(200).entity(loginResponse).build();
        }

    }

    /**
     * login para o superAdmin
     */
    //LOGIN SUPER_ADMIN
    @POST
    @Path("/suportlogin")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response suportlogin(@HeaderParam("password") String password, @HeaderParam("email") String email) {
        TokenAdminDto loginResponse = adminBean.validateLogin(email, password);
        String status = loginResponse.getStatus();
        switch (status) {
            case "400":
                return Response.status(400).entity(failed).build();//falha
            case "401":
                return Response.status(401).entity(unauthorized).build();// user não autenticado
            default:
                return Response.status(200).entity(loginResponse).build();
        }

    }

    // LOGOUT
    @Context
    private HttpServletRequest request;

    /**
     * método de logout
     */
    @POST
    @Path("/logout")
    @Produces(MediaType.APPLICATION_JSON)
    public Response logout(@HeaderParam("token") String token) {
        System.out.println(token);
        boolean logOut = userBean.logout(token);
        if (logOut) {
            HttpSession session = request.getSession();
            session.invalidate();
            return Response.status(200).entity(success).build();
        } else {
            return Response.status(400).entity(failed).build();
        }
    }

    /**
     * método para criação de um utilizador
     */
    // Criar um user não Autenticado
    @POST
    @Path("/newUser")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response addNewUser(NewUserRegisterDto u, @HeaderParam("password") String password) {

        String response = userBean.registerNewUser(u, password);
        switch (response) {
            case "408":
                return Response.status(408).build();// username registado
            case "409":
                return Response.status(409).build();// email já registado
            case "200":
                return Response.status(200).build();
            default:
                return Response.status(500).entity(failed).build();
        }
    }

    /**
     * método para validação de um user não autenticado
     */
    // Validar um user não Autenticado
    @POST
    @Path("/confirmAccount/{userId}/{urltoken}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response confirmNewUser(@PathParam("urltoken") String urltoken, @PathParam("userId") int userId) {

        String response = userBean.validateNewUser(urltoken, userId, EmailType.NEWREGISTER);

        switch (response) {
            case "200":
                System.out.println(response);
                return Response.status(200).build();// success
            case "400":
                System.out.println(response);
                return Response.status(400).entity(failed).build();// failed no userDao ou no merge
            case "401":
                System.out.println(response);
                return Response.status(401).entity(unauthorized).build();// tipo de Email inválido
            case "402":
                System.out.println(response);
                return Response.status(402).entity(unauthorized).build();// tempo de operação expirado
            case "403":
                System.out.println(response);
                return Response.status(403).entity(failed).build();// utilizador já autenticado
            default:
                System.out.println(response);
                return Response.status(500).entity(failed).build();// outra falha
        }

    }

    /**
     * método para restaurar a password
     */
    // enviar email para restaurar a password - Página Não Autenticada
    @POST
    @Path("/restorePassword")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response restorePassword(String email) {

        String response = userBean.restorePassword(email);

        switch (response) {
            case "200":
                return Response.status(200).build();// success
            case "401":
                return Response.status(401).entity(unauthorized).build();// user não autenticado
            default:
                return Response.status(500).entity(failed).build();// outra falha
        }

    }

    /**
     * enviar novo email de validação de conta e password
     */
    @POST
    @Path("/newValidation/{validationType}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response newValidationEmail(@PathParam("validationType") String validationType,
                                       @HeaderParam("email") String email) {
        String response = notificationBean.reSendValidation(email, validationType);

        switch (response) {
            case "200":
                return Response.status(200).build();// success
            default:
                return Response.status(500).entity(failed).build();// falha
        }
    }

    /**
     * altera a password, após o utilizador clicar no link para validação de conta.
     */
    // Altera Password - após clicar no link do email
    @POST
    @Path("/newPassword/{userId}/{urltoken}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response restorePassword(@PathParam("userId") int userId, @PathParam("urltoken") String urlToken,
                                    @HeaderParam("password") String password) {

        String response = userBean.create_newPassword(userId, urlToken, password);

        switch (response) {
            case "200":
                return Response.status(200).build();// success
            case "400":
                return Response.status(400).entity(failed).build();//
            case "401":
                return Response.status(401).entity(unauthorized).build();// tipo de Email inválido
            case "402":
                return Response.status(402).entity(unauthorized).build();// tempo de operação expirado
            default:
                return Response.status(500).entity(failed).build();// outra falha
        }

    }

    /**
     * altera a password da conta, através da edição do perfil de utilizador
     */
    //Alterar a password do user
    @PUT
    @Path("/user/{userId}/password")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response passwordUser(@HeaderParam("token") String token, @PathParam("userId") int userId, UserRegisterDto pass) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String userEdited = userBean.changePassword(userId, pass, token);

                switch (userEdited) {
                    case "200":
                        return Response.status(200).entity(success).build();
                    default:
                        return Response.status(400).entity(failed).build();// falha
                }
        }
    }

    /**
     * completar/editar a informação do perfil de utilizador
     */
    //Completar/editar info do perfil
    @POST
    @Path("/user/{userId}/profile")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response completeProfile(@HeaderParam("token") String token, @PathParam("userId") int userId, UserRegisterDto userInfo) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                TokenDto userEdited = userBean.editProfileInfo(userId, userInfo, token);

                String status = userEdited.getStatus();
                switch (status) {
                    case "200":
                        return Response.status(200).entity(userEdited).build();
                    default:
                        return Response.status(400).entity(failed).build();// outra falha
                }
        }
    }


    /**
     * obter info do user
     */
    //Obter info do User
    @GET
    @Path("/userInfo/{userId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getuserInfo(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("userId") int userId_info) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                UserRegisterDto info = userBean.getUserInfo(userId_info);

                if (info != null) {
                    return Response.status(200).entity(info).build();
                } else {
                    return Response.status(400).entity(failed).build();// outra falha
                }
        }
    }

    /**
     * Obter a lsita de skills do user
     */
    @GET
    @Path("/user/{userId_info}/skills")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getSkills(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("userId_info") int userId_info) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                List<Skill> skillList = userBean.getUserSkills(userId_info);

                if (skillList != null) {
                    return Response.status(200).entity(skillList).build();
                } else {
                    return Response.status(400).entity(failed).build();// outra falha
                }
        }
    }

    /**
     * adicionar uma skill nova ao user
     */
    //Adicionar uma skill Nova à tabela e ao User
    @POST
    @Path("/user/{userId}/newSkill")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response addSkills(@HeaderParam("token") String token, @PathParam("userId") int userId, NewSkillDto skillPackage) {

        String validLogin = appManage.authenticateUser(token, userId);
        System.out.println(skillPackage.getCategoryname());
        System.out.println(skillPackage.getSkillName());

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:
                String addSkill = appManage.addNewSkill(userId, skillPackage);

                switch (addSkill) {
                    case "200":
                        return Response.status(200).entity(success).build();
                    case "405":
                        return Response.status(405).entity(failed).build();//skill já registada na lsita do User

                    default:
                        return Response.status(400).entity(failed).build();// outra falha
                }
        }
    }

    /**
     * obter a lsita geral de skills
     */
    //Obter a lista de Skills Geral
    @GET
    @Path("/user/{userId}/allSkills")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getAllSkills(@HeaderParam("token") String token, @PathParam("userId") int userId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                List<Skill> skillsList = appManage.getAllSkills();

                if (skillsList != null) {
                    return Response.status(200).entity(skillsList).build();
                } else {
                    return Response.status(400).entity(failed).build();// outra falha
                }
        }
    }

    /**
     * Remover uma skill da lsita de skills do user
     */
    //Remover uma skill da lista de Skills do User
    @DELETE
    @Path("/user/{userId}/skill/{skill}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response removeSkill(@HeaderParam("token") String token, @PathParam("userId") int userId, @PathParam("skill") String skill) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String remove = userBean.removeSkill(userId, skill);

                switch (remove) {
                    case "200":
                        return Response.status(200).entity(success).build();
                    default:
                        return Response.status(400).entity(failed).build();//falha
                }
        }
    }

    /**
     * Obter a lsita de categorias das skills
     */
    @GET
    @Path("/user/{userId}/allSkillsCategory")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getAllSkillsCat(@HeaderParam("token") String token, @PathParam("userId") int userId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                List<SkillCategory> skillsCatList = appManage.getAllSkillsCat();

                if (skillsCatList != null) {
                    return Response.status(200).entity(skillsCatList).build();
                } else {
                    return Response.status(400).entity(failed).build();// outra falha
                }
        }
    }

    /**
     * obter a lsita de interesses do User
     */
    @GET
    @Path("/user/{userId_info}/interests")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getInterests(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("userId_info") int userId_info) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                List<Interest> interestList = userBean.getUserInterests(userId_info);

                if (interestList != null) {
                    return Response.status(200).entity(interestList).build();
                } else {
                    return Response.status(400).entity(failed).build();// outra falha
                }
        }
    }

    /**
     * remover um interesse da lista de interesses do User
     */
    @DELETE
    @Path("/user/{userId}/interest")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response RemoveInterests(@HeaderParam("token") String token, @PathParam("userId") int userId, InterestDto interest) {
        System.out.println(interest.getInterestName());
        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String remove = userBean.removeInterest(userId, interest);

                switch (remove) {
                    case "200":
                        return Response.status(200).entity(success).build();
                    default:
                        return Response.status(400).entity(failed).build();//falha
                }
        }
    }

    /**
     * Obter todos os ientesses
     */
    @GET
    @Path("/user/{userId}/allInterests")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getAllInterests(@HeaderParam("token") String token, @PathParam("userId") int userId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                List<Interest> interestList = appManage.getAllInterests();

                if (interestList != null) {
                    return Response.status(200).entity(interestList).build();
                } else {
                    return Response.status(400).entity(failed).build();// outra falha
                }
        }
    }

    /**
     * Adicionar um interesse à tabela e ao User
     */
    @POST
    @Path("/user/{userId}/newInterest")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response addInterest(@HeaderParam("token") String token, @PathParam("userId") int userId, String interest) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String addInterest = appManage.addNewInterest(userId, interest);

                switch (addInterest) {
                    case "200":
                        return Response.status(200).entity(success).build();
                    case "405":
                        return Response.status(405).entity(failed).build();//interesse já faz parte da lista de interesses do User

                    default:
                        return Response.status(400).entity(failed).build();// outra falha
                }
        }
    }

    /**
     * obter as mensagem do chat individual entre Users
     */
    @GET
    @Path("/user/messages/{userTo}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getChatMessages(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("userTo") int userTo) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                List<MessagesDto> messages = userBean.getChatMessages(userId, userTo);

                if (messages != null) {
                    return Response.status(200).entity(messages).build();
                } else {
                    return Response.status(400).entity(failed).build();// falha
                }
        }
    }

    /**
     * obter a lista de users com mensagens trocadas
     */
    @GET
    @Path("/user/messages/chatUsers")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getChatusers(@HeaderParam("token") String token, @HeaderParam("userId") int userId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                List<UserChatMessageDto> usersChat = userBean.getChatUsers(userId);

                if (usersChat != null) {
                    return Response.status(200).entity(usersChat).build();
                } else {
                    return Response.status(400).entity(failed).build();// falha
                }
        }
    }

    /**
     * enviar nova mensagem entre users
     */
    @POST
    @Path("/user/newMessage/{userTo}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response sendMessages(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("userTo") int userTo, MessagesDto newMessage) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                List<MessagesDto> messages = userBean.sendChatMessages(userId, userTo, newMessage);

                if (messages != null) {
                    return Response.status(200).entity(messages).build();
                } else {
                    return Response.status(400).entity(failed).build();// falha
                }
        }
    }

    /**
     * obter o histórico de projetos do User
     */
    @GET
    @Path("/user/projects/{idUser}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getUserProjects(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("idUser") int idUser) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                List<ProjectsUserDto> projects = userBean.getUserProjects(idUser);
                if (projects != null) {
                    return Response.status(200).entity(projects).build();
                } else {
                    return Response.status(400).entity(failed).build();// falha
                }
        }
    }

    /**
     * Obter o role de um user: manager, contestManager, membroProjeto
     */
    //Obter o Role de um User qualquer
    @GET
    @Path("/userRole/{idUser}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getUserRole(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("idUser") int idUser) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                RoleDto role = userBean.getUserRole(idUser);
                if (role != null) {
                    return Response.status(200).entity(role).build();
                } else {
                    return Response.status(400).entity(failed).build();// falha
                }
        }
    }

    /**
     * obter todas as notificações do User
     */
    @GET
    @Path("/userNotifications/{idUser}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getUserNotifs(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("idUser") int idUser) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                List<NotificationsDto> notifs = userBean.getUserNotifs(idUser);
                if (notifs != null) {
                    return Response.status(200).entity(notifs).build();
                } else {
                    return Response.status(400).entity(failed).build();// falha
                }
        }
    }

    /**
     * marcar todas as notificações como lidas
     */
    @GET
    @Path("/readNotif/{notifId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response readUserNotifs(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("notifId") int notifId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String notifsRead = userBean.readUserNotifs(userId, notifId);
                if (notifsRead != null) {
                    return Response.status(200).entity(success).build();
                } else {
                    return Response.status(400).entity(failed).build();// falha
                }
        }
    }

    /**
     * Criar Projeto novo
     */
    //----------------PROJETO-----------------
    //Adicionar/criar um Projeto
    @POST
    @Path("/user/newProject")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response createProject(@HeaderParam("token") String token, @HeaderParam("userId") int userId, ProjectDto project) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:
                String newProj = projectBean.createProject(userId, project);

                switch (newProj) {
                    case "404":
                        return Response.status(404).entity(failed).build();//informação básica do projeto incompleta
                    case "406":
                        return Response.status(406).entity(unauthorized).build();// o User faz parte de outro projeto ou é gestor de concurso
                    case "400":
                        return Response.status(400).entity(failed).build();// outra falha
                    default:
                        return Response.status(200).entity(newProj).build(); // é enviado o projectId
                }
        }
    }

    /**
     * Convidar um novo user a integrar o projeto
     */
    @POST
    @Path("/project/{projectId}/inviteMember_{inviteUserId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response newMember(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId, @PathParam("inviteUserId") int inviteUserId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String validUser_on_Proj = projectBean.authenticateUserManager(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();//o user não é manager do projeto, não pode efetuar ações nele
                } else {

                    String invite = projectBean.inviteMember(userId, projectId, inviteUserId);

                    switch (invite) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "405":
                            return Response.status(405).entity(failed).build();// o projeto já tem o número máximo de elementos
                        case "406":
                            return Response.status(406).entity(failed).build();// existem outros convites ou propostas em aberto para o projeto em questão.
                        case "407":
                            return Response.status(408).entity(failed).build();// o user convidado é gestor de concurso

                    }
                }
        }
        return Response.status(400).entity(failed).build();// outra falha
    }

    /**
     * Cancelar o convite a um user novo para integrar o projeto
     */
    @POST
    @Path("/project/{projectId}/cancelInvite_{inviteUserId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response cancelInvite(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId, @PathParam("inviteUserId") int inviteUserId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String validUser_on_Proj = projectBean.authenticateUserManager(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();//o user não é manager do projeto, não pode efetuar ações nele
                } else {

                    String invite = projectBean.cancelInviteMember(userId, projectId, inviteUserId);

                    switch (invite) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "405":
                            return Response.status(405).entity(failed).build();// notificação de convite ao user não encontrada
                    }
                }
        }
        return Response.status(400).entity(failed).build();// outra falha
    }

    /**
     * User responde ao convite para integrar no projeto - Aceitar/rejeitar
     */
    @POST
    @Path("/notification/{notifId}/{response}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response responseInvite(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("notifId") int notifId, @PathParam("response") boolean response) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String invite = projectBean.responseInvite(userId, notifId, response);

                switch (invite) {
                    case "200":
                        return Response.status(200).entity(success).build();
                    case "201":
                        return Response.status(201).entity(success).build();//sucesso, mas os managers não foram notificados
                    case "404":
                        return Response.status(404).entity(failed).build(); //notif não encontrada
                    case "405":
                        return Response.status(405).entity(failed).build();// o projeto já tem o número máximo de elementos
                    case "406":
                        return Response.status(406).entity(unauthorized).build();// o User faz parte de outro projeto ou é manager de um concurso
                    case "407":
                        return Response.status(407).entity(failed).build();//a notificação já foi respondida
                }
                return Response.status(400).entity(failed).build();// outra falha
        }
    }

    /**
     * User propõe-se a entrar no proejto
     */
    @POST
    @Path("/user/projectPropose/{projectId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response proposeInvite(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String invite = projectBean.proposeProjectInvite(userId, projectId);

                switch (invite) {
                    case "200":
                        return Response.status(200).entity(success).build();
                    case "404":
                        return Response.status(404).entity(failed).build(); //user não pode pedir para integrar o projeto porque já é membro dele
                    case "405":
                        return Response.status(405).entity(failed).build();// o projeto já tem o número máximo de elementos
                    case "406":
                        return Response.status(406).entity(unauthorized).build();// existem outros convites ou propostas a este user, em aberto para o projeto em questão.
                    case "407":
                        return Response.status(408).entity(unauthorized).build();// o User é membro de outro projeto ou é manager de um concurso

                }
                return Response.status(400).entity(failed).build();// outra falha
        }
    }

    /**
     * O manager aceita/rejeita a proposta do user de entrar no projeto
     */
    @POST
    @Path("/projectPropose/{projectId}/{newUserId}_{response}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response responseProposeInvite(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId, @PathParam("response") boolean response, @PathParam("newUserId") int newUserId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:
                String validUser_on_Proj = projectBean.authenticateUserManager(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();//o user não é manager do projeto, não pode efetuar ações nele
                } else {
                    String response_ = projectBean.responseRequestPropose(userId, projectId, response, newUserId);

                    switch (response_) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "201":
                            return Response.status(201).entity(success).build();//convite aceite, mas notificação ao candidato falhou
                        case "405":
                            return Response.status(405).entity(failed).build();  //a notificação já foi repsondida por um manager
                        case "406":
                            return Response.status(406).entity(unauthorized).build();//o projeto tem o número limite de users
                        case "407":
                            return Response.status(407).entity(failed).build();//o user faz parte de outro projeto ou é manager de um concurso
                    }
                    return Response.status(400).entity(failed).build();// não existem notificações deste tipo para o User em questão
                }
        }
    }

    /**
     * Editar Projeto - nome, local e estado
     */
    @POST
    @Path("/projectEdit/{projectId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response projEdit(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId, Project_NameLocalStateDto projectEdit) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:
                String validUser_on_Proj = projectBean.authenticateUserManager(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();//o user não é manager do projeto, não pode efetuar ações nele
                } else {
                    System.out.println(projectEdit.getLocal());
                    String response_ = projectBean.editProject(userId, projectId, projectEdit);

                    switch (response_) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "405":
                            return Response.status(405).entity(failed).build();  //informação do projeto não está compelta
                        case "406":
                            return Response.status(406).entity(failed).build(); //o estado atual do proj não permite mudar para o estado desejado
                        case "409":
                            return Response.status(409).entity(failed).build();  //as tarefas não se encontram todas concluidas

                    }
                    return Response.status(400).entity(failed).build();//
                }
        }
    }

    /**
     * Editar Projeto - descrição e motivação
     */
    @POST
    @Path("/projectDescription/{projectId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response projEdit_Description(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId, String newDescription) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:
                String validUser_on_Proj = projectBean.authenticateUserManager(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();//o user não é manager do projeto, não pode efetuar ações nele
                } else {
                    String response_ = projectBean.editProject_Description(userId, projectId, newDescription);

                    switch (response_) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "405":
                            return Response.status(405).entity(failed).build();  //descrição não pode ser nula
                        case "408":
                            return Response.status(408).entity(failed).build();  //o Projeto está num estado que não permite edição
                    }
                    return Response.status(400).entity(failed).build();
                }
        }
    }

    /**
     * Adicioanr keywords ao proejto
     */
    @POST
    @Path("/projectKeyWords/{projectId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response addkeyWords(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId, String keyWord) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:
                String validUser_on_Proj = projectBean.authenticateUserManager(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();//o user não é manager do projeto, não pode efetuar ações nele
                } else {
                    String response_ = projectBean.addProject_keyWord(userId, projectId, keyWord);

                    switch (response_) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "405":
                            return Response.status(405).entity(failed).build();  //descrição não pode ser nula
                        case "406":
                            return Response.status(406).entity(unauthorized).build();  //a keyWord indicada já existe na lista. Não pode ser duplicada
                        case "408":
                            return Response.status(408).entity(failed).build();  //o Projeto está num estado que não permite edição
                    }
                    return Response.status(400).entity(failed).build();// não existem notificações deste tipo para o User em questão
                }
        }
    }

    /**
     * remover keywords do proejto
     */
    @DELETE
    @Path("/projectKeyWords/{projectId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response removekeyWords(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId, String word) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:
                String validUser_on_Proj = projectBean.authenticateUserManager(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();//o user não é manager do projeto, não pode efetuar ações nele
                } else {

                    String response_ = projectBean.removeProject_keyWord(userId, projectId, word);

                    switch (response_) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "405":
                            return Response.status(405).entity(failed).build();  //descrição não pode ser nula
                        case "406":
                            return Response.status(406).entity(unauthorized).build();  //Só existe uma key-Word, não pode ser apagada. Para apagar esta deve ser adicionada outra
                        case "408":
                            return Response.status(408).entity(failed).build();  //o Projeto está num estado que não permite edição
                    }
                    return Response.status(400).entity(failed).build();// não existem notificações deste tipo para o User em questão
                }
        }
    }

    /**
     * Adicionar recursos ao projeto
     */
    @POST
    @Path("/projectResources/{projectId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response addresource(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId, String resource) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:
                String validUser_on_Proj = projectBean.authenticateUserManager(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();//o user não é manager do projeto, não pode efetuar ações nele
                } else {
                    String response_ = projectBean.addProject_resources(userId, projectId, resource);

                    switch (response_) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "406":
                            return Response.status(406).entity(unauthorized).build();  //o recurso indicado já existe na lista. Não pode ser duplicada
                        case "408":
                            return Response.status(408).entity(failed).build();  //o Projeto está num estado que não permite edição
                    }
                    return Response.status(400).entity(failed).build();//
                }
        }
    }

    /**
     * Remover recursos do projeto
     */
    @DELETE
    @Path("/project/{projectId}/resources/{resource}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response removeResource(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId, @PathParam("resource") String resource) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:
                String validUser_on_Proj = projectBean.authenticateUserManager(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();//o user não é manager do projeto, não pode efetuar ações nele
                } else {
                    String response_ = projectBean.removeProject_Resources(userId, projectId, resource);

                    switch (response_) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "408":
                            return Response.status(408).entity(failed).build();  //o Projeto está num estado que não permite edição
                    }
                    return Response.status(400).entity(failed).build();// não existem notificações deste tipo para o User em questão
                }
        }
    }

    /**
     * Obter a lista de skills do Projeto
     */
    @GET
    @Path("/project/{projectId}/skills")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getProjSkills(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                List<Skill> skillList = projectBean.getProjectSkills(projectId);

                if (skillList != null) {
                    return Response.status(200).entity(skillList).build();
                } else {
                    return Response.status(400).entity(failed).build();// outra falha
                }
        }
    }

    /**
     * Adicioanr skill ao projeto
     */
    @POST
    @Path("/project/{projectId}/newSkill")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response addProjectSkill(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId, NewSkillDto skillPackage) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:
                String validUser_on_Proj = projectBean.authenticateUserManager(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();//o user não é manager do projeto, não pode efetuar ações nele
                } else {

                    String addSkill = projectBean.addNewSkill(userId, projectId, skillPackage);

                    switch (addSkill) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "405":
                            return Response.status(405).entity(failed).build(); //Skill já faz parte da lista de skills do projeto
                        case "408":
                            return Response.status(408).entity(failed).build();  //o Projeto está num estado que não permite edição
                    }
                    return Response.status(400).entity(failed).build();
                }
        }
    }

    /**
     * Remover uma skill do projeto
     */
    @DELETE
    @Path("/project/{projectId}/skill/{skill}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response removeProjectSkill(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId, @PathParam("skill") String skill) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:
                String validUser_on_Proj = projectBean.authenticateUserManager(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();//o user não é manager do projeto, não pode efetuar ações nele
                } else {

                    String delSkill = projectBean.removeSkill(userId, projectId, skill);

                    switch (delSkill) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "405":
                            return Response.status(405).entity(failed).build(); // Só existe uma skill, não pode ser apagada. Para apagar esta deve ser adicionada outra
                        case "408":
                            return Response.status(408).entity(failed).build();  //o Projeto está num estado que não permite edição
                    }
                    return Response.status(400).entity(failed).build();// não existem notificações deste tipo para o User em questão
                }
        }
    }

    /**
     * User abandona de um projeto
     */
    @POST
    @Path("/project/{projectId}/exit")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response exitProject(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:
                String exit = projectBean.exitProjectMember(userId, projectId);

                switch (exit) {
                    case "200":
                        return Response.status(200).entity(success).build();
                    case "405":
                        return Response.status(405).entity(unauthorized).build(); // o projeto só tem um membro. Para sair tem de alterar o estado para cancelado
                    case "406":
                        return Response.status(406).entity(unauthorized).build(); //o user é o único manager do projeto. Não pode sair do projeto sem nomear outro gestor.

                }
        }
        return Response.status(400).entity(failed).build();// outra falha
    }

    /**
     * User é removido do projeto pelo manager
     */
    @POST
    @Path("/project/{projectId}/remove/user_{userIdRemoved}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response removeUser(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId, @PathParam("userIdRemoved") int userIdRemoved) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:
                String validUser_on_Proj = projectBean.authenticateUserManager(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();//o user não é manager do projeto, não pode efetuar ações nele
                } else {
                    String remove = projectBean.removeProjectMember(projectId, userIdRemoved);

                    switch (remove) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "406":
                            return Response.status(406).entity(unauthorized).build(); //o user é o único manager do projeto. Não pode sair do projeto sem nomear outro gestor.

                    }
                }
        }
        return Response.status(400).entity(failed).build();// outra falha
    }

    /**
     * mudar o role do user no projeto
     */
    @POST
    @Path("/project/{projectId}/role/user_{userId_to}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response changeUserRole(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId, @PathParam("userId_to") int userId_to) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:
                String validUser_on_Proj = projectBean.authenticateUserManager(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();//o user não é manager do projeto, não pode efetuar ações nele
                } else {
                    String remove = projectBean.changeMemberRole(projectId, userId_to);

                    switch (remove) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "405":
                            return Response.status(405).entity(unauthorized).build(); //o user não é membro do projeto, não pode ser manager sem sem membro
                    }
                }
        }
        return Response.status(400).entity(failed).build();// outra falha
    }

    /**
     * Enviar mensagem para o chat do grupo de projeto
     */
    @POST
    @Path("/project/{projectId}/message")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response newMessage(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId, String message) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String validUser_on_Proj = projectBean.authenticateUser(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();// o user não pertence ao projeto, não pode efetuar ações nele
                } else {

                    List<MessagesDto> mewMessage = projectBean.mewMessage(userId, projectId, message);

                    if (mewMessage != null) {
                        return Response.status(200).entity(mewMessage).build();
                    }
                }
        }
        return Response.status(400).entity(failed).build();// outra falha
    }

    /**
     * Obter as mensagens do char do grupo de projeto
     */
    //Obter as mensagem chat do grupo de projeto
    @GET
    @Path("/project/messages/{projectId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getProjectMessages(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String validUser_on_Proj = projectBean.authenticateUser(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();// o user não pertence ao projeto, não pode efetuar ações nele
                } else {

                    List<MessagesDto> allMessages = projectBean.getProjectMessage(projectId);

                    if (allMessages != null) {
                        return Response.status(200).entity(allMessages).build();
                    }
                }
        }
        return Response.status(400).entity(failed).build();// outra falha
    }

    /**
     * Obter informações de um projeto especifico
     */
    @GET
    @Path("/project/{idProjeto}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response createProject(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("idProjeto") int idProjeto) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                ProjectDto projectInfo = projectBean.getProjectInfo(idProjeto);

                if (projectInfo != null) {
                    return Response.status(200).entity(projectInfo).build();
                } else {
                    return Response.status(400).entity(failed).build();// outra falha
                }
        }
    }

    /**
     * Obter informações de todos os projetos
     */
    @GET
    @Path("/allProjects")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response createProject(@HeaderParam("token") String token, @HeaderParam("userId") int userId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                List<ProjectDto> projects = projectBean.getAllProjectsInfo();

                if (projects != null) {
                    return Response.status(200).entity(projects).build();
                } else {
                    return Response.status(400).entity(failed).build();// outra falha
                }
        }
    }

    /**
     * Obter informações dos membros de um projeto especifico
     */
    @GET
    @Path("/membersProject/{projectId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response projectMembers(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                List<ProjectMembersInfoDto> info = projectBean.getProjectMembersInfo(projectId);

                if (info != null) {
                    return Response.status(200).entity(info).build();
                } else {
                    return Response.status(400).entity(failed).build();// outra falha
                }
        }
    }

    /**
     * Obter informações dos candidatos e dos convidados a integrar um projeto
     */
    @GET
    @Path("/proposedProjectMembers/{projectId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response proposedMembers(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:
                String validUser_on_Proj = projectBean.authenticateUser(projectId, userId);
                String validContestManager = projectBean.authenticateContestManager(userId);

                if (validUser_on_Proj.equals("404") && validContestManager.equals(("404"))) {
                    return Response.status(404).entity(unauthorized).build();// o user não pertence ao projeto, não pode efetuar ações nele
                } else {

                    List<ProjectMembersInfoDto> futureMembers = projectBean.getProposedProjectMembersInfo(projectId);

                    if (futureMembers != null) {
                        return Response.status(200).entity(futureMembers).build();
                    } else {
                        return Response.status(405).entity(failed).build();//lista de users propostos vazia
                    }
                }
        }
        //  return Response.status(400).entity(failed).build();// outra falha
    }

    /**
     * Obter lista de incidentes de um projeto
     */
    @GET
    @Path("/project/{projectId}/incidents")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response projectIncidents(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String validUser_on_Proj = projectBean.authenticateUser(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();// o user não pertence ao projeto, não pode efetuar ações nele
                } else {

                    List<IncidentDto> incidentList = projectBean.getProjectIncidents(projectId);

                    if (incidentList != null) {
                        return Response.status(200).entity(incidentList).build();
                    }
                }
        }
        return Response.status(400).entity(failed).build();// outra falha
    }

    /**
     * Registar novo incidente
     */
    @POST
    @Path("/project/{projectId}/newIncident")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response projNewIncident(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId, IncidentDto newIncident) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String validUser_on_Proj = projectBean.authenticateUser(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();// o user não pertence ao projeto, não pode efetuar ações nele
                } else {

                    List<IncidentDto> incidentList = projectBean.createIncident(projectId, newIncident, userId);
                    if (incidentList != null) {
                        return Response.status(200).entity(incidentList).build();
                    }
                }
        }
        return Response.status(400).entity(failed).build();// outra falha
    }

    /**
     * Candidatar um projeto a um concurso
     */
    @POST
    @Path("/project/{projectId}/applyContest/{contestId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response applyContest(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId, @PathParam("contestId") int contestId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String validUser_on_Proj = projectBean.authenticateUserManager(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();//o projeto já foi aprovado noitro projeto ou está num estado que não lhe permite candidatar-se
                } else {

                    String apply = contestBean.applyToContest(projectId, contestId);
                    System.out.println(apply);
                    switch (apply) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "405":
                            return Response.status(405).entity(failed).build();//o projeto não está num estado que lhe permita candidatar-se
                        case "406":
                            return Response.status(406).entity(failed).build();//o projeto atual já se candidatou a um projeto
                        case "407":
                            return Response.status(407).entity(failed).build();//o concurso selecionado não está no estado Open
                        case "408":
                            return Response.status(408).entity(failed).build();//o projeto concorrente tem tarefas que ultrapassam a data final do concurso. devem ser modificadas.

                    }
                }
        }
        return Response.status(400).entity(failed).build();// outra falha
    }

    /**
     * mudar o estado de um projeto para InProgress
     */
    @POST
    @Path("/project/{projectId}/inProgress")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response applyContest(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String validUser_on_Proj = projectBean.authenticateUserManager(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();//o projeto já foi aprovado noitro projeto ou está num estado que não lhe permite candidatar-se
                } else {

                    String invite = contestBean.changeProjectStatus_InProgress(projectId);

                    switch (invite) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "405":
                            return Response.status(405).entity(failed).build();//Para transitar para o estado "InProgress" o projeto precisa de estar no estado "Approved for Contest"
                    }
                }
        }
        return Response.status(400).entity(failed).build();// outra falha
    }

    /**
     * Clonar um projeto
     */
    @POST
    @Path("/cloneProject/{projectId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response cloneProj(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("projectId") int projectId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String validUser_on_Proj = projectBean.authenticateUser(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build(); // o user não fazia parte do projeto
                } else {

                    String clone = projectBean.cloneProject(projectId, userId);

                    switch (clone) {
                        case "406":
                            return Response.status(406).entity(failed).build();//o user está noutro projeto, não pode clonar este
                        case "408":
                            return Response.status(408).entity(unauthorized).build();// o user não fez parte do projeto, não o pode clonar
                        default:
                            return Response.status(200).entity(clone).build(); //devolve o id do projeto
                    }
                }
        }
    }

//---------Plano de execução do projeto----------

    //Plano de execução tem de ser concluido até à data final do concurso

    /**
     * Adicioanr nova tarefa
     */
    @POST
    @Path("/project/newTask")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response newTask(@HeaderParam("token") String token, @HeaderParam("userId") int userId, TaskDto taskdto) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:
                int projectId = taskdto.getProjectId();
                String validUser_on_Proj = projectBean.authenticateUserManager(projectId, userId);

                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();
                } else {

                    String task = projectBean.addNewTask(taskdto);

                    switch (task) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "405":
                            return Response.status(405).entity(failed).build();//há informação da tarefa nula.
                        case "406":
                            return Response.status(406).entity(failed).build();//não foi possivel obter a taskEntity
                        case "407":
                            return Response.status(407).entity(failed).build();//o projeto não está num estado que permita a sua edição
                        case "408":
                            return Response.status(408).entity(failed).build();//deadline igual ou posterior à data final do concurso
                        case "409":
                            return Response.status(409).entity(failed).build();//projeto não localizado
                        case "410":
                            return Response.status(410).entity(unauthorized).build();// existem tarefas precedentes que acabam depois da data da nova tarefa

                    }
                }
        }
        return Response.status(400).entity(failed).build();// outra falha
    }

    /**
     * Editar tarefa
     */
    @PUT
    @Path("/project_{projectId}/taskEdition_{taskId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response editTask(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("taskId") int taskId, @PathParam("projectId") int projectId, TaskDto taskdto) {

        String validLogin = appManage.authenticateUser(token, userId);


        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String validUser_on_Proj = projectBean.authenticateUserManager(projectId, userId);
                String validate_responsable_onTask = projectBean.authenticateTaskResponsable(taskId, userId);

                if (validUser_on_Proj.equals("404") && validate_responsable_onTask.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();
                } else {

                    String edit = projectBean.editTask(projectId, taskId, taskdto);

                    switch (edit) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "405":
                            return Response.status(405).entity(unauthorized).build();//o projeto encontra-se no estado finished ou cancelled. Não pdoe ser editado
                        case "406":
                            return Response.status(406).entity(failed).build();//a alteração na tarefa produz a ultrapassagem da data final do concurso ou uma data anterior à data atual
                        case "407":
                            return Response.status(407).entity(unauthorized).build();// o proj está num estado que não permite edição
                        case "408":
                            return Response.status(408).entity(unauthorized).build();//(novo startTime anterior à data de hoje/ deadline igual ou posterior à data final do concurso ou à data atual do sistema
                        case "409":
                            return Response.status(409).entity(failed).build();//projeto não encontrado
                        case "410":
                            return Response.status(410).entity(failed).build();//a alteração das datas da tarefa provoca sobreposições com outras tarefas.
                    }
                }
        }

        return Response.status(400).entity(failed).build();// outra falha
    }

    /**
     * Apagar tarefa
     */
    @DELETE
    @Path("/project_{projectId}/task_{taskId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response deleteTask(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("taskId") int taskId, @PathParam("projectId") int projectId) {
        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String validUser_on_Proj = projectBean.authenticateUserManager(projectId, userId);


                if (validUser_on_Proj.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();
                } else {

                    String delete = projectBean.deleteTask(projectId, taskId);
                    System.out.println("delete " + delete);

                    switch (delete) {
                        case "200":
                            return Response.status(200).entity(success).build();

                        case "405":
                            return Response.status(405).entity(unauthorized).build();//a task é uma task final.  Não pode ser apagada
                        case "406":
                            List<TaskDto> task_preceed = projectBean.preceedTaskList(taskId, projectId);
                            return Response.status(406).entity(task_preceed).build();// a tarefa selecionada precede outra(s) não pode ser apagada sem resolver os conflitos
                        case "407":
                            return Response.status(407).entity(unauthorized).build();//o rpojeto está cancelado, não pode ser mais modificado
                    }
                }
        }

        return Response.status(400).entity(failed).build();// outra falha
    }

    /**
     * Obter as tarefas do projeto ou informações de uma tarefa especifica
     */
    @GET
    @Path("/project_{projectId}/tasks/{taskId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getTask(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("taskId") int taskId, @PathParam("projectId") int projectId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String validUser_on_Proj = projectBean.authenticateUserManager(projectId, userId);

                String validateProjectMember = projectBean.authenticateProjectMember(projectId, userId);
                boolean validate_contestManager = contestBean.validateContestManager(userId);

                if (validUser_on_Proj.equals("404") && validateProjectMember.equals("404") && !validate_contestManager) {
                    return Response.status(404).entity(unauthorized).build();
                } else {
                    List<TaskDto> tasks = projectBean.getProjectTasks(projectId, taskId);

                    if (tasks.size() != 0) {
                        return Response.status(200).entity(tasks).build();
                    } else {
                        return Response.status(400).entity(failed).build();// falha ou não há tarefas a mostrar
                    }
                }
        }
    }

    /**
     * mudar o estado de uma tarefa para Planned, In Progress ou Finished
     */
    @PUT
    @Path("/project_{projectId}/task_{taskId}/{state}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response changeStatusTask(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("state") int state, @PathParam("taskId") int taskId, @PathParam("projectId") int projectId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String validUser_on_Proj = projectBean.authenticateUserManager(projectId, userId);
                String validate_responsable_onTask = projectBean.authenticateTaskResponsable(taskId, userId);

                if (validUser_on_Proj.equals("404") && validate_responsable_onTask.equals("404")) {
                    return Response.status(404).entity(unauthorized).build();
                } else {
                    //state: 1 - Planned; 2- In Progress; 3 - Finished
                    String newState = projectBean.changeTaskStatus(projectId, taskId, state);

                    switch (newState) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "405":
                            return Response.status(405).entity(unauthorized).build();//o projeto não se encontra no estado In Progress. A tarefa não pode ser alterada
                        case "406":
                            return Response.status(406).entity(failed).build();//o estado indicado não existe
                        case "407":
                            return Response.status(407).entity(unauthorized).build();//existem tarefas precedentes que nãoe stão concluidas
                        case "408":
                            return Response.status(408).entity(unauthorized).build();//a tarefa já foi concluida, este estado não pode ser revertido
                        case "409":
                            return Response.status(409).entity(failed).build();//concurso não encontrado
                        case "410":
                            return Response.status(410).entity(unauthorized).build();//iniciar a tarefa agora com a duração rpevista irá ultrapassar a data final do concurso. edite a duração antes de iniciar a tarefa
                    }
                }
        }
        return Response.status(400).entity(failed).build();// outra falha
    }

    //------------ CONCURSOS -----------

    /**
     * Obter info de todos os concursos ou de um concurso em especifico
     */
    //Obter info de todos os concursos ou só de um especifico
    //se contestId=0 traz todos os concursos
    @GET
    @Path("/contestInfo/{contestId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getAllContests(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("contestId") int contestId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                List<ContestDto> contests = contestBean.getAllContestsInfo(contestId);
                System.out.println(contests.size());
                if (contests != null) {
                    return Response.status(200).entity(contests).build();
                } else {
                    return Response.status(400).entity(failed).build();// outra falha
                }
        }
    }

    /**
     * Criar novo concurso
     */
    @POST
    @Path("/contest/new")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response createContest(@HeaderParam("token") String token, @HeaderParam("userId") int userId, ContestDto contestInfo) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                boolean validate_contestManager = contestBean.validateContestManager(userId);

                if (!validate_contestManager) {
                    return Response.status(404).entity(unauthorized).build();// o user não é gestor de concurso
                } else {

                    String create_Contest = contestBean.createContest(contestInfo);

                    switch (create_Contest) {
                        case "405":
                            return Response.status(405).entity(failed).build(); //o titulo está vazio. para criar o concurso é necessário que o titulo seja definido
                        case "407":
                            return Response.status(407).entity(failed).build(); //foi introduzida uma data anterior à de hoje
                        default:
                            return Response.status(200).entity(create_Contest).build();//devolve o id do concurso
                    }
                }
        }
        //  return Response.status(400).entity(failed).build();// outra falha
    }

    /**
     * editar Concurso/completar info de concurso
     */
    @PUT
    @Path("/contest/{contestId}/editInfo")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response editContest(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("contestId") int contestId, ContestDto contestInfo) {
        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                boolean validate_contestManager = contestBean.validateContestManager(userId);

                if (!validate_contestManager) {
                    return Response.status(404).entity(unauthorized).build();// o user não é gestor de concurso
                } else {

                    String edit_Contest = contestBean.editContest(contestId, contestInfo, false);

                    switch (edit_Contest) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "405":
                            return Response.status(405).entity(forbiden).build();//o concurso não se encontra no estado Planning, onde a edição é possivel
                    }
                }
        }
        return Response.status(400).entity(failed).build();// outra falha
    }

    /**
     * Editar detalhes e regras de um concurso
     */
    @PUT
    @Path("/contest/{contestId}/editDetailsRules_{details}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response editDetailsRules(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("contestId") int contestId, ContestDto contestInfo, @PathParam("details") boolean details) {
        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                boolean validate_contestManager = contestBean.validateContestManager(userId);

                if (!validate_contestManager) {
                    return Response.status(404).entity(unauthorized).build();// o user não é gestor de concurso
                } else {

                    String edit_Contest = contestBean.editdetails_and_rules(contestId, contestInfo, details);

                    switch (edit_Contest) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "405":
                            return Response.status(405).entity(forbiden).build();//o concurso não se encontra no estado Planning, onde a edição é possivel
                    }
                }
        }
        return Response.status(400).entity(failed).build();// outra falha
    }

    /**
     * Mudar o estado de um concurso para Open
     */
    @PUT
    @Path("/contest/{contestId}/open")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response openContest(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("contestId") int contestId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                boolean validate_contestManager = contestBean.validateContestManager(userId);

                if (!validate_contestManager) {
                    return Response.status(404).entity(unauthorized).build();// o user não é gestor de concurso
                } else {

                    String create_Contest = contestBean.openContest(contestId);

                    switch (create_Contest) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "405":
                            return Response.status(405).entity(failed).build(); //existe info em falta para concluir o concurso
                        //  case "406":
                        //       return Response.status(406).entity(unauthorized).build(); // já existe um outro concurso no estado OPEN
                    }
                }
        }
        return Response.status(400).entity(failed).build();// outra falha
    }

    /**
     * Criar novo concurso e definir o estado como Open
     */
    @POST
    @Path("/contest/fastNew")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response createFastContest(@HeaderParam("token") String token, @HeaderParam("userId") int userId, ContestDto contestInfo) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                boolean validate_contestManager = contestBean.validateContestManager(userId);

                if (!validate_contestManager) {
                    return Response.status(404).entity(unauthorized).build();// o user não é gestor de concurso
                } else {

                    String create_Contest = contestBean.createFastContest(contestInfo);

                    switch (create_Contest) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "405":
                            return Response.status(405).entity(failed).build(); //existe info em falta para concluir o concurso
                        case "406":
                            return Response.status(406).entity(unauthorized).build(); // já existe um outro concurso no estado OPEN
                        case "407":
                            return Response.status(407).entity(unauthorized).build(); //foi introduzida uma data anterior à de hoje

                    }
                }
        }
        return Response.status(400).entity(failed).build();// erro na criação de concurso
    }

    /**
     * Selecioanr projetos a serem executado no concurso
     */
    @PUT
    @Path("/contest/{contestId}/project/{projectId}_{accepted}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response selectProjects(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("contestId") int contestId, @PathParam("projectId") int projectId, @PathParam("accepted") boolean accepted) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                boolean validate_contestManager = contestBean.validateContestManager(userId);

                if (!validate_contestManager) {
                    return Response.status(404).entity(unauthorized).build();// o user não é gestor de concurso
                } else {

                    String selectProjects = contestBean.selectProtject_toContest(contestId, projectId, accepted);
                    System.out.println(selectProjects);
                    switch (selectProjects) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "405":
                            return Response.status(405).entity(failed).build(); //o concurso não está no estado onde é possivel a escolha de projetos
                        case "406":
                            return Response.status(406).entity(unauthorized).build();//o projeto já não se encontra no estado "Proposed for Contest"
                        case "407":
                            return Response.status(408).entity(unauthorized).build();//já não é possivel aceitar mais projetos.
                    }
                }
        }
        return Response.status(400).entity(failed).build();// erro na criação de concurso
    }

    /**
     * Selecionar projeto vencedor do concurso
     */
    @PUT
    @Path("/contest/{contestId}/winner/{projectId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response winnerProjects(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("contestId") int contestId, @PathParam("projectId") int projectId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                boolean validate_contestManager = contestBean.validateContestManager(userId);

                if (!validate_contestManager) {
                    return Response.status(404).entity(unauthorized).build();// o user não é gestor de concurso
                } else {

                    String selectProjects = contestBean.selectWinner_toContest(contestId, projectId);

                    switch (selectProjects) {
                        case "200":
                            return Response.status(200).entity(success).build();
                        case "405":
                            return Response.status(405).entity(failed).build(); //o concurso já tem um vencedor atribuido
                        case "406":
                            return Response.status(406).entity(unauthorized).build();//o projeto selecionado não pode ser o vencedor do concurso. Status do proj é o incorreto
                    }
                }
        }
        return Response.status(400).entity(failed).build();// erro na criação de concurso
    }

    /**
     * Obter os states dos concursos
     */
    @GET
    @Path("/contestState/{userId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getContestStates(@HeaderParam("token") String token, @PathParam("userId") int userId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                List<String> states = appManage.getContestStates();

                if (states != null) {
                    return Response.status(200).entity(states).build();
                }
                return Response.status(400).entity(failed).build();// outra falha
        }
    }

    /**
     * Obter a lista de vencedores de concursos
     */
    @GET
    @Path("/contestwinners")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getContestWinners(@HeaderParam("token") String token, @HeaderParam("userId") int userId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                List<ContestDto> winners = contestBean.getContestWinners();

                if (winners != null) {
                    return Response.status(200).entity(winners).build();
                }
                return Response.status(400).entity(failed).build();// outra falha
        }
    }

    /**
     * obter estatistica do concurso
     */
    @GET
    @Path("/contestStatistic/{contestId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getcontestStatistic(@HeaderParam("token") String token, @HeaderParam("userId") int userId, @PathParam("contestId") int contestId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                boolean validate_contestManager = contestBean.validateContestManager(userId);

                if (!validate_contestManager) {
                    return Response.status(404).entity(unauthorized).build();// o user não é gestor de concurso
                } else {

                    StatisticDto stat = contestBean.contestStatistic(contestId);

                    if (stat != null) {
                        return Response.status(200).entity(stat).build();
                    } else {
                        return Response.status(400).entity(failed).build();//o projeto selecionado não pode ser o vencedor do concurso. Status do proj é o incorreto
                    }
                }
        }
    }
    //------------ INFO GERAL -----------

    /**
     * obter info de todos os workplaces
     */
    @GET
    @Path("/workPlaces/{userId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getWorkPlaces(@HeaderParam("token") String token, @PathParam("userId") int userId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                List<Local> workPlacesList = appManage.getAllWorkPlaces();

                if (workPlacesList != null) {
                    return Response.status(200).entity(workPlacesList).build();
                }
                return Response.status(400).entity(failed).build();// outra falha
        }
    }

    /**
     * obter state dos projetos
     */
    @GET
    @Path("/projectState/{userId}")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response getprojStates(@HeaderParam("token") String token, @PathParam("userId") int userId) {

        String validLogin = appManage.authenticateUser(token, userId);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                List<String> states = appManage.getProjStates();

                if (states != null) {
                    return Response.status(200).entity(states).build();
                }
                return Response.status(400).entity(failed).build();// outra falha
        }
    }

    //-----------------SUPER ADMIN--------------------------

    /**
     * adicionar um workplace pelo SuperAdmin
     */
    @POST
    @Path("/newWorkPlace")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response newWorkplace(@HeaderParam("token") String token, @HeaderParam("id") int id, String place) {
        System.out.println(place);
        String validLogin = appManage.authenticateAdmin(token, id);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String added = appManage.addWorkPlace(place);


                switch (added) {
                    case "400":
                        return Response.status(400).entity(failed).build();// outra falha
                    case "401":
                        return Response.status(401).entity(unauthorized).build();// Nome do Local já existe
                    default:
                        return Response.status(200).entity(success).build();
                }
        }
    }

    /**
     * Adicionar uma nova categoria de Skill pelo SuperAdmin
     */
    @POST
    @Path("/newCategory")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response newCategory(@HeaderParam("token") String token, @HeaderParam("id") int id, String category) {

        String validLogin = appManage.authenticateAdmin(token, id);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String added = appManage.addCategory(category);

                switch (added) {
                    case "400":
                        return Response.status(400).entity(failed).build();// outra falha
                    case "401":
                        return Response.status(401).entity(unauthorized).build();// Nome do Local já existe
                    default:
                        return Response.status(200).entity(success).build();
                }
        }
    }

    /**
     * Adicionar um state novo pelo SuperAdmin
     */
    @POST
    @Path("/newState")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response newState(@HeaderParam("token") String token, @HeaderParam("id") int id, String state) {

        String validLogin = appManage.authenticateAdmin(token, id);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String added = appManage.addState(state);

                switch (added) {
                    case "400":
                        return Response.status(400).entity(failed).build();// outra falha
                    case "401":
                        return Response.status(401).entity(unauthorized).build();// Nome do State já existe
                    default:
                        return Response.status(200).entity(success).build();
                }
        }
    }

    /**
     * suspender um workplace/ativar um workplace
     */
    //Suspender um WorkPlace -> passar o seu estado para DELETED; faz tb o contrário->ativa o workplace
    @PUT
    @Path("/workPlace")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response remove_active_WorkPlace(@HeaderParam("token") String token, @HeaderParam("id") int id, String place) {

        String validLogin = appManage.authenticateAdmin(token, id);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String operation = appManage.changeRoleOfWorkPlace(place);

                switch (operation) {
                    case "400":
                        return Response.status(400).entity(failed).build();//
                    default:
                        return Response.status(200).entity(success).build();
                }
        }
    }

    /**
     * Promover/Despromover um user a Gestor de concurso
     */
    //promover/despromover um User a Gestor de Concurso - contest Manager
    @PUT
    @Path("/user/{userId}/contestManager")
    @Consumes(MediaType.APPLICATION_JSON)
    @Produces(MediaType.APPLICATION_JSON)
    public Response addContestManager(@HeaderParam("token") String token, @HeaderParam("id") int id, @PathParam("userId") int userId) {

        String validLogin = appManage.authenticateAdmin(token, id);

        switch (validLogin) {
            case "401": //token vazio
                return Response.status(401).entity(forbiden).build();
            case "402"://unauthorized - user logged diferente do userId
                return Response.status(402).entity(unauthorized).build();
            case "403"://unauthorized
                return Response.status(403).entity(unauthorized).build();
            default:

                String operation = appManage.changeRole_ContestManager(userId);

                switch (operation) {
                    case "400":
                        return Response.status(400).entity(failed).build();//
                    case "405":
                        return Response.status(405).entity(failed).build();//user está num projeto, não pode ser manager de um concurso
                    default:
                        return Response.status(200).entity(success).build();
                }
        }
    }

}
