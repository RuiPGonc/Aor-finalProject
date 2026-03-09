package dao;

import entity.Local;
import entity.State;
import jakarta.ejb.Stateless;
import jakarta.persistence.NoResultException;
import jakarta.persistence.TypedQuery;

@Stateless
public class LocalDao  extends AbstractDao<Local> {
    private static final long serialVersionUID = 1L;

    public LocalDao() {
        super(Local.class);
    }
//todo:xx
    public Local getLocalByName(String local){
        Local l=null;
        try{
            TypedQuery<Local> query =em.createNamedQuery("Local.findLocalByName", Local.class);
                    query.setParameter("local", local);
        l=query.getSingleResult();
        }catch (NoResultException e) {
            l =null;
        } catch (Exception e) {

            e.printStackTrace();
            return null;
        }

        return l;
    }

}
