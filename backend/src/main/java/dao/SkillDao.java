package dao;

import entity.Local;
import entity.Skill;
import jakarta.ejb.Stateless;

@Stateless
public class SkillDao  extends AbstractDao<Skill> {
    private static final long serialVersionUID = 1L;

    public SkillDao() {
        super(Skill.class);
    }
}
