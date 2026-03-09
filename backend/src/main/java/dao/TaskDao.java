package dao;

import entity.Local;
import entity.Task;
import jakarta.ejb.Stateless;

@Stateless
public class TaskDao  extends AbstractDao<Task> {

    private static final long serialVersionUID = 1L;

    public TaskDao() {
        super(Task.class);
    }
}
