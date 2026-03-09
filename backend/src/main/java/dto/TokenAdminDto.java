package dto;

/**
 * DTO que envia/recebe informação sobre o login do SuperAdmin
 * token;
 * email;
 * id;
 * status;
 */
public class TokenAdminDto {

    String token;
    String email;
    int id;
    private String status;

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public TokenAdminDto() {
    }

    public String getToken() {
        return token;
    }

    public void setToken(String token) {
        this.token = token;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }
}
