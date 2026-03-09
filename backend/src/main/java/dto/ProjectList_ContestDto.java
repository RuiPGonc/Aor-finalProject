package dto;

/**
 * DTO para enviar informação sobre a lsita de projetos de determinado concurso
 * title - titulo do projeto;
 * state - estado do projeto;
 * projId - id do projeto;
 * creationDate - data de criação do projeto;
 */
public class ProjectList_ContestDto {

    private String title;
   private String state;
   private int projId;
   private String creationDate;

    public ProjectList_ContestDto() {
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getState() {
        return state;
    }

    public String getCreationDate() {
        return creationDate;
    }

    public void setCreationDate(String creationDate) {
        this.creationDate = creationDate;
    }

    public void setState(String state) {
        this.state = state;
    }

    public int getProjId() {
        return projId;
    }

    public void setProjId(int projId) {
        this.projId = projId;
    }
}
