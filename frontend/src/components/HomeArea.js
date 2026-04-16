import React from 'react';
import { Hash, Lock, Users } from 'lucide-react';
import './HomeArea.css';

const HomeArea = ({ channels, user, onSelectChannel }) => {
  return (
    <div className="home-area">
      <div className="home-header">
        <h1 className="home-greeting">
          안녕하세요, <span>{user?.displayName}</span> 님 👋
        </h1>
        <p className="home-subtitle">오늘도 DevTeam과 함께 협업을 시작하세요.</p>
      </div>

      <div className="home-section">
        <h2 className="home-section-title">참여 중인 채널</h2>
        <div className="home-channel-grid">
          {channels.map((channel) => (
            <button
              key={channel.id}
              className="home-channel-card"
              onClick={() => onSelectChannel(channel)}
            >
              <div className="home-channel-icon">
                {channel.isPrivate ? <Lock size={20} /> : <Hash size={20} />}
              </div>
              <div className="home-channel-info">
                <span className="home-channel-name">
                  {channel.isPrivate ? <Lock size={12} /> : <Hash size={12} />}
                  {channel.name}
                </span>
                {channel.description && (
                  <span className="home-channel-desc">{channel.description}</span>
                )}
                <span className="home-channel-members">
                  <Users size={12} />
                  {channel.memberCount}명
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HomeArea;