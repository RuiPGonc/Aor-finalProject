package sendMail;

import entity.User;
import jakarta.mail.Message;
import jakarta.mail.Session;
import jakarta.mail.Transport;
import jakarta.mail.internet.InternetAddress;
import jakarta.mail.internet.MimeMessage;

import java.util.Date;


public class EmailUtil {
    public static void sendRegistationEmail(Session session,User user,String tokenLink) {
        try {
            MimeMessage msg = new MimeMessage(session);
            //set message headers

            msg.addHeader("Content-type","text/HTML; charset=UTF-8");
            msg.addHeader("format","flowed");
            msg.addHeader("Content-Transfer-Encoding","8bit");

            msg.setFrom(new InternetAddress("ruigoncalves@student.dei.uc.pt","New User Registration"));

            //String toEmail="ruipgonc@gmail.com";
            String toEmail=user.getEmail();
            msg.setReplyTo(InternetAddress.parse(toEmail,false));
            String emailSubject="Account Confirmation";
            msg.setSubject(emailSubject,"UTF-8");

            String nomeString=user.getFirstName();
            String bodyText="Hello "+nomeString+","
                    + "\nBe welcome to Innovation Lab Management!\n\n"
                    + "To confirm your account click on the below link:"
                    + "\n\n"+tokenLink
                    + "\n\n\n"
                    + "Thank you!";
            msg.setText(bodyText,"UTF-8");

            msg.setSentDate(new Date());

            msg.setRecipients(Message.RecipientType.TO, InternetAddress.parse(toEmail,false));
            System.out.println("Message is ready");
            Transport.send(msg);

            System.out.println("Email sent Successfuly!");

        }catch(Exception e) {
            System.out.println("Email sending error");
            return;
        }
    }
    public static void sendNewPasswordEmail(Session session,User user,String tokenLink) {
        try {
            MimeMessage msg = new MimeMessage(session);
            //set message headers

            msg.addHeader("Content-type","text/HTML; charset=UTF-8");
            msg.addHeader("format","flowed");
            msg.addHeader("Content-Transfer-Encoding","8bit");

            msg.setFrom(new InternetAddress("ruigoncalves@student.dei.uc.pt","Restore Password"));

            //String toEmail="ruipgonc@gmail.com";
            String toEmail=user.getEmail();
            msg.setReplyTo(InternetAddress.parse(toEmail,false));
            String emailSubject="Account Confirmation";
            msg.setSubject(emailSubject,"UTF-8");

            String nomeString=user.getFirstName();
            String bodyText="Hello "+nomeString+","
                    + "\nTo complete password restore click on the bellow link:"
                    + "\n\n"+tokenLink
                    + "\n\n\n"
                    + "Thank you!";
            msg.setText(bodyText,"UTF-8");

            msg.setSentDate(new Date());

            msg.setRecipients(Message.RecipientType.TO, InternetAddress.parse(toEmail,false));
            System.out.println("Message is ready");

            Transport.send(msg);

            System.out.println("Email sent Successfuly!");

        }catch (Exception e) {
            System.out.println("Email sending error");
            return;		}

    }
}
