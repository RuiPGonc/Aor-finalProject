package entity;

import jakarta.persistence.*;

import java.io.Serializable;
import java.time.LocalDateTime;

@Entity
@Table(name = "Incident")
@NamedQuery(name = "Incident.findIncidentsByProjectId", query = "SELECT i FROM Incident i WHERE i.project.projectId = :projectId")
public class Incident implements Serializable {

    private static final long serialVersionUID = 1L;
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id", nullable = false, unique = true, updatable = false)
    private int id;
    @Column(name = "time mark", nullable = false, unique = false, updatable = true)
    private LocalDateTime timeMark;
    @Column(name = "incident", nullable = true, unique = false, updatable = false)
    private String incidentText;
    @ManyToOne
    private Project project;

    private String firstName;
    private String LastName;

    public Incident() {
    }

    public Incident(String incidentText, Project project) {
        this.incidentText = incidentText;
        this.project = project;
        this.timeMark=LocalDateTime.now();
    }

    public Incident(String incidentText, Project project, String firstName, String lastName) {
        this.incidentText = incidentText;
        this.project = project;
        this.firstName = firstName;
        LastName = lastName;
        this.timeMark=LocalDateTime.now();

    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public LocalDateTime getTimeMark() {
        return timeMark;
    }

    public void setTimeMark(LocalDateTime timeMark) {
        this.timeMark = timeMark;
    }

    public String getIncidentText() {
        return incidentText;
    }

    public void setIncidentText(String incidentText) {
        this.incidentText = incidentText;
    }

    public Project getProject() {
        return project;
    }

    public void setProject(Project project) {
        this.project = project;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return LastName;
    }

    public void setLastName(String lastName) {
        LastName = lastName;
    }
}
