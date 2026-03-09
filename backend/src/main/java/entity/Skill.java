package entity;

import jakarta.persistence.*;
import java.io.Serializable;
@Entity
@Table(name="Skill")
public class Skill implements Serializable {
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name="Id", nullable=false, unique = true, updatable = false)
    private long id;
    @Column(name="skill", nullable=false, unique = true, updatable = false)
    private String skillName;
    @ManyToOne
    @JoinColumn(name = "skill_category_id", nullable = false, unique = false, updatable = false)
    private SkillCategory skillCategory;

    public Skill(String skill,SkillCategory skillCategory){
        this.skillName=skill;
        this.skillCategory=skillCategory;
    }
    public Skill() {
    }

    public String getSkillName() {
        return skillName;
    }

    public void setSkillName(String skillName) {
        this.skillName = skillName;
    }

    public SkillCategory getSkillCategory() {
        return skillCategory;
    }

    public void setSkillCategory(SkillCategory skillCategoryName) {
        this.skillCategory = skillCategoryName;
    }
}
