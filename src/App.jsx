import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { RoleProvider } from './context/RoleContext';
import ProtectedRoute from './routes/ProtectedRoute';
import MainLayout from './layouts/MainLayout';
import Login from './auth/Login';
import Register from './auth/Register';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Appraisal from './pages/Appraisal';
import Sales from './pages/Sales';
import CRM from './pages/CRM';
import Finance from './pages/Finance';
import Service from './pages/Service';
import Parts from './pages/Parts';
import Analytics from './pages/Analytics';

const App = () => (
  <BrowserRouter>
    <AuthProvider>
      <RoleProvider>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <MainLayout />
              </ProtectedRoute>
            }
          >
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="inventory" element={<Inventory />} />
            <Route path="appraisal" element={<Appraisal />} />
            <Route path="sales" element={<Sales />} />
            <Route path="crm" element={<CRM />} />
            <Route path="finance" element={<Finance />} />
            <Route path="service" element={<Service />} />
            <Route path="parts" element={<Parts />} />
            <Route path="analytics" element={<Analytics />} />
          </Route>
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      </RoleProvider>
    </AuthProvider>
  </BrowserRouter>
);

export default App;
