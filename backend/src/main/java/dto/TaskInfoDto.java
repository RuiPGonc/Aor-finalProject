package dto;

/**
 * DTO para enviar/receber informação sobre a tarefa
 * taskId;
 * title;
 * state;
 */
public class TaskInfoDto {

    private int taskId;
    private String title;
    private String state;

    public TaskInfoDto() {
    }

    public int getTaskId() {
        return taskId;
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

    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }
}
