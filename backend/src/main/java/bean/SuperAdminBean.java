package bean;

import dao.SessionDao;
import dto.TokenAdminDto;
import entity.LoginSession;
import entity.SuperAdmin;
import entity.User;
import jakarta.ejb.EJB;
import jakarta.enterprise.context.RequestScoped;
import org.apache.commons.codec.digest.DigestUtils;
import org.apache.logging.log4j.LogManager;
import org.apache.logging.log4j.Logger;

import java.io.Serializable;

@RequestScoped
public class SuperAdminBean implements Serializable {
    private static final long serialVersionUID = 1L;
    @EJB
    SessionDao sessionDao;
    private static final Logger logger = LogManager.getLogger(SuperAdmin.class);

    public TokenAdminDto validateLogin(String email,String passwordLoged){
        logger.info("Prepair Login of superAdmin");
        TokenAdminDto response= new TokenAdminDto();

        String passwordCripted= DigestUtils.md5Hex(passwordLoged);
        if (passwordCripted.isBlank() || passwordCripted.isEmpty() || email.isBlank() || email.isEmpty()) {
            response.setStatus("400");
            return response;
        }
        SuperAdmin admin=new SuperAdmin();

        if(email.equals(admin.getEmail()) && passwordCripted.equals(admin.getPassword())){
            LoginSession newSession = new LoginSession(admin);

            sessionDao.persist(newSession);

          response.setEmail(email);
          response.setStatus("200");
          response.setToken(newSession.getToken());
          response.setId(admin.getId());
        } else {
            logger.info("user not authenticated");
            response.setStatus("401"); // user não autenticado
        }
        return response;
    }
}
