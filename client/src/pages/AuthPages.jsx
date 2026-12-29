import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export const LoginPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/auth/login', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      localStorage.setItem('yha_token', data.token);
      localStorage.setItem('yha_user', JSON.stringify(data.user));
      navigate(data.user.role === 'admin' ? '/admin' : '/');
    } catch (err) { setError(err.message || 'Login failed'); }
    setLoading(false);
  };

  return (
    <div className="v2" style={{ minHeight: '100vh', background: 'var(--bg-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'calc(var(--nav-h) + 32px) 16px 60px' }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <span className="eyebrow">Welcome back</span>
          <h1 className="title" style={{ fontSize: '2.2rem' }}>Sign In</h1>
        </div>
        <div className="panel" style={{ padding: 'clamp(20px, 5vw, 36px)' }}>
          {error && <div className="alert">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
              {[{ label: 'Email Address', key: 'email', type: 'email', placeholder: 'your@email.com' }, { label: 'Password', key: 'password', type: 'password', placeholder: '••••••••' }].map(f => (
                <div key={f.key} className="field">
                  <label htmlFor={'login-' + f.key}>{f.label}</label>
                  <input id={'login-' + f.key} className="input" type={f.type} placeholder={f.placeholder} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
                </div>
              ))}
              <button type="submit" disabled={loading} className="btn btn-primary btn-block btn-lg">{loading ? 'Signing in...' : 'Sign In'}</button>
            </div>
          </form>
          <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: 'var(--muted)' }}>Don't have an account? <Link to="/register" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'none' }}>Register</Link></p>
        </div>
      </div>
    </div>
  );
};

export const RegisterPage = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError('');
    try {
      const res = await fetch('/api/auth/register', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(form) });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message);
      localStorage.setItem('yha_token', data.token);
      localStorage.setItem('yha_user', JSON.stringify(data.user));
      navigate('/');
    } catch (err) { setError(err.message || 'Registration failed'); }
    setLoading(false);
  };

  return (
    <div className="v2" style={{ minHeight: '100vh', background: 'var(--bg-soft)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 'calc(var(--nav-h) + 32px) 16px 60px' }}>
      <div style={{ width: '100%', maxWidth: 440 }}>
        <div style={{ textAlign: 'center', marginBottom: 28 }}>
          <span className="eyebrow">Join us</span>
          <h1 className="title" style={{ fontSize: '2.2rem' }}>Create Account</h1>
        </div>
        <div className="panel" style={{ padding: 'clamp(20px, 5vw, 36px)' }}>
          {error && <div className="alert">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-grid" style={{ gridTemplateColumns: '1fr' }}>
              {[{ label: 'Full Name', key: 'name', type: 'text', placeholder: 'Your full name' }, { label: 'Email Address', key: 'email', type: 'email', placeholder: 'your@email.com' }, { label: 'Phone Number', key: 'phone', type: 'tel', placeholder: '+91 XXXXX XXXXX' }, { label: 'Password', key: 'password', type: 'password', placeholder: 'Min. 8 characters' }].map(f => (
                <div key={f.key} className="field">
                  <label htmlFor={'reg-' + f.key}>{f.label}</label>
                  <input id={'reg-' + f.key} className="input" type={f.type} placeholder={f.placeholder} value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })} />
                </div>
              ))}
              <button type="submit" disabled={loading} className="btn btn-primary btn-block btn-lg">{loading ? 'Creating Account...' : 'Create Account'}</button>
            </div>
          </form>
          <p style={{ textAlign: 'center', marginTop: 24, fontSize: 14, color: 'var(--muted)' }}>Already have an account? <Link to="/login" style={{ color: 'var(--blue)', fontWeight: 600, textDecoration: 'none' }}>Login</Link></p>
        </div>
      </div>
    </div>
  );
};
