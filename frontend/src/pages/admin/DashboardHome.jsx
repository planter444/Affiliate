import React from 'react'

const DashboardHome = () => {
  return (
    <div>
      <h1 className="text-3xl font-bold text-navy-900 mb-8">Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-gray-500 text-sm font-medium mb-2">Total Articles</h3>
          <p className="text-3xl font-bold text-navy-900">12</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-gray-500 text-sm font-medium mb-2">Categories</h3>
          <p className="text-3xl font-bold text-navy-900">6</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-gray-500 text-sm font-medium mb-2">Products</h3>
          <p className="text-3xl font-bold text-navy-900">24</p>
        </div>
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <h3 className="text-gray-500 text-sm font-medium mb-2">Newsletter Subscribers</h3>
          <p className="text-3xl font-bold text-navy-900">156</p>
        </div>
      </div>

      <div className="bg-white rounded-xl p-6 shadow-sm">
        <h2 className="text-xl font-bold text-navy-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button className="bg-orange-500 hover:bg-orange-600 text-white px-4 py-3 rounded-lg font-semibold transition-colors">
            Create New Article
          </button>
          <button className="bg-navy-900 hover:bg-navy-800 text-white px-4 py-3 rounded-lg font-semibold transition-colors">
            Add New Category
          </button>
          <button className="bg-gray-200 hover:bg-gray-300 text-navy-900 px-4 py-3 rounded-lg font-semibold transition-colors">
            Upload Media
          </button>
        </div>
      </div>
    </div>
  )
}

export default DashboardHome
