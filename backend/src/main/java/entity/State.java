package entity;

import dao.StateDao;
import jakarta.ejb.EJB;
import jakarta.persistence.*;
import jakarta.xml.bind.annotation.XmlAttribute;
import jakarta.xml.bind.annotation.XmlElement;
import jakarta.xml.bind.annotation.XmlRootElement;

import java.io.Serializable;

@Entity
@XmlRootElement
@Table(name="State")
@NamedQuery(name = "State.findStateById", query = "SELECT a FROM State a WHERE a.id = :id")
@NamedQuery(name = "State.findStateByState", query = "SELECT a FROM State a WHERE a.state = :state")
public class State implements Serializable {
    private static final long serialVersionUID = 1L;

    @Id
    @Column(name = "id", nullable = false, unique = true, updatable = false)
    private int id;
    @Column(name = "state", nullable = false, unique = true, updatable = true)
    private String state;

    public State(int id, String state) {
        this.id = id;
        this.state = state;
    }
    public State(){}

    @XmlAttribute
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }
    @XmlElement
    public String getState() {
        return state;
    }

    public void setState(String state) {
        this.state = state;
    }
}
