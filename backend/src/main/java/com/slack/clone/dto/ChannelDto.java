package com.slack.clone.dto;

import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

public class ChannelDto {

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor
    public static class CreateRequest {
        private String name;
        private String description;
        private boolean isPrivate;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class Response {
        private Long id;
        private String name;
        private String description;
        private boolean isPrivate;
        private int memberCount;
        private LocalDateTime createdAt;
        private List<MemberInfo> members;
    }

    @Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
    public static class MemberInfo {
        private Long id;
        private String displayName;
        private String avatarUrl;
        private boolean online;
    }
}
