import { useState } from 'react';
import Table from '../components/Table';
import Modal from '../components/Modal';
import DashboardCard from '../components/DashboardCard';
import { crmData, crmRepPerformance, crmInsights } from '../data/mockData';
import { formatDate, getStatusColor, formatCurrency } from '../utils/calculations';
import {
    Users, UserPlus, TrendingUp, Star, Phone, Mail,
    MessageSquare, Award, Zap, ShieldCheck, Target, BarChart3
} from 'lucide-react';

const ScoreDot = ({ score }) => {
    const color = score >= 80 ? '#10b981' : score >= 60 ? '#f59e0b' : '#ef4444';
    return (
        <div className="score-display">
            <div className="score-ring" style={{ '--ring-color': color }}>
                <span style={{ color }}>{score}</span>
            </div>
        </div>
    );
};

const blankForm = {
    name: '', email: '', phone: '', type: 'Lead',
    status: 'Warm', source: 'Website', score: 50,
    value: '', notes: '',
};

const CRM = () => {
    const [data, setData] = useState(crmData);
    const [selected, setSelected] = useState(null);
    const [addOpen, setAddOpen] = useState(false);
    const [form, setForm] = useState(blankForm);
    const [typeFilter, setTypeFilter] = useState('All');

    const ch = (k, v) => setForm(f => ({ ...f, [k]: v }));

    const handleSave = () => {
        if (!form.name || !form.email) return;
        const newContact = {
            ...form,
            id: `CRM-${String(data.length + 1).padStart(3, '0')}`,
            value: +form.value || 0,
            score: +form.score,
            lastContact: new Date().toISOString().slice(0, 10),
        };
        setData(d => [newContact, ...d]);
        setForm(blankForm);
        setAddOpen(false);
    };

    const filtered = typeFilter === 'All' ? data : data.filter(d => d.type === typeFilter);

    const columns = [
        { key: 'id', label: 'ID' },
        { key: 'name', label: 'Name' },
        { key: 'email', label: 'Email' },
        { key: 'phone', label: 'Phone' },
        { key: 'type', label: 'Type', render: v => <span className="badge badge-outline">{v}</span> },
        { key: 'source', label: 'Source' },
        { key: 'score', label: 'Score', render: v => <ScoreDot score={v} /> },
        { key: 'lastContact', label: 'Last Contact', render: v => formatDate(v) },
        { key: 'status', label: 'Status', sortable: false, render: v => <span className={`badge ${getStatusColor(v)}`}>{v}</span> },
    ];

    const typeCounts = ['All', 'Customer', 'Lead', 'Prospect'].map(t => ({
        label: t, count: t === 'All' ? data.length : data.filter(d => d.type === t).length
    }));

    const kpis = [
        { title: 'Total Customers', value: data.filter(d => d.type === 'Customer').length, icon: Users, color: '#6366f1', trend: 'up', trendValue: 4 },
        { title: 'Hot Leads', value: data.filter(d => d.status === 'Hot').length, icon: TrendingUp, color: '#ef4444', trend: 'up', trendValue: 12 },
        { title: 'High Score Leads', value: data.filter(d => d.score >= 80).length, icon: Star, color: '#f59e0b', trend: 'neutral' },
        { title: 'Prospect Pool', value: data.filter(d => d.type === 'Prospect').length, icon: UserPlus, color: '#10b981', trend: 'up', trendValue: 8 },
    ];

    return (
        <div className="page-wrapper">
            <div className="page-header">
                <div>
                    <h1 className="page-title">CRM</h1>
                    <p className="page-subtitle">Premium customer relationships & performance analytics</p>
                </div>
                <button className="btn-primary" onClick={() => { setForm(blankForm); setAddOpen(true); }}>
                    <UserPlus size={16} /> Add Contact
                </button>
            </div>

            {/* 1. CRM Summary Cards */}
            <div className="kpi-grid">
                {kpis.map((kpi, i) => <DashboardCard key={i} {...kpi} />)}
            </div>

            {/* 2. Sales Performance by Representative */}
            <div className="mt-8 mb-4">
                <div className="section-header mb-4">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="chart-title-icon"><Award size={18} /></div>
                        <h3 style={{ fontSize: 18, fontWeight: 700 }}>Sales Performance by Representative</h3>
                    </div>
                </div>
                <div className="charts-row">
                    <div className="chart-card wide" style={{ gridColumn: 'span 2' }}>
                        <div className="leaderboard-list">
                            {crmRepPerformance.sort((a, b) => b.score - a.score).map((rep, i) => (
                                <div key={i} className="leaderboard-item" style={{ background: i === 0 ? 'rgba(99, 102, 241, 0.05)' : '' }}>
                                    <div className="rep-avatar">{rep.name[0]}</div>
                                    <div className="rep-info" style={{ display: 'grid', gridTemplateColumns: '1.5fr 1fr 1fr 1fr 1fr', alignItems: 'center', gap: 20 }}>
                                        <div className="rep-name" style={{ marginBottom: 0 }}>{rep.name} {i === 0 && <span title="Top Performer">⭐</span>}</div>
                                        <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}><b>{rep.deals}</b> Deals</div>
                                        <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}><b>{formatCurrency(rep.revenue, true)}</b></div>
                                        <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}><b>{rep.conversion}%</b> Conv.</div>
                                        <div className="rep-achievement">
                                            <div className="progress-simple" style={{ width: 100, background: 'rgba(255,255,255,0.05)' }}>
                                                <div className="progress-fill" style={{
                                                    width: `${rep.score}%`,
                                                    background: rep.score >= 80 ? 'var(--green)' : rep.score >= 60 ? 'var(--yellow)' : 'var(--red)'
                                                }} />
                                            </div>
                                            <span style={{ fontSize: 12, width: 30, textAlign: 'right' }}>{rep.score}%</span>
                                        </div>
                                    </div>
                                    {rep.badge && <span className="badge-performer">{rep.badge}</span>}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* 3. Smart AI Insights */}
            <div className="section-premium-spacer section-soft-divider">
                <div className="section-header mb-4">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="chart-title-icon" style={{ background: '#ec489920' }}><Zap size={18} style={{ color: '#ec4899' }} /></div>
                        <h3 style={{ fontSize: 18, fontWeight: 700 }}>Smart AI Insights</h3>
                    </div>
                </div>
                <div className="hr-insights-grid">
                    {crmInsights.map(insight => (
                        <div key={insight.id} className="insight-card" style={{ borderLeft: `4px solid ${insight.type === 'positive' ? 'var(--green)' : 'var(--yellow)'}` }}>
                            <div className="insight-icon" style={{ background: insight.type === 'positive' ? '#10b98120' : '#f59e0b20' }}>
                                {insight.type === 'positive' ? <ShieldCheck style={{ color: '#10b981' }} /> : <Target style={{ color: '#f59e0b' }} />}
                            </div>
                            <div className="insight-info">
                                <span className="insight-val" style={{ fontSize: 14, fontWeight: 500, lineHeight: 1.4 }}>{insight.text}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* 4. Lead Table */}
            <div className="section-header mb-4 section-margin-top-xl">
                <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <div className="chart-title-icon" style={{ background: '#3b82f620' }}><BarChart3 size={18} style={{ color: '#3b82f6' }} /></div>
                    <h3 style={{ fontSize: 18, fontWeight: 700 }}>Lead Management Center</h3>
                </div>
            </div>
            <div className="filter-tabs" style={{ marginBottom: 16 }}>
                {typeCounts.map(({ label, count }) => (
                    <button key={label} className={`filter-tab ${typeFilter === label ? 'active' : ''}`} onClick={() => setTypeFilter(label)}>
                        {label} <span className="tab-count">{count}</span>
                    </button>
                ))}
            </div>

            <div className="card">
                <Table columns={columns} data={filtered} onRowClick={setSelected} />
            </div>

            {/* ── Add Contact Modal ────────────────────────── */}
            <Modal isOpen={addOpen} onClose={() => setAddOpen(false)} title="Add New Contact" size="lg">
                <div className="form-grid">
                    <div className="form-group">
                        <label>Full Name *</label>
                        <input value={form.name} onChange={e => ch('name', e.target.value)} placeholder="e.g. John Smith" />
                    </div>
                    <div className="form-group">
                        <label>Email Address *</label>
                        <input type="email" value={form.email} onChange={e => ch('email', e.target.value)} placeholder="john@email.com" />
                    </div>
                    <div className="form-group">
                        <label>Phone Number</label>
                        <input value={form.phone} onChange={e => ch('phone', e.target.value)} placeholder="(555) 123-4567" />
                    </div>
                    <div className="form-group">
                        <label>Source</label>
                        <select value={form.source} onChange={e => ch('source', e.target.value)}>
                            {['Website', 'Referral', 'Walk-in', 'Call', 'Social', 'Showroom'].map(s => <option key={s}>{s}</option>)}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Contact Type</label>
                        <select value={form.type} onChange={e => ch('type', e.target.value)}>
                            {['Lead', 'Prospect', 'Customer'].map(t => <option key={t}>{t}</option>)}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Status</label>
                        <select value={form.status} onChange={e => ch('status', e.target.value)}>
                            {['Hot', 'Warm', 'Cold', 'Active', 'Inactive'].map(s => <option key={s}>{s}</option>)}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Estimated Value ($)</label>
                        <input type="number" value={form.value} onChange={e => ch('value', e.target.value)} placeholder="e.g. 35000" min={0} />
                    </div>
                    <div className="form-group">
                        <label>Lead Score (1–100)</label>
                        <input type="number" value={form.score} onChange={e => ch('score', Math.min(100, Math.max(1, +e.target.value)))} min={1} max={100} />
                    </div>
                </div>
                <div className="form-group" style={{ marginTop: 16 }}>
                    <label>Notes</label>
                    <textarea
                        value={form.notes}
                        onChange={e => ch('notes', e.target.value)}
                        placeholder="Add any relevant notes about this contact..."
                        rows={3}
                        style={{ resize: 'vertical' }}
                    />
                </div>

                <div style={{
                    marginTop: 16, padding: '12px 16px',
                    background: 'var(--bg-elevated)', borderRadius: 'var(--radius-sm)',
                    border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: 12
                }}>
                    <ScoreDot score={+form.score || 0} />
                    <div>
                        <p style={{ fontSize: 13, fontWeight: 600 }}>Lead Score Preview</p>
                        <p style={{ fontSize: 12, color: 'var(--text-secondary)' }}>
                            {form.score >= 80 ? '🟢 High priority lead' : form.score >= 60 ? '🟡 Medium priority lead' : '🔴 Low priority lead'}
                        </p>
                    </div>
                </div>

                <div className="modal-footer">
                    <button className="btn-ghost" onClick={() => setAddOpen(false)}>Cancel</button>
                    <button className="btn-primary" onClick={handleSave}>Save Contact</button>
                </div>
            </Modal>

            {/* ── Contact Detail Modal ─────────────────────── */}
            <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Contact Profile" size="lg">
                {selected && (
                    <div className="contact-profile">
                        <div className="profile-header">
                            <div className="profile-avatar">{selected.name.split(' ').map(n => n[0]).join('')}</div>
                            <div>
                                <h3>{selected.name}</h3>
                                <span className={`badge ${getStatusColor(selected.status)}`}>{selected.status}</span>
                                <span className="badge badge-outline ml-2">{selected.type}</span>
                            </div>
                            <ScoreDot score={selected.score} />
                        </div>
                        <div className="detail-grid">
                            <div><span className="det-label">Email</span><span className="det-val">{selected.email}</span></div>
                            <div><span className="det-label">Phone</span><span className="det-val">{selected.phone}</span></div>
                            <div><span className="det-label">Source</span><span className="det-val">{selected.source}</span></div>
                            <div><span className="det-label">Last Contact</span><span className="det-val">{formatDate(selected.lastContact)}</span></div>
                            <div><span className="det-label">Lifetime Value</span><span className="det-val">${selected.value?.toLocaleString()}</span></div>
                        </div>
                        <div className="notes-box">
                            <span className="det-label">Notes</span>
                            <p>{selected.notes || '—'}</p>
                        </div>
                        <div className="contact-actions">
                            <button className="btn-outline"><Phone size={15} /> Call</button>
                            <button className="btn-outline"><Mail size={15} /> Email</button>
                            <button className="btn-outline"><MessageSquare size={15} /> Note</button>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default CRM;
