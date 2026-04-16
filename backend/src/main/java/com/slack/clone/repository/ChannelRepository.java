package com.slack.clone.repository;

import com.slack.clone.entity.Channel;
import com.slack.clone.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface ChannelRepository extends JpaRepository<Channel, Long> {
    @Query("SELECT c FROM Channel c JOIN c.members m WHERE m = :user")
    List<Channel> findByMember(@Param("user") User user);

    boolean existsByName(String name);
}
