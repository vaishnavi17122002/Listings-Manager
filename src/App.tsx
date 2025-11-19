import { Routes, Route, Navigate, Link } from 'react-router-dom'
import { ProductList } from './features/products/ProductList'
import { ProductDetails } from './features/products/ProductDetails'
import { CategoriesPage } from './features/categories/CategoriesPage'
import { AnalyticsPage } from './features/analytics/AnalyticsPage'
import { SettingsPage } from './features/settings/SettingsPage'
import { LoginPage } from './features/auth/LoginPage'
import { SignupPage } from './features/auth/SignupPage'
import { ProtectedRoute, PublicOnlyRoute } from './components/RouteGuard'
import { UserLayout } from './layouts/UserLayout'
import { AdminLayout } from './layouts/AdminLayout'
import { UserProductList } from './features/user/UserProductList'
import { UserProductDetails } from './features/user/UserProductDetails'
import { CartPage } from './features/user/CartPage'
import { AdminDashboard } from './features/admin/AdminDashboard'
import { AdminProductsPage } from './features/admin/AdminProductsPage'
import { AdminProductForm } from './features/admin/AdminProductForm'
import { AdminCategoriesPage } from './features/admin/AdminCategoriesPage'
import { AdminCategoryForm } from './features/admin/AdminCategoryForm'

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      <Routes>
        {/* Public routes */}
        <Route path="/login" element={
          <PublicOnlyRoute>
            <LoginPage />
          </PublicOnlyRoute>
        } />
        <Route path="/signup" element={
          <PublicOnlyRoute>
            <SignupPage />
          </PublicOnlyRoute>
        } />
        
        {/* User panel routes */}
        <Route path="/user" element={
          <ProtectedRoute requiredRole="user">
            <UserLayout>
              <UserProductList />
            </UserLayout>
          </ProtectedRoute>
        } />
        <Route path="/user/products/:id" element={
          <ProtectedRoute requiredRole="user">
            <UserLayout>
              <UserProductDetails />
            </UserLayout>
          </ProtectedRoute>
        } />
        <Route path="/user/cart" element={
          <ProtectedRoute requiredRole="user">
            <UserLayout>
              <CartPage />
            </UserLayout>
          </ProtectedRoute>
        } />
        
        {/* Admin panel routes */}
        <Route path="/admin" element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout>
              <AdminDashboard />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/products" element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout>
              <AdminProductsPage />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/products/new" element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout>
              <AdminProductForm />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/products/:id/edit" element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout>
              <AdminProductForm />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/categories" element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout>
              <AdminCategoriesPage />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/categories/new" element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout>
              <AdminCategoryForm />
            </AdminLayout>
          </ProtectedRoute>
        } />
        <Route path="/admin/categories/:id/edit" element={
          <ProtectedRoute requiredRole="admin">
            <AdminLayout>
              <AdminCategoryForm />
            </AdminLayout>
          </ProtectedRoute>
        } />
        
        {/* Redirect root to appropriate panel based on user role */}
        <Route path="/" element={<Navigate to="/user" replace />} />
        
        {/* Keep existing routes for backward compatibility */}
        <Route path="/products" element={<ProductList />} />
        <Route path="/products/:id" element={<ProductDetails />} />
        <Route path="/categories" element={<CategoriesPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </div>
  )
}