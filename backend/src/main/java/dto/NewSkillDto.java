package dto;

/**
 *  DTO para receber informação do frontend sobre skills
 *  skillName - nome da skill;
 *  categoryname - nome da categoria;
 */
public class NewSkillDto {

   private String skillName;
    private String categoryname;

    public NewSkillDto(String skillName, String categoryname) {
        this.skillName = skillName;
        this.categoryname = categoryname;
    }

    public NewSkillDto() {
    }

    public String getSkillName() {
        return skillName;
    }

    public void setSkillName(String skillName) {
        this.skillName = skillName;
    }

    public String getCategoryname() {
        return categoryname;
    }

    public void setCategoryname(String categoryname) {
        this.categoryname = categoryname;
    }
}
