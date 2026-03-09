package entity;

import jakarta.persistence.*;
import jakarta.xml.bind.annotation.XmlRootElement;

import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.Date;
import java.util.List;
@Entity
@Table(name="Message")
@NamedQuery(name = "Message.findMessageByChannelId", query = "SELECT m FROM Message m WHERE m.channel.id = :channelId")
@NamedQuery(name = "Message.findMessagesById", query = "SELECT m FROM Message m WHERE m.ownerMessage.userId = :userId")
public class Message implements Serializable {
    private static final long serialVersionUID = 1L;
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id", nullable = false, unique = true, updatable = false)
    private int id;
    @Column(name = "message", nullable = false, unique = false, updatable = false)
    private String message;
    @ManyToOne(fetch = FetchType.EAGER)
    private User ownerMessage;
    @Column(name = "time mark", nullable = false, unique = false, updatable = false)
    private LocalDateTime timeMark;
    @ManyToMany(fetch = FetchType.EAGER)
       List<User> users_To;
    @OneToOne
    private Channel channel;
    public Message() {
    }

    public Message(String message, User ownerMessage,Channel channel) {
        this.message = message;
        this.ownerMessage = ownerMessage;
      //  this.users_To = users_To;
        this.timeMark=LocalDateTime.now();
        this.channel=channel;
    }
    public Message(String message, User ownerMessage,List<User> users_To,Channel channel) {
        this.message = message;
        this.ownerMessage = ownerMessage;
        this.users_To = users_To;
        this.timeMark=LocalDateTime.now();
        this.channel=channel;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public Channel getChannel() {
        return channel;
    }

    public void setChannel(Channel channel) {
        this.channel = channel;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public User getOwnerMessage() {
        return ownerMessage;
    }

    public void setOwnerMessage(User ownerMessage) {
        this.ownerMessage = ownerMessage;
    }

    public LocalDateTime getTimeMark() {
        return timeMark;
    }

    public void setTimeMark(LocalDateTime timeMark) {
        this.timeMark = timeMark;
    }

    public List<User> getUsers_To() {
        return users_To;
    }

    public void setUsers_To(List<User> users_To) {
        this.users_To = users_To;
    }
}
