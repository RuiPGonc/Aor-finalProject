package dto;

import java.util.ArrayList;
import java.util.List;
import java.util.Set;

/**
 * DTO que envia/recebe informação sobre a tarefa
 * taskId;
 * title - titulo da tareda;
 * details;
 * state;
 * deadline - data final da tarefa;
 * startTime - data inicial da tarefa;
 * duration -duração
 * preceedTaskList_id - lista do tipo Integer com os id das tarefas precedentes;
 * userId_responsible - id do user responsável pela tarefa;
 * userName - nome do user responsável pela tarefa;
 * executorList - lista de executores;
 * projectId;
 * order - inteiro que recebe um numero para ordenar as tarefas no frontend;
 * managerIds - lista do tipo Integer que recebe os id dos manager do projeto;
 */
public class TaskDto {

    private int taskId;
    private String title;
    private String details;
    private String state;
    private String deadline;
    private String startTime;
    private long duration;
    private Set<Integer> preceedTaskList_id;
    private int userId_responsible;
    private String userName;
    private Set<String> executorList;
    private int projectId;
    private int order;
    private List<Integer> managerIds;

    public TaskDto(int taskId, String title, String details, String state, String deadline, Set<Integer> preceedTaskList_id, int userId_responsible, Set<String> executorList, int projectId) {
        this.taskId = taskId;
        this.title = title;
        this.details = details;
        this.state = state;
        this.deadline = deadline;
        this.preceedTaskList_id = preceedTaskList_id;
        this.userId_responsible = userId_responsible;
        this.executorList = executorList;
        this.projectId = projectId;
    }

    public TaskDto(int taskId,String title, String details, String state, String startTime,long duration , Set<Integer> preceedTaskList_id, int userId_responsible, Set<String> executorList, int projectId) {
        this.title = title;
        this.details = details;
        this.state = state;
        this.startTime = startTime;
        this.preceedTaskList_id = preceedTaskList_id;
        this.userId_responsible = userId_responsible;
        this.executorList = executorList;
        this.projectId = projectId;
      this.duration=duration;
      this.taskId=taskId;
    }

    public TaskDto() {
    }

    public int getTaskId() {

        return taskId;
    }

    public List<Integer> getManagerIds() {
        return managerIds;
    }

    public void setManagerIds(List<Integer> managerIds) {
        this.managerIds = managerIds;
    }

    public String getUserName() {
        return userName;
    }

    public int getOrder() {
        return order;
    }

    public void setOrder(int order) {
        this.order = order;
    }

    public void setUserName(String userName) {
        this.userName = userName;
    }

    public String getStartTime() {
        return startTime;
    }

    public long getDuration() {
        return duration;
    }

    public void setDuration(long duration) {
        this.duration = duration;
    }

    public void setStartTime(String startTime) {
        this.startTime = startTime;
    }

    public void setTaskId(int taskId) {
        this.taskId = taskId;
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

    public String getDeadline() {
        return deadline;
    }

    public void setDeadline(String deadline) {
        this.deadline = deadline;
    }

    public Set<Integer> getPreceedTaskList_id() {
        return preceedTaskList_id;
    }

    public void setPreceedTaskList_id(Set<Integer> preceedTaskList_id) {
        this.preceedTaskList_id = preceedTaskList_id;
    }

    public int getUserId_responsible() {
        return userId_responsible;
    }

    public void setUserId_responsible(int userId_responsible) {
        this.userId_responsible = userId_responsible;
    }

    public Set<String> getExecutorList() {
        return executorList;
    }

    public void setExecutorList(Set<String> executorList) {
        this.executorList = executorList;
    }

    public int getProjectId() {
        return projectId;
    }

    public void setProjectId(int projectId) {
        this.projectId = projectId;
    }
}
