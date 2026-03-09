package dto;

/**
 * DTO para enviar informação sobre o projeto
 * projectId - id do projeto;
 * projectName - nome do projeto;
 * state - estado do projeto;
 * local - local do projeto;
 * maxMembers - número máximo de membros do projeto;
 */
public class Project_NameLocalStateDto {
    private String projectId;
    private String projectName;
    private String state;
    private String local;
    private int maxMembers;

    public Project_NameLocalStateDto(String projectId, String projectName, String state, String local,int maxMembers) {
        this.projectId = projectId;
        this.projectName = projectName;
        this.state = state;
        this.local = local;
        this.maxMembers=maxMembers;
    }

    public Project_NameLocalStateDto() {
    }

    public String getProjectId() {
        return projectId;
    }

    public void setProjectId(String projectId) {
        this.projectId = projectId;
    }

    public String getProjectName() {
        return projectName;
    }

    public void setProjectName(String projectName) {
        this.projectName = projectName;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }


    public String getLocal() {
        return local;
    }

    public void setLocal(String local) {
        this.local = local;
    }

    public int getMaxMembers() {
        return maxMembers;
    }

    public void setMaxMembers(int maxMembers) {
        this.maxMembers = maxMembers;
    }
}
