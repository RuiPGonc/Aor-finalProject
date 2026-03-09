package dto;

/**
 * DTO com informação sobre a mensagem
 * firstName - nome do owner da mensagem
 * lastName;
 * userId;
 * nickname;
 * photoUrl;
 */
public class UserChatMessageDto {

    public String firstName;
    public String lastName;
    public int userId;
    public String nickname;
    public String photoUrl;

    public UserChatMessageDto(String firstName, String lastName, int userId,String nickname,String photoUrl) {
        this.firstName = firstName;
        this.lastName = lastName;
        this.userId = userId;
        this.nickname=nickname;
        this.photoUrl=photoUrl;
    }

    public UserChatMessageDto() {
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

    public int getUserId() {
        return userId;
    }

    public void setUserId(int userId) {
        this.userId = userId;
    }

    public String getNickname() {
        return nickname;
    }

    public void setNickname(String nickname) {
        this.nickname = nickname;
    }

    public String getPhotoUrl() {
        return photoUrl;
    }

    public void setPhotoUrl(String photoUrl) {
        this.photoUrl = photoUrl;
    }
}
