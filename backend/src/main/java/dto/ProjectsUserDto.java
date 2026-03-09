package dto;

/**
 * DTO para enviar para frontend informação sobre um user num projeto
 * projectName;
 * projectId;
 * actual - boolean: true se é o projeto atual do user;
 * state - estado do projeto;
 * creationDate - data de criação do projeto;
 */
public class ProjectsUserDto {

    private String projectName;
    private int projectId;
    private boolean actual=false;

    private String state;
    private String creationDate;

    public ProjectsUserDto(String projectName, int projectId, boolean actual, String state, String creationDate) {
        this.projectName = projectName;
        this.projectId = projectId;
        this.actual = actual;
        this.state = state;
        this.creationDate = creationDate;
    }

    public ProjectsUserDto() {
    }

    public String getProjectName() {
        return projectName;
    }

    public void setProjectName(String projectName) {
        this.projectName = projectName;
    }

    public int getProjectId() {
        return projectId;
    }

    public void setProjectId(int projectId) {
        this.projectId = projectId;
    }

    public boolean isActual() {
        return actual;
    }

    public void setActual(boolean actual) {
        this.actual = actual;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getCreationDate() {
        return creationDate;
    }

    public void setCreationDate(String creationDate) {
        this.creationDate = creationDate;
    }
}
