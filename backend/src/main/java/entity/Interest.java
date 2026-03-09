package entity;

import jakarta.persistence.*;

import java.io.Serializable;

@Entity
@Table(name="Interest")
public class Interest implements Serializable {

    private static final long serialVersionUID = 1L;

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name="Id", nullable=false, unique = true, updatable = false)
    private long id;
    @Column(name="interest", nullable=false, unique = true, updatable = false)
    private String interest;

    public Interest(String interest) {
        this.interest = interest;
    }
    public Interest(){}

    public String getInterest() {
        return interest;
    }

    public void setInterest(String interest) {
        this.interest = interest;
    }
}
