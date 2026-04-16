package com.slack.clone.dto;

import lombok.*;
import java.time.LocalDateTime;

public class MessageDto {

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor
    public static class SendRequest {
        private String content;
        private Long channelId;
        private Long parentMessageId;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Response {
        private Long id;
        private String content;
        private Long senderId;
        private String senderName;
        private String senderAvatar;
        private Long channelId;
        private Long parentMessageId;
        private LocalDateTime createdAt;
        private LocalDateTime editedAt;
    }
}
