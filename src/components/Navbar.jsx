import { useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Bell, Search, Sun, Moon, ChevronRight } from 'lucide-react';

const routeLabels = {
    '/dashboard': 'Dashboard', '/inventory': 'Inventory', '/appraisal': 'Appraisal',
    '/sales': 'Sales', '/crm': 'CRM', '/finance': 'Finance',
    '/service': 'Service', '/parts': 'Parts', '/analytics': 'Analytics',
};

const Navbar = () => {
    const { currentUser } = useAuth();
    const location = useLocation();
    const [darkMode] = useState(true);
    const [notifOpen, setNotifOpen] = useState(false);

    const pageName = routeLabels[location.pathname] || 'Dashboard';

    const notifications = [
        { id: 1, text: 'New appraisal request from James Carter', time: '5m ago', dot: '#6366f1' },
        { id: 2, text: 'Parts PRT-004 is out of stock', time: '22m ago', dot: '#ef4444' },
        { id: 3, text: 'Service SVC-001 ETA updated', time: '1h ago', dot: '#f59e0b' },
        { id: 4, text: 'Monthly finance report ready', time: '2h ago', dot: '#10b981' },
    ];

    return (
        <header className="navbar">
            <div className="navbar-left">
                <div className="breadcrumb">
                    <span className="breadcrumb-root">NexGile</span>
                    <ChevronRight size={14} className="breadcrumb-sep" />
                    <span className="breadcrumb-current">{pageName}</span>
                </div>
            </div>

            <div className="navbar-center">
                <div className="search-bar">
                    <Search size={15} className="search-icon" />
                    <input type="text" placeholder="Search customers, vehicles, orders…" />
                    <span className="search-kbd">⌘K</span>
                </div>
            </div>

            <div className="navbar-right">
                <div className="notif-wrapper">
                    <button className="icon-btn" onClick={() => setNotifOpen(!notifOpen)}>
                        <Bell size={18} />
                        <span className="notif-badge">4</span>
                    </button>
                    {notifOpen && (
                        <div className="notif-panel">
                            <div className="notif-header">
                                <span>Notifications</span>
                                <span className="notif-count">4 new</span>
                            </div>
                            {notifications.map(n => (
                                <div key={n.id} className="notif-item">
                                    <div className="notif-dot" style={{ background: n.dot }} />
                                    <div>
                                        <p className="notif-text">{n.text}</p>
                                        <span className="notif-time">{n.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="navbar-user">
                    <div className="navbar-avatar">{currentUser?.avatar || 'U'}</div>
                    <div className="navbar-user-info">
                        <span className="navbar-name">{currentUser?.name || 'User'}</span>
                        <span className="navbar-role">{currentUser?.role || 'User'}</span>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
