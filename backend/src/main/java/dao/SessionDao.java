package dao;

import entity.Contest;
import entity.LoginSession;
import entity.User;
import jakarta.ejb.Stateless;
import jakarta.persistence.NoResultException;
import jakarta.persistence.TypedQuery;

import java.util.ArrayList;
@Stateless
public class SessionDao extends AbstractDao<LoginSession> {
    private static final long serialVersionUID = 1L;

    public SessionDao() {
        super(LoginSession.class);
    }

    public User findUserById(long userid) {
        LoginSession ent = null;
        User userSession = null;

        try {
//todo:xx
            TypedQuery<LoginSession> query = em.createNamedQuery("LoginSession.findTokenById", LoginSession.class);
            query.setParameter("userid", userid);
            ent = query.getSingleResult();


            userSession = ent.getSessionOwner();

        } catch (NoResultException e) {
            ent = null;
        } catch (Exception e) {

            e.printStackTrace();
            return null;
        }

        return userSession;
    }
//todo:xx
    public LoginSession findSessionByToken(String token) {
        LoginSession session = null;

        try {
            TypedQuery<LoginSession> query = em.createNamedQuery("LoginSession.findSessionByToken", LoginSession.class);
                   query.setParameter("token", token);
                   session=query.getSingleResult();

        } catch (NoResultException e) {
            session = null;
        } catch (Exception e) {

            e.printStackTrace();
            return null;
        }
        return session;
    }

    public void persistSession(LoginSession newSession) {
        try {
            this.persist(newSession);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }

    public String findTokenByUserId(int userId) {
       // System.out.println("******************    findTokenByUserId");
        ArrayList<LoginSession> sessionUserList = new ArrayList<>();
        String token = null;
        try {

            sessionUserList = (ArrayList<LoginSession>) em
                    .createNamedQuery("LoginSession.findTokenById", LoginSession.class).setParameter("userId", userId)
                    .getResultList();
          //  System.out.println(sessionUserList.size());
            // sessionUserList = ent.getToken();
            for (LoginSession s : sessionUserList) {
                if (s.getSessionOwner().getUserId() == userId) {
                    token = s.getToken();
           //         System.out.println("tokeen user to   -"+token);
                }
            }

        } catch (NoResultException e) {
            token = null;
        } catch (Exception e) {

            e.printStackTrace();
            return null;
        }

        return token;
    }

    public ArrayList<LoginSession> findSessions_ByuserToken(String token) {
        try {
        LoginSession sessionUser = findSessionByToken(token);
        long userId = sessionUser.getSessionOwner().getUserId();
       // System.out.println("******************** userid ->"+userId);

        ArrayList<LoginSession> list = new ArrayList<>() ;

        // Query for a List of objects.

            list = (ArrayList<LoginSession>) em.createQuery("SELECT s FROM LoginSession s", LoginSession.class)
                    .getResultList();
            // list = (ArrayList<SessionLogin>) query;

            ArrayList<LoginSession> userList = new ArrayList<>();
         //   System.out.println("********************* 1 ********************");
            for (LoginSession element : list) {
                if (element.getSessionOwner().getUserId() == userId) {
            //        System.out.println("********************* 2 ********************");

                    userList.add(element);
                }
            }
            return userList;

        } catch (Exception e) {
            e.printStackTrace();
            return null;
        }
    }

    public long numSessionsActived() {
        long result=0;
        try {
            TypedQuery<Long> query = em.createQuery("SELECT COUNT(DISTINCT sessionOwner.userId) FROM LoginSession", Long.class);

            result = query.getSingleResult().longValue();

        } catch (Exception e) {
            System.err.println("nsa "+e.getLocalizedMessage());
            //e.printStackTrace();
        }
        return result;
    }


}
