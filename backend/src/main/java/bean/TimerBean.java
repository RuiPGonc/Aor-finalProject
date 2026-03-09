package bean;

import dao.ContestDao;
import dao.SessionDao;
import dto.MessagesDto;
import dto.NotificationsDto;
import entity.Contest;
import entity.LoginSession;
import jakarta.ejb.EJB;
import jakarta.ejb.Schedule;
import jakarta.ejb.Singleton;
import jakarta.inject.Inject;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;
import org.apache.logging.log4j.core.net.Advertiser;
import jakarta.transaction.Transactional;
import websocket.MessageWS;
import websocket.Notifier;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Singleton
public class TimerBean {
    @EJB
    ConfigurationBean configBean; //TODO: EJB com um bean? Não seria @Inject?
    @EJB
    ContestDao contestDao;
    @Inject
    ContestBean contestBean;
@EJB
    SessionDao sessionDao;
    private static final Logger logger =  LogManager.getLogger(TimerBean.class);
    public LocalDateTime time_now=LocalDateTime.now();

    // this automatic is set to expire every 60 seconds
    @Transactional
    @Schedule(second = "*/60", minute = "*", hour = "*")
    public void checkContests_Times() {
        System.out.println("************************** Ativou o timer");
      contestBean.check_ContestsTimers();

    }

    public void notificationUpdate(NotificationsDto notification, String token) {
        System.out.println("************************  notificationUpdate");
        try {
            ArrayList<LoginSession> sessionList = sessionDao.findSessions_ByuserToken(token);

            System.out.println("************************  6   *******************************");


            for (LoginSession s : sessionList) {
                String tokenTo = s.getToken();
                System.out.println("************************  7   *******************************");

                //System.out.println("************************  notificationUpdate     AAAAA");

                Notifier.sendNotification(notification, tokenTo);
            }
        } catch (Exception e) {
            logger.error(e);
        }
    }
    public void messageUpdate(MessagesDto msg, String token) {
           System.out.println("************************  MessageUpdate");
        ArrayList<LoginSession> sessionList = sessionDao.findSessions_ByuserToken(token);


        for (LoginSession s : sessionList) {
            String tokenTo = s.getToken();

            MessageWS.sendMessage(msg, tokenTo);
        }
    }

}
