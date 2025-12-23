import React, { useState } from 'react';

export default function LoginScreen({ onLogin }) {
  const [phone, setPhone] = useState('');

  const handleLogin = () => {
    alert(`OTP sent to ${phone}`);
    if (onLogin) onLogin(phone);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Login / Register</h1>
      <input
        type="tel"
        placeholder="+233 24 000 0000"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        style={styles.input}
      />
      <button onClick={handleLogin} style={styles.button}>Send OTP</button>
    </div>
  );
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    padding: '20px'
  },
  title: { fontSize: '24px', marginBottom: '20px', fontWeight: 'bold' },
  input: { width: '100%', maxWidth: '300px', padding: '10px', marginBottom: '20px', borderRadius: '8px', border: '1px solid #ccc' },
  button: { padding: '12px 20px', backgroundColor: '#1E90FF', color: 'white', border: 'none', borderRadius: '8px', cursor: 'pointer' }
};
