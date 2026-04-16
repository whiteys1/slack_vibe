package com.slack.clone.controller;

import com.slack.clone.dto.ChannelDto;
import com.slack.clone.entity.User;
import com.slack.clone.service.ChannelService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/channels")
@RequiredArgsConstructor
public class ChannelController {

    private final ChannelService channelService;

    @PostMapping
    public ResponseEntity<ChannelDto.Response> createChannel(
            @RequestBody ChannelDto.CreateRequest request,
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(channelService.createChannel(request, user.getId()));
    }

    @GetMapping
    public ResponseEntity<List<ChannelDto.Response>> getMyChannels(
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(channelService.getUserChannels(user.getId()));
    }

    @GetMapping("/{id}")
    public ResponseEntity<ChannelDto.Response> getChannel(@PathVariable Long id) {
        return ResponseEntity.ok(channelService.getChannel(id));
    }

    @PostMapping("/{id}/join")
    public ResponseEntity<ChannelDto.Response> joinChannel(
            @PathVariable Long id,
            @AuthenticationPrincipal User user) {
        return ResponseEntity.ok(channelService.joinChannel(id, user.getId()));
    }
}
