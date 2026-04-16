import React, { useState } from 'react';
import {
  Hash, Lock, ChevronDown, ChevronRight, Plus, Search,
  MessageSquare, MoreHorizontal, Pencil, Home, Bell, Bookmark
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({
  channels,
  users,
  activeView,
  activeChannel,
  activeDmUser,
  onSelectChannel,
  onSelectDmUser,
  onCreateChannel,
  onNavHome,
  onNavDm,
  user,
  onLogout,
}) => {
  const [showChannels, setShowChannels] = useState(true);
  const [showDMs, setShowDMs] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newChannelName, setNewChannelName] = useState('');
  const [newChannelDesc, setNewChannelDesc] = useState('');

  const handleCreate = () => {
    if (newChannelName.trim()) {
      onCreateChannel(newChannelName.trim(), newChannelDesc.trim(), false);
      setNewChannelName('');
      setNewChannelDesc('');
      setShowCreateModal(false);
    }
  };

  const getAvatarColor = (name) => {
    const colors = [
      'linear-gradient(135deg, #667eea, #764ba2)',
      'linear-gradient(135deg, #f093fb, #f5576c)',
      'linear-gradient(135deg, #4facfe, #00f2fe)',
      'linear-gradient(135deg, #43e97b, #38f9d7)',
      'linear-gradient(135deg, #fa709a, #fee140)',
      'linear-gradient(135deg, #a18cd1, #fbc2eb)',
    ];
    let hash = 0;
    for (let i = 0; i < name.length; i++) {
      hash = name.charCodeAt(i) + ((hash << 5) - hash);
    }
    return colors[Math.abs(hash) % colors.length];
  };

  return (
    <div className="sidebar">
      {/* Workspace Header */}
      <div className="sidebar-workspace">
        <div className="workspace-info">
          <h2 className="workspace-name">DevTeam</h2>
          <ChevronDown size={14} />
        </div>
        <button className="sidebar-icon-btn compose-btn">
          <Pencil size={16} />
        </button>
      </div>

      {/* Nav Items */}
      <div className="sidebar-nav">
        <button
          className={`nav-item ${activeView === 'home' ? 'active' : ''}`}
          onClick={onNavHome}
        >
          <Home size={16} />
          <span>홈</span>
        </button>
        <button
          className={`nav-item ${activeView === 'dm' ? 'active' : ''}`}
          onClick={onNavDm}
        >
          <MessageSquare size={16} />
          <span>DM</span>
        </button>
        <button className="nav-item">
          <Bell size={16} />
          <span>활동</span>
        </button>
        <button className="nav-item">
          <Bookmark size={16} />
          <span>나중에</span>
        </button>
        <button className="nav-item">
          <MoreHorizontal size={16} />
          <span>더 보기</span>
        </button>
      </div>

      <div className="sidebar-divider"></div>

      {/* Channels Section */}
      <div className="sidebar-section">
        <button
          className="section-header"
          onClick={() => setShowChannels(!showChannels)}
        >
          {showChannels ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          <span>채널</span>
        </button>
        {showChannels && (
          <div className="section-list">
            {channels.map((channel) => (
              <button
                key={channel.id}
                className={`channel-item ${activeView === 'channel' && activeChannel?.id === channel.id ? 'active' : ''}`}
                onClick={() => onSelectChannel(channel)}
              >
                {channel.isPrivate ? <Lock size={14} /> : <Hash size={14} />}
                <span className="channel-name">{channel.name}</span>
              </button>
            ))}
            <button className="channel-item add-channel" onClick={() => setShowCreateModal(true)}>
              <Plus size={14} />
              <span>채널 추가</span>
            </button>
          </div>
        )}
      </div>

      {/* DM Section */}
      <div className="sidebar-section">
        <button
          className="section-header"
          onClick={() => setShowDMs(!showDMs)}
        >
          {showDMs ? <ChevronDown size={12} /> : <ChevronRight size={12} />}
          <span>다이렉트 메시지</span>
        </button>
        {showDMs && (
          <div className="section-list">
            {/* 나 자신 */}
            <button
              className={`channel-item ${activeView === 'dm' && !activeDmUser ? 'active' : ''}`}
              style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
              onClick={() => onSelectDmUser(null)}
            >
              <div className="dm-avatar self">
                <div
                  className="avatar-placeholder"
                  style={{ background: getAvatarColor(user?.displayName || '') }}
                >
                  {user?.displayName?.charAt(0)}
                </div>
                <span className="online-dot"></span>
              </div>
              <span className="dm-name">{user?.displayName} (나)</span>
            </button>

            {/* 다른 유저들 */}
            {users.map((u) => (
              <button
                key={u.id}
                className={`channel-item ${activeView === 'dm' && activeDmUser?.id === u.id ? 'active' : ''}`}
                style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                onClick={() => onSelectDmUser(u)}
              >
                <div className="dm-avatar">
                  <div
                    className="avatar-placeholder"
                    style={{ background: getAvatarColor(u.displayName) }}
                  >
                    {u.displayName?.charAt(0)}
                  </div>
                  {u.online && <span className="online-dot"></span>}
                </div>
                <span className="dm-name">{u.displayName}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* User Profile Bar */}
      <div className="sidebar-profile">
        <div className="profile-avatar">
          <div
            className="avatar-placeholder"
            style={{ background: getAvatarColor(user?.displayName || '') }}
          >
            {user?.displayName?.charAt(0)}
          </div>
          <span className="online-dot"></span>
        </div>
        <div className="profile-info">
          <span className="profile-name">{user?.displayName}</span>
        </div>
        <button className="sidebar-icon-btn" onClick={onLogout} title="로그아웃">
          <MoreHorizontal size={16} />
        </button>
      </div>

      {/* Create Channel Modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>채널 만들기</h3>
            <p className="modal-desc">채널은 팀이 소통하는 공간입니다. 주제나 프로젝트를 기반으로 만들어 보세요.</p>
            <div className="modal-field">
              <label>이름</label>
              <div className="modal-input-wrap">
                <Hash size={14} />
                <input
                  type="text"
                  placeholder="예: plan-budget"
                  value={newChannelName}
                  onChange={(e) => setNewChannelName(e.target.value)}
                  autoFocus
                />
              </div>
            </div>
            <div className="modal-field">
              <label>설명 <span className="optional">(선택사항)</span></label>
              <input
                type="text"
                placeholder="이 채널의 용도를 알려주세요"
                value={newChannelDesc}
                onChange={(e) => setNewChannelDesc(e.target.value)}
                className="modal-text-input"
              />
            </div>
            <div className="modal-actions">
              <button className="modal-cancel" onClick={() => setShowCreateModal(false)}>취소</button>
              <button
                className="modal-submit"
                onClick={handleCreate}
                disabled={!newChannelName.trim()}
              >
                만들기
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sidebar;