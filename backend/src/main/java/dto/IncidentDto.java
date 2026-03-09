package dto;

/**
 * DTO para enviar informação ao frontend sobre incidentes
 * timeMark - data de criação;
 * id - id;
 * incident -Text texto do incidente;
 * projectId - id do projeto associado ao incidente;
 * lastName - last name do autor;
 * firstName - first name do autor;
 */
public class IncidentDto {

    public String timeMark;
    public  int id;
    public String incidentText;
    public int projectId;
    public String lastName;
    public String firstName;

    public IncidentDto() {
    }

    public IncidentDto(String timeMark, int id, String incidentText, int projectId) {
        this.timeMark = timeMark;
        this.id = id;
        this.incidentText = incidentText;
        this.projectId = projectId;
    }

    public String getTimeMark() {
        return timeMark;
    }

    public void setTimeMark(String timeMark) {
        this.timeMark = timeMark;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getIncidentText() {
        return incidentText;
    }

    public void setIncidentText(String incidentText) {
        this.incidentText = incidentText;
    }

    public int getProjectId() {
        return projectId;
    }

    public void setProjectId(int projectId) {
        this.projectId = projectId;
    }

    public String getLastName() {
        return lastName;
    }

    public void setLastName(String lastName) {
        this.lastName = lastName;
    }

    public String getFirstName() {
        return firstName;
    }

    public void setFirstName(String firstName) {
        this.firstName = firstName;
    }
}
