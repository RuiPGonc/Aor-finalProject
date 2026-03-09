package dto;

import entity.Local;
import entity.Skill;
import entity.State;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;

/**
 * DTO para enviar/receber de frontend informação sobre um projeto
 * idProjeto - id do projeto;
 * name - nome;
 * description - descrição;
 * keyWords - lista de keywords;
 * state - esado;
 * numMembers - número máximo de membros do projeto;
 * resources - lista de recursos;
 * skillsList - lista de skills;
 * workPlace - local;
 * memberInfo - lista do tipo ProjectMembersInfoDto sobre os membros do projeto;
 * creationDate - data de criação do proejto;
 * startTasksDate - data inicial da tarefa;
 * duration - duração do projeto;
 * winner - projeto vencedor;
 */
public class ProjectDto {
    private int idProjeto;
    private String name;
    private String description;
    private List<String> keyWords;
    private String state;
    private int numMembers;
    private List<String> resources;
    private List<String> skillsList;
    private String workPlace;
    private ArrayList<ProjectMembersInfoDto> memberInfo;
    private String creationDate;
    private String startTasksDate;
    private long duration;
    private boolean winner;

    public ProjectDto() {
    }

    public int getIdProjeto() {
        return idProjeto;
    }

    public void setIdProjeto(int idProjeto) {
        this.idProjeto = idProjeto;
    }

    public long getDuration() {
        return duration;
    }

    public void setDuration(long duration) {
        this.duration = duration;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getDescription() {
        return description;
    }

    public boolean isWinner() {
        return winner;
    }

    public void setWinner(boolean winner) {
        this.winner = winner;
    }

    public void setDescription(String description) {
        this.description = description;
    }
    public List<String> getKeyWords() {
        return keyWords;
    }

    public void setKeyWords(List<String> keyWords) {
        this.keyWords = keyWords;
    }

    public String getState() {
        return state;
    }

    public String getStartTasksDate() {
        return startTasksDate;
    }

    public void setStartTasksDate(String startTasksDate) {
        this.startTasksDate = startTasksDate;
    }

    public void setState(String state) {
        this.state = state;
    }

    public int getNumMembers() {
        return numMembers;
    }

    public void setNumMembers(int numMembers) {
        this.numMembers = numMembers;
    }

    public List<String> getResources() {
        return resources;
    }

    public void setResources(List<String> resources) {
        this.resources = resources;
    }

    public List<String> getSkillsList() {
        return skillsList;
    }

    public void setSkillsList(List<String> skillsList) {
        this.skillsList = skillsList;
    }

    public String getWorkPlace() {
        return workPlace;
    }

    public void setWorkPlace(String workPlace) {
        this.workPlace = workPlace;
    }

    public ArrayList<ProjectMembersInfoDto> getMemberInfo() {
        return memberInfo;
    }

    public void setMemberInfo(ArrayList<ProjectMembersInfoDto> memberInfo) {
        this.memberInfo = memberInfo;
    }

    public String getCreationDate() {
        return creationDate;
    }

    public void setCreationDate(String creationDate) {
        this.creationDate = creationDate;
    }
}
