package dao;

import entity.Channel;
import entity.Notifications;
import jakarta.ejb.Stateless;

@Stateless
public class ChannelDao extends AbstractDao<Channel> {
    private static final long serialVersionUID = 1L;

    public ChannelDao() {
        super(Channel.class);
    }

}
