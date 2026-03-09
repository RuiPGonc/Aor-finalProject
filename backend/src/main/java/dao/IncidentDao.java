package dao;

import entity.Contest;
import entity.Incident;
import entity.Message;
import entity.Project;
import jakarta.ejb.Stateless;
import jakarta.persistence.TypedQuery;

import java.util.ArrayList;
import java.util.List;

@Stateless
public class IncidentDao extends AbstractDao<Incident> {
    private static final long serialVersionUID = 1L;

    public IncidentDao() {
        super(Incident.class);
    }



    public List<Incident> findIncidentsByProjectId(int projectId){
        List<Incident> incidentList= new ArrayList<Incident>();
        try {
            TypedQuery<Incident> query = em.createNamedQuery("Incident.findIncidentsByProjectId", Incident.class);
            query.setParameter("projectId", projectId);

            incidentList = query.getResultList();
        } catch (Exception e) {
            e.printStackTrace();
        }
        return incidentList;
    }

}
