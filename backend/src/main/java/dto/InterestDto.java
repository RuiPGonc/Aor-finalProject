package dto;

/**
 *  DTO para enviar informação ao frontend sobre interesses
 *   interestName- nome do interesse
 */
public class InterestDto {

    private String interestName;

    public InterestDto(String interestName) {
        this.interestName = interestName;
    }

    public InterestDto() {
    }

    public String getInterestName() {
        return interestName;
    }

    public void setInterestName(String interestName) {
        this.interestName = interestName;
    }
}
