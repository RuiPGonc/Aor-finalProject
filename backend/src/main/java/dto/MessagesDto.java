package dto;

/**
 *  DTO para enviar informação ao frontend sobre mensagens
 *  timeMark - data de criação;
 *  idChannel - id do canal;
 *  body - texto da mensagem;
 *  userIdOwner - id do autor da mensagem;
 *  photoUrl - foto do autor da mensagem;
 */
public class MessagesDto {

    public String body;
    public String timeMark;
    public String idChannel;
    public int userIdOwner;
    public String photoUrl;

    public MessagesDto() {
    }

    public String getPhotoUrl() {
        return photoUrl;
    }

    public void setPhotoUrl(String photoUrl) {
        this.photoUrl = photoUrl;
    }

    public String getBody() {
        return body;
    }

    public void setBody(String body) {
        this.body = body;
    }

    public String getTimeMark() {
        return timeMark;
    }

    public void setTimeMark(String timeMark) {
        this.timeMark = timeMark;
    }

    public String getIdChannel() {
        return idChannel;
    }

    public void setIdChannel(String idChannel) {
        this.idChannel = idChannel;
    }

    public int getUserIdOwner() {
        return userIdOwner;
    }

    public void setUserIdOwner(int userIdOwner) {
        this.userIdOwner = userIdOwner;
    }
}
