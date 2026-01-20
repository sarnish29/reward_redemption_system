import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleOAuthProvider, GoogleLogin } from '@react-oauth/google';
import { jwtDecode } from 'jwt-decode';
import './Login.css';

function Login({ setAuth }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      setAuth({ isAuthenticated: true, role: 'admin' });
      navigate('/home1');
    } else if (username === 'student' && password === 'student123') {
      setAuth({ isAuthenticated: true, role: 'student' });
      navigate('/home');
    } else {
      setError('Invalid username or password');
    }
  };

  const handleGoogleLoginSuccess = (credentialResponse) => {
    try {
      const decoded = jwtDecode(credentialResponse.credential);
      const email = decoded.email;
      const allowedDomain = 'bitsathy.ac.in';

      if (email.endsWith(`@${allowedDomain}`)) {
        const userRole = email === 'admin@example.com' ? 'admin' : 'student';
        setAuth({ isAuthenticated: true, role: userRole });
        navigate(userRole === 'admin' ? '/home1' : '/home');
      } else {
        setError(`Only users with @${allowedDomain} emails can log in.`);
      }
    } catch (error) {
      console.error('Error decoding token:', error);
      setError('Google login failed. Please try again.');
    }
  };

  const handleGoogleLoginFailure = () => {
    setError('Google login failed');
  };

  return (
    <GoogleOAuthProvider clientId="926945254218-qbprsf39joas7d2gle9hev6bj1qag83u.apps.googleusercontent.com">
      <div className="login-container">
        <div className="login-form">
          <h2 className="welcome-text">Welcome Back!</h2>
          
          <div className="logo-container">
            <div className="logo-text">
              <div className="institute-name">BANNARI AMMAN INSTITUTE OF TECHNOLOGY</div>
              <div className="portal-name">Redemption Portal</div>
            </div>
          </div>
          
          {error && <p className="error-message">{error}</p>}
          
          <form onSubmit={handleLogin} className="login-fields">
            <div className="input-group">
              <label>Username</label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="login-input"
                placeholder="Enter your username"
              />
            </div>
            
            <div className="input-group">
              <label>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="login-input"
                placeholder="Enter your password"
              />
            </div>
            
            <button type="submit" className="login-button">SIGN IN</button>
            
            <div className="divider">
              <span>or</span>
            </div>
            
            <div className="google-button-container">
              <GoogleLogin
                onSuccess={handleGoogleLoginSuccess}
                onError={handleGoogleLoginFailure}
                text="signin_with"
                shape="rectangular"
                theme="outline"
                size="large"
                width="100%"
              />
            </div>
          </form>
          
        </div>
      </div>
    </GoogleOAuthProvider>
  );
}

export default Login;
