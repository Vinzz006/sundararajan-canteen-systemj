import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AppProvider, useApp } from './context/AppContext';
import { Layout } from './components/Layout';
import Login from './pages/Login';
import Menu from './pages/user/Menu';
import Cart from './pages/user/Cart';
import TrackToken from './pages/user/TrackToken';
import Dashboard from './pages/admin/Dashboard';
import OrdersManager from './pages/admin/OrdersManager';
import MenuManager from './pages/admin/MenuManager';
import { UserRole } from './types';

// Protected Route Wrapper
const ProtectedRoute: React.FC<{ children: React.ReactNode, roleRequired?: UserRole }> = ({ children, roleRequired }) => {
  const { user } = useApp();

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (roleRequired && user.role !== roleRequired) {
    return <Navigate to="/" replace />; // Redirect unauthorized access to home
  }

  return <Layout>{children}</Layout>;
};

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/login" element={<Login />} />
            
            {/* User Routes */}
            <Route path="/" element={<ProtectedRoute><Menu /></ProtectedRoute>} />
            <Route path="/cart" element={<ProtectedRoute><Cart /></ProtectedRoute>} />
            <Route path="/orders" element={<ProtectedRoute><TrackToken /></ProtectedRoute>} />

            {/* Admin Routes */}
            <Route path="/admin/dashboard" element={<ProtectedRoute roleRequired={UserRole.ADMIN}><Dashboard /></ProtectedRoute>} />
            <Route path="/admin/orders" element={<ProtectedRoute roleRequired={UserRole.ADMIN}><OrdersManager /></ProtectedRoute>} />
            <Route path="/admin/menu" element={<ProtectedRoute roleRequired={UserRole.ADMIN}><MenuManager /></ProtectedRoute>} />
            
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
    );
}

const App: React.FC = () => {
  return (
    <AppProvider>
      <Router>
        <AppRoutes />
      </Router>
    </AppProvider>
  );
};

export default App;