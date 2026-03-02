import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Car, User, Mail, Lock, Shield } from 'lucide-react';

const Register = () => {
    const [form, setForm] = useState({ name: '', email: '', password: '', role: 'User' });
    const [submitted, setSubmitted] = useState(false);
    const nav = useNavigate();

    const change = (k, v) => setForm(f => ({ ...f, [k]: v }));

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => nav('/login'), 1500);
    };

    return (
        <div className="auth-page">
            <div className="auth-bg">
                <div className="auth-orb auth-orb-1" />
                <div className="auth-orb auth-orb-2" />
                <div className="auth-orb auth-orb-3" />
            </div>
            <div className="auth-container single">
                <div className="auth-card">
                    <div className="auth-logo">
                        <div className="logo-icon"><Car size={28} /></div>
                        <span className="logo-text">NexGile</span>
                    </div>
                    <h1 className="auth-title">Create Account</h1>
                    <p className="auth-subtitle">Join the NexGile ERP platform</p>

                    {submitted ? (
                        <div className="auth-success">
                            <div className="success-icon">✓</div>
                            <p>Account created! Redirecting to login...</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="auth-form">
                            <div className="form-group">
                                <label>Full Name</label>
                                <div className="input-wrapper">
                                    <User size={16} className="input-icon" />
                                    <input type="text" value={form.name} onChange={e => change('name', e.target.value)} placeholder="John Doe" required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Email Address</label>
                                <div className="input-wrapper">
                                    <Mail size={16} className="input-icon" />
                                    <input type="email" value={form.email} onChange={e => change('email', e.target.value)} placeholder="you@nexgile.com" required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Password</label>
                                <div className="input-wrapper">
                                    <Lock size={16} className="input-icon" />
                                    <input type="password" value={form.password} onChange={e => change('password', e.target.value)} placeholder="Min 8 characters" minLength={8} required />
                                </div>
                            </div>
                            <div className="form-group">
                                <label>Role</label>
                                <div className="input-wrapper">
                                    <Shield size={16} className="input-icon" />
                                    <select value={form.role} onChange={e => change('role', e.target.value)}>
                                        <option>User</option>
                                        <option>Manager</option>
                                        <option>Admin</option>
                                    </select>
                                </div>
                            </div>
                            <button type="submit" className="btn-primary btn-full">Create Account</button>
                        </form>
                    )}

                    <p className="auth-footer">
                        Already have an account? <Link to="/login">Sign in</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Register;
