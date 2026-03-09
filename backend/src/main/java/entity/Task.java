package entity;

import dao.StateDao;
import jakarta.ejb.EJB;
import jakarta.persistence.*;

import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;

@Entity
@Table(name = "Task")
@NamedQuery(name = "Task.findTaskById", query = "SELECT a FROM Task a WHERE a.id = :id")
public class Task implements Serializable {

    private static final long serialVersionUID = 1L;
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id", nullable = false, unique = true, updatable = false)
    private int id;
    @Column(name = "title", nullable = false, unique = false, updatable = true)
    private String title;
    @Column(name = "details", nullable = true, unique = false, updatable = true, length = 65535, columnDefinition = "TEXT")
    private String details;
   @OneToOne
    private State state;
    @Column(name = "deadline", nullable = true, unique = false, updatable = true)
    private LocalDateTime deadline;
    @Column(name = "duration", nullable = true, unique = false, updatable = true)
    private long duration;//em dias
    @Column(name = "startTime", nullable = true, unique = false, updatable = true)
    private LocalDateTime startTime;
    @ManyToMany(fetch = FetchType.EAGER)
    private List<Task> preceedList;
    @OneToOne
    private User taskResponsible;
    @ElementCollection(fetch = FetchType.EAGER)
    private Set<String> executorsList;
    @OneToOne
    private Project project;

    public Task(){}
    public Task(String title, String details, LocalDateTime deadline, List<Task> preceedList, User taskResponsible, Set<String> executorsList,State state) {
        this.title = title;
        this.details = details;
        this.state = state;
        this.deadline = deadline;
        this.preceedList = preceedList;
        this.taskResponsible = taskResponsible;
        this.executorsList = executorsList;
    }

    public Task(String title, String details, State state, LocalDateTime startTime,long duration, List<Task> preceedList, User taskResponsible, Set<String> executorsList, Project project) {
        this.title = title;
        this.details = details;
        this.state = state;
        this.startTime = startTime;
        this.preceedList = preceedList;
        this.taskResponsible = taskResponsible;
        this.executorsList = executorsList;
        this.deadline=startTime.plusDays(duration);
        this.project = project;
     this.duration=duration;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getTitle() {
        return title;
    }

    public long getDuration() {
        return duration;
    }

    public void setDuration(long duration) {
        this.duration = duration;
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

    public State getState() {
        return state;
    }

    public void setState(State state) {
        this.state = state;
    }

    public LocalDateTime getDeadline() {
        return deadline;
    }

    public void setDeadline(LocalDateTime deadline) {
        this.deadline = deadline;
    }

    public LocalDateTime getStartTime() {
        return startTime;
    }

    public void setStartTime(LocalDateTime startTime) {
        this.startTime = startTime;
    }

    public List<Task> getPreceedList() {
        return preceedList;
    }

    public void setPreceedList(List<Task> preceedList) {
        this.preceedList = preceedList;
    }

    public User getTaskResponsible() {
        return taskResponsible;
    }

    public void setTaskResponsible(User taskResponsible) {
        this.taskResponsible = taskResponsible;
    }

    public Set<String> getExecutorsList() {
        return executorsList;
    }

    public void setExecutorsList(Set<String> executorsList) {
        this.executorsList = executorsList;
    }

    public Project getProject() {
        return project;
    }

    public void setProject(Project project) {
        this.project = project;
    }
}
