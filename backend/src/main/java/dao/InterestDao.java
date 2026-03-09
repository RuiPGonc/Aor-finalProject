package dao;

import entity.Interest;
import entity.Local;
import jakarta.ejb.Stateless;

@Stateless
public class InterestDao  extends AbstractDao<Interest>{
    private static final long serialVersionUID = 1L;

    public InterestDao() {
        super(Interest.class);
    }
}
