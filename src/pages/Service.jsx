import { useState } from 'react';
import Table from '../components/Table';
import Modal from '../components/Modal';
import { serviceData } from '../data/mockData';
import { formatCurrency, formatDate, getStatusColor } from '../utils/calculations';
import { Wrench, Clock, CheckCircle, AlertCircle, Package, Plus } from 'lucide-react';

const priorityColor = { High: '#ef4444', Normal: '#6366f1', Low: '#64748b' };

const blankForm = {
    customer: '', vehicle: '', vin: '', type: 'Maintenance',
    technician: '', priority: 'Normal', estimate: '', eta: '',
    status: 'Scheduled'
};

const Service = () => {
    const [data, setData] = useState(serviceData);
    const [selected, setSelected] = useState(null);
    const [addOpen, setAddOpen] = useState(false);
    const [form, setForm] = useState(blankForm);
    const [statusFilter, setStatusFilter] = useState('All');

    const ch = (k, v) => setForm(f => ({ ...f, [k]: v }));

    const handleSave = () => {
        if (!form.customer || !form.vehicle || !form.estimate) return;
        const newOrder = {
            ...form,
            id: `WO-${String(data.length + 1).padStart(4, '0')}`,
            estimate: +form.estimate,
            created: new Date().toISOString().slice(0, 10),
            actual: null,
        };
        setData(d => [newOrder, ...d]);
        setForm(blankForm);
        setAddOpen(false);
    };

    const filtered = statusFilter === 'All' ? data : data.filter(d => d.status === statusFilter);

    const statuses = ['All', 'In Progress', 'Scheduled', 'Waiting Parts', 'Completed'];
    const counts = {
        inProgress: data.filter(d => d.status === 'In Progress').length,
        scheduled: data.filter(d => d.status === 'Scheduled').length,
        waitParts: data.filter(d => d.status === 'Waiting Parts').length,
        completed: data.filter(d => d.status === 'Completed').length,
    };

    const columns = [
        { key: 'id', label: 'Work Order' },
        { key: 'customer', label: 'Customer' },
        { key: 'vehicle', label: 'Vehicle' },
        { key: 'type', label: 'Service Type' },
        { key: 'technician', label: 'Technician' },
        { key: 'priority', label: 'Priority', render: v => <span style={{ color: priorityColor[v], fontWeight: 600 }}>{v}</span> },
        { key: 'estimate', label: 'Estimate', render: v => formatCurrency(v) },
        { key: 'actual', label: 'Actual', render: v => v ? formatCurrency(v) : <span className="text-muted">Pending</span> },
        { key: 'eta', label: 'ETA', render: v => formatDate(v) },
        { key: 'status', label: 'Status', sortable: false, render: v => <span className={`badge ${getStatusColor(v)}`}>{v}</span> },
    ];

    return (
        <div className="page-wrapper">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Service</h1>
                    <p className="page-subtitle">Work orders and technician management</p>
                </div>
                <button className="btn-primary" onClick={() => { setForm(blankForm); setAddOpen(true); }}>
                    <Plus size={16} /> New Work Order
                </button>
            </div>

            <div className="stat-row">
                <div className="stat-pill orange"><Wrench size={16} />{counts.inProgress} In Progress</div>
                <div className="stat-pill blue"><Clock size={16} />{counts.scheduled} Scheduled</div>
                <div className="stat-pill warning"><Package size={16} />{counts.waitParts} Waiting Parts</div>
                <div className="stat-pill green"><CheckCircle size={16} />{counts.completed} Completed</div>
            </div>

            <div className="filter-tabs">
                {statuses.map(s => (
                    <button key={s} className={`filter-tab ${statusFilter === s ? 'active' : ''}`} onClick={() => setStatusFilter(s)}>
                        {s} <span className="tab-count">{s === 'All' ? data.length : data.filter(d => d.status === s).length}</span>
                    </button>
                ))}
            </div>

            <div className="card">
                <Table columns={columns} data={filtered} onRowClick={setSelected} />
            </div>

            {/* ── New Work Order Modal ────────────────────────── */}
            <Modal isOpen={addOpen} onClose={() => setAddOpen(false)} title="Create New Work Order" size="lg">
                <div className="form-grid">
                    <div className="form-group">
                        <label>Customer Name *</label>
                        <input value={form.customer} onChange={e => ch('customer', e.target.value)} placeholder="e.g. Alice Johnson" />
                    </div>
                    <div className="form-group">
                        <label>Vehicle (Year Make Model) *</label>
                        <input value={form.vehicle} onChange={e => ch('vehicle', e.target.value)} placeholder="e.g. 2022 Honda CR-V" />
                    </div>
                    <div className="form-group">
                        <label>VIN</label>
                        <input value={form.vin} onChange={e => ch('vin', e.target.value)} placeholder="Vehicle Identification Number" maxLength={17} />
                    </div>
                    <div className="form-group">
                        <label>Service Type</label>
                        <select value={form.type} onChange={e => ch('type', e.target.value)}>
                            {['Diagnostic', 'Maintenance', 'Repair', 'Body Work', 'Detailing'].map(t => <option key={t}>{t}</option>)}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Technician</label>
                        <input value={form.technician} onChange={e => ch('technician', e.target.value)} placeholder="Assigned Tech Name" />
                    </div>
                    <div className="form-group">
                        <label>Priority</label>
                        <select value={form.priority} onChange={e => ch('priority', e.target.value)}>
                            {['High', 'Normal', 'Low'].map(p => <option key={p}>{p}</option>)}
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Cost Estimate ($) *</label>
                        <input type="number" value={form.estimate} onChange={e => ch('estimate', e.target.value)} placeholder="e.g. 450" min={0} />
                    </div>
                    <div className="form-group">
                        <label>Estimated Completion (ETA) *</label>
                        <input type="date" value={form.eta} onChange={e => ch('eta', e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label>Initial Status</label>
                        <select value={form.status} onChange={e => ch('status', e.target.value)}>
                            {statuses.filter(s => s !== 'All').map(s => <option key={s}>{s}</option>)}
                        </select>
                    </div>
                </div>

                <div className="modal-footer">
                    <button className="btn-ghost" onClick={() => setAddOpen(false)}>Cancel</button>
                    <button className="btn-primary" onClick={handleSave}>Create Work Order</button>
                </div>
            </Modal>

            {/* ── Work Order Detail Modal ────────────────────── */}
            <Modal isOpen={!!selected} onClose={() => setSelected(null)} title="Work Order Detail" size="lg">
                {selected && (
                    <div>
                        <div className="detail-grid">
                            <div><span className="det-label">Work Order</span><span className="det-val font-mono">{selected.id}</span></div>
                            <div><span className="det-label">Customer</span><span className="det-val">{selected.customer}</span></div>
                            <div><span className="det-label">Vehicle</span><span className="det-val">{selected.vehicle}</span></div>
                            <div><span className="det-label">VIN</span><span className="det-val font-mono">{selected.vin || '—'}</span></div>
                            <div><span className="det-label">Service Type</span><span className="det-val">{selected.type}</span></div>
                            <div><span className="det-label">Technician</span><span className="det-val">{selected.technician || 'Unassigned'}</span></div>
                            <div>
                                <span className="det-label">Priority</span>
                                <span style={{ color: priorityColor[selected.priority], fontWeight: 700 }}>{selected.priority}</span>
                            </div>
                            <div>
                                <span className="det-label">Status</span>
                                <span className={`badge ${getStatusColor(selected.status)}`}>{selected.status}</span>
                            </div>
                            <div><span className="det-label">Created</span><span className="det-val">{formatDate(selected.created)}</span></div>
                            <div><span className="det-label">ETA</span><span className="det-val">{formatDate(selected.eta)}</span></div>
                        </div>
                        <div className="valuation-box mt-4">
                            <div className="flex-row">
                                <div className="val-item"><span>Estimate</span><strong>{formatCurrency(selected.estimate)}</strong></div>
                                <div className="val-item"><span>Actual</span><strong>{selected.actual ? formatCurrency(selected.actual) : 'Pending'}</strong></div>
                                {selected.actual && <div className="val-item"><span>Variance</span><strong style={{ color: selected.actual > selected.estimate ? '#ef4444' : '#10b981' }}>{formatCurrency(selected.actual - selected.estimate)}</strong></div>}
                            </div>
                        </div>
                    </div>
                )}
            </Modal>
        </div>
    );
};

export default Service;
