package com.slack.clone.config;

import com.slack.clone.entity.Channel;
import com.slack.clone.entity.User;
import com.slack.clone.repository.ChannelRepository;
import com.slack.clone.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final ChannelRepository channelRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        // 기본 사용자 생성
        User admin = User.builder()
                .email("admin@slack.com")
                .password(passwordEncoder.encode("password"))
                .displayName("Slackbot")
                .status("항상 활동 중")
                .online(true)
                .build();
        admin = userRepository.save(admin);

        User user1 = User.builder()
                .email("user1@slack.com")
                .password(passwordEncoder.encode("password"))
                .displayName("김영섭")
                .status("코딩 중")
                .online(true)
                .build();
        user1 = userRepository.save(user1);

        User user2 = User.builder()
                .email("user2@slack.com")
                .password(passwordEncoder.encode("password"))
                .displayName("이민수")
                .status("회의 중")
                .online(false)
                .build();
        user2 = userRepository.save(user2);

        // 기본 채널 생성
        Channel general = Channel.builder()
                .name("general")
                .description("회사 전체 공지 및 일반 대화")
                .isPrivate(false)
                .createdBy(admin)
                .build();
        general.getMembers().add(admin);
        general.getMembers().add(user1);
        general.getMembers().add(user2);
        channelRepository.save(general);

        Channel random = Channel.builder()
                .name("random")
                .description("업무 외 잡담 채널")
                .isPrivate(false)
                .createdBy(admin)
                .build();
        random.getMembers().add(admin);
        random.getMembers().add(user1);
        channelRepository.save(random);

        Channel dev = Channel.builder()
                .name("dev-backend")
                .description("백엔드 개발팀 채널")
                .isPrivate(false)
                .createdBy(user1)
                .build();
        dev.getMembers().add(user1);
        dev.getMembers().add(user2);
        channelRepository.save(dev);

        Channel infra = Channel.builder()
                .name("infra-cloud")
                .description("인프라/클라우드 논의")
                .isPrivate(false)
                .createdBy(user1)
                .build();
        infra.getMembers().add(user1);
        channelRepository.save(infra);
    }
}
