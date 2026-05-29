import { useState } from 'react';
import api from '../services/api';

function Login({ onLogin }) {
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  
  const [message, setMessage] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await api.post('/login', formData);
      
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('username', response.data.username);
      
      onLogin({ username: response.data.username });
    } catch (error) {
      setMessage('Login failed: ' + 
        (error.response?.data?.error || 'Invalid email or password'));
    }
  };

  return (
    <div className="auth-form">
      <h2>Login</h2>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Email</label>
          <input 
            type="email" 
            name="email" 
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Password</label>
          <input 
            type="password" 
            name="password" 
            value={formData.password}
            onChange={handleChange}
            required 
          />
        </div>

        <button 
          type="submit" 
          className="btn btn-primary" 
          style={{ width: '100%', padding: '12px' }}
        >
          Login
        </button>
      </form>

      {message && (
        <p style={{ textAlign: 'center', marginTop: '15px', color: 'red' }}>
          {message}
        </p>
      )}
      
    </div>
  );
}

export default Login;