package dao;

import entity.Local;
import entity.User;
import jakarta.ejb.Stateless;
import jakarta.persistence.TypedQuery;

import java.util.ArrayList;
import java.util.List;

@Stateless
public class UserDao  extends AbstractDao<User> {

    private static final long serialVersionUID = 1L;

    public UserDao() {
        super(User.class);
    }

    public User getUserByEmail(String emailComAspas) {
        User user = new User();
        String email = emailComAspas.replaceAll("\"", "");
        try {
            TypedQuery<User> query = em.createNamedQuery("User.findUserByEmail", User.class);
            query.setParameter("email", email);

            user = query.getSingleResult();

        } catch (Exception e) {
            e.printStackTrace();
        }
        return user;
    }
    public List<User> getAllUsers() {
        List<User> users = new ArrayList<>();

        try {
            TypedQuery<User> query = em.createQuery("SELECT u FROM User u", User.class);

            users = query.getResultList();

        } catch (Exception e) {
            e.printStackTrace();
        }
        return users;
    }
    public void persistNewUser(User user) {
        try {
            this.persist(user);
        } catch (Exception e) {
            e.printStackTrace();
        }
    }
    public User getUserByUsername(String username) {
        User user = null;

        // Query for a List of objects.
        try {
            TypedQuery<User> query = em.createNamedQuery("User.findUserByUsername", User.class);
            query.setParameter("username", username);

            user = query.getSingleResult();

        } catch (Exception e) {

            e.printStackTrace();
        }
        return user;
    }
    public User getUserById(int userId) {
        User user = null;

        // Query for a List of objects.
        try {
            TypedQuery<User> query = em.createNamedQuery("User.findUserById", User.class);
            query.setParameter("userId", userId);

            user = query.getSingleResult();

        } catch (Exception e) {

            e.printStackTrace();
        }
        return user;
    }
}
