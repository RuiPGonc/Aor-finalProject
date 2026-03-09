package entity;

import java.io.Serializable;
import java.util.Calendar;
import java.util.Random;

import jakarta.persistence.*;
import org.apache.commons.codec.digest.DigestUtils;

import enumClass.EmailType;

@Entity
@Table(name="EmailNotification")
@NamedQuery(name="EmailNotification.findNotifification_by_token", query="SELECT n FROM EmailNotification n WHERE n.token=:token")
public class EmailNotification implements Serializable {


    private static final long serialVersionUID = 1L;

    @Id
    @Column(name="token",nullable = false, unique = true, updatable = false)
    private String token;

    @Column(name = "OperationTime", nullable = false, unique = false, updatable = false)
    private long operationTime;

    @Column(name = "notificationType", nullable = false, unique = false, updatable = false)
    @Enumerated(EnumType.STRING)
    private EmailType notificationType;
    @Transient
    private long registerTime=1800000; // 30min em miliseg.;
    @Transient
    private long passwordRecoverTime=900000; // 15min em miliseg.;

    public EmailNotification() {}

    public EmailNotification(EmailType notificationType ) {
        this.token=createToken();
        this.notificationType=notificationType;
        this.operationTime=createOperationTime(notificationType);
    }

    public long getRegisterTime() {
        return registerTime;
    }

    public void setRegisterTime(long registerTime) {
        this.registerTime = registerTime;
    }

    public long getPasswordRecoverTime() {
        return passwordRecoverTime;
    }

    public void setPasswordRecoverTime(long passwordRecoverTime) {
        this.passwordRecoverTime = passwordRecoverTime;
    }

    public String getToken() {
        return token;
    }


    public long getOperationTime() {
        return operationTime;
    }

    public void setOperationTime(long operationTime) {
        this.operationTime = operationTime;
    }

    public EmailType getNotificationType() {
        return notificationType;
    }

    public void setNotificationType(EmailType type) {
        this.notificationType = type;
    }

    public String createToken() {
        long time=System.currentTimeMillis();
        Random random = new Random();
        int num = random.nextInt(9000) + 1000; //número aleatório de 4 digitos
        String numString=num+time+"";
        return  DigestUtils.md5Hex(numString).toUpperCase();
    }

    public long createOperationTime(EmailType notificationType) { // definir tempos diferentes para operações/emails diferentes??
        long time=0;
        if(notificationType == EmailType.NEWPASSWORD) { //se for um mail para definição da pass tem uma validade de 15 minutos
            time = passwordRecoverTime; // 15min em miliseg.
        }else {// se for outro tipo de mail tem validade de 30 minutos
            time =registerTime; // 30min em miliseg.

        }
        long timeOp = Calendar.getInstance().getTimeInMillis() + time;
        return timeOp;
    }



}
