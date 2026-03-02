import { useState } from 'react';
import Table from '../components/Table';
import DashboardCard from '../components/DashboardCard';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, Legend
} from 'recharts';
import {
    TrendingUp, DollarSign, Award, Target, Users,
    Zap, Clock, ShieldCheck, ArrowUpRight, BarChart3
} from 'lucide-react';
import { salesData, salesByRep, hrTeamInsights } from '../data/mockData';
import { formatCurrency, formatDate, getStatusColor } from '../utils/calculations';

const SalesPage = () => {
    const [data] = useState(salesData || []);

    const closedWon = (data || []).filter(d => d.status === 'Closed Won');
    const closedStage = (data || []).filter(d => d.stage === 'Closed');

    const totalRevenue = closedWon.reduce((s, d) => s + (d.amount || 0), 0);
    const totalPipeline = (data || []).filter(d => !['Closed Won', 'Closed Lost'].includes(d.status)).reduce((s, d) => s + (d.amount || 0), 0);
    const winRate = closedStage.length > 0 ? ((closedWon.length / closedStage.length) * 100).toFixed(0) : 0;

    const kpis = [
        { title: 'Total Revenue', value: formatCurrency(totalRevenue, true), icon: DollarSign, color: '#6366f1', trend: 'up', trendValue: 12.5, trendLabel: 'vs last month' },
        { title: 'Pipeline Value', value: formatCurrency(totalPipeline, true), icon: TrendingUp, color: '#10b981', trend: 'up', trendValue: 8.2, trendLabel: 'active deals' },
        { title: 'Win Rate', value: `${winRate}%`, icon: Award, color: '#f59e0b', trend: 'up', trendValue: 4.5, trendLabel: 'conversion' },
        { title: 'Active Deals', value: (data || []).filter(d => !['Closed Won', 'Closed Lost'].includes(d.status)).length, icon: Target, color: '#3b82f6', trend: 'neutral', trendLabel: 'stable' },
    ];

    const pipelineStages = [
        { label: 'Qualified', key: 'Qualified', color: '#6366f1' },
        { label: 'Proposal', key: 'Proposal', color: '#f59e0b' },
        { label: 'Negotiation', key: 'Negotiation', color: '#3b82f6' },
        { label: 'Closed', key: 'Closed', color: '#10b981' },
    ];

    const columns = [
        { key: 'id', label: 'Deal ID' },
        { key: 'customer', label: 'Customer' },
        { key: 'vehicle', label: 'Vehicle' },
        { key: 'salesperson', label: 'Sales Rep' },
        { key: 'amount', label: 'Amount', render: v => formatCurrency(v) },
        { key: 'date', label: 'Date', render: v => formatDate(v) },
        { key: 'status', label: 'Status', sortable: false, render: v => <span className={`badge ${getStatusColor(v)}`}>{v}</span> },
    ];

    return (
        <div className="page-wrapper">
            {/* Header */}
            <div className="page-header">
                <div>
                    <h1 className="page-title">Sales</h1>
                    <p className="page-subtitle">Enterprise automotive CRM & performance insights</p>
                </div>
            </div>

            {/* Row 1: KPI Summary Cards */}
            <div className="kpi-grid">
                {kpis.map((kpi, i) => <DashboardCard key={i} {...kpi} />)}
            </div>

            {/* Row 2: Sales Team Performance */}
            <div className="charts-row mt-4">
                {/* Panel 1: Leaderboard */}
                <div className="chart-card">
                    <div className="chart-header">
                        <div className="chart-title-icon"><Award size={16} /></div>
                        <h3>Sales Team Performance Leaderboard</h3>
                    </div>
                    <div className="leaderboard-list">
                        {[...salesByRep].sort((a, b) => b.sales - a.sales).map((rep, i) => (
                            <div key={i} className="leaderboard-item">
                                <div className="rep-avatar">{rep.avatar}</div>
                                <div className="rep-info">
                                    <div className="rep-name">{rep.name}</div>
                                    <div className="rep-achievement">
                                        <span style={{ color: 'var(--text-muted)' }}>Achieved:</span>
                                        <span style={{ color: 'var(--text-primary)', fontWeight: 600 }}>{((rep.sales / rep.target) * 100).toFixed(0)}%</span>
                                        <div className="progress-simple" style={{ width: 60 }}>
                                            <div className="progress-fill" style={{ width: `${(rep.sales / rep.target) * 100}%` }} />
                                        </div>
                                    </div>
                                </div>
                                <span className={
                                    rep.badge === 'Top Performer' ? 'badge-performer' :
                                        rep.badge === 'Rising Star' ? 'badge-rising' : 'badge-attention'
                                }>
                                    {rep.badge}
                                </span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Panel 2: Performance Trend */}
                <div className="chart-card wide">
                    <div className="chart-header">
                        <div className="chart-title-icon"><BarChart3 size={16} /></div>
                        <h3>Sales Performance Trend</h3>
                    </div>
                    <ResponsiveContainer width="100%" height={280}>
                        <AreaChart data={salesByRep} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                            <XAxis dataKey="name" tick={{ fill: '#94a3b8', fontSize: 11 }} />
                            <YAxis tick={{ fill: '#94a3b8', fontSize: 11 }} tickFormatter={v => `$${v / 1000}k`} />
                            <Tooltip
                                contentStyle={{ background: '#1c202b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px' }}
                                itemStyle={{ fontSize: '12px' }}
                            />
                            <Area type="monotone" dataKey="sales" name="Actual Sales" stroke="#6366f1" fillOpacity={1} fill="url(#salesGrad)" strokeWidth={3} />
                            <Area type="monotone" dataKey="target" name="Target" stroke="#3b82f6" fillOpacity={0} strokeWidth={2} strokeDasharray="5 5" />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </div>

            {/* Row 3: Deal Pipeline Snapshot */}
            <div className="mt-8 mb-4">
                <div className="section-header mb-4">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="chart-title-icon" style={{ background: '#3b82f620' }}><Zap size={16} style={{ color: '#3b82f6' }} /></div>
                        <h3 style={{ fontSize: 16, fontWeight: 700 }}>Deal Pipeline Snapshot</h3>
                    </div>
                </div>
                <div className="pipeline-horizontal">
                    {pipelineStages.map(stage => {
                        const items = data.filter(d => d.stage === stage.key);
                        const val = items.reduce((s, d) => s + d.amount, 0);
                        const percent = (items.length / data.length) * 100;
                        return (
                            <div key={stage.key} className="pipeline-card">
                                <div className="pipeline-card-label">{stage.label}</div>
                                <div className="pipeline-card-val">{formatCurrency(val, true)}</div>
                                <div className="pipeline-card-count">{items.length} active deals</div>
                                <div className="progress-simple">
                                    <div className="progress-fill" style={{ width: `${percent * 2.5}%`, background: stage.color }} />
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Row 4: HR Productivity Insights */}
            <div className="mt-8 mb-8">
                <div className="section-header mb-4">
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                        <div className="chart-title-icon" style={{ background: '#ec489920' }}><Users size={16} style={{ color: '#ec4899' }} /></div>
                        <h3 style={{ fontSize: 16, fontWeight: 700 }}>Team Productivity Insights</h3>
                    </div>
                </div>
                <div className="hr-insights-grid">
                    <div className="insight-card">
                        <div className="insight-icon" style={{ background: '#6366f120' }}><Clock style={{ color: '#6366f1' }} /></div>
                        <div className="insight-info">
                            <span className="insight-label">Avg. Closure Time</span>
                            <span className="insight-val">{hrTeamInsights.avgClosureTime} Days</span>
                        </div>
                    </div>
                    <div className="insight-card">
                        <div className="insight-icon" style={{ background: '#10b98120' }}><ShieldCheck style={{ color: '#10b981' }} /></div>
                        <div className="insight-info">
                            <span className="insight-label">Best Performer</span>
                            <span className="insight-val">{hrTeamInsights.bestPerformer}</span>
                        </div>
                    </div>
                    <div className="insight-card">
                        <div className="insight-icon" style={{ background: '#ef444420' }}><TrendingUp style={{ color: '#ef4444' }} /></div>
                        <div className="insight-info">
                            <span className="insight-label">Improvement Needed</span>
                            <span className="insight-val">{hrTeamInsights.improvementNeeded}</span>
                        </div>
                    </div>
                    <div className="insight-card">
                        <div className="insight-icon" style={{ background: '#f59e0b20' }}><ArrowUpRight style={{ color: '#f59e0b' }} /></div>
                        <div className="insight-info">
                            <span className="insight-label">Team Efficiency</span>
                            <span className="insight-val">{hrTeamInsights.teamEfficiency}%</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Deals Table */}
            <div className="card mt-8">
                <div className="chart-header p-4 pb-0">
                    <h3 style={{ fontSize: 16 }}>Recent Deals History</h3>
                </div>
                <Table columns={columns} data={data} />
            </div>
        </div>
    );
};

export default SalesPage;
