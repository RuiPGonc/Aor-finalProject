package entity;

import jakarta.persistence.*;
import java.io.Serializable;
import java.util.ArrayList;
import java.util.List;


@Entity
@Table(name="User")
@NamedQuery(name = "User.findUserByUsername", query = "SELECT u FROM User u WHERE u.nickname = :nickname")
@NamedQuery(name = "User.findUserById", query = "SELECT u FROM User u WHERE u.userId = :userId")
@NamedQuery(name = "User.findUserByEmail", query = "SELECT u FROM User u WHERE u.email = :email")
public class User implements Serializable {
    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name="userId", nullable=false, unique = true, updatable = false)
    private int userId;
    @Column(name="password",nullable=false, unique = false, updatable = true)
    private String password;
    @Column(name="first Name", nullable=true, unique = false, updatable = true)
    private String firstName;
    @Column(name="last Name", nullable=true, unique = false, updatable = true)
    private String lastName;
    @Column(name="email", nullable=false, unique = true, updatable = true)
    private String email;
    @Column(name="nickname", nullable=true, unique = false, updatable = true)
    private String nickname;
    @Column(name="biography", nullable=true, unique = false, updatable = true, length = 5000)
    private String biography;
    @Column(name="photoUrl", nullable=true, unique = false, updatable = true)
    private String photoUrl;
    @Column (name="Authenticated User",nullable=false, unique = false, updatable = true )
    private boolean autenticated=false;
    @ManyToMany(fetch = FetchType.EAGER)
    private List<Skill> skillsList=new ArrayList<>();
    @ManyToMany(fetch = FetchType.EAGER)
    private List<Interest> interestsList=new ArrayList<>();
    @OneToOne
    private Local workPlace;
    @OneToOne
    private Project project;
    @ManyToMany(fetch = FetchType.EAGER)
    private List<Project> projectHistory;
    private boolean profileComplete;
    private boolean contestManager=false;
    private boolean profile_visibility=false;

    public User(String password, String firstName, String lastName, String email, String nickname, String biography, String photoUrl, boolean autenticated, Local workPlace, List<Skill> skillsList, List<Interest> interestsList) {
        this.password = password;
        this.firstName = firstName;
        this.lastName = lastName;
        this.email = email;
        this.nickname = nickname;
        this.biography = biography;
        this.photoUrl = photoUrl;
        this.autenticated = autenticated;
        this.workPlace = workPlace;
        this.skillsList = skillsList;
        this.interestsList = interestsList;
    }
    public User(String email,String password){
        this.email=email;
        this.password=password;
        this.profile_visibility=false;
    }
    public User(){}

    public boolean isProfile_visibility() {
        return profile_visibility;
    }

    public void setProfile_visibility(boolean profile_visibility) {
        this.profile_visibility = profile_visibility;
    }

    public boolean isContestManager() {
        return contestManager;
    }

    public void setContestManager(boolean contestManager) {
        this.contestManager = contestManager;
    }

    public boolean isProfileComplete() {
        return profileComplete;
    }

    public void setProfileComplete(boolean profileComplete) {
        this.profileComplete = profileComplete;
    }

    public int getUserId() {
        return userId;
    }

    public List<Project> getProjectHistory() {
        return projectHistory;
    }

    public void setProjectHistory(List<Project> projectHistory) {
        this.projectHistory = projectHistory;
    }

    public void setUserId(int userId) {
        this.userId = userId;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getNickname() {
        return nickname;
    }

    public void setNickname(String nickname) {
        this.nickname = nickname;
    }

    public String getBiography() {
        return biography;
    }

    public void setBiography(String biography) {
        this.biography = biography;
    }

    public String getPhotoUrl() {
        return photoUrl;
    }

    public void setPhotoUrl(String photoUrl) {
        this.photoUrl = photoUrl;
    }

    public boolean isAutenticated() {
        return autenticated;
    }

    public void setAutenticated(boolean autenticated) {
        this.autenticated = autenticated;
    }

    public Local getWorkPlace() {
        return workPlace;
    }

    public void setWorkPlace(Local workPlace) {
        this.workPlace = workPlace;
    }

    public List<Skill> getSkillsList() {
        return skillsList;
    }
    public void removeSkill(Skill skill){
        this.skillsList.remove(skill);
    }
    public void addSkills(Skill skill) {
        this.skillsList.add(skill);
    }
    public List<Interest> getInterestsList() {
        return interestsList;
    }

    public void addInterests(Interest interest) {
        this.interestsList.add(interest);
    }
}
