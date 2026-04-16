package com.slack.clone.dto;

import lombok.*;
import java.time.LocalDateTime;

public class DirectMessageDto {

    @Getter @Setter
    public static class SendRequest {
        private String content;
    }

    @Getter @Setter @Builder
    @NoArgsConstructor @AllArgsConstructor
    public static class Response {
        private Long id;
        private Long senderId;
        private String senderName;
        private String senderAvatar;
        private Long receiverId;
        private String receiverName;
        private String content;
        private LocalDateTime createdAt;
        private LocalDateTime editedAt;
    }
}