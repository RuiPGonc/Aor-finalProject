package dto;

import entity.Local;
import jakarta.persistence.Column;

/**
 * DTO com informação para registar um user na base de dados
 * firstName;
 * lastName;
 * nickname;
 * biography;
 * photoUrl;
 * workPlace;
 * accountValidate;
 * profile_visibility;
 * password;
 */
public class UserRegisterDto {

    private String firstName;
    private String lastName;
    private String nickname;
    private String biography;
    private String photoUrl;
    private String workPlace;
    private boolean accountValidate;
    private boolean profile_visibility;
    private String password;

    public UserRegisterDto(String firstName, String lastName, String workPlace) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.workPlace = workPlace;
    }

    public UserRegisterDto(String firstName, String lastName, String nickname, String biography, String photoUrl, String workPlace) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.nickname = nickname;
        this.biography = biography;
        this.photoUrl = photoUrl;
        this.workPlace = workPlace;
    }

    public boolean isAccountValidate() {
        return accountValidate;
    }

    public void setAccountValidate(boolean accountValidate) {
        this.accountValidate = accountValidate;
    }

    public UserRegisterDto() {
    }

    public boolean isProfile_visibility() {
        return profile_visibility;
    }

    public void setProfile_visibility(boolean profile_visibility) {
        this.profile_visibility = profile_visibility;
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

    public String getWorkPlace() {
        return workPlace;
    }

    public void setWorkPlace(String workPlace) {
        this.workPlace = workPlace;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
