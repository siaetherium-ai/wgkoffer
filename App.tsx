
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useLocation, Navigate, Outlet } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AdminLayout } from './layouts/AdminLayout';
import { HomePage } from './pages/HomePage';
import { CollectionPage } from './pages/CollectionPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { AuthenticityPage } from './pages/AuthenticityPage';

// New Phase 2 Pages
import { AuthPage } from './pages/AuthPage';
import { ProfilePage } from './pages/ProfilePage';
import { CommunityPage } from './pages/CommunityPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { PortfolioSimulator } from './pages/PortfolioSimulator';

// Admin Pages
import { AdminLogin } from './pages/admin/AdminLogin';
import { AdminDashboard } from './pages/admin/AdminDashboard';
import { AdminInventory } from './pages/admin/AdminInventory'; 
import { AdminProductEditor } from './pages/admin/AdminProductEditor';
import { AdminOrders } from './pages/admin/AdminOrders';
import { AdminUsers } from './pages/admin/AdminUsers';
import { AdminCommunity } from './pages/admin/AdminCommunity';
import { AdminSecurity } from './pages/admin/AdminSecurity';
// New Premium Modules
import { AdminAnalytics } from './pages/admin/AdminAnalytics';
import { AdminSupport } from './pages/admin/AdminSupport';

import { AuthProvider, useAuth } from './context/AuthContext';
import { CartProvider } from './context/CartContext';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Admin Guard
const ProtectedAdminRoute = () => {
  const { isAdminAuthenticated } = useAuth();
  return isAdminAuthenticated ? <Outlet /> : <Navigate to="/admin/login" replace />;
};

// User Guard
const ProtectedUserRoute = () => {
  const { isAuthenticated } = useAuth();
  return isAuthenticated ? <Outlet /> : <Navigate to="/auth" replace />;
};

// Route wrapper that applies specific layout
const RouteWithLayout = ({ layout: LayoutComponent, component: Component }: any) => (
  <LayoutComponent>
    <Component />
  </LayoutComponent>
);

const App = () => {
  return (
    <AuthProvider>
      <CartProvider>
        <Router>
          <ScrollToTop />
          <Routes>
            {/* Public Routes - Discovery Layer */}
            <Route path="/" element={<RouteWithLayout layout={Layout} component={HomePage} />} />
            <Route path="/auth" element={<AuthPage />} />
            
            <Route path="/collections" element={<RouteWithLayout layout={Layout} component={CollectionPage} />} />
            <Route path="/collections/:category" element={<RouteWithLayout layout={Layout} component={CollectionPage} />} />
            
            <Route path="/product/:id" element={<RouteWithLayout layout={Layout} component={ProductDetailPage} />} />
            <Route path="/cart" element={<RouteWithLayout layout={Layout} component={CartPage} />} />
            <Route path="/autenticidad" element={<RouteWithLayout layout={Layout} component={AuthenticityPage} />} />
            <Route path="/community" element={<RouteWithLayout layout={Layout} component={CommunityPage} />} />
            
            {/* New Public Tool */}
            <Route path="/simulator" element={<RouteWithLayout layout={Layout} component={PortfolioSimulator} />} />

            {/* User Protected Routes - Transactional Layer */}
            <Route element={<ProtectedUserRoute />}>
                <Route path="/profile" element={<RouteWithLayout layout={Layout} component={ProfilePage} />} />
                <Route path="/checkout" element={<RouteWithLayout layout={Layout} component={CheckoutPage} />} />
            </Route>

            {/* Admin Routes */}
            <Route path="/admin/login" element={<AdminLogin />} />
            
            <Route path="/admin" element={<ProtectedAdminRoute />}>
              <Route index element={<Navigate to="dashboard" replace />} />
              <Route path="dashboard" element={<RouteWithLayout layout={AdminLayout} component={AdminDashboard} />} />
              
              <Route path="products" element={<Navigate to="inventory" replace />} />
              <Route path="inventory" element={<RouteWithLayout layout={AdminLayout} component={AdminInventory} />} />
              <Route path="products/:id" element={<RouteWithLayout layout={AdminLayout} component={AdminProductEditor} />} />
              
              <Route path="orders" element={<RouteWithLayout layout={AdminLayout} component={AdminOrders} />} />
              <Route path="users" element={<RouteWithLayout layout={AdminLayout} component={AdminUsers} />} />
              <Route path="community" element={<RouteWithLayout layout={AdminLayout} component={AdminCommunity} />} />
              <Route path="security" element={<RouteWithLayout layout={AdminLayout} component={AdminSecurity} />} />
              
              {/* Premium Features */}
              <Route path="analytics" element={<RouteWithLayout layout={AdminLayout} component={AdminAnalytics} />} />
              <Route path="tickets" element={<RouteWithLayout layout={AdminLayout} component={AdminSupport} />} />
              
              <Route path="customers" element={<Navigate to="users" replace />} />
            </Route>

          </Routes>
        </Router>
      </CartProvider>
    </AuthProvider>
  );
};

export default App;
