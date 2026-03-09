package dao;

import entity.EmailNotification;
import jakarta.ejb.Stateless;
import jakarta.persistence.TypedQuery;

@Stateless
public class EmailNotificationDao extends AbstractDao<EmailNotification> {
    private static final long serialVersionUID = 1L;

    public EmailNotificationDao() {
        super(EmailNotification.class);
    }
    public void persistNewEmailNotif(EmailNotification notif) {
        try {
            this.persist(notif);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
    //todo:xx
    public EmailNotification getNotification(String token) {
        EmailNotification notification = new EmailNotification();

        try {

           TypedQuery<EmailNotification> query= em.createNamedQuery("EmailNotification.findNotifification_by_token",EmailNotification.class);
                   query.setParameter("token",token);

                   notification=query.getSingleResult();

        }catch (Exception e){
            e.printStackTrace();
        }
        return notification;
    }
}
