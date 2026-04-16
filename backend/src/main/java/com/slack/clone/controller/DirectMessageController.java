package com.slack.clone.controller;

import com.slack.clone.dto.DirectMessageDto;
import com.slack.clone.entity.User;
import com.slack.clone.service.DirectMessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/dm")
@RequiredArgsConstructor
public class DirectMessageController {

    private final DirectMessageService dmService;
    private final SimpMessagingTemplate messagingTemplate;

    @GetMapping("/{userId}/messages")
    public ResponseEntity<List<DirectMessageDto.Response>> getMessages(
            @PathVariable Long userId,
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(dmService.getConversation(user.getId(), userId));
    }

    @PostMapping("/{userId}/messages")
    public ResponseEntity<DirectMessageDto.Response> sendMessage(
            @PathVariable Long userId,
            @RequestBody DirectMessageDto.SendRequest request,
            @AuthenticationPrincipal User user) {
        DirectMessageDto.Response response = dmService.sendMessage(user.getId(), userId, request.getContent());
        messagingTemplate.convertAndSend("/topic/dm/" + userId, response);
        messagingTemplate.convertAndSend("/topic/dm/" + user.getId(), response);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/messages/{id}")
    public ResponseEntity<DirectMessageDto.Response> editMessage(
            @PathVariable Long id,
            @RequestBody Map<String, String> body,
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(dmService.editMessage(id, body.get("content"), user.getId()));
    }

    @DeleteMapping("/messages/{id}")
    public ResponseEntity<Void> deleteMessage(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {
        dmService.deleteMessage(id, user.getId());
        return ResponseEntity.ok().build();
    }
}