package com.slack.clone.service;

import com.slack.clone.dto.DirectMessageDto;
import com.slack.clone.entity.DirectMessage;
import com.slack.clone.entity.User;
import com.slack.clone.repository.DirectMessageRepository;
import com.slack.clone.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
@RequiredArgsConstructor
public class DirectMessageService {

    private final DirectMessageRepository dmRepository;
    private final UserRepository userRepository;

    public DirectMessageDto.Response sendMessage(Long senderId, Long receiverId, String content) {
        User sender = userRepository.findById(senderId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        User receiver = userRepository.findById(receiverId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        DirectMessage dm = DirectMessage.builder()
                .sender(sender)
                .receiver(receiver)
                .content(content)
                .build();

        return toResponse(dmRepository.save(dm));
    }

    public List<DirectMessageDto.Response> getConversation(Long userId1, Long userId2) {
        return dmRepository.findConversation(userId1, userId2).stream()
                .map(this::toResponse)
                .toList();
    }

    public DirectMessageDto.Response editMessage(Long messageId, String content, Long userId) {
        DirectMessage dm = dmRepository.findById(messageId)
                .orElseThrow(() -> new RuntimeException("메시지를 찾을 수 없습니다."));
        if (!dm.getSender().getId().equals(userId)) {
            throw new RuntimeException("권한이 없습니다.");
        }
        dm.setContent(content);
        dm.setEditedAt(LocalDateTime.now());
        return toResponse(dmRepository.save(dm));
    }

    public void deleteMessage(Long messageId, Long userId) {
        DirectMessage dm = dmRepository.findById(messageId)
                .orElseThrow(() -> new RuntimeException("메시지를 찾을 수 없습니다."));
        if (!dm.getSender().getId().equals(userId)) {
            throw new RuntimeException("권한이 없습니다.");
        }
        dmRepository.delete(dm);
    }

    private DirectMessageDto.Response toResponse(DirectMessage dm) {
        return DirectMessageDto.Response.builder()
                .id(dm.getId())
                .senderId(dm.getSender().getId())
                .senderName(dm.getSender().getDisplayName())
                .senderAvatar(dm.getSender().getAvatarUrl())
                .receiverId(dm.getReceiver().getId())
                .receiverName(dm.getReceiver().getDisplayName())
                .content(dm.getContent())
                .createdAt(dm.getCreatedAt())
                .editedAt(dm.getEditedAt())
                .build();
    }
}
