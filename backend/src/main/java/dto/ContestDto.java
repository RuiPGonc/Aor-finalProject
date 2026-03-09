package dto;

import java.util.ArrayList;
import java.util.List;

/**
 * DTO para enviar informação ao frontend sobre concursos
 * contestId - id do concurso;
 * title  -titulo;
 * details - detalhes;
 * state - estado do concurso;
 * rules - regras;
 * projectList_Ids - lista de projetos que integram o concurso;
 * projectWinner_id - id do projeto vencedor;
 * openTimeContest - data de abertura do concurso;
 * closeTimeApply - data de fecho das candidaturas;
 * closeTimeContest - data de fecho do concurso;
 * num_of_projects - número máximo de projetos admitidos a concurso;
 */
public class ContestDto {

    private int contestId;
    private String title;
    private String details;
    private String state;
    private String rules;
    private ArrayList<ProjectList_ContestDto> projectList_Ids;
    private int projectWinner_id;
    private String openTimeContest;
    private String closeTimeContest;
    private String closeTimeApply;
    private int num_of_projects;

    public ContestDto(){}

    public int getContestId() {
        return contestId;
    }

    public String getCloseTimeApply() {
        return closeTimeApply;
    }

    public void setCloseTimeApply(String closeTimeApply) {
        this.closeTimeApply = closeTimeApply;
    }

    public void setContestId(int contestId) {
        this.contestId = contestId;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDetails() {
        return details;
    }

    public void setDetails(String details) {
        this.details = details;
    }

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }

    public String getRules() {
        return rules;
    }

    public void setRules(String rules) {
        this.rules = rules;
    }

    public ArrayList<ProjectList_ContestDto> getProjectList_Ids() {
        return projectList_Ids;
    }

    public void setProjectList_Ids(ArrayList<ProjectList_ContestDto> projectList_Ids) {
        this.projectList_Ids = projectList_Ids;
    }

    public int getProjectWinner_id() {
        return projectWinner_id;
    }

    public void setProjectWinner_id(int projectWinner_id) {
        this.projectWinner_id = projectWinner_id;
    }

    public String getOpenTimeContest() {
        return openTimeContest;
    }

    public void setOpenTimeContest(String openTimeContest) {
        this.openTimeContest = openTimeContest;
    }

    public String getCloseTimeContest() {
        return closeTimeContest;
    }

    public void setCloseTimeContest(String closeTimeContest) {
        this.closeTimeContest = closeTimeContest;
    }

    public int getNum_of_projects() {
        return num_of_projects;
    }

    public void setNum_of_projects(int num_of_projects) {
        this.num_of_projects = num_of_projects;
    }
}
