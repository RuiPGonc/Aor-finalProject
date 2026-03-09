package dao;

import entity.Skill;
import entity.SkillCategory;
import jakarta.ejb.Stateless;

@Stateless
public class SkillCategoryDao extends AbstractDao<SkillCategory> {
    private static final long serialVersionUID = 1L;

    public SkillCategoryDao() {
        super(SkillCategory.class);
    }
}
