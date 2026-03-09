package entity;

import jakarta.persistence.*;
import jakarta.xml.bind.annotation.XmlRootElement;
import org.hibernate.sql.results.graph.Fetch;

import java.io.Serializable;
import java.lang.reflect.Array;
import java.util.ArrayList;
import java.util.List;

@Entity
@XmlRootElement
@Table(name="ComunicationChannel")
public class Channel implements Serializable {
    private static final long serialVersionUID = 1L;

    @Id
    @Column(name = "id Channel", nullable = false, unique = true, updatable = false)
    private String id;
   /// @OneToMany
    //List<User> users_To;
   @OneToMany
 //  @JoinColumn
   private List<Message> message = new ArrayList<>();


    public Channel() {}

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public List<Message> getMessage() {
        return message;
    }

    public void newMessage(Message message) {
        this.message.add(message);
    }
    /*public Channel( List<User> users_To) {
        this.users_To = users_To;
    }
    public List<User> getUsers_To() {
        return users_To;
    }
    public void setUsers_To(List<User> users_To) {
        this.users_To = users_To;
    }

     */
}
