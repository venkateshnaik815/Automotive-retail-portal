import { useState } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    LayoutDashboard, Package, ClipboardCheck, TrendingUp,
    Users, DollarSign, Wrench, Settings2, BarChart3, Car,
    ChevronLeft, ChevronRight, LogOut, Shield
} from 'lucide-react';

const navItems = [
    { to: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/inventory', icon: Package, label: 'Inventory' },
    { to: '/appraisal', icon: ClipboardCheck, label: 'Appraisal' },
    { to: '/sales', icon: TrendingUp, label: 'Sales' },
    { to: '/crm', icon: Users, label: 'CRM' },
    { to: '/finance', icon: DollarSign, label: 'Finance' },
    { to: '/service', icon: Wrench, label: 'Service' },
    { to: '/parts', icon: Settings2, label: 'Parts' },
    { to: '/analytics', icon: BarChart3, label: 'Analytics' },
];

const roleColors = { Admin: '#6366f1', Manager: '#10b981', User: '#f59e0b' };

const Sidebar = ({ collapsed, setCollapsed }) => {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => { logout(); navigate('/login'); };

    return (
        <aside className={`sidebar ${collapsed ? 'collapsed' : ''}`}>
            <div className="sidebar-header">
                <div className="sidebar-logo">
                    <div className="sidebar-logo-icon"><Car size={22} /></div>
                    {!collapsed && <span className="sidebar-logo-text">NexGile</span>}
                </div>
                <button className="sidebar-toggle" onClick={() => setCollapsed(!collapsed)}>
                    {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
                </button>
            </div>

            <nav className="sidebar-nav">
                {navItems.map(({ to, icon: Icon, label }) => (
                    <NavLink key={to} to={to} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
                        <Icon size={20} className="nav-icon" />
                        {!collapsed && <span className="nav-label">{label}</span>}
                        {collapsed && <div className="nav-tooltip">{label}</div>}
                    </NavLink>
                ))}
            </nav>

            <div className="sidebar-footer">
                {currentUser && (
                    <div className={`user-profile ${collapsed ? 'collapsed' : ''}`}>
                        <div className="user-avatar" style={{ background: roleColors[currentUser.role] || '#6366f1' }}>
                            {currentUser.avatar}
                        </div>
                        {!collapsed && (
                            <div className="user-info">
                                <span className="user-name">{currentUser.name}</span>
                                <span className="user-role">
                                    <Shield size={10} />
                                    {currentUser.role}
                                </span>
                            </div>
                        )}
                    </div>
                )}
                <button className="logout-btn" onClick={handleLogout} title="Logout">
                    <LogOut size={18} />
                    {!collapsed && <span>Logout</span>}
                </button>
            </div>
        </aside>
    );
};

export default Sidebar;
