package websocket;

import bean.UserBean;
import com.fasterxml.jackson.databind.ObjectMapper;
import jakarta.inject.Inject;
import jakarta.websocket.*;
import jakarta.websocket.server.PathParam;
import jakarta.websocket.server.ServerEndpoint;

import java.io.IOException;
import java.util.HashMap;

@ServerEndpoint("/websocket/message/{token}")
public class MessageWS {

    @Inject
    UserBean userBean;

    static HashMap<String, Session> sessions = new HashMap<String, Session>();

    @OnOpen
    public void MessageOnOpen(Session session, @PathParam("token") String token) {
        System.out.println("webSocket opened: " + token);

        String authenticateUser = userBean.authenticateUser(token);
        if (authenticateUser.equals("200")) {
            sessions.put(token, session);
        } else {
            System.out.println("Something went wrong! Code:" + authenticateUser);
        }

    }

    @OnClose
    public void messageOnClose(Session session, CloseReason reason) {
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

    public static void sendMessage(Object obj, String tokenTo) {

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
