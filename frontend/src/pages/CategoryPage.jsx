import React from 'react'
import { Link, useParams } from 'react-router-dom'

const CategoryPage = () => {
  const { slug } = useParams()

  const articles = [
    {
      id: 1,
      type: 'Review',
      title: 'Sony WH-1000XM5 Review: Still the Best Noise-Cancelling Headphones',
      image: '🎧',
      readTime: '10 min read',
      slug: 'sony-wh-1000xm5-review'
    },
    {
      id: 2,
      type: 'Best List',
      title: 'Best 5 Headphones for Work and Everyday Use',
      image: '🎧',
      readTime: '8 min read',
      slug: 'best-5-headphones-work'
    },
    {
      id: 3,
      type: 'Comparison',
      title: 'Sony vs Bose: Which Noise-Cancelling Headphones Are Better?',
      image: '🎧',
      readTime: '12 min read',
      slug: 'sony-vs-bose-headphones'
    },
  ]

  const categoryNames = {
    'electronics': 'Electronics',
    'home-kitchen': 'Home & Kitchen',
    'computers-accessories': 'Computers & Accessories',
    'health-personal-care': 'Health & Personal Care',
    'office-products': 'Office Products',
    'outdoor-sports': 'Outdoor & Sports',
  }

  const categoryName = categoryNames[slug] || 'Category'

  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-gray-50 py-4">
        <div className="container-custom">
          <nav className="text-sm text-gray-600">
            <Link to="/" className="hover:text-orange-500">Home</Link>
            <span className="mx-2">/</span>
            <Link to="/categories" className="hover:text-orange-500">Categories</Link>
            <span className="mx-2">/</span>
            <span className="text-gray-900">{categoryName}</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <section className="bg-navy-900 text-white py-12">
        <div className="container-custom">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">{categoryName}</h1>
          <p className="text-lg text-gray-300">
            Discover the best products and reviews in {categoryName.toLowerCase()}.
          </p>
        </div>
      </section>

      {/* Articles Grid - 2 columns on mobile */}
      <section className="py-10 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-3 md:grid-cols-2 lg:grid-cols-3 gap-2 md:gap-6">
            {articles.map((article) => (
              <Link
                key={article.id}
                to={`/review/${article.slug}`}
                className="group"
              >
                <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="bg-gray-100 h-48 flex items-center justify-center text-6xl">
                    {article.image}
                  </div>
                  <div className="p-6">
                    <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                      {article.type}
                    </span>
                    <h3 className="text-lg font-bold text-navy-900 mb-2 group-hover:text-orange-500 transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <span className="text-sm text-gray-500">{article.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

export default CategoryPage
