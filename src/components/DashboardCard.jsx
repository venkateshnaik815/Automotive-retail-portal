import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

const DashboardCard = ({ title, value, subtitle, icon: Icon, color = '#6366f1', trend, trendValue, trendLabel }) => {
    const TrendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
    const trendClass = trend === 'up' ? 'trend-up' : trend === 'down' ? 'trend-down' : 'trend-neutral';

    return (
        <div className="dashboard-card">
            <div className="card-glow" style={{ '--card-color': color }} />
            <div className="card-header">
                <div className="card-icon-wrapper" style={{ background: `${color}20`, border: `1px solid ${color}40` }}>
                    <Icon size={20} style={{ color }} />
                </div>
                {trendValue !== undefined && (
                    <div className={`card-trend ${trendClass}`}>
                        <TrendIcon size={13} />
                        <span>{trendValue}%</span>
                    </div>
                )}
            </div>
            <div className="card-body">
                <div className="card-value">{value}</div>
                <div className="card-title">{title}</div>
                {subtitle && <div className="card-subtitle">{subtitle}</div>}
                {trendLabel && <div className="card-trend-label">{trendLabel}</div>}
            </div>
        </div>
    );
};

export default DashboardCard;
