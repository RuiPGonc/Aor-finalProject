package entity;

import jakarta.persistence.*;

import java.io.Serializable;

@Entity
@Table(name="Skill Category")
public class SkillCategory implements Serializable {
    private static final long serialVersionUID = 1L;
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name="Id", nullable=false, unique = true, updatable = false)
    private long id;
    @Column(name="category", nullable=false, unique = true, updatable = false)
    private String skillCategory;

    public SkillCategory() {
    }

    public SkillCategory(String skillCategory) {
        this.skillCategory = skillCategory;
    }

    public String getSkillCategory() {
        return skillCategory;
    }

    public void setSkillCategory(String skillCategory) {
        this.skillCategory = skillCategory;
    }

}
