package entity;

import dao.LocalDao;
import jakarta.annotation.PostConstruct;
import jakarta.ejb.EJB;
import jakarta.persistence.*;
import jakarta.transaction.Transactional;
import jakarta.xml.bind.annotation.XmlAttribute;
import jakarta.xml.bind.annotation.XmlElement;
import jakarta.xml.bind.annotation.XmlRootElement;

import java.io.Serializable;
@Entity
@XmlRootElement
@Table(name="Local")
@NamedQuery(name = "Local.findLocalByName", query = "SELECT a FROM Local a WHERE a.local = :local")
public class Local implements Serializable {
    private static final long serialVersionUID = 1L;


    @Id
    @Column(name = "id", nullable = false, unique = true, updatable = false)
    private int id;
    @Column(name = "local", nullable = false, unique = true, updatable = true)
    private String local;
    @Column(name = "actived", nullable = false, unique = false, updatable = true)
    private boolean actived=true;
    public Local(){
        this.actived=true;
    }

    public Local(int id,String Local){
        this.id=id;
        this.local=local;
    }
    @XmlElement
    public boolean isActived() {
        return actived;
    }

    public void setActived(boolean actived) {
        this.actived = actived;
    }

    @XmlAttribute
    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }
    @XmlElement
    public String getLocal() {
        return local;
    }

    public void setLocal(String local) {
        this.local = local;
    }
}
