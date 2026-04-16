import React, { useState, useEffect, useRef } from 'react';
import {
  Hash, Lock, Search, ChevronDown, Users, Star, Phone, Info,
  Plus, Smile, AtSign, Paperclip, Send, Bold, Italic, Strikethrough,
  Code, Link, ListOrdered, List
} from 'lucide-react';
import { format, isToday, isYesterday } from 'date-fns';
import { ko } from 'date-fns/locale';
import api from '../utils/api';
import './ChatArea.css';

const ChatArea = ({ channel, user }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [sending, setSending] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (channel) {
      loadMessages();
    }
  }, [channel]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const loadMessages = async () => {
    try {
      const res = await api.get(`/channels/${channel.id}/messages`);
      setMessages(res.data);
    } catch (err) {
      console.error('Failed to load messages:', err);
    }
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSend = async () => {
    if (!newMessage.trim() || sending) return;
    setSending(true);
    try {
      const res = await api.post('/messages', {
        content: newMessage.trim(),
        channelId: channel.id,
      });
      setMessages((prev) => [...prev, res.data]);
      setNewMessage('');
      inputRef.current?.focus();
    } catch (err) {
      console.error('Failed to send message:', err);
    } finally {
      setSending(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const formatMessageTime = (dateStr) => {
    const date = new Date(dateStr);
    return format(date, 'a h:mm', { locale: ko });
  };

  const formatDateSeparator = (dateStr) => {
    const date = new Date(dateStr);
    if (isToday(date)) return '오늘';
    if (isYesterday(date)) return '어제';
    return format(date, 'M월 d일 EEEE', { locale: ko });
  };

  const shouldShowDateSeparator = (msg, idx) => {
    if (idx === 0) return true;
    const prevDate = new Date(messages[idx - 1].createdAt).toDateString();
    const currDate = new Date(msg.createdAt).toDateString();
    return prevDate !== currDate;
  };

  const shouldShowAuthor = (msg, idx) => {
    if (idx === 0) return true;
    const prev = messages[idx - 1];
    if (prev.senderId !== msg.senderId) return true;
    const gap = new Date(msg.createdAt) - new Date(prev.createdAt);
    return gap > 5 * 60 * 1000;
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

  if (!channel) {
    return (
      <div className="chat-empty">
        <div className="chat-empty-content">
          <Hash size={48} strokeWidth={1.5} />
          <h2>채널을 선택하세요</h2>
          <p>왼쪽 사이드바에서 채널을 선택하여 대화를 시작하세요.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="chat-area">
      {/* Channel Header */}
      <div className="chat-header">
        <div className="chat-header-left">
          <button className="chat-header-channel">
            {channel.isPrivate ? <Lock size={16} /> : <Hash size={16} />}
            <span className="chat-header-name">{channel.name}</span>
            <ChevronDown size={14} />
          </button>
          {channel.description && (
            <span className="chat-header-topic">{channel.description}</span>
          )}
        </div>
        <div className="chat-header-right">
          <button className="header-action" title="멤버">
            <Users size={16} />
            <span>{channel.memberCount}</span>
          </button>
          <button className="header-action" title="허들">
            <Phone size={16} />
          </button>
          <div className="header-search-wrap">
            <Search size={14} />
            <input type="text" placeholder="검색" />
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="chat-messages">
        {/* Channel Intro */}
        <div className="channel-intro">
          <div className="channel-intro-icon">
            {channel.isPrivate ? <Lock size={28} /> : <Hash size={28} />}
          </div>
          <h2>#{channel.name}</h2>
          <p>
            {channel.description || `#${channel.name} 채널의 시작입니다.`}
            {' '}이 채널의 목적이나 주제를 설정할 수 있습니다.
          </p>
        </div>

        {messages.map((msg, idx) => (
          <React.Fragment key={msg.id}>
            {shouldShowDateSeparator(msg, idx) && (
              <div className="date-separator">
                <span>{formatDateSeparator(msg.createdAt)}</span>
              </div>
            )}
            {shouldShowAuthor(msg, idx) ? (
              <div className="message-group">
                <div className="message-avatar">
                  <div
                    className="msg-avatar"
                    style={{ background: getAvatarColor(msg.senderName) }}
                  >
                    {msg.senderName?.charAt(0)}
                  </div>
                </div>
                <div className="message-body">
                  <div className="message-header">
                    <span className="message-author">{msg.senderName}</span>
                    <span className="message-time">{formatMessageTime(msg.createdAt)}</span>
                    {msg.editedAt && <span className="message-edited">(수정됨)</span>}
                  </div>
                  <div className="message-text">{msg.content}</div>
                </div>
              </div>
            ) : (
              <div className="message-compact">
                <span className="compact-time">{formatMessageTime(msg.createdAt)}</span>
                <div className="message-text">{msg.content}</div>
              </div>
            )}
          </React.Fragment>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="chat-input-container">
        <div className="chat-input-toolbar">
          <button className="toolbar-btn"><Bold size={14} /></button>
          <button className="toolbar-btn"><Italic size={14} /></button>
          <button className="toolbar-btn"><Strikethrough size={14} /></button>
          <div className="toolbar-divider"></div>
          <button className="toolbar-btn"><Link size={14} /></button>
          <button className="toolbar-btn"><ListOrdered size={14} /></button>
          <button className="toolbar-btn"><List size={14} /></button>
          <button className="toolbar-btn"><Code size={14} /></button>
        </div>
        <div className="chat-input-wrap">
          <textarea
            ref={inputRef}
            className="chat-input"
            placeholder={`#${channel.name}에 메시지 보내기`}
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={handleKeyDown}
            rows={1}
          />
        </div>
        <div className="chat-input-actions">
          <div className="input-actions-left">
            <button className="input-action-btn"><Plus size={16} /></button>
            <button className="input-action-btn"><Paperclip size={16} /></button>
            <button className="input-action-btn"><Smile size={16} /></button>
            <button className="input-action-btn"><AtSign size={16} /></button>
          </div>
          <button
            className={`send-btn ${newMessage.trim() ? 'active' : ''}`}
            onClick={handleSend}
            disabled={!newMessage.trim() || sending}
          >
            <Send size={16} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatArea;
