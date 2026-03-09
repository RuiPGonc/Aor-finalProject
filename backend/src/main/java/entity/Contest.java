package entity;

import jakarta.annotation.Nullable;
import jakarta.persistence.*;

import java.io.Serializable;
import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Entity
@Table(name="Contest")
@NamedQuery(name = "Contest.findContestById", query = "SELECT c FROM Contest c WHERE c.contestId = :contestId")
public class Contest implements Serializable {

    private static final long serialVersionUID = 1L;
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id", nullable = false, unique = true, updatable = false)
    private int contestId;
    @Column(name = "title", nullable = false, unique = false, updatable = true)
    private String title;
    @Column(name = "details", nullable = true, unique = false, updatable = true, length = 65535, columnDefinition = "TEXT")
    private String details;
    @OneToOne
    private State state;
    @Column(name = "rules", nullable = true, unique = false, updatable = true, length = 65535, columnDefinition = "TEXT")
    private String rules;
    @ManyToMany(fetch = FetchType.EAGER)
    private Map<Project,State> projectList;
    @OneToOne
    private Project projectWinner;
    @Column(name = "Close Contest", nullable = true, unique = false, updatable = true)
    private LocalDateTime closeTimeContest;
    @Column(name = "Open Contest", nullable = true, unique = false, updatable = true)
    private LocalDateTime openTimeContest =LocalDateTime.now();
    private LocalDateTime closeTimeApply;
    private int num_of_projects;
private boolean notif_2daysToClose=false;
    public Contest() {
    }

    public Contest(String title, String details, State state, String rules, LocalDateTime closeTimeContest, LocalDateTime openTimeContest, int num_of_projects) {
        this.title = title;
        this.details = details;
        this.state = state;
        this.rules = rules;
        this.closeTimeContest = closeTimeContest;
        this.openTimeContest = openTimeContest;
        this.num_of_projects = num_of_projects;
    }

    public Contest(String title, String details, State state, String rules, Project projectWinner, LocalDateTime closeTimeContest) {
        this.title = title;
        this.details = details;
        this.state = state;
        this.rules = rules;
        this.projectWinner = projectWinner;
        this.closeTimeContest = closeTimeContest;
    }

    public LocalDateTime getCloseTimeApply() {
        return closeTimeApply;
    }

    public boolean isNotif_2daysToClose() {
        return notif_2daysToClose;
    }

    public void setNotif_2daysToClose(boolean notif_2daysToClose) {
        this.notif_2daysToClose = notif_2daysToClose;
    }

    public void setCloseTimeApply(LocalDateTime closeTimeApply) {
        this.closeTimeApply = closeTimeApply;
    }

    public LocalDateTime getOpenTimeContest() {
        return openTimeContest;
    }

    public void setOpenTimeContest(LocalDateTime openTime) {
        this.openTimeContest = openTime;
    }

    public int getNum_of_projects() {
        return num_of_projects;
    }

    public void setNum_of_projects(int num_of_projects) {
        this.num_of_projects = num_of_projects;
    }

    public int getId() {
        return contestId;
    }

    public void setId(int id) {
        this.contestId = id;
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

    public State getState() {
        return state;
    }

    public void setState(State state) {
        this.state = state;
    }

    public String getRules() {
        return rules;
    }

    public void setRules(String rules) {
        this.rules = rules;
    }

    public Map<Project, State> getProjectList() {
        return projectList;
    }

    public void addElement_ProjectList(Project proj, State state) {
        projectList.put(proj,state);
    }

    public Project getProjectWinner() {
        return projectWinner;
    }

    public void setProjectWinner(Project projectWinner) {
        this.projectWinner = projectWinner;
    }

    public LocalDateTime getCloseTimeContest() {
        return closeTimeContest;
    }

    public void setCloseTimeContest(LocalDateTime closeTimeContest) {
        this.closeTimeContest = closeTimeContest;
    }
}
