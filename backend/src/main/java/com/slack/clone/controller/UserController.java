package com.slack.clone.controller;

import com.slack.clone.entity.User;
import com.slack.clone.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> getUsers(@AuthenticationPrincipal User user) {
        List<Map<String, Object>> users = userRepository.findAll().stream()
                .filter(u -> !u.getId().equals(user.getId()))
                .map(u -> Map.<String, Object>of(
                        "id", u.getId(),
                        "displayName", u.getDisplayName(),
                        "avatarUrl", u.getAvatarUrl() != null ? u.getAvatarUrl() : "",
                        "online", u.isOnline(),
                        "status", u.getStatus()
                ))
                .toList();
        return ResponseEntity.ok(users);
    }
}