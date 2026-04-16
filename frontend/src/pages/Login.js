import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { Hash, MessageSquare } from 'lucide-react';
import './Auth.css';

const Login = () => {
  const [email, setEmail] = useState('user1@slack.com');
  const [password, setPassword] = useState('password');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    try {
      await login(email, password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.error || '로그인에 실패했습니다.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <div className="auth-logo">
            <Hash size={40} strokeWidth={3} />
            <span>slack</span>
          </div>
          <h1>이메일로 로그인</h1>
          <p className="auth-subtitle">
            워크스페이스 URL을 사용하여 로그인할 수도 있습니다.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {error && <div className="auth-error">{error}</div>}
          
          <div className="form-group">
            <input
              type="email"
              placeholder="name@work-email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoFocus
            />
          </div>

          <div className="form-group">
            <input
              type="password"
              placeholder="비밀번호"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-btn" disabled={isLoading}>
            {isLoading ? (
              <span className="auth-spinner"></span>
            ) : (
              '이메일로 로그인'
            )}
          </button>
        </form>

        <div className="auth-divider">
          <span>또는</span>
        </div>

        <div className="auth-footer">
          <p>Slack을 처음 사용하시나요? <Link to="/signup">계정 생성</Link></p>
        </div>

        <div className="auth-demo-info">
          <MessageSquare size={16} />
          <span>데모 계정: user1@slack.com / password</span>
        </div>
      </div>
    </div>
  );
};

export default Login;
