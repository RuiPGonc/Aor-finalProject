package entity;

import jakarta.persistence.*;

import java.io.Serializable;
import java.lang.reflect.Array;
import java.time.LocalDateTime;
import java.util.*;

@Entity
@Table(name = "Project")
@NamedQuery(name = "Project.findProjectById", query = "SELECT p FROM Project p WHERE p.projectId = :projectId")
public class Project implements Serializable {
    private static final long serialVersionUID = 1L;
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "projectId", nullable = false, unique = true, updatable = false)
    private int projectId;
    @Column(name="name",nullable = false,unique = false, updatable = true)
    private String name;
    @Column(name="description",nullable = true,unique = false, updatable = true,length = 65535, columnDefinition = "TEXT")
    private String description;
    @ElementCollection(fetch = FetchType.EAGER)
    private List<String> keyWords;
    @OneToOne
    private State state;
    @Column(name = "number of members", nullable = true, unique = false, updatable = true)
    private int numMembers;
    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "project_members",
            joinColumns = @JoinColumn(name = "project_id"),
            inverseJoinColumns = @JoinColumn(name = "user_id")
    )
    private List<User> members;
    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "project_managers",
            joinColumns = @JoinColumn(name = "project_id"),
            inverseJoinColumns = @JoinColumn(name = "user_id")
    )
    private List<User> managerList = new ArrayList<>();
    @ElementCollection(fetch = FetchType.EAGER)
    private List<String> resources;
    @ManyToMany (fetch = FetchType.EAGER)
    private List<Skill> skillsList;
    @ManyToMany(fetch = FetchType.EAGER)
    @JoinTable(
            name = "Project_Task_List",
            joinColumns = @JoinColumn(name = "project_id"),
            inverseJoinColumns = @JoinColumn(name = "task_id")
    )
    private List<Task> taskList;
    @OneToMany(mappedBy = "project", fetch = FetchType.EAGER)
    private List<Incident> incidentList=new ArrayList<>();
    @OneToOne
    private Local workPlace;
    private LocalDateTime creationTime;
    private LocalDateTime finishTime;
    @OneToOne//Aqui
    private Channel channel=new Channel();

    public Project() {
    }
    public Project(String name, String description, List<String> keyWords, State state, int numMembers, List<String> resources, List<Skill> skillsList, Local workPlace) {
        this.name = name;
        this.description = description;
        this.keyWords = keyWords;
        this.state = state;
        this.numMembers = numMembers;
     //   this.members = members;
      //  this.managerList = managerList;
        this.resources = resources;
        this.skillsList = skillsList;
        this.workPlace = workPlace;

        this.creationTime = LocalDateTime.now();
        this.taskList=new ArrayList<>();

    }

    public Project(String name, String description, List<String> keyWords, State state, int numMembers, List<User> members, List<String> resources, List<Skill> skillsList, List<Task> taskList) {
        this.name = name;
        this.description = description;
        this.keyWords = keyWords;
        this.state = state;
        this.numMembers = numMembers;
        this.members = members;
        this.resources = resources;
        this.skillsList = skillsList;
        this.taskList = taskList;
    }



    public Project(String name, String description, List<String> keyWords, Local workPlace) {
        this.name = name;
        this.description = description;
        this.keyWords = keyWords;
        this.workPlace=workPlace;
    }

    public LocalDateTime getFinishTime() {
        return finishTime;
    }

    public void setFinishTime(LocalDateTime finishTime) {
        this.finishTime = finishTime;
    }

    public Channel getChannel() {
        return channel;
    }

    public void setChannel(Channel channel) {
        this.channel = channel;
    }

    public LocalDateTime getCreationTime() {
        return creationTime;
    }

    public void setCreationTime(LocalDateTime creationTime) {
        this.creationTime = creationTime;
    }

    public int getId() {
        return projectId;
    }

    public void setId(int projectId) {
        this.projectId = projectId;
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

    public void setDescription(String description) {
        this.description = description;
    }
    public List<String> getKeyWords() {
        return keyWords;
    }
    public void removeKeyWords(String keywords) {
        this.keyWords.remove(keywords);
    }
    public void removeResources(String resources) {
     this.resources.remove(resources);
    }
    public void setKeyWords(List<String> keyWords) {
        this.keyWords = keyWords;
    }

    public State getState() {
        return state;
    }

    public void setState(State state) {
        this.state = state;
    }

    public int getNumMembers() {
        return numMembers;
    }

    public void setNumMembers(int numMembers) {
        this.numMembers = numMembers;
    }

    public List<User> getMembers() {
        return members;
    }

    public void setMembers(List<User> members) {
        this.members = members;
    }

    public List<User> getManagerList() {
        return managerList;
    }

    public void addManager(User u) {
        this.managerList.add(u);
    }

    public void setManagerList(List<User> managerList) {
        this.managerList = managerList;
    }

    public List<String> getResources() {
        return resources;
    }

    public void setResources(List<String> resources) {
        this.resources = resources;
    }

    public List<Skill> getSkillsList() {
        return skillsList;
    }

    public void setSkillsList(List<Skill> skillsList) {
        this.skillsList = skillsList;
    }

    public List<Task> getTaskList() {
        return taskList;
    }
    public void removeTaskFromProject(Task task) {
        for(Task t : this.taskList){
            if(t.getId()==task.getId()){
                this.taskList.remove(t);

                break;
            }
        }
    }

    public void setTaskList(List<Task> taskList) {
        this.taskList = taskList;
    }

    public Local getWorkPlace() {
        return workPlace;
    }

    public void setWorkPlace(Local workPlace) {
        this.workPlace = workPlace;
    }
}
