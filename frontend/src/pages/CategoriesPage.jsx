import React from 'react'
import { Link } from 'react-router-dom'

const CategoriesPage = () => {
  const categories = [
    { id: 1, name: 'Electronics', image: '🎧', slug: 'electronics' },
    { id: 2, name: 'Home & Kitchen', image: '🏠', slug: 'home-kitchen' },
    { id: 3, name: 'Computers & Accessories', image: '💻', slug: 'computers-accessories' },
    { id: 4, name: 'Health & Personal Care', image: '💊', slug: 'health-personal-care' },
    { id: 5, name: 'Office Products', image: '📁', slug: 'office-products' },
    { id: 6, name: 'Outdoor & Sports', image: '⚽', slug: 'outdoor-sports' },
    { id: 7, name: 'Books', image: '📚', slug: 'books' },
    { id: 8, name: 'Toys & Games', image: '🎮', slug: 'toys-games' },
    { id: 9, name: 'Beauty & Health', image: '💄', slug: 'beauty-health' },
    { id: 10, name: 'Automotive', image: '🚗', slug: 'automotive' },
    { id: 11, name: 'Pet Supplies', image: '🐕', slug: 'pet-supplies' },
    { id: 12, name: 'Baby Products', image: '👶', slug: 'baby-products' },
  ]

  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="container-custom">
          <nav className="text-sm text-gray-600">
            <Link to="/" className="hover:text-orange-500">Home</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">Categories</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-navy-900 text-white py-16">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-4">Browse by Category</h1>
              <p className="text-lg text-gray-300">
                Explore our curated product categories and find the best recommendations for your needs.
              </p>
            </div>
            <div className="hidden md:flex justify-center">
              <div className="text-8xl">📂</div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.slug}`}
                className="group"
              >
                <div className="bg-white border border-gray-200 rounded-xl p-8 hover:shadow-lg transition-shadow text-center">
                  <div className="text-6xl mb-4">{category.image}</div>
                  <h3 className="font-semibold text-navy-900 group-hover:text-orange-500 transition-colors">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Recommendations */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-navy-900 mb-8">Popular Recommendations</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-white rounded-xl p-6 border border-gray-200">
                <div className="bg-gray-100 h-40 rounded-lg mb-4 flex items-center justify-center text-4xl">
                  🎧
                </div>
                <h3 className="font-bold text-navy-900 mb-2">Featured Product {i}</h3>
                <p className="text-gray-600 text-sm">Top-rated product in this category</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default CategoriesPage
