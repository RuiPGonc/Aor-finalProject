package sendMail;

import entity.User;
import jakarta.mail.Authenticator;
import jakarta.mail.PasswordAuthentication;
import jakarta.mail.Session;

import java.util.Properties;

public class TLSEmail {

    private Properties props;
    private Authenticator auth;

    /**
     * Outgoing Mail (SMTP) Server
     * requires TLS or SSL: smtp.gmail.com (use authentication)
     * Use Authentication: Yes
     * Port for TLS/STARTTLS: 587
     */

    //public static Session createTLSSession(String toEmail) {return Session.getInstance()}
    public void EmailSender() {

        final String fromEmail = "ruigoncalves@student.dei.uc.pt"; // requires valid gmail id

        final String password = "uh7KsAD5"; // correct password for gmail id

        //String toEmail="ruipgonc@gmail.com";
        System.out.println("TLSEmail Start");
        props = new Properties();
        //Properties props = new Properties();

        this.props.put("mail.smtp.host", "smtp.dei.uc.pt"); // SMTP Host estava "smtp.gmail.com"

        this.props.put("mail.smtp.port", "587"); // TLS Port

        this.props.put("mail.smtp.auth", "true"); // enable authentication

        this.props.put("mail.smtp.starttls.enable", "true"); // enable STARTTLS


        // create Authenticator object to pass in Session.getInstance argument
        this.auth = new Authenticator() {

            // override the getPasswordAuthentication method
            protected PasswordAuthentication getPasswordAuthentication() {
                return new PasswordAuthentication(fromEmail, password);
            }

        };

    }

    public void sendRegistrationEmail(String tokenLink, User user) {
        EmailSender();
        Session session = Session.getInstance(props, auth);
          EmailUtil.sendRegistationEmail(session, user, tokenLink);

    }

    public void sendNewPasswordEmail(String tokenLink, User user) {
        EmailSender();
        Session session = Session.getInstance(props, auth);
        EmailUtil.sendNewPasswordEmail(session, user, tokenLink);
    }


}
