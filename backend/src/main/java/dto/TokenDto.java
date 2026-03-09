package dto;

/**
 * DTO que recebe/envia info sobre o login de determinado user
 * token;
 * status - status da resposta do serviço;
 * userId;
 * contestManager - boolean:true se for gestor de concurso;
 * nickname;
 * profileComplete - boolean: true se a informação de perfil do user estiver compelta;
 */
public class TokenDto {


    private String token;
    private String status;
    private long userId;
    private boolean contestManager;
    private String nickname;
    private boolean profileComplete=false;

    public TokenDto(String status, String token,long userId,String username,boolean contestManager) {
        this.token=token;
        this.status=status;
        this.userId=userId;
        this.contestManager=contestManager;
        this.nickname=username;
    }
    public TokenDto() {}

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getStatus() {
        return status;
    }

    public boolean isProfileComplete() {
        return profileComplete;
    }

    public void setProfileComplete(boolean profileComplete) {
        this.profileComplete = profileComplete;
    }

    public void setStatus(String status) {
        this.status = status;
    }
    public long getUserId() {
        return userId;
    }
    public void setUserId(long userId) {
        this.userId = userId;
    }
    public boolean getContestManager() {
        return contestManager;
    }
    public void setContestmanager(boolean contestManager) {
        this.contestManager = contestManager;
    }
    public String getNickname() {
        return nickname;
    }
    public void setNickName(String nickname) {
        this.nickname = nickname;
    }


}
