package com.slack.clone.controller;

import com.slack.clone.dto.MessageDto;
import com.slack.clone.entity.User;
import com.slack.clone.service.MessageService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequiredArgsConstructor
public class
MessageController {

    private final MessageService messageService;
    private final SimpMessagingTemplate messagingTemplate;

    @GetMapping("/api/channels/{channelId}/messages")
    public ResponseEntity<List<MessageDto.Response>> getMessages(@PathVariable Long channelId) {
        return ResponseEntity.ok(messageService.getChannelMessages(channelId));
    }

    @PostMapping("/api/messages")
    public ResponseEntity<MessageDto.Response> sendMessage(
            @RequestBody MessageDto.SendRequest request,
            @AuthenticationPrincipal User user) {
        MessageDto.Response response = messageService.sendMessage(request, user.getId());
        messagingTemplate.convertAndSend("/topic/channel/" + request.getChannelId(), response);
        return ResponseEntity.ok(response);
    }

    @PutMapping("/api/messages/{id}")
    public ResponseEntity<MessageDto.Response> editMessage(
            @PathVariable Long id,
            @RequestBody Map<String, String> body,
            @AuthenticationPrincipal User user) {
        MessageDto.Response response = messageService.editMessage(id, body.get("content"), user.getId());
        messagingTemplate.convertAndSend("/topic/channel/" + response.getChannelId(), response);
        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/api/messages/{id}")
    public ResponseEntity<Void> deleteMessage(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {
        messageService.deleteMessage(id, user.getId());
        return ResponseEntity.ok().build();
    }

    @MessageMapping("/chat.send")
    public void handleWebSocketMessage(@Payload MessageDto.SendRequest request) {
        // WebSocket을 통한 메시지 전송은 REST 엔드포인트로 대체
        // 클라이언트는 REST API로 메시지를 보내고, 서버가 WebSocket으로 브로드캐스트
    }
}
