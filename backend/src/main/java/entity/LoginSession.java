package entity;


import jakarta.persistence.*;
import org.apache.commons.codec.digest.DigestUtils;

import java.io.Serializable;
import java.util.Calendar;

@Entity
@Table(name="Login Session")
@NamedQuery(name = "LoginSession.findTokenById", query = "SELECT u FROM LoginSession u WHERE u.sessionOwner.userId = :userId")
@NamedQuery(name = "LoginSession.findSessionByToken", query = "SELECT u FROM LoginSession u WHERE u.token = :token")
public class LoginSession implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id", nullable = false, unique = true, updatable = false)
    private long id;
    @Column(name="token", nullable=true, unique = true, updatable = true)
    private String token=null;
    @Column(name="Session_Time", nullable=true, unique = false, updatable = true)
    private long timeSessionLoged;
    @ManyToOne
    private User sessionOwner;

    private boolean superAdmin;
    @Transient
    private int timeOutSession =900000; // 15min em miliseg.;
    @Transient
    private int timeOutSessionSuport =300000; // 5min em miliseg.;
    public LoginSession() {}

    public LoginSession(User sessionOwner) {
        this.sessionOwner=sessionOwner;
        this.token=createToken(sessionOwner.getEmail());
        this.timeSessionLoged=createTimeSession(timeOutSession);
    }
    public LoginSession(SuperAdmin admin) {
       this.superAdmin=true;
        this.token=createToken(admin.getEmail());
        this.timeSessionLoged=createTimeSession(timeOutSessionSuport);
    }

    public boolean isSuperAdmin() {
        return superAdmin;
    }

    public void setSuperAdmin(boolean superAdmin) {
        this.superAdmin = superAdmin;
    }

    public int getTimeOutSession() {
        return timeOutSession;
    }

    public void setTimeOutSession(int timeOutSession) {
        this.timeOutSession = timeOutSession;
    }

    public long getTimeSessionLoged() {
        return timeSessionLoged;
    }

    public void setTimeSessionLoged(long timeSessionLoged) {
        this.timeSessionLoged = timeSessionLoged;
    }
    public String getToken() {
        return token;
    }

    public String createToken(String username) {
        long time=System.currentTimeMillis();
        String timeString=username+time;
        this.token =  DigestUtils.md5Hex(timeString).toUpperCase();
        return token;
    }

    public void setToken(String token) {
        this.token=token;
    }

    public User getSessionOwner() {
        return sessionOwner;
    }

    public void setSessionOwner(User sessionOwner) {
        this.sessionOwner = sessionOwner;
    }
    public long createTimeSession(int sessionTime ) {
        long timeSession = Calendar.getInstance().getTimeInMillis() + sessionTime;
        return timeSession;
    }
}
