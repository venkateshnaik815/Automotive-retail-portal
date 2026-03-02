import { useState } from 'react';
import Table from '../components/Table';
import Modal from '../components/Modal';
import { appraisalData } from '../data/mockData';
import { formatDate, formatCurrency, getStatusColor } from '../utils/calculations';
import { Plus, ClipboardCheck, CheckCircle, Clock, AlertCircle, Edit3, Trash2, Eye } from 'lucide-react';

const ScoreBar = ({ label, value }) => (
    <div className="score-row">
        <span className="score-label">{label}</span>
        <div className="score-bar-bg">
            <div className="score-bar-fill" style={{ width: `${value * 10}%`, background: value >= 8 ? '#10b981' : value >= 6 ? '#f59e0b' : '#ef4444' }} />
        </div>
        <span className="score-val">{value}/10</span>
    </div>
);

const blankForm = {
    customer: '', vehicle: '', vin: '', appraiser: '',
    exterior: 7, interior: 7, mechanical: 7,
    estimatedValue: '', status: 'Pending',
};

const Appraisal = () => {
    const [data, setData] = useState(appraisalData);
    const [selected, setSelected] = useState(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [form, setForm] = useState(blankForm);
    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const ch = (k, v) => setForm(f => ({ ...f, [k]: v }));

    const getCondition = (ext, int, mech) => {
        const avg = (ext + int + mech) / 3;
        if (avg >= 8.5) return 'Excellent';
        if (avg >= 6.5) return 'Good';
        if (avg >= 4.5) return 'Fair';
        return 'Poor';
    };

    const handleSave = () => {
        if (!form.customer || !form.vehicle || !form.vin || !form.estimatedValue) return;
        const condition = getCondition(+form.exterior, +form.interior, +form.mechanical);

        if (isEditing) {
            setData(prev => prev.map(item =>
                item.id === editingId
                    ? { ...form, id: editingId, condition, exterior: +form.exterior, interior: +form.interior, mechanical: +form.mechanical, estimatedValue: +form.estimatedValue }
                    : item
            ));
        } else {
            const newEntry = {
                ...form,
                id: `APP-${String(data.length + 1).padStart(3, '0')}`,
                exterior: +form.exterior,
                interior: +form.interior,
                mechanical: +form.mechanical,
                estimatedValue: +form.estimatedValue,
                condition,
                date: new Date().toISOString().slice(0, 10),
            };
            setData(d => [newEntry, ...d]);
        }

        closeModal();
    };

    const handleDelete = (id, e) => {
        e.stopPropagation();
        if (window.confirm('Are you sure you want to delete this appraisal?')) {
            setData(prev => prev.filter(item => item.id !== id));
        }
    };

    const openEdit = (item, e) => {
        e.stopPropagation();
        setForm(item);
        setEditingId(item.id);
        setIsEditing(true);
        setModalOpen(true);
    };

    const openAdd = () => {
        setForm(blankForm);
        setIsEditing(false);
        setEditingId(null);
        setModalOpen(true);
    };

    const closeModal = () => {
        setModalOpen(false);
        setForm(blankForm);
        setIsEditing(false);
        setEditingId(null);
    };

    const columns = [
        { key: 'id', label: 'ID' },
        { key: 'customer', label: 'Customer' },
        { key: 'vehicle', label: 'Vehicle' },
        {
            key: 'condition', label: 'Condition', render: (v) => {
                const colors = { Excellent: '#10b981', Good: '#6366f1', Fair: '#f59e0b', Poor: '#ef4444' };
                return <span className="premium-badge" style={{ '--badge-color': colors[v] || '#94a3b8' }}>{v}</span>;
            }
        },
        { key: 'estimatedValue', label: 'Est. Value', render: v => formatCurrency(v) },
        { key: 'status', label: 'Status', render: v => <span className={`badge ${getStatusColor(v)}`}>{v}</span> },
        {
            key: 'actions', label: 'Actions', sortable: false, render: (_, row) => (
                <div className="table-actions">
                    <button className="action-btn view" title="View Details" onClick={(e) => { e.stopPropagation(); setSelected(row); }}>
                        <Eye size={14} />
                    </button>
                    <button className="action-btn edit" title="Edit" onClick={(e) => openEdit(row, e)}>
                        <Edit3 size={14} />
                    </button>
                    <button className="action-btn delete" title="Delete" onClick={(e) => handleDelete(row.id, e)}>
                        <Trash2 size={14} />
                    </button>
                </div>
            )
        }
    ];

    const counts = {
        completed: data.filter(d => d.status === 'Completed').length,
        pending: data.filter(d => d.status === 'Pending').length,
        approved: data.filter(d => d.status === 'Approved').length,
        review: data.filter(d => d.status === 'Review').length,
    };

    return (
        <div className="page-wrapper">
            <div className="page-header">
                <div>
                    <h1 className="page-title main-gradient-text">Vehicle Appraisals</h1>
                    <p className="page-subtitle">Manage vehicle valuations, inspections, and status tracking</p>
                </div>
                <button className="btn-primary premium-btn" onClick={openAdd}>
                    <Plus size={18} /> <span>New Appraisal</span>
                </button>
            </div>

            <div className="stat-cards-row">
                <div className="stat-premium-pill green">
                    <div className="pill-icon"><CheckCircle size={18} /></div>
                    <div className="pill-info">
                        <span className="pill-val">{counts.completed}</span>
                        <span className="pill-label">Completed</span>
                    </div>
                </div>
                <div className="stat-premium-pill purple">
                    <div className="pill-icon"><ClipboardCheck size={18} /></div>
                    <div className="pill-info">
                        <span className="pill-val">{counts.approved}</span>
                        <span className="pill-label">Approved</span>
                    </div>
                </div>
                <div className="stat-premium-pill blue">
                    <div className="pill-icon"><Clock size={18} /></div>
                    <div className="pill-info">
                        <span className="pill-val">{counts.pending}</span>
                        <span className="pill-label">Pending</span>
                    </div>
                </div>
                <div className="stat-premium-pill orange">
                    <div className="pill-icon"><AlertCircle size={18} /></div>
                    <div className="pill-info">
                        <span className="pill-val">{counts.review}</span>
                        <span className="pill-label">In Review</span>
                    </div>
                </div>
            </div>

            <div className="premium-card">
                <Table columns={columns} data={data} onRowClick={row => setSelected(row)} />
            </div>

            {/* ── Appraisal Modal (Add/Edit) ─────────────────── */}
            <Modal isOpen={modalOpen} onClose={closeModal} title={isEditing ? "Edit Appraisal" : "New Appraisal Request"} size="lg">
                <div className="form-grid">
                    <div className="form-group">
                        <label>Customer Name *</label>
                        <input value={form.customer} onChange={e => ch('customer', e.target.value)} placeholder="e.g. John Smith" />
                    </div>
                    <div className="form-group">
                        <label>Vehicle (Year Make Model) *</label>
                        <input value={form.vehicle} onChange={e => ch('vehicle', e.target.value)} placeholder="e.g. 2021 Toyota Camry" />
                    </div>
                    <div className="form-group">
                        <label>VIN *</label>
                        <input className="font-mono" value={form.vin} onChange={e => ch('vin', e.target.value)} placeholder="17-character VIN" maxLength={17} />
                    </div>
                    <div className="form-group">
                        <label>Appraiser</label>
                        <input value={form.appraiser} onChange={e => ch('appraiser', e.target.value)} placeholder="e.g. Mike Chen" />
                    </div>
                    <div className="form-group">
                        <label>Estimated Value ($) *</label>
                        <div className="input-with-icon">
                            <span className="currency-prefix">$</span>
                            <input type="number" value={form.estimatedValue} onChange={e => ch('estimatedValue', e.target.value)} placeholder="e.g. 24500" min={0} />
                        </div>
                    </div>
                    <div className="form-group">
                        <label>Status</label>
                        <select value={form.status} onChange={e => ch('status', e.target.value)}>
                            {['Pending', 'Review', 'Approved', 'Completed'].map(s => <option key={s}>{s}</option>)}
                        </select>
                    </div>
                </div>

                <div className="condition-section">
                    <p className="section-title">CONDITION SCORES</p>
                    <div className="sliders-container">
                        {[
                            { key: 'exterior', label: 'Exterior' },
                            { key: 'interior', label: 'Interior' },
                            { key: 'mechanical', label: 'Mechanical' }
                        ].map(({ key, label }) => (
                            <div key={key} className="slider-item">
                                <div className="slider-header">
                                    <span className="slider-label">{label}</span>
                                    <span className="slider-val" style={{
                                        color: form[key] >= 8 ? '#10b981' : form[key] >= 6 ? '#f59e0b' : '#ef4444'
                                    }}>{form[key]}/10</span>
                                </div>
                                <input
                                    type="range" min={1} max={10} value={form[key]}
                                    onChange={e => ch(key, +e.target.value)}
                                    className="premium-slider"
                                />
                            </div>
                        ))}
                    </div>
                    <div className="detected-condition">
                        <span>Predicted Condition Efficiency:</span>
                        <span className="premium-badge large" style={{ '--badge-color': '#6366f1' }}>
                            {getCondition(+form.exterior, +form.interior, +form.mechanical)}
                        </span>
                    </div>
                </div>

                <div className="modal-footer premium-footer">
                    <button className="btn-ghost" onClick={closeModal}>Cancel</button>
                    <button className="btn-primary premium-btn" onClick={handleSave}>
                        {isEditing ? 'Update Appraisal' : 'Create Appraisal'}
                    </button>
                </div>
            </Modal>

            {/* ── Appraisal Detail Modal (Read-Only) ──────────── */}
            <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Appraisal Report" size="lg">
                {selected && (
                    <div className="appraisal-report">
                        <div className="report-header">
                            <div className="report-id-badge">
                                <span>Report ID:</span>
                                <strong>{selected.id}</strong>
                            </div>
                            <span className={`badge ${getStatusColor(selected.status)} large`}>{selected.status}</span>
                        </div>

                        <div className="report-grid">
                            <div className="report-item">
                                <span className="report-label">Owner</span>
                                <span className="report-val">{selected.customer}</span>
                            </div>
                            <div className="report-item">
                                <span className="report-label">Vehicle</span>
                                <span className="report-val">{selected.vehicle}</span>
                            </div>
                            <div className="report-item">
                                <span className="report-label">VIN</span>
                                <span className="report-val font-mono">{selected.vin}</span>
                            </div>
                            <div className="report-item">
                                <span className="report-label">Inspector</span>
                                <span className="report-val">{selected.appraiser || 'Not Assigned'}</span>
                            </div>
                            <div className="report-item">
                                <span className="report-label">Audit Date</span>
                                <span className="report-val">{formatDate(selected.date)}</span>
                            </div>
                        </div>

                        <div className="report-scores-section">
                            <h4 className="section-title">Technical Condition Assessment</h4>
                            <div className="scores-grid">
                                <ScoreBar label="Exterior" value={selected.exterior} />
                                <ScoreBar label="Interior" value={selected.interior} />
                                <ScoreBar label="Mechanical" value={selected.mechanical} />
                            </div>
                            <div className="report-overall">
                                <span>Overall Grade:</span>
                                <span className="grade-badge">{selected.condition}</span>
                            </div>
                        </div>

                        <div className="premium-valuation-box">
                            <div className="val-info">
                                <span className="val-label">Estimated Current Market Value</span>
                                <p className="val-desc">Based on technical assessment and current market trends</p>
                            </div>
                            <div className="val-amount">
                                {formatCurrency(selected.estimatedValue)}
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default Appraisal;
