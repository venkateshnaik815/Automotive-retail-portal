import {
    AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';
import { revenueByMonth, salesByRep, inventoryByStatus, serviceByType } from '../data/mockData';
import { formatCurrency } from '../utils/calculations';
import { BarChart3, TrendingUp, PieChart as PieIcon, Activity } from 'lucide-react';

const PIE_COLORS = ['#10b981', '#6366f1', '#f59e0b', '#3b82f6', '#ec4899'];

const CT = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="chart-tooltip">
            {label && <p className="tooltip-label">{label}</p>}
            {payload.map(p => (
                <p key={p.name} style={{ color: p.color || p.fill }}>
                    {p.name}: {typeof p.value === 'number' && p.value > 1000 ? formatCurrency(p.value) : p.value}
                </p>
            ))}
        </div>
    );
};

const Analytics = () => {
    return (
        <div className="page-wrapper">
            <div className="page-header">
                <div>
                    <h1 className="page-title">Analytics</h1>
                    <p className="page-subtitle">Performance insights across all business modules</p>
                </div>
            </div>

            {/* Row 1 */}
            <div className="analytics-grid">
                <div className="chart-card wide">
                    <div className="chart-header">
                        <div className="chart-title-icon"><BarChart3 size={16} /></div>
                        <h3>Revenue, Expenses & Profit — 6 Months</h3>
                    </div>
                    <ResponsiveContainer width="100%" height={270}>
                        <AreaChart data={revenueByMonth} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                            <defs>
                                {[['rev', '#6366f1'], ['exp', '#ef4444'], ['pro', '#10b981']].map(([id, color]) => (
                                    <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor={color} stopOpacity={0.4} />
                                        <stop offset="95%" stopColor={color} stopOpacity={0} />
                                    </linearGradient>
                                ))}
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                            <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                            <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={v => `$${v / 1000}k`} />
                            <Tooltip content={<CT />} />
                            <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
                            <Area type="monotone" dataKey="revenue" name="Revenue" stroke="#6366f1" fill="url(#rev)" strokeWidth={2.5} />
                            <Area type="monotone" dataKey="expenses" name="Expenses" stroke="#ef4444" fill="url(#exp)" strokeWidth={2} />
                            <Area type="monotone" dataKey="profit" name="Profit" stroke="#10b981" fill="url(#pro)" strokeWidth={2} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card">
                    <div className="chart-header">
                        <div className="chart-title-icon"><PieIcon size={16} /></div>
                        <h3>Inventory Status</h3>
                    </div>
                    <ResponsiveContainer width="100%" height={270}>
                        <PieChart>
                            <Pie data={inventoryByStatus} cx="50%" cy="50%" innerRadius={65} outerRadius={105} paddingAngle={3} dataKey="value">
                                {inventoryByStatus.map((e, i) => <Cell key={i} fill={e.color} />)}
                            </Pie>
                            <Tooltip formatter={(v, n) => [`${v} vehicles`, n]} />
                            <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Row 2 */}
            <div className="analytics-grid">
                <div className="chart-card">
                    <div className="chart-header">
                        <div className="chart-title-icon"><TrendingUp size={16} /></div>
                        <h3>Sales Rep Performance</h3>
                    </div>
                    <ResponsiveContainer width="100%" height={270}>
                        <BarChart data={salesByRep} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                            <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                            <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={v => `$${v / 1000}k`} />
                            <Tooltip content={<CT />} />
                            <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
                            <Bar dataKey="sales" name="Sales" fill="#6366f1" radius={[4, 4, 0, 0]} />
                            <Bar dataKey="target" name="Target" fill="rgba(99,102,241,0.3)" radius={[4, 4, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="chart-card wide">
                    <div className="chart-header">
                        <div className="chart-title-icon"><Activity size={16} /></div>
                        <h3>Service Revenue by Type</h3>
                    </div>
                    <ResponsiveContainer width="100%" height={270}>
                        <BarChart data={serviceByType} layout="vertical" margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                            <XAxis type="number" tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={v => `$${v / 1000}k`} />
                            <YAxis type="category" dataKey="type" tick={{ fill: '#94a3b8', fontSize: 12 }} width={110} />
                            <Tooltip content={<CT />} />
                            <Legend wrapperStyle={{ color: '#94a3b8', fontSize: 12 }} />
                            <Bar dataKey="revenue" name="Revenue" fill="#10b981" radius={[0, 4, 4, 0]} />
                            <Bar dataKey="count" name="# Orders" fill="rgba(16,185,129,0.3)" radius={[0, 4, 4, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Profit trend line */}
            <div className="chart-card" style={{ marginTop: '1.5rem' }}>
                <div className="chart-header">
                    <div className="chart-title-icon"><TrendingUp size={16} /></div>
                    <h3>Monthly Profit Trend</h3>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                    <LineChart data={revenueByMonth} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                        <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                        <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} tickFormatter={v => `$${v / 1000}k`} />
                        <Tooltip content={<CT />} />
                        <Line type="monotone" dataKey="profit" name="Net Profit" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 5 }} activeDot={{ r: 7 }} />
                    </LineChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};
export default Analytics;
