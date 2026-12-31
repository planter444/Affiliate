import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import CategoriesPage from './pages/CategoriesPage'
import CategoryPage from './pages/CategoryPage'
import ReviewPage from './pages/ReviewPage'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import DashboardHome from './pages/admin/DashboardHome'

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout><HomePage /></MainLayout>} />
        <Route path="/categories" element={<MainLayout><CategoriesPage /></MainLayout>} />
        <Route path="/category/:slug" element={<MainLayout><CategoryPage /></MainLayout>} />
        <Route path="/review/:slug" element={<MainLayout><ReviewPage /></MainLayout>} />
        <Route path="/admin72" element={<AdminLogin />} />
        <Route path="/admin72" element={<AdminDashboard />}>
          <Route index element={<DashboardHome />} />
        </Route>
      </Routes>
    </Router>
  )
}

export default App
