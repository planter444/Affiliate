import React from 'react'
import { Routes, Route, Link, Outlet, useNavigate } from 'react-router-dom'
import { LayoutDashboard, Settings, Navigation, FolderOpen, FileText, Image, LogOut } from 'lucide-react'
import { useAuth } from '../../context/AuthContext'
import DashboardHome from './DashboardHome'
import NavigationManagement from './NavigationManagement'
import CategoriesManagement from './CategoriesManagement'
import ArticlesManagement from './ArticlesManagement'
import SettingsManagement from './SettingsManagement'
import MediaLibrary from './MediaLibrary'

const AdminDashboard = () => {
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/admin72')
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-navy-900 text-white min-h-screen">
          <div className="p-6">
            <h1 className="text-xl font-bold mb-8">EvitReviews Admin</h1>
            <nav className="space-y-2">
              <Link to="/admin72/dashboard" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors">
                <LayoutDashboard className="w-5 h-5" />
                <span>Dashboard</span>
              </Link>
              <Link to="/admin72/dashboard/navigation" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors">
                <Navigation className="w-5 h-5" />
                <span>Navigation</span>
              </Link>
              <Link to="/admin72/dashboard/categories" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors">
                <FolderOpen className="w-5 h-5" />
                <span>Categories</span>
              </Link>
              <Link to="/admin72/dashboard/articles" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors">
                <FileText className="w-5 h-5" />
                <span>Articles</span>
              </Link>
              <Link to="/admin72/dashboard/media" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors">
                <Image className="w-5 h-5" />
                <span>Media Library</span>
              </Link>
              <Link to="/admin72/dashboard/settings" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors">
                <Settings className="w-5 h-5" />
                <span>Settings</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors w-full text-left mt-4"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </nav>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default AdminDashboard
