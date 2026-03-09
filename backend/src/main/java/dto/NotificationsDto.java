package dto;

/**
 *  DTO para enviar informação ao frontend sobre notificações
 *  id -id da notificação;
 *  title -titulo;
 * timeMark- data da criação;
 *  to_userId- user de destino;
 *  response- boolean que indica se a notificação foi respondida ou não;
 * read -boolean que indica se a notificação foi lida ou não;
 */
public class NotificationsDto {

    private int id;
    private String title;
    private String body;
    private String timeMark;
    private int to_userId;
    private boolean response;
    private boolean read;

    public NotificationsDto() {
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

    public void setTitle(String title) {
        this.title = title;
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

    public int getTo_userId() {
        return to_userId;
    }

    public void setTo_userId(int to_userId) {
        this.to_userId = to_userId;
    }

    public boolean isResponse() {
        return response;
    }

    public void setResponse(boolean response) {
        this.response = response;
    }

    public boolean isRead() {
        return read;
    }

    public void setRead(boolean read) {
        this.read = read;
    }
}
