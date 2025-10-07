import React, { useState } from 'react';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Form Data:', { username, password });
  };

  return (
    <form onSubmit={handleSubmit} style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center', 
      justifyContent: 'center', 
      width: '100%', 
      heigh: '100%', 
      padding: '20px', 
      backgroundColor: '#f0f4f8',
      borderRadius: '10px',
      boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
    }}>
      <h2 style={{ marginBottom: '20px', color: '#213547' }}>Login</h2>
      <div style={{ marginBottom: '15px', width: '100%', maxWidth: '400px' }}>
        <label htmlFor="username" style={{ fontWeight: 'bold', display: 'block', marginBottom: '5px', color: '#646cff' }}>Username:</label>
        <input 
          type="text" 
          id="username" 
          value={username} 
          onChange={(e) => setUsername(e.target.value)} 
          required 
          style={{ 
            padding: '10px',
            marginTop: '5px',
            marginBottom: '15px', 
            width: '100%', 
            borderRadius: '5px',
            border: '1px solid #ccc'
        }}
        />
      </div>
      <div style={{ marginBottom: '15px', width: '100%', maxWidth: '400px' }}>
        <label htmlFor="password" style={{ marginRight: '10px' }}>Password:</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ 
            padding: '8px', 
            marginTop: '5px',
            marginBottom: '15px', 
            width: '100%', 
            borderRadius: '5px' 
          }}
        />
      </div>
      <button type="submit" style={{ 
        padding: '10px 20px', 
        borderRadius: '5px', 
        border: 'none', 
        background: 'linear-gradient(to right, #646cff, #3b3bff)',
        color: '#ffffff',
        fontSize: '16px',
        cursor: 'pointer',
        marginTop: '10px',
        transition: 'background-color 0.3s ease',
      }}
      onMouseOver={(e) => e.currentTarget.style.background = '#5353d4'}
      onMouseOut={(e) => e.currentTarget.style.background = '#646cff'}
      >
        Login
      </button>
    </form>
  );
};

export default Login;