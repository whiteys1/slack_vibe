package com.slack.clone.service;

import com.slack.clone.dto.ChannelDto;
import com.slack.clone.entity.Channel;
import com.slack.clone.entity.User;
import com.slack.clone.repository.ChannelRepository;
import com.slack.clone.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ChannelService {

    private final ChannelRepository channelRepository;
    private final UserRepository userRepository;

    @Transactional
    public ChannelDto.Response createChannel(ChannelDto.CreateRequest request, Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("사용자를 찾을 수 없습니다."));

        Channel channel = Channel.builder()
                .name(request.getName())
                .description(request.getDescription())
                .isPrivate(request.isPrivate())
                .createdBy(user)
                .build();

        channel.getMembers().add(user);
        channel = channelRepository.save(channel);

        return toResponse(channel);
    }

    @Transactional(readOnly = true)
    public List<ChannelDto.Response> getUserChannels(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("사용자를 찾을 수 없습니다."));

        return channelRepository.findByMember(user).stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
    }

    @Transactional
    public ChannelDto.Response joinChannel(Long channelId, Long userId) {
        Channel channel = channelRepository.findById(channelId)
                .orElseThrow(() -> new RuntimeException("채널을 찾을 수 없습니다."));
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("사용자를 찾을 수 없습니다."));

        channel.getMembers().add(user);
        channel = channelRepository.save(channel);

        return toResponse(channel);
    }

    @Transactional(readOnly = true)
    public ChannelDto.Response getChannel(Long channelId) {
        Channel channel = channelRepository.findById(channelId)
                .orElseThrow(() -> new RuntimeException("채널을 찾을 수 없습니다."));
        return toResponse(channel);
    }

    private ChannelDto.Response toResponse(Channel channel) {
        List<ChannelDto.MemberInfo> members = channel.getMembers().stream()
                .map(m -> ChannelDto.MemberInfo.builder()
                        .id(m.getId())
                        .displayName(m.getDisplayName())
                        .avatarUrl(m.getAvatarUrl())
                        .online(m.isOnline())
                        .build())
                .collect(Collectors.toList());

        return ChannelDto.Response.builder()
                .id(channel.getId())
                .name(channel.getName())
                .description(channel.getDescription())
                .isPrivate(channel.isPrivate())
                .memberCount(channel.getMembers().size())
                .createdAt(channel.getCreatedAt())
                .members(members)
                .build();
    }
}
