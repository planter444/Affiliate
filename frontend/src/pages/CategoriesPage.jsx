import React from 'react'
import { Link } from 'react-router-dom'

const CategoriesPage = () => {
  const categories = [
    { id: 1, name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop', slug: 'electronics' },
    { id: 2, name: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop', slug: 'home-kitchen' },
    { id: 3, name: 'Computers & Accessories', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop', slug: 'computers-accessories' },
    { id: 4, name: 'Health & Personal Care', image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&h=300&fit=crop', slug: 'health-personal-care' },
    { id: 5, name: 'Office Products', image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=400&h=300&fit=crop', slug: 'office-products' },
    { id: 6, name: 'Outdoor & Sports', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop', slug: 'outdoor-sports' },
    { id: 7, name: 'Books', image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=300&fit=crop', slug: 'books' },
    { id: 8, name: 'Toys & Games', image: 'https://images.unsplash.com/photo-1558060370-d644479cb6f7?w=400&h=300&fit=crop', slug: 'toys-games' },
    { id: 9, name: 'Beauty & Health', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400&h=300&fit=crop', slug: 'beauty-health' },
    { id: 10, name: 'Automotive', image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=400&h=300&fit=crop', slug: 'automotive' },
    { id: 11, name: 'Pet Supplies', image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=300&fit=crop', slug: 'pet-supplies' },
    { id: 12, name: 'Baby Products', image: 'https://images.unsplash.com/photo-1519689680058-324335c77eba?w=400&h=300&fit=crop', slug: 'baby-products' },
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
      <section className="bg-navy-900 text-white py-12">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-4">Browse by Category</h1>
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

      {/* Categories Grid - 2 columns on mobile */}
      <section className="py-10 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.slug}`}
                className="group"
              >
                <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="h-40 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4 text-center">
                    <h3 className="font-semibold text-navy-900 group-hover:text-orange-500 transition-colors">
                      {category.name}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Popular Recommendations */}
      <section className="py-10 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-2xl font-bold text-navy-900 mb-6">Popular Recommendations</h2>
          <div className="grid md:grid-cols-3 gap-6">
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
