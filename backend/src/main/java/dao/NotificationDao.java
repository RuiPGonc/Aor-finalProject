package dao;

import entity.Message;
import entity.Notifications;
import entity.User;
import jakarta.ejb.Stateless;
import jakarta.persistence.TypedQuery;

import java.util.ArrayList;
import java.util.List;

@Stateless
public class NotificationDao  extends AbstractDao<Notifications> {
    private static final long serialVersionUID = 1L;

    public NotificationDao() {
        super(Notifications.class);
    }

    public Notifications getNotifById(int notifId){
       Notifications notif=new Notifications();

        // Query for a List of objects.
        try {
            TypedQuery<Notifications> query = em.createNamedQuery("Notifications.findNotificationById", Notifications.class);
            query.setParameter("id", notifId);

            notif = query.getSingleResult();

        } catch (Exception e) {

            e.printStackTrace();
        }
        return notif;


    }

    public List<Notifications> getUserNotifsById(int to_userId) {
        List<Notifications> notifs = new ArrayList<>();
        System.out.println(to_userId);
        try {
            TypedQuery<Notifications> query = em.createNamedQuery("Notifications.findUserNotificationByUserId", Notifications.class);
            query.setParameter("to_userId",to_userId);
            notifs = query.getResultList();

        } catch (Exception e) {
            e.printStackTrace();
        }
        System.out.println(notifs.size());
        return notifs;
    }

}
