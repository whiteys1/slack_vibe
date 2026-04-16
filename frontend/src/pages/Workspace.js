import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import Sidebar from '../components/Sidebar';
import ChatArea from '../components/ChatArea';
import DmArea from '../components/DmArea';
import HomeArea from '../components/HomeArea';
import api from '../utils/api';
import { Search, HelpCircle, Clock } from 'lucide-react';
import './Workspace.css';

const Workspace = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [channels, setChannels] = useState([]);
  const [users, setUsers] = useState([]);
  const [activeView, setActiveView] = useState('home'); // 'home' | 'channel' | 'dm'
  const [activeChannel, setActiveChannel] = useState(null);
  const [activeDmUser, setActiveDmUser] = useState(null);

  useEffect(() => {
    loadChannels();
    loadUsers();
  }, []);

  const loadChannels = async () => {
    try {
      const res = await api.get('/channels');
      setChannels(res.data);
    } catch (err) {
      console.error('채널 불러오기 실패:', err);
    }
  };

  const loadUsers = async () => {
    try {
      const res = await api.get('/users');
      setUsers(res.data);
    } catch (err) {
      console.error('유저 목록 불러오기 실패:', err);
    }
  };

  const handleCreateChannel = async (name, description, isPrivate) => {
    try {
      const res = await api.post('/channels', { name, description, isPrivate });
      setChannels((prev) => [...prev, res.data]);
      setActiveChannel(res.data);
      setActiveView('channel');
    } catch (err) {
      console.error('채널 생성 실패:', err);
    }
  };

  const handleSelectChannel = (channel) => {
    setActiveChannel(channel);
    setActiveView('channel');
  };

  const handleSelectDmUser = (dmUser) => {
    setActiveDmUser(dmUser);
    setActiveView('dm');
  };

  const handleNavHome = () => {
    setActiveView('home');
  };

  const handleNavDm = () => {
    setActiveView('dm');
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const renderMainContent = () => {
    if (activeView === 'home') {
      return (
        <HomeArea
          channels={channels}
          user={user}
          onSelectChannel={handleSelectChannel}
        />
      );
    }
    if (activeView === 'dm') {
      return <DmArea dmUser={activeDmUser} user={user} />;
    }
    return <ChatArea channel={activeChannel} user={user} />;
  };

  return (
    <div className="workspace">
      {/* Top Navigation Bar */}
      <div className="workspace-topbar">
        <div className="topbar-left">
          <button className="topbar-btn">
            <Clock size={16} />
          </button>
        </div>
        <div className="topbar-search">
          <Search size={14} />
          <span>DevTeam 검색</span>
        </div>
        <div className="topbar-right">
          <button className="topbar-btn">
            <HelpCircle size={16} />
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="workspace-body">
        <Sidebar
          channels={channels}
          users={users}
          activeView={activeView}
          activeChannel={activeChannel}
          activeDmUser={activeDmUser}
          onSelectChannel={handleSelectChannel}
          onSelectDmUser={handleSelectDmUser}
          onCreateChannel={handleCreateChannel}
          onNavHome={handleNavHome}
          onNavDm={handleNavDm}
          user={user}
          onLogout={handleLogout}
        />
        {renderMainContent()}
      </div>
    </div>
  );
};

export default Workspace;