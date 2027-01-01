import React, { useState } from 'react'
import { Search, Check, Star, ShieldCheck, BadgeCheck, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import Helmet from '../components/Helmet'

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('')

  const pageTitle = 'EvitReviews - Smart Choices. Better Products. Everyday.'
  const pageDescription = 'Honest reviews, curated lists, and simple comparisons to help you make smarter buying decisions on Amazon.'

  const categories = [
    { id: 1, name: 'Electronics', image: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400&h=300&fit=crop' },
    { id: 2, name: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=300&fit=crop' },
    { id: 3, name: 'Computers & Accessories', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop' },
    { id: 4, name: 'Health & Personal Care', image: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?w=400&h=300&fit=crop' },
    { id: 5, name: 'Office Products', image: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?w=400&h=300&fit=crop' },
    { id: 6, name: 'Outdoor & Sports', image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=400&h=300&fit=crop' },
  ]

  const featuredArticles = [
    {
      id: 1,
      type: 'Best List',
      title: 'Best 5 Headphones for Work and Everyday Use',
      description: 'Top noise-cancelling headphones perfect for remote work and daily commute.',
      category: 'Electronics',
      readTime: '8 min read',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      type: 'Comparison',
      title: 'Apple Watch vs Samsung Galaxy Watch: Which One Should You Buy?',
      description: 'A detailed comparison of the two most popular smartwatches on the market.',
      category: 'Electronics',
      readTime: '10 min read',
      image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      type: 'Best List',
      title: 'Best 10 Air Fryers for Healthy Cooking',
      description: 'Discover the best air fryers that make healthy cooking easy and delicious.',
      category: 'Home & Kitchen',
      readTime: '12 min read',
      image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=300&fit=crop'
    },
  ]

  const latestReviews = [
    {
      id: 1,
      title: 'Sony WH-1000XM5 Review: Still the Best Noise-Cancelling Headphones in 2026?',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop',
      readTime: '10 min read',
      slug: 'sony-wh-1000xm5-review'
    },
    {
      id: 2,
      title: 'Dyson V15 Detect Review: The Ultimate Cordless Vacuum',
      image: 'https://images.unsplash.com/photo-1558317374-067fb5f30001?w=400&h=300&fit=crop',
      readTime: '8 min read',
      slug: 'dyson-v15-detect-review'
    },
    {
      id: 3,
      title: 'Instant Pot Duo Plus Review: Worth the Hype?',
      image: 'https://images.unsplash.com/photo-1585555660362-7b3c00e36f12?w=400&h=300&fit=crop',
      readTime: '7 min read',
      slug: 'instant-pot-duo-plus-review'
    },
  ]

  const heroProducts = [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop',
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=300&fit=crop',
  ]

  const handleSearch = (e) => {
    e.preventDefault()
    console.log('Searching for:', searchQuery)
  }

  return (
    <div>
      <Helmet
        title={pageTitle}
        description={pageDescription}
        image="https://via.placeholder.com/1200x630"
        url={window.location.href}
      />

      {/* Hero Section - Compact */}
      <section className="bg-gray-50 py-12 md:py-16">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-extrabold text-navy-900 mb-4 leading-tight">
              Find the Best Products on Amazon
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              Honest reviews, curated lists, and simple comparisons to help you make smarter buying decisions.
            </p>

            {/* Search Bar */}
            <form onSubmit={handleSearch} className="mb-6">
              <div className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto">
                <input
                  type="text"
                  placeholder="Search for product reviews, comparisons, or lists..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 px-5 py-3.5 rounded-lg border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                />
                <button
                  type="submit"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3.5 rounded-lg font-semibold transition-colors"
                >
                  Search
                </button>
              </div>
            </form>

            {/* Trust Statements */}
            <div className="flex flex-wrap justify-center gap-6 text-sm text-gray-600">
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-orange-500" />
                <span>Honest & Unbiased Reviews</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-orange-500" />
                <span>Top Product Recommendations</span>
              </div>
              <div className="flex items-center space-x-2">
                <Check className="w-4 h-4 text-orange-500" />
                <span>Amazon Affiliate Picks</span>
              </div>
            </div>
          </div>

          {/* Product Image Strip */}
          <div className="flex justify-center items-end gap-3 mt-10 overflow-hidden">
            {heroProducts.map((img, i) => (
              <div
                key={i}
                className="w-24 h-24 md:w-28 md:h-28 rounded-xl overflow-hidden shadow-md bg-white"
                style={{ transform: `translateY(${i % 2 === 0 ? '0' : '-12px'})` }}
              >
                <img src={img} alt="Product" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-12 bg-white">
        <div className="container-custom">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-navy-900">Shop by Category</h2>
            <Link to="/categories" className="text-orange-500 hover:text-orange-600 font-semibold">
              View All Categories →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="group"
              >
                <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="h-28 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-3 text-center">
                    <h3 className="font-bold text-navy-900 group-hover:text-orange-500 transition-colors text-sm">
                      {category.name}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Recommendations */}
      <section className="py-12 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-navy-900 mb-4">Featured Recommendations</h2>
          <p className="text-gray-600 mb-8">
            Our top picks, best lists, and comparisons to help you choose with confidence.
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {featuredArticles.map((article) => (
              <Link
                key={article.id}
                to={`/review/${article.id}`}
                className="group"
              >
                <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                  <div className="h-48 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                      {article.type}
                    </span>
                    <h3 className="text-lg font-bold text-navy-900 mb-2 group-hover:text-orange-500 transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-3 line-clamp-2">{article.description}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{article.category}</span>
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Reviews */}
      <section className="py-12 bg-white">
        <div className="container-custom">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-navy-900">Latest Reviews</h2>
            <Link to="/categories" className="text-orange-500 hover:text-orange-600 font-semibold">
              View All Reviews →
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {latestReviews.map((review) => (
              <Link
                key={review.id}
                to={`/review/${review.slug}`}
                className="group"
              >
                <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="h-44 overflow-hidden">
                    <img
                      src={review.image}
                      alt={review.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="text-base font-bold text-navy-900 mb-2 group-hover:text-orange-500 transition-colors line-clamp-2">
                      {review.title}
                    </h3>
                    <span className="text-xs text-gray-500">{review.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter - Floating Card */}
      <section className="pb-16 bg-white">
        <div className="container-custom">
          <div className="bg-navy-900 rounded-2xl px-8 py-10 md:py-12 text-center max-w-4xl mx-auto shadow-xl">
            <h2 className="text-3xl font-bold text-white mb-3">Get the Best Amazon Picks in Your Inbox</h2>
            <p className="text-gray-300 mb-8">
              Subscribe for new reviews, top deals, and buying guides.
            </p>

            <form className="max-w-md mx-auto">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 px-5 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <button
                  type="submit"
                  className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-lg font-semibold transition-colors"
                >
                  Subscribe
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
