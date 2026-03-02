import { useState, useEffect } from 'react';
import Table from '../components/Table';
import DashboardCard from '../components/DashboardCard';
import Modal from '../components/Modal';
import { financeData } from '../data/mockData';
import { formatCurrency, formatDate, getStatusColor } from '../utils/calculations';
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { DollarSign, TrendingUp, TrendingDown, AlertCircle, PieChart as PieIcon, ListChecks, Filter, Download, Plus, ShieldCheck } from 'lucide-react';

const PIE_COLORS = ['#10b981', '#6366f1', '#f59e0b', '#ef4444', '#3b82f6'];

const Finance = () => {
    // Initial data loading from localStorage if exists
    const [data, setData] = useState(() => {
        const saved = localStorage.getItem('nexgile_finance_data');
        return saved ? JSON.parse(saved) : financeData;
    });

    const [typeFilter, setTypeFilter] = useState('All');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [formData, setFormData] = useState({
        type: 'Invoice',
        department: 'Sales',
        amount: '',
        status: 'Pending',
        date: new Date().toISOString().split('T')[0],
        description: ''
    });

    // Save to localStorage when data changes
    useEffect(() => {
        localStorage.setItem('nexgile_finance_data', JSON.stringify(data));
    }, [data]);

    const invoices = data.filter(d => d.type === 'Invoice');
    const expenses = data.filter(d => d.type === 'Expense');
    const totalIn = invoices.reduce((s, d) => s + Number(d.amount), 0);
    const totalOut = expenses.reduce((s, d) => s + Number(d.amount), 0);
    const overdue = data.filter(d => d.status === 'Overdue').length;
    const pending = data.filter(d => d.status === 'Pending').length;

    const categoryTotals = data.reduce((acc, d) => {
        acc[d.category] = (acc[d.category] || 0) + Number(d.amount); return acc;
    }, {});
    const pieData = Object.entries(categoryTotals).map(([name, value]) => ({ name, value }));

    const filtered = typeFilter === 'All' ? data : data.filter(d => d.type === typeFilter);

    const columns = [
        { key: 'id', label: 'ID' },
        { key: 'type', label: 'Type', render: v => <span className={`badge ${v === 'Invoice' ? 'status-available' : 'status-service'}`}>{v}</span> },
        { key: 'description', label: 'Description' },
        { key: 'customer', label: 'Customer / Dept' },
        { key: 'category', label: 'Category' },
        { key: 'amount', label: 'Amount', render: v => formatCurrency(v) },
        { key: 'date', label: 'Date', render: v => formatDate(v) },
        { key: 'dueDate', label: 'Due Date', render: v => formatDate(v) },
        { key: 'status', label: 'Status', sortable: false, render: v => <span className={`badge ${getStatusColor(v)}`}>{v}</span> },
    ];

    // CSV Export Logic
    const handleExport = () => {
        const headers = ['ID', 'Type', 'Description', 'Customer', 'Category', 'Amount', 'Date', 'Status'];
        const rows = data.map(d => [
            d.id, d.type, d.description, d.customer, d.category, d.amount, d.date, d.status
        ]);

        const csvContent = "data:text/csv;charset=utf-8,"
            + headers.join(",") + "\n"
            + rows.map(r => r.join(",")).join("\n");

        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", `Finance_Report_${new Date().toISOString().split('T')[0]}.csv`);
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    // Add Transaction Submission
    const handleAddTransaction = (e) => {
        e.preventDefault();
        const newEntry = {
            id: `FIN-${String(data.length + 1).padStart(3, '0')}`,
            type: formData.type,
            description: formData.description || `New ${formData.type}`,
            customer: formData.department,
            category: formData.department,
            amount: Number(formData.amount),
            status: formData.status,
            date: formData.date,
            dueDate: formData.date, // Simplifying for demo
        };

        setData([newEntry, ...data]);
        setIsModalOpen(false);
        setFormData({
            type: 'Invoice',
            department: 'Sales',
            amount: '',
            status: 'Pending',
            date: new Date().toISOString().split('T')[0],
            description: ''
        });
    };

    const kpis = [
        {
            title: 'Revenue Intelligence',
            subtitle: 'Current Financial Inflow',
            value: formatCurrency(totalIn, true),
            icon: TrendingUp,
            color: '#10b981',
            trend: 'up',
            trendValue: 14.2,
            trendLabel: 'vs last quarter'
        },
        {
            title: 'Cost Monitoring',
            subtitle: 'Operational Spending',
            value: formatCurrency(totalOut, true),
            icon: TrendingDown,
            color: '#ef4444',
            trend: 'down',
            trendValue: 2.5,
            trendLabel: 'cost savings'
        },
        {
            title: 'Profit Insights',
            subtitle: 'Net Business Gain',
            value: formatCurrency(totalIn - totalOut, true),
            icon: DollarSign,
            color: '#6366f1',
            trend: 'up',
            trendValue: 9.8,
            trendLabel: 'healthy margin'
        },
        {
            title: 'Payment Risk Alert',
            subtitle: overdue > 0 ? 'Immediate Action Required' : 'All Clear',
            value: `${overdue} Overdue`,
            icon: AlertCircle,
            color: overdue > 0 ? '#ef4444' : '#f59e0b',
            trend: overdue > 0 ? 'down' : 'neutral'
        },
    ];

    const CustomTooltip = ({ active, payload }) => {
        if (!active || !payload?.length) return null;
        return (
            <div className="chart-tooltip">
                <p style={{ color: payload[0].payload.fill, fontWeight: 700, marginBottom: 4 }}>{payload[0].name}</p>
                <p style={{ fontSize: 13 }}>{formatCurrency(payload[0].value)}</p>
            </div>
        );
    };

    return (
        <div className="page-wrapper" style={{ minHeight: '100vh', width: '100%' }}>
            {/* System Status Badge */}
            <div className="status-banner-minimal">
                <div className="system-status-badge">
                    <span className="pulse-dot" />
                    <ShieldCheck size={14} />
                    <span>System Status: Live Financial Tracking Active</span>
                </div>
            </div>

            <div className="page-header" style={{ marginTop: 12 }}>
                <div>
                    <h1 className="page-title">Finance Control Center</h1>
                    <p className="page-subtitle">Real-time Financial Intelligence & Transaction Monitoring</p>
                </div>
                <div style={{ display: 'flex', gap: 12 }}>
                    <button className="btn-outline" onClick={handleExport}>
                        <Download size={16} /> Export Report
                    </button>
                    <button className="btn-primary" onClick={() => setIsModalOpen(true)}>
                        <Plus size={16} /> Add Transaction
                    </button>
                </div>
            </div>

            {/* 1. Summary Row */}
            <div className="kpi-grid">
                {kpis.map((kpi, i) => (
                    <DashboardCard
                        key={i}
                        {...kpi}
                        // Highlighting Overdue KPI specifically
                        color={kpi.title === 'Payment Risk Alert' && overdue > 0 ? '#ef4444' : kpi.color}
                    />
                ))}
            </div>

            {/* 2. Charts Row */}
            <div className="charts-row">
                <div className="chart-card">
                    <div className="chart-header">
                        <div className="chart-title-icon"><PieIcon size={16} /></div>
                        <h3>Departmental Financial Contribution</h3>
                    </div>
                    <ResponsiveContainer width="100%" height={280}>
                        <PieChart>
                            <Pie
                                data={pieData}
                                cx="50%"
                                cy="50%"
                                innerRadius={75}
                                outerRadius={115}
                                paddingAngle={5}
                                dataKey="value"
                                stroke="none"
                            >
                                {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                            </Pie>
                            <Tooltip content={<CustomTooltip />} />
                            <Legend verticalAlign="bottom" height={36} wrapperStyle={{ fontSize: 12, paddingTop: 10 }} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card wide">
                    <div className="chart-header">
                        <div className="chart-title-icon" style={{ background: '#f59e0b20' }}><ListChecks size={16} style={{ color: '#f59e0b' }} /></div>
                        <h3>Transaction Health Monitor</h3>
                    </div>
                    <div className="status-summary-list" style={{ marginTop: 10 }}>
                        {['Paid', 'Pending', 'Overdue', 'Draft'].map(s => {
                            const items = data.filter(d => d.status === s);
                            const total = items.reduce((sum, d) => sum + Number(d.amount), 0);
                            const maxVal = Math.max(...['Paid', 'Pending', 'Overdue', 'Draft'].map(st => data.filter(d => d.status === st).reduce((sum, d) => sum + Number(d.amount), 0)));
                            return (
                                <div key={s} className="status-summary-item" style={{ marginBottom: 20 }}>
                                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8, alignItems: 'center' }}>
                                        <span className={`badge ${getStatusColor(s)}`}>{s}</span>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ fontSize: 14, fontWeight: 700 }}>{formatCurrency(total)}</div>
                                            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>{items.length} Transactions</div>
                                        </div>
                                    </div>
                                    <div className="ss-bar-bg" style={{ height: 6, background: 'rgba(255,255,255,0.05)', borderRadius: 3 }}>
                                        <div className="ss-bar-fill" style={{
                                            height: '100%',
                                            borderRadius: 3,
                                            width: maxVal > 0 ? `${(total / maxVal) * 100}%` : '0%',
                                            background: s === 'Paid' ? 'var(--green)' : s === 'Overdue' ? 'var(--red)' : s === 'Pending' ? 'var(--yellow)' : 'var(--accent)',
                                            boxShadow: `0 0 10px ${s === 'Paid' ? 'rgba(16,185,129,0.3)' : s === 'Overdue' ? 'rgba(239,68,68,0.3)' : 'rgba(245,158,11,0.3)'}`
                                        }} />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </div>

            {/* 3. Transaction Table Section */}
            <div className="card mt-8">
                <div className="chart-header p-4 pb-0" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <h3 style={{ fontSize: 16 }}>Live Transaction Feed</h3>
                    <div className="filter-tabs" style={{ margin: 0, padding: 4, background: 'var(--bg-elevated)', borderRadius: 8 }}>
                        {['All', 'Invoice', 'Expense'].map(t => (
                            <button
                                key={t}
                                className={`filter-tab ${typeFilter === t ? 'active' : ''}`}
                                style={{ padding: '4px 12px', fontSize: 12 }}
                                onClick={() => setTypeFilter(t)}
                            >
                                {t}
                            </button>
                        ))}
                    </div>
                </div>
                <Table columns={columns} data={filtered} />
            </div>

            {/* Add Transaction Modal */}
            <Modal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                title="Add New Financial Entry"
                size="md"
            >
                <form onSubmit={handleAddTransaction} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-secondary)' }}>Entry Type</label>
                            <select
                                className="form-control"
                                value={formData.type}
                                onChange={e => setFormData({ ...formData, type: e.target.value })}
                                style={{ width: '100%', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 10, color: 'var(--text-primary)' }}
                            >
                                <option value="Invoice">Income / Invoice</option>
                                <option value="Expense">Expense</option>
                            </select>
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-secondary)' }}>Department</label>
                            <select
                                className="form-control"
                                value={formData.department}
                                onChange={e => setFormData({ ...formData, department: e.target.value })}
                                style={{ width: '100%', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 10, color: 'var(--text-primary)' }}
                            >
                                <option value="Sales">Sales</option>
                                <option value="Service">Service</option>
                                <option value="Parts">Parts</option>
                                <option value="Operations">Operations</option>
                                <option value="Marketing">Marketing</option>
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 12 }}>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-secondary)' }}>Description</label>
                            <input
                                type="text"
                                className="form-control"
                                placeholder="E.g. Monthly Rent, Part Sale..."
                                value={formData.description}
                                onChange={e => setFormData({ ...formData, description: e.target.value })}
                                style={{ width: '100%', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 10, color: 'var(--text-primary)' }}
                            />
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-secondary)' }}>Status</label>
                            <select
                                className="form-control"
                                value={formData.status}
                                onChange={e => setFormData({ ...formData, status: e.target.value })}
                                style={{ width: '100%', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 10, color: 'var(--text-primary)' }}
                            >
                                <option value="Paid">Paid</option>
                                <option value="Pending">Pending</option>
                                <option value="Overdue">Overdue</option>
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-secondary)' }}>Amount ($)</label>
                            <input
                                type="number"
                                className="form-control"
                                value={formData.amount}
                                onChange={e => setFormData({ ...formData, amount: e.target.value })}
                                required
                                style={{ width: '100%', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 10, color: 'var(--text-primary)' }}
                            />
                        </div>
                        <div className="form-group">
                            <label style={{ display: 'block', marginBottom: 6, fontSize: 13, color: 'var(--text-secondary)' }}>Transaction Date</label>
                            <input
                                type="date"
                                className="form-control"
                                value={formData.date}
                                onChange={e => setFormData({ ...formData, date: e.target.value })}
                                required
                                style={{ width: '100%', background: 'var(--bg-surface)', border: '1px solid var(--border)', borderRadius: 8, padding: 10, color: 'var(--text-primary)' }}
                            />
                        </div>
                    </div>

                    <div style={{ marginTop: 20, display: 'flex', gap: 12 }}>
                        <button type="button" className="btn-outline" onClick={() => setIsModalOpen(false)} style={{ flex: 1 }}>Cancel</button>
                        <button type="submit" className="btn-primary" style={{ flex: 2 }}>Secure Entry Submission</button>
                    </div>
                </form>
            </Modal>
        </div>
    );
};

export default Finance;
