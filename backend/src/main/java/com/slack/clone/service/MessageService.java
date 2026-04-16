package com.slack.clone.service;

import com.slack.clone.dto.MessageDto;
import com.slack.clone.entity.Channel;
import com.slack.clone.entity.Message;
import com.slack.clone.entity.User;
import com.slack.clone.repository.ChannelRepository;
import com.slack.clone.repository.MessageRepository;
import com.slack.clone.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MessageService {

    private final MessageRepository messageRepository;
    private final ChannelRepository channelRepository;
    private final UserRepository userRepository;

    @Transactional
    public MessageDto.Response sendMessage(MessageDto.SendRequest request, Long senderId) {
        User sender = userRepository.findById(senderId)
                .orElseThrow(() -> new RuntimeException("사용자를 찾을 수 없습니다."));
        Channel channel = channelRepository.findById(request.getChannelId())
                .orElseThrow(() -> new RuntimeException("채널을 찾을 수 없습니다."));

        Message message = Message.builder()
                .content(request.getContent())
                .sender(sender)
                .channel(channel)
                .parentMessageId(request.getParentMessageId())
                .build();

        message = messageRepository.save(message);

        return toResponse(message);
    }

    @Transactional(readOnly = true)
    public List<MessageDto.Response> getChannelMessages(Long channelId) {
        Channel channel = channelRepository.findById(channelId)
                .orElseThrow(() -> new RuntimeException("채널을 찾을 수 없습니다."));

        return messageRepository.findByChannelOrderByCreatedAtAsc(channel).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public MessageDto.Response editMessage(Long messageId, String content, Long userId) {
        Message message = messageRepository.findById(messageId)
                .orElseThrow(() -> new RuntimeException("메시지를 찾을 수 없습니다."));

        if (!message.getSender().getId().equals(userId)) {
            throw new RuntimeException("본인의 메시지만 수정할 수 있습니다.");
        }

        message.setContent(content);
        message.setEditedAt(LocalDateTime.now());
        message = messageRepository.save(message);

        return toResponse(message);
    }

    @Transactional
    public void deleteMessage(Long messageId, Long userId) {
        Message message = messageRepository.findById(messageId)
                .orElseThrow(() -> new RuntimeException("메시지를 찾을 수 없습니다."));

        if (!message.getSender().getId().equals(userId)) {
            throw new RuntimeException("본인의 메시지만 삭제할 수 있습니다.");
        }

        messageRepository.delete(message);
    }

    private MessageDto.Response toResponse(Message message) {
        return MessageDto.Response.builder()
                .id(message.getId())
                .content(message.getContent())
                .senderId(message.getSender().getId())
                .senderName(message.getSender().getDisplayName())
                .senderAvatar(message.getSender().getAvatarUrl())
                .channelId(message.getChannel().getId())
                .parentMessageId(message.getParentMessageId())
                .createdAt(message.getCreatedAt())
                .editedAt(message.getEditedAt())
                .build();
    }
}
