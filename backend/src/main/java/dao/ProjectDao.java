package dao;

import entity.Local;
import entity.Notifications;
import entity.Project;
import entity.User;
import jakarta.ejb.Stateless;
import jakarta.persistence.TypedQuery;

@Stateless
public class ProjectDao extends AbstractDao<Project> {
    private static final long serialVersionUID = 1L;

    public ProjectDao() {
        super(Project.class);
    }

    public Project getProjectById(int projectId){
        Project proj = null;
        try {
            TypedQuery<Project> query = em.createNamedQuery("Project.findProjectById", Project.class);
            query.setParameter("projectId", projectId);

            proj = query.getSingleResult();
        } catch (Exception e) {
            e.printStackTrace();
        }
        return proj;
    }
   /* public int getNum(int projectId){
        Project proj = null;
        try {
            TypedQuery<Project> query = em.createNamedQuery("Project.findProjectById", Project.class);
            query.setParameter("projectId", projectId);

            proj = query.getSingleResult();
        } catch (Exception e) {
            e.printStackTrace();
        }
        return proj;
    }*/
   /* public int countProj_byContest_byLocal(int workPlace, int contestId) {
        int count = 0;
        try {
            TypedQuery<Long> query = em.createNamedQuery("Project.countProjByLocal", Long.class);
            query.setParameter("workPlace", workPlace);

            Long result = query.getSingleResult();
            count = result != null ? result.intValue() : 0;
        } catch (Exception e) {
            e.printStackTrace();
        }
        return count;
    }*/
}
