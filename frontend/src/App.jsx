import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { AuthProvider } from './context/AuthContext'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import CategoriesPage from './pages/CategoriesPage'
import CategoryPage from './pages/CategoryPage'
import ReviewPage from './pages/ReviewPage'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import DashboardHome from './pages/admin/DashboardHome'
import NavigationManagement from './pages/admin/NavigationManagement'
import CategoriesManagement from './pages/admin/CategoriesManagement'
import ArticlesManagement from './pages/admin/ArticlesManagement'
import SettingsManagement from './pages/admin/SettingsManagement'
import MediaLibrary from './pages/admin/MediaLibrary'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          <Route path="/" element={<MainLayout><HomePage /></MainLayout>} />
          <Route path="/categories" element={<MainLayout><CategoriesPage /></MainLayout>} />
          <Route path="/category/:slug" element={<MainLayout><CategoryPage /></MainLayout>} />
          <Route path="/review/:slug" element={<MainLayout><ReviewPage /></MainLayout>} />
          <Route path="/admin72" element={<AdminLogin />} />
          <Route path="/admin72/dashboard" element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }>
            <Route index element={<DashboardHome />} />
            <Route path="navigation" element={<NavigationManagement />} />
            <Route path="categories" element={<CategoriesManagement />} />
            <Route path="articles" element={<ArticlesManagement />} />
            <Route path="settings" element={<SettingsManagement />} />
            <Route path="media" element={<MediaLibrary />} />
          </Route>
        </Routes>
      </Router>
    </AuthProvider>
  )
}

export default App
