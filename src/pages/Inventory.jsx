import { useState } from 'react';
import Table from '../components/Table';
import Modal from '../components/Modal';
import { inventoryData } from '../data/mockData';
import { formatCurrency, formatDate, formatNumber, getStatusColor } from '../utils/calculations';
import { Plus, Package, TrendingUp, AlertCircle, CheckCircle } from 'lucide-react';

const blankForm = { make: '', model: '', year: new Date().getFullYear(), color: '', vin: '', status: 'Available', price: '', mileage: '', location: 'Lot A' };

const Inventory = () => {
    const [data, setData] = useState(inventoryData);
    const [modalOpen, setModalOpen] = useState(false);
    const [form, setForm] = useState(blankForm);
    const [editing, setEditing] = useState(null);

    const statusCounts = {
        Available: data.filter(d => d.status === 'Available').length,
        Sold: data.filter(d => d.status === 'Sold').length,
        Service: data.filter(d => d.status === 'In Service').length,
        Pending: data.filter(d => d.status === 'Pending').length,
    };

    const columns = [
        { key: 'id', label: 'ID', sortable: false },
        { key: 'year', label: 'Year', },
        { key: 'make', label: 'Make', },
        { key: 'model', label: 'Model', },
        { key: 'color', label: 'Color', },
        { key: 'mileage', label: 'Mileage', render: v => formatNumber(v) + ' mi' },
        { key: 'price', label: 'Price', render: v => formatCurrency(v) },
        { key: 'location', label: 'Location', },
        { key: 'acquired', label: 'Acquired', render: v => formatDate(v) },
        {
            key: 'status', label: 'Status', sortable: false,
            render: v => <span className={`badge ${getStatusColor(v)}`}>{v}</span>
        },
    ];

    const openAdd = () => { setForm(blankForm); setEditing(null); setModalOpen(true); };
    const openEdit = (row) => { setForm({ ...row }); setEditing(row.id); setModalOpen(true); };

    const handleSave = () => {
        if (editing) {
            setData(d => d.map(r => r.id === editing ? { ...form, id: editing } : r));
        } else {
            setData(d => [...d, { ...form, id: `INV-${String(d.length + 1).padStart(3, '0')}`, acquired: new Date().toISOString().slice(0, 10) }]);
        }
        setModalOpen(false);
    };

    const ch = (k, v) => setForm(f => ({ ...f, [k]: v }));

    return (
        <div className="page-wrapper">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Inventory</h1>
                    <p className="page-subtitle">Manage your vehicle inventory — {data.length} vehicles total</p>
                </div>
                <button className="btn-primary" onClick={openAdd}><Plus size={16} /> Add Vehicle</button>
            </div>

            <div className="stat-row">
                <div className="stat-pill green"><CheckCircle size={16} />{statusCounts.Available} Available</div>
                <div className="stat-pill blue"><Package size={16} />{statusCounts.Pending} Pending</div>
                <div className="stat-pill purple"><TrendingUp size={16} />{statusCounts.Sold} Sold</div>
                <div className="stat-pill orange"><AlertCircle size={16} />{statusCounts.Service} In Service</div>
            </div>

            <div className="card">
                <Table columns={columns} data={data} onRowClick={openEdit} />
            </div>

            <Modal isOpen={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Vehicle' : 'Add Vehicle'} size="lg">
                <div className="form-grid">
                    {[['make', 'Make'], ['model', 'Model'], ['color', 'Color'], ['vin', 'VIN'], ['location', 'Location']].map(([k, lbl]) => (
                        <div key={k} className="form-group">
                            <label>{lbl}</label>
                            <input value={form[k]} onChange={e => ch(k, e.target.value)} placeholder={lbl} />
                        </div>
                    ))}
                    <div className="form-group">
                        <label>Year</label>
                        <input type="number" value={form.year} onChange={e => ch('year', +e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label>Price ($)</label>
                        <input type="number" value={form.price} onChange={e => ch('price', +e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label>Mileage</label>
                        <input type="number" value={form.mileage} onChange={e => ch('mileage', +e.target.value)} />
                    </div>
                    <div className="form-group">
                        <label>Status</label>
                        <select value={form.status} onChange={e => ch('status', e.target.value)}>
                            {['Available', 'Sold', 'In Service', 'Pending'].map(s => <option key={s}>{s}</option>)}
                        </select>
                    </div>
                </div>
                <div className="modal-footer">
                    <button className="btn-ghost" onClick={() => setModalOpen(false)}>Cancel</button>
                    <button className="btn-primary" onClick={handleSave}>Save Vehicle</button>
                </div>
            </Modal>
        </div>
    );
};
export default Inventory;
