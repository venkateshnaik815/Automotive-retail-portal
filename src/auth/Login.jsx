import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Eye, EyeOff, Car, Lock, Mail, AlertCircle } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPw, setShowPw] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const nav = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        await new Promise(r => setTimeout(r, 600));
        const result = login(email, password);
        if (result.success) {
            nav('/dashboard');
        } else {
            setError(result.error);
        }
        setLoading(false);
    };

    const fillDemo = (role) => {
        const creds = { Admin: ['admin@nexgile.com', 'admin123'], Manager: ['manager@nexgile.com', 'manager123'], User: ['user@nexgile.com', 'user123'] };
        setEmail(creds[role][0]); setPassword(creds[role][1]);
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
                    <h1 className="auth-title">Welcome Back</h1>
                    <p className="auth-subtitle">Sign in to your ERP dashboard</p>

                    {error && (
                        <div className="auth-error">
                            <AlertCircle size={16} />
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="auth-form">
                        <div className="form-group">
                            <label>Email Address</label>
                            <div className="input-wrapper">
                                <Mail size={16} className="input-icon" />
                                <input
                                    type="email"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    placeholder="you@nexgile.com"
                                    required
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label>Password</label>
                            <div className="input-wrapper">
                                <Lock size={16} className="input-icon" />
                                <input
                                    type={showPw ? 'text' : 'password'}
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                />
                                <button type="button" className="pw-toggle" onClick={() => setShowPw(!showPw)}>
                                    {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                                </button>
                            </div>
                        </div>

                        <button type="submit" className={`btn-primary btn-full ${loading ? 'loading' : ''}`} disabled={loading}>
                            {loading ? <span className="spinner" /> : 'Sign In'}
                        </button>
                    </form>

                    <div className="auth-divider"><span>Quick Demo Access</span></div>
                    <div className="demo-btns">
                        {['Admin', 'Manager', 'User'].map(r => (
                            <button key={r} className="demo-btn" onClick={() => fillDemo(r)}>{r}</button>
                        ))}
                    </div>

                    <p className="auth-footer">
                        Don't have an account? <Link to="/register">Create one</Link>
                    </p>
                </div>

            </div>
        </div>
    );
};

export default Login;
