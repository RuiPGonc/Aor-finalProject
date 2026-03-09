package entity;

import java.io.Serializable;

public class SuperAdmin implements Serializable {
    private static final long serialVersionUID = 1L;

private String email="suporte.critico@aor.pt";
private String password="8f65e7e6fd489473db8a9c9c734dc393";
// password = HelloAor#
    private int id=999999999;
    public String getEmail() {
        return email;
    }
    public String getPassword() {
        return password;
    }

    public int getId() {
        return id;
    }

}
