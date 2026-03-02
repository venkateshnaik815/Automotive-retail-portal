import { useState, useEffect } from 'react';
import Table from '../components/Table';
import DashboardCard from '../components/DashboardCard';
import Modal from '../components/Modal';
import { partsData } from '../data/mockData';
import { formatCurrency } from '../utils/calculations';
import { Package, AlertTriangle, XCircle, DollarSign, Plus, Search, Filter } from 'lucide-react';

const Parts = () => {
    // ─── STATE ──────────────────────────────────────────────────────────────────
    const [data, setData] = useState(() => {
        const saved = localStorage.getItem('nexgile_parts_data');
        return saved ? JSON.parse(saved) : partsData;
    });
    const [searchTerm, setSearchTerm] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('All');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [toast, setToast] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        partNumber: '',
        category: 'Brakes',
        supplier: '',
        cost: '',
        price: '',
        stock: '',
        minStock: 10,
        location: ''
    });

    // ─── PERSISTENCE ────────────────────────────────────────────────────────────
    useEffect(() => {
        localStorage.setItem('nexgile_parts_data', JSON.stringify(data));
    }, [data]);

    // ─── CALCULATIONS ──────────────────────────────────────────────────────────
    const inStockCount = data.filter(p => Number(p.stock) > Number(p.minStock)).length;
    const lowStockCount = data.filter(p => Number(p.stock) > 0 && Number(p.stock) <= Number(p.minStock)).length;
    const outOfStockCount = data.filter(p => Number(p.stock) === 0).length;
    const inventoryValue = data.reduce((sum, p) => sum + (Number(p.cost) * Number(p.stock)), 0);

    const categories = ['All', 'Brakes', 'Fluids', 'Filters', 'Ignition', 'Electrical', 'Engine', 'Exterior'];

    const filteredData = data.filter(p => {
        const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.partNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
            p.supplier.toLowerCase().includes(searchTerm.toLowerCase());
        const matchesCategory = categoryFilter === 'All' || p.category === categoryFilter;
        return matchesSearch && matchesCategory;
    });

    // ─── HANDLERS ───────────────────────────────────────────────────────────────
    const handleAddPart = (e) => {
        e.preventDefault();
        const newPart = {
            ...formData,
            id: `PRT-${String(data.length + 1).padStart(3, '0')}`,
            stock: Number(formData.stock),
            cost: Number(formData.cost),
            price: Number(formData.price),
            minStock: Number(formData.minStock),
            status: Number(formData.stock) === 0 ? 'Out of Stock' :
                Number(formData.stock) <= Number(formData.minStock) ? 'Low Stock' : 'In Stock'
        };

        setData([newPart, ...data]);
        setIsModalOpen(false);
        setFormData({
            name: '',
            partNumber: '',
            category: 'Brakes',
            supplier: '',
            cost: '',
            price: '',
            stock: '',
            minStock: 10,
            location: ''
        });

        setToast("Part Added Successfully ✅");
        setTimeout(() => setToast(null), 3000);
    };

    // ─── TABLE CONFIG ──────────────────────────────────────────────────────────
    const columns = [
        { key: 'id', label: 'Part ID' },
        { key: 'name', label: 'Part Name' },
        { key: 'category', label: 'Category' },
        { key: 'supplier', label: 'Supplier' },
        { key: 'cost', label: 'Cost', render: v => formatCurrency(v) },
        { key: 'price', label: 'Price', render: v => formatCurrency(v) },
        {
            key: 'stock',
            label: 'Stock Level',
            render: (v, item) => (
                <div style={{ minWidth: 100 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11, marginBottom: 4 }}>
                        <span>{v} units</span>
                        <span style={{ color: 'var(--text-muted)' }}>Min: {item.minStock}</span>
                    </div>
                    <div className="stock-progress-bg">
                        <div className={`stock-progress-fill ${v === 0 ? 'bg-red' : v <= item.minStock ? 'bg-yellow' : 'bg-green'}`}
                            style={{ width: `${Math.min((v / (item.minStock * 2)) * 100, 100)}%` }} />
                    </div>
                </div>
            )
        },
        { key: 'location', label: 'Location' },
        {
            key: 'status',
            label: 'Status',
            render: (v, item) => {
                const status = Number(item.stock) === 0 ? 'Out of Stock' :
                    Number(item.stock) <= Number(item.minStock) ? 'Low Stock' : 'In Stock';
                const colorClass = status === 'In Stock' ? 'status-available' :
                    status === 'Low Stock' ? 'status-pending' : 'status-service';
                return <span className={`badge ${colorClass}`}>{status}</span>;
            }
        },
    ];

    const kpis = [
        { title: 'In Stock', value: inStockCount, icon: Package, color: '#10b981', trend: 'up', trendValue: 4, trendLabel: 'New items' },
        { title: 'Low Stock', value: lowStockCount, icon: AlertTriangle, color: '#f59e0b', trend: 'neutral' },
        { title: 'Out of Stock', value: outOfStockCount, icon: XCircle, color: '#ef4444', trend: 'down', trendValue: 1, trendLabel: 'since yesterday' },
        { title: 'Inventory Value', value: formatCurrency(inventoryValue, true), icon: DollarSign, color: '#6366f1', trend: 'up', trendValue: 8.5, trendLabel: 'Assets' },
    ];

    return (
        <div className="page-wrapper parts-page" style={{ minHeight: '100vh', width: '100%' }}>
            {/* 1. Success Toast */}
            {toast && <div className="success-toast">{toast}</div>}

            {/* 2. Out of Stock Warning Banner */}
            {outOfStockCount > 0 && (
                <div className="out-of-stock-banner">
                    <AlertTriangle size={18} />
                    <span>⚠ Warning: {outOfStockCount} critical parts are out of stock and may affect service operations.</span>
                </div>
            )}

            <div className="page-header">
                <div>
                    <h1 className="page-title">Parts Inventory Management</h1>
                    <p className="page-subtitle">Premium Parts Control & Logistics Center</p>
                </div>
                <button className="btn-primary gradient-btn" onClick={() => setIsModalOpen(true)}>
                    <Plus size={18} /> Add New Part
                </button>
            </div>

            {/* 3. Stat Cards Row */}
            <div className="kpi-grid">
                {kpis.map((kpi, i) => <DashboardCard key={i} {...kpi} />)}
            </div>

            {/* 4. Filter & Search Row */}
            <div className="inventory-controls" style={{ marginTop: 24 }}>
                <div className="pill-filters">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`pill-btn ${categoryFilter === cat ? 'active' : ''}`}
                            onClick={() => setCategoryFilter(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
                <div className="search-container-animated">
                    <Search size={18} className="search-icon" />
                    <input
                        type="text"
                        placeholder="Search by Name, Supplier, or ID..."
                        className="parts-search"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
            </div>

            {/* 5. Parts Table */}
            <div className="card mt-6 fade-in">
                <Table columns={columns} data={filteredData} />
            </div>

            {/* 6. Add Part Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="➕ Register New Inventory Part"
                size="lg"
            >
                <form onSubmit={handleAddPart} className="parts-form">
                    <div className="form-row three-col">
                        <div className="form-group">
                            <label>Part Name</label>
                            <input type="text" value={formData.name} onChange={e => setFormData({ ...formData, name: e.target.value })} required placeholder="e.g. Brake Pads" />
                        </div>
                        <div className="form-group">
                            <label>Part Number</label>
                            <input type="text" value={formData.partNumber} onChange={e => setFormData({ ...formData, partNumber: e.target.value })} required placeholder="e.g. PX-900" />
                        </div>
                        <div className="form-group">
                            <label>Category</label>
                            <select value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                                {categories.slice(1).map(c => <option key={c} value={c}>{c}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="form-row three-col">
                        <div className="form-group">
                            <label>Supplier</label>
                            <input type="text" value={formData.supplier} onChange={e => setFormData({ ...formData, supplier: e.target.value })} required placeholder="Supplier name" />
                        </div>
                        <div className="form-group">
                            <label>Cost Price ($)</label>
                            <input type="number" value={formData.cost} onChange={e => setFormData({ ...formData, cost: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label>Selling Price ($)</label>
                            <input type="number" value={formData.price} onChange={e => setFormData({ ...formData, price: e.target.value })} required />
                        </div>
                    </div>

                    <div className="form-row three-col">
                        <div className="form-group">
                            <label>Current Stock</label>
                            <input type="number" value={formData.stock} onChange={e => setFormData({ ...formData, stock: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label>Min. Level (Reorder)</label>
                            <input type="number" value={formData.minStock} onChange={e => setFormData({ ...formData, minStock: e.target.value })} required />
                        </div>
                        <div className="form-group">
                            <label>Warehouse Location</label>
                            <input type="text" value={formData.location} onChange={e => setFormData({ ...formData, location: e.target.value })} required placeholder="e.g. Shelf B-4" />
                        </div>
                    </div>

                    <div style={{ display: 'flex', gap: 12, marginTop: 24 }}>
                        <button type="button" className="btn-outline" style={{ flex: 1 }} onClick={() => setIsModalOpen(false)}>Cancel Operation</button>
                        <button type="submit" className="btn-primary gradient-btn" style={{ flex: 2 }}>Secure Save Part</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Parts;
