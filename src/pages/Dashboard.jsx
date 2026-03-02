import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DashboardCard from '../components/DashboardCard';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import {
    Package, TrendingUp, Users, Wrench, DollarSign,
    AlertTriangle, CheckCircle, Clock, ArrowRight
} from 'lucide-react';
import { kpiData, revenueByMonth, salesByRep } from '../data/mockData';
import { formatCurrency } from '../utils/calculations';

const CustomTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="chart-tooltip">
            <p className="tooltip-label">{label}</p>
            {payload.map(p => (
                <p key={p.name} style={{ color: p.color }}>
                    {p.name}: {formatCurrency(p.value)}
                </p>
            ))}
        </div>
    );
};

const recentActivity = [
    { type: 'sale', icon: TrendingUp, color: '#10b981', msg: 'Toyota Camry sold to Michael Brown', time: '5 min ago' },
    { type: 'service', icon: Wrench, color: '#6366f1', msg: 'SVC-001 Engine Overhaul in progress', time: '23 min ago' },
    { type: 'lead', icon: Users, color: '#f59e0b', msg: 'New lead: Jennifer Wilson (Hot)', time: '45 min ago' },
    { type: 'alert', icon: AlertTriangle, color: '#ef4444', msg: 'Parts PRT-004 out of stock', time: '1h ago' },
    { type: 'invoice', icon: DollarSign, color: '#3b82f6', msg: 'Invoice FIN-005 is overdue', time: '2h ago' },
    { type: 'check', icon: CheckCircle, color: '#10b981', msg: 'Appraisal APP-003 approved', time: '3h ago' },
];

const shortcuts = [
    { label: 'Inventory', to: '/inventory', color: '#6366f1', icon: Package },
    { label: 'Sales', to: '/sales', color: '#10b981', icon: TrendingUp },
    { label: 'CRM', to: '/crm', color: '#f59e0b', icon: Users },
    { label: 'Service', to: '/service', color: '#3b82f6', icon: Wrench },
];

const Dashboard = () => {
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    const cards = [
        { title: 'Monthly Revenue', value: formatCurrency(kpiData.totalRevenue, true), icon: DollarSign, color: '#6366f1', trend: 'up', trendValue: 8.3, trendLabel: 'vs last month' },
        { title: 'Vehicles in Stock', value: formatCurrency(kpiData.totalVehicles, false).replace('$', '') + ' units', icon: Package, color: '#10b981', trend: 'up', trendValue: 4.1, trendLabel: 'vs last month' },
        { title: 'Active Leads', value: kpiData.activeLeads, icon: Users, color: '#f59e0b', trend: 'up', trendValue: 12.5, trendLabel: 'vs last month' },
        { title: 'Open Work Orders', value: kpiData.openWorkOrders, icon: Wrench, color: '#3b82f6', trend: 'down', trendValue: 5.2, trendLabel: 'vs last month' },
        { title: 'Monthly Sales', value: `${kpiData.monthlySales} deals`, icon: TrendingUp, color: '#ec4899', trend: 'up', trendValue: 20, trendLabel: 'vs last month' },
        { title: 'Avg Deal Size', value: formatCurrency(kpiData.avgDealSize, true), icon: DollarSign, color: '#14b8a6', trend: 'up', trendValue: 3.2, trendLabel: 'vs last month' },
        { title: 'CSAT Score', value: `${kpiData.customerSatisfaction}%`, icon: CheckCircle, color: '#8b5cf6', trend: 'up', trendValue: 1.4, trendLabel: 'vs last month' },
        { title: 'Parts Value', value: formatCurrency(kpiData.partsInventoryValue, true), icon: Package, color: '#f97316', trend: 'neutral', trendLabel: 'no change' },
    ];

    return (
        <div className="page-wrapper">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Dashboard</h1>
                    <p className="page-subtitle">Welcome back, <strong>{currentUser?.name}</strong> — here's what's happening today.</p>
                </div>
                <div className="header-date">
                    <Clock size={14} />
                    <span>{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</span>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="kpi-grid">
                {cards.map((c, i) => <DashboardCard key={i} {...c} />)}
            </div>

            {/* Charts Row */}
            <div className="charts-row">
                <div className="chart-card wide">
                    <div className="chart-header">
                        <h3>Revenue vs Expenses</h3>
                        <span className="chart-period">Last 6 months</span>
                    </div>
                    <ResponsiveContainer width="100%" height={260}>
                        <AreaChart data={revenueByMonth} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="expGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                            <XAxis dataKey="month" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                            <YAxis stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={v => `$${v / 1000}k`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
                            <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#6366f1" fillOpacity={1} fill="url(#revGrad)" strokeWidth={2.5} />
                            <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#ef4444" fillOpacity={1} fill="url(#expGrad)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <div className="chart-header">
                        <h3>Sales by Rep</h3>
                        <span className="chart-period">Feb 2024</span>
                    </div>
                    <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={salesByRep} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                            <XAxis dataKey="name" stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                            <YAxis stroke="#64748b" tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={v => `$${v / 1000}k`} />
                            <Tooltip content={<CustomTooltip />} />
                            <Bar dataKey="sales" name="Sales" fill="#6366f1" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="target" name="Target" fill="rgba(99,102,241,0.25)" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Bottom row */}
            <div className="bottom-row">
                {/* Activity feed */}
                <div className="activity-card">
                    <div className="chart-header">
                        <h3>Recent Activity</h3>
                        <span className="chart-period">Today</span>
                    </div>
                    <div className="activity-list">
                        {recentActivity.map((item, i) => (
                            <div key={i} className="activity-item">
                                <div className="activity-icon" style={{ background: `${item.color}20`, border: `1px solid ${item.color}40` }}>
                                    <item.icon size={15} style={{ color: item.color }} />
                                </div>
                                <div className="activity-text">
                                    <p>{item.msg}</p>
                                    <span>{item.time}</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Quick shortcuts */}
                <div className="shortcuts-card">
                    <div className="chart-header">
                        <h3>Quick Access</h3>
                    </div>
                    <div className="shortcuts-grid">
                        {shortcuts.map(({ label, to, color, icon: Icon }) => (
                            <button key={to} className="shortcut-btn" onClick={() => navigate(to)} style={{ '--sc-color': color }}>
                                <div className="sc-icon"><Icon size={22} style={{ color }} /></div>
                                <span>{label}</span>
                                <ArrowRight size={14} className="sc-arrow" />
                            </button>
                        ))}
                    </div>
                    <div className="quick-stats">
                        <div className="qs-item"><span className="qs-val">{kpiData.totalVehicles}</span><span className="qs-label">Total Vehicles</span></div>
                        <div className="qs-item"><span className="qs-val">{kpiData.activeLeads}</span><span className="qs-label">Active Leads</span></div>
                        <div className="qs-item"><span className="qs-val">{kpiData.openWorkOrders}</span><span className="qs-label">Work Orders</span></div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
