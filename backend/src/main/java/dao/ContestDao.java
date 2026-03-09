package dao;

import entity.Contest;
import entity.Project;
import entity.User;
import jakarta.ejb.Stateless;
import jakarta.persistence.TypedQuery;

import java.util.ArrayList;
import java.util.List;

@Stateless
public class ContestDao extends AbstractDao<Contest> {
    private static final long serialVersionUID = 1L;

    public ContestDao() {
        super(Contest.class);
    }

  /*  public boolean checkManagerByUserId(int userId) { // query não está bem!
        Contest contest = new Contest();
        System.out.println("userID " + userId);
        try {
            TypedQuery<Contest> query = em.createNamedQuery("Contest.findUserByEmail", Contest.class);
            query.setParameter("userId", userId);
            contest = query.getSingleResult();
        } catch (Exception e) {
            e.printStackTrace();
        }
        if (contest != null) {
            return true;
        }
        return false;
    }
*/
  /*  public boolean checkContestManager(int userId) {
        List<Contest> contests = getAllContests();

        if (contests.size() != 0) {
            for (Contest c : contests) {
                if (c.getContestManager().getUserId() == userId) {
                    return true;
                }
            }
            return false;
        } else {
            return false;
        }
    }
*/
    public List<Contest> getAllContests() {
        List<Contest> contests = new ArrayList<>();

        try {
            TypedQuery<Contest> query = em.createQuery("SELECT u FROM Contest u", Contest.class);

            contests = query.getResultList();

        } catch (Exception e) {
            e.printStackTrace();
        }
        return contests;
    }

    public Contest getContestById(int contestId){
        Contest cont = null;
        try {
            TypedQuery<Contest> query = em.createNamedQuery("Contest.findContestById", Contest.class);
            query.setParameter("contestId", contestId);

            cont = query.getSingleResult();
        } catch (Exception e) {
            e.printStackTrace();
        }
        return cont;
    }

}
