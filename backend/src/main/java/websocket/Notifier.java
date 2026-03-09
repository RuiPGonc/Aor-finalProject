package websocket;

import java.io.IOException;
import java.util.ArrayList;
import java.util.HashMap;

import bean.UserBean;
import com.fasterxml.jackson.databind.ObjectMapper;

import bean.AppManagement;
import dao.SessionDao;
import entity.LoginSession;
import jakarta.ejb.EJB;
import jakarta.inject.Inject;
import jakarta.websocket.CloseReason;
import jakarta.websocket.OnClose;
import jakarta.websocket.OnMessage;
import jakarta.websocket.OnOpen;
import jakarta.websocket.Session;
import jakarta.websocket.server.PathParam;
import jakarta.websocket.server.ServerEndpoint;

@ServerEndpoint("/websocket/notifier/{token}")
public class Notifier {

    @Inject
    UserBean userBean;

    static HashMap<String, Session> sessions = new HashMap<String, Session>();

    @OnOpen
    public void notifierOnOpen(Session session, @PathParam("token") String token) {
        System.out.println("webSocket opened: " + token);

        String authenticateUser = userBean.authenticateUser(token);
        if (authenticateUser.equals("200")) {
            sessions.put(token, session);
        } else {
            System.out.println("Something went wrong! Code:" + authenticateUser);
        }

    }

    @OnClose
    public void notifierOnClose(Session session, CloseReason reason) {
        System.out.println("WebSocket connection closed with CloseCode: " + reason.getCloseCode());
        for (String key : sessions.keySet()) {
            if (sessions.get(key) == session) {
                sessions.remove(key);
            }
        }
    }

    @OnMessage
    public String newMessage(String msg) {
        System.out.println("A new message is recived: " + msg + "'");
        return ("Message Recived");

    }

    public static void send(String message, String token) {
        Session session = sessions.get(token);

        if (session != null) {
            try {
                System.out.println("sending......" + message);
                session.getBasicRemote().sendText(message);
            } catch (IOException e) {
                System.out.println("Something went wrong!");
            }
        }
    }

    public static void sendNotification(Object obj, String tokenTo) {
        System.out.println("************************  8   *******************************");

        Session session = null;
        try {
            session = sessions.get(tokenTo);
        } catch (Exception e) {
            System.out.println("it doesn't exist any session with this token");
        }

        try {
            ObjectMapper mapper = new ObjectMapper();
            String json = mapper.writeValueAsString(obj);
            session.getBasicRemote().sendText(json);
        } catch (Exception e) {
            System.out.println("Something went wrong! " + e);
        }
    }

}
