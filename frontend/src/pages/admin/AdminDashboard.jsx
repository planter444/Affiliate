import React from 'react'
import { Routes, Route, Link, Outlet } from 'react-router-dom'
import { LayoutDashboard, Settings, Navigation, Home, FolderOpen, FileText, Package, Link as LinkIcon, Mail, Layout, Search, Image, User, LogOut } from 'lucide-react'

const AdminDashboard = () => {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-navy-900 text-white min-h-screen">
          <div className="p-6">
            <h1 className="text-xl font-bold mb-8">EvitReviews Admin</h1>
            <nav className="space-y-2">
              <Link to="/admin72" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors">
                <LayoutDashboard className="w-5 h-5" />
                <span>Dashboard</span>
              </Link>
              <Link to="/admin72/settings" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors">
                <Settings className="w-5 h-5" />
                <span>Website Settings</span>
              </Link>
              <Link to="/admin72/navigation" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors">
                <Navigation className="w-5 h-5" />
                <span>Header & Navigation</span>
              </Link>
              <Link to="/admin72/homepage" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors">
                <Home className="w-5 h-5" />
                <span>Homepage Management</span>
              </Link>
              <Link to="/admin72/categories" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors">
                <FolderOpen className="w-5 h-5" />
                <span>Categories</span>
              </Link>
              <Link to="/admin72/articles" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors">
                <FileText className="w-5 h-5" />
                <span>Articles & Reviews</span>
              </Link>
              <Link to="/admin72/products" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors">
                <Package className="w-5 h-5" />
                <span>Product Management</span>
              </Link>
              <Link to="/admin72/affiliate" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors">
                <LinkIcon className="w-5 h-5" />
                <span>Affiliate Links</span>
              </Link>
              <Link to="/admin72/newsletter" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors">
                <Mail className="w-5 h-5" />
                <span>Newsletter</span>
              </Link>
              <Link to="/admin72/footer" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors">
                <Layout className="w-5 h-5" />
                <span>Footer Management</span>
              </Link>
              <Link to="/admin72/seo" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors">
                <Search className="w-5 h-5" />
                <span>SEO Settings</span>
              </Link>
              <Link to="/admin72/media" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors">
                <Image className="w-5 h-5" />
                <span>Media Library</span>
              </Link>
              <Link to="/admin72/account" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors">
                <User className="w-5 h-5" />
                <span>Admin Account</span>
              </Link>
              <Link to="/" className="flex items-center space-x-3 px-4 py-2 rounded-lg hover:bg-navy-800 transition-colors mt-4">
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </Link>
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
