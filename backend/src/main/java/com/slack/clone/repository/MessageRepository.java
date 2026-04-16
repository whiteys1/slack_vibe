package com.slack.clone.repository;

import com.slack.clone.entity.Channel;
import com.slack.clone.entity.Message;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface MessageRepository extends JpaRepository<Message, Long> {
    List<Message> findByChannelOrderByCreatedAtAsc(Channel channel);
    List<Message> findByParentMessageIdOrderByCreatedAtAsc(Long parentMessageId);
}
