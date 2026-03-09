package dto;

/**
 *  DTO para receber informação do frontend para a criação de novo user
 *  email - email;
 *  password - password;
 */
public class NewUserRegisterDto {

    String email;
    String password;

    public NewUserRegisterDto(String email, String password){
        this.email=email;
        this.password=password;
    }

    public NewUserRegisterDto() {
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }
}
