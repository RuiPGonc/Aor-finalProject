package entity;

import jakarta.persistence.*;

import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.Date;

@Entity
@Table(name = "Notifications")
@NamedQuery(name = "Notifications.findNotificationById", query = "SELECT m FROM Notifications m WHERE m.id = :id")
@NamedQuery(name = "Notifications.findUserNotificationByUserId", query = "SELECT m FROM Notifications m WHERE m.to_userId = :to_userId")
public class Notifications implements Serializable {
    private static final long serialVersionUID = 1L;
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_notif", nullable = false, unique = true, updatable = false)
    private int id;
    @Column(name = "title_notif", nullable = false, unique = false, updatable = false)
    private String title;
    @Column(name = "body_notif", nullable = false, unique = false, updatable = false,length = 500)
    private String body;
    @Column(name = "time_mark", nullable = false, unique = false, updatable = true)
    private LocalDateTime timeMark;
    @Column(name="to_userId",nullable=true, unique = false, updatable = false)
    private int to_userId;
    @ManyToOne
    private User ownerNotif;
    private boolean response=false;
    private boolean read_notif=false;
    public Notifications(String title, String body, int to_userId, User ownerNotif) {
        this.title = title;
        this.body = body;
        this.timeMark = LocalDateTime.now();
        this.to_userId = to_userId;
        this.ownerNotif = ownerNotif;
    }
    public Notifications() {
    }

    public boolean isRead() {
        return read_notif;
    }

    public void setRead(boolean read) {
        this.read_notif = read;
    }

    public boolean isResponse() {
        return response;
    }

    public void setResponse(boolean response) {
        this.response = response;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getBody() {
        return body;
    }

    public void setBody(String body) {
        this.body = body;
    }

    public LocalDateTime getTimeMark() {
        return timeMark;
    }

    public void setTimeMark(LocalDateTime timeMark) {
        this.timeMark = timeMark;
    }

    public int getTo_userId() {
        return to_userId;
    }

    public void setTo_userId(int to_userId) {
        this.to_userId = to_userId;
    }

    public User getOwnerNotif() {
        return ownerNotif;
    }

    public void setOwnerNotif(User ownerNotif) {
        this.ownerNotif = ownerNotif;
    }
}
