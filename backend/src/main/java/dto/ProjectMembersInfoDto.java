package dto;

/**
 * DTO para enviar informação sobre os membros de um proj
 * firstname;
 * lastName;
 * nickname;
 * manager - boolean: true se for manager, false se não for;
 * userId;
 * invite - boolean: true se o membro tiver sido convidado a integrar o projeto;
 * propose - boolean: true se o membro se tiver proposto a integrar o projeto;
 * photoUrl - url da foto do user;
 */
public class ProjectMembersInfoDto {
    private String firstname;
    private String lastName;
    private String nickname;
    private boolean manager;
    private int userId;
    private boolean invite = false;
    private boolean propose=false;
    private String photoUrl;

    public String getFirstname() {
        return firstname;
    }

    public void setFirstname(String firstname) {
        this.firstname = firstname;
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

    public boolean isManager() {
        return manager;
    }

    public void setManager(boolean manager) {
        this.manager = manager;
    }

    public int getUserId() {
        return userId;
    }

    public void setUserId(int userId) {
        this.userId = userId;
    }

    public boolean isInvite() {
        return invite;
    }

    public void setInvite(boolean invite) {
        this.invite = invite;
    }

    public boolean isPropose() {
        return propose;
    }

    public void setPropose(boolean propose) {
        this.propose = propose;
    }

    public String getPhotoUrl() {
        return photoUrl;
    }

    public void setPhotoUrl(String photoUrl) {
        this.photoUrl = photoUrl;
    }
}
