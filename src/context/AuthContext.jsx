import { createContext, useContext, useState, useEffect } from 'react';
import { users } from '../data/mockData';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const saved = sessionStorage.getItem('nexgile_user');
        if (saved) setCurrentUser(JSON.parse(saved));
        setLoading(false);
    }, []);

    const login = (email, password) => {
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            const { password: _, ...safeUser } = user;
            setCurrentUser(safeUser);
            sessionStorage.setItem('nexgile_user', JSON.stringify(safeUser));
            return { success: true, user: safeUser };
        }
        return { success: false, error: 'Invalid email or password.' };
    };

    const logout = () => {
        setCurrentUser(null);
        sessionStorage.removeItem('nexgile_user');
    };

    return (
        <AuthContext.Provider value={{ currentUser, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used within AuthProvider');
    return ctx;
};
