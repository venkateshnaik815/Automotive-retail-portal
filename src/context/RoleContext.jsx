import { createContext, useContext } from 'react';
import { useAuth } from './AuthContext';

const rolePermissions = {
    Admin: { canCreate: true, canEdit: true, canDelete: true, canViewFinance: true },
    Manager: { canCreate: true, canEdit: true, canDelete: false, canViewFinance: true },
    User: { canCreate: false, canEdit: false, canDelete: false, canViewFinance: false },
};

const RoleContext = createContext(null);

export const RoleProvider = ({ children }) => {
    const { currentUser } = useAuth();
    const permissions = currentUser ? (rolePermissions[currentUser.role] || rolePermissions.User) : rolePermissions.User;

    const can = (action) => !!permissions[action];

    return (
        <RoleContext.Provider value={{ permissions, can, role: currentUser?.role }}>
            {children}
        </RoleContext.Provider>
    );
};

export const useRole = () => {
    const ctx = useContext(RoleContext);
    if (!ctx) throw new Error('useRole must be used within RoleProvider');
    return ctx;
};
