package dao;

import entity.Local;
import entity.State;
import jakarta.ejb.Stateless;
import jakarta.persistence.NoResultException;
import jakarta.persistence.TypedQuery;

@Stateless
public class StateDao extends AbstractDao<State> {
    private static final long serialVersionUID = 1L;
    public StateDao() {
        super(State.class);
    }

//todo:xx
    public State findStatebyId(int id){
        State st=null;
        try{
            TypedQuery<State>query =em.createNamedQuery("State.findStateById", State.class);
            query.setParameter("id", id);
            st=query.getSingleResult();

        }catch (NoResultException e) {
            st =null;
        } catch (Exception e) {

            e.printStackTrace();
            return null;
        }

        return st;
    }
    public State getStatebyName(String state){
        State st=null;
        try{
            st = (State) em.createNamedQuery("State.findStateByState", State.class).setParameter("state", state).getSingleResult();
        }catch (NoResultException e) {
            st =null;
        } catch (Exception e) {

            e.printStackTrace();
            return null;
        }

        return st;
    }

}
