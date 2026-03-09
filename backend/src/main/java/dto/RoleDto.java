package dto;

/**
 * DTO com informação sobre o role do user
 * role - contestManager/ProjectManager/Memember/Externo
 */
public class RoleDto {
    String role;

    public RoleDto() {
    }

    public String getRole() {
        return role;
    }

    public void setRole(String role) {
        this.role = role;
    }
}
