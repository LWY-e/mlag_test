// pages/admin/AdminLogin.tsx

import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../css/AdminLogin.css';

const AdminLogin = () => {
  const [formData, setFormData] = useState({
    id: '',
    password: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // 테스트용 하드코딩된 자격증명
    if (formData.id === 'admin' && formData.password === 'admin1234') {
      localStorage.setItem('adminToken', 'test-token');
      localStorage.setItem('isAdmin', 'true');
      navigate('/admin/notice');
    } else {
      setError('아이디 또는 비밀번호가 올바르지 않습니다.');
      // 입력 필드 초기화
      setFormData({ id: '', password: '' });
    }
    
    setIsLoading(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // 에러 메시지 초기화
    if (error) setError('');
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <section className="admin-login-section">
      <div className="admin-login-container">
        <div className="admin-login-box">
          <h2>관리자 로그인</h2>
          <form onSubmit={handleSubmit}>
            <div className="input-group">
              <label htmlFor="id">아이디</label>
              <input
                id="id"
                type="text"
                name="id"
                value={formData.id}
                onChange={handleChange}
                placeholder="관리자 아이디를 입력하세요"
                required
                autoComplete="username"
                disabled={isLoading}
              />
            </div>
            <div className="input-group">
              <label htmlFor="password">비밀번호</label>
              <div style={{ position: 'relative' }}>
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="비밀번호를 입력하세요"
                  required
                  autoComplete="current-password"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={togglePasswordVisibility}
                  style={{
                    position: 'absolute',
                    right: '12px',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    fontSize: '1.2rem',
                    color: '#a0aec0',
                    padding: '4px'
                  }}
                >
                  {showPassword ? '👁️' : '👁️‍🗨️'}
                </button>
              </div>
            </div>
            
            {error && (
              <div style={{
                color: '#e53e3e',
                textAlign: 'center',
                marginBottom: '1rem',
                padding: '0.75rem',
                backgroundColor: '#fed7d7',
                borderRadius: '8px',
                fontSize: '0.9rem'
              }}>
                {error}
              </div>
            )}
            
            <button 
              type="submit" 
              className="login-button"
              disabled={isLoading}
            >
              {isLoading ? '로그인 중...' : '로그인'}
            </button>
          </form>
          
          <div style={{
            textAlign: 'center',
            marginTop: '2rem',
            padding: '1rem',
            backgroundColor: '#f7fafc',
            borderRadius: '8px',
            fontSize: '0.85rem',
            color: '#718096'
          }}>
            
          </div>
        </div>
      </div>
    </section>
  );
};

export default AdminLogin;
