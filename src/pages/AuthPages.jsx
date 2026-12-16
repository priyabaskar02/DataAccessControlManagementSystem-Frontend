import React from 'react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShieldCheck, LockKeyhole, Mail, UserRound, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../services/api';

export function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setError(''); setBusy(true);
    try { const result = await login(form); navigate(result.user.role === 'ADMIN' ? '/admin' : '/user'); }
    catch (err) { setError(err.response?.data?.message || 'Login failed. Check your credentials and backend URL.'); }
    finally { setBusy(false); }
  };
  return <AuthFrame title="Welcome back" subtitle="Sign in to manage your data access.">
    <form onSubmit={submit} className="form-stack">
      <Field label="Email address" icon={<Mail size={17}/>}><input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com" required/></Field>
      <Field label="Password" icon={<LockKeyhole size={17}/>}><input name="password" type="password" value={form.password} onChange={change} placeholder="Enter your password" required/></Field>
      {error && <div className="error-box">{error}</div>}
      <button className="primary-button" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'} <ArrowRight size={17}/></button>
    </form>
    <p className="auth-switch">New here? <Link to="/register">Create an account</Link></p>
  </AuthFrame>;
}

export function Register() {
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'USER' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const change = e => setForm({ ...form, [e.target.name]: e.target.value });
  const submit = async e => {
    e.preventDefault(); setError(''); setMessage(''); setBusy(true);
    try {
      await authApi.register(form);
      setMessage('Registration successful. You can now sign in.');
    } catch (err) { setError(err.response?.data?.message || 'Registration failed. Check the fields required by your backend.'); }
    finally { setBusy(false); }
  };
  return <AuthFrame title="Create your account" subtitle="Register to access the data workspace.">
    <form onSubmit={submit} className="form-stack">
      <Field label="Full name" icon={<UserRound size={17}/>}><input name="name" value={form.name} onChange={change} placeholder="Your name"/></Field>
      <Field label="Email address" icon={<Mail size={17}/>}><input name="email" type="email" value={form.email} onChange={change} placeholder="you@example.com" required/></Field>
      <Field label="Password" icon={<LockKeyhole size={17}/>}><input name="password" type="password" value={form.password} onChange={change} placeholder="Create a password" required/></Field>
      <Field label="Account role"><select name="role" value={form.role} onChange={change}><option value="USER">User</option><option value="ADMIN">Admin</option></select></Field>
      <p className="hint">If your backend controls role assignment, remove the role selector and let the server assign roles.</p>
      {message && <div className="success-box">{message}</div>}{error && <div className="error-box">{error}</div>}
      <button className="primary-button" disabled={busy}>{busy ? 'Creating…' : 'Create account'} <ArrowRight size={17}/></button>
    </form>
    <p className="auth-switch">Already registered? <Link to="/login">Sign in</Link></p>
  </AuthFrame>;
}

function Field({ label, icon, children }) { return <label className="field"><span>{label}</span><div className={icon ? 'input-wrap' : ''}>{icon && <i>{icon}</i>}{children}</div></label>; }
function AuthFrame({ title, subtitle, children }) {
  return <div className="auth-page"><div className="auth-panel"><div className="brand auth-brand"><span className="brand-mark"><ShieldCheck size={21}/></span><span>Access<span className="brand-light">Hub</span></span></div><div className="auth-heading"><span className="eyebrow">SECURE DATA WORKSPACE</span><h1>{title}</h1><p>{subtitle}</p></div>{children}<div className="auth-foot">Protected access · Role-based workspace</div></div><div className="auth-art"><div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/><div className="art-card"><ShieldCheck size={42}/><h2>Your data.<br/>Your permissions.</h2><p>One secure place to manage datasets and access.</p></div><span className="art-note">ACCESS CONTROL / FSD-25</span></div></div>;
}