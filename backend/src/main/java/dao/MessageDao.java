package dao;

import dto.MessagesDto;
import entity.Message;
import entity.Notifications;
import entity.User;
import jakarta.ejb.Stateless;
import jakarta.persistence.TypedQuery;

import java.util.ArrayList;
import java.util.List;

@Stateless
public class MessageDao  extends AbstractDao<Message> {
    private static final long serialVersionUID = 1L;

    public MessageDao() {
        super(Message.class);
    }

    public List<Message> findMessagesByChannelId(String channelId) {
        List<Message> messages=new ArrayList<>();

        // Query for a List of objects.
        try {
            TypedQuery<Message> query = em.createNamedQuery("Message.findMessageByChannelId", Message.class);
            query.setParameter("channelId", channelId);

            messages = query.getResultList();

        } catch (Exception e) {

            e.printStackTrace();
        }
        return messages;
    }

public List<Message> getMessagesByOwnerId(int userId){
    ArrayList<Message> messageList= new ArrayList<Message>();

    // Query for a List of objects.
    try {
        TypedQuery<Message> query = em.createQuery("SELECT m FROM Message m",Message.class);

        messageList= (ArrayList<Message>) query.getResultList();

        ArrayList<Message> userNotif = new ArrayList<Message>();

        for (Message element : messageList) {
            if (element.getOwnerMessage().getUserId()==userId) {
                userNotif.add(element);
            }
        }

        return userNotif;

    } catch (Exception e) {
        e.printStackTrace();
        return null;
    }
}


}
