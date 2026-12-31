import React, { useState } from 'react'
import { Search, Check, Star, Heart, Shield, Zap } from 'lucide-react'
import { Link } from 'react-router-dom'

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('')

  const categories = [
    { id: 1, name: 'Electronics', image: '🎧' },
    { id: 2, name: 'Home & Kitchen', image: '🏠' },
    { id: 3, name: 'Computers & Accessories', image: '💻' },
    { id: 4, name: 'Health & Personal Care', image: '💊' },
    { id: 5, name: 'Office Products', image: '📁' },
    { id: 6, name: 'Outdoor & Sports', image: '⚽' },
  ]

  const featuredArticles = [
    {
      id: 1,
      type: 'Best List',
      title: 'Best 5 Headphones for Work and Everyday Use',
      description: 'Top noise-cancelling headphones perfect for remote work and daily commute.',
      category: 'Electronics',
      readTime: '8 min read',
      image: '🎧'
    },
    {
      id: 2,
      type: 'Comparison',
      title: 'Apple Watch vs Samsung Galaxy Watch: Which One Should You Buy?',
      description: 'A detailed comparison of the two most popular smartwatches on the market.',
      category: 'Electronics',
      readTime: '10 min read',
      image: '⌚'
    },
    {
      id: 3,
      type: 'Best List',
      title: 'Best 10 Air Fryers for Healthy Cooking',
      description: 'Discover the best air fryers that make healthy cooking easy and delicious.',
      category: 'Home & Kitchen',
      readTime: '12 min read',
      image: '🍳'
    },
  ]

  const latestReviews = [
    {
      id: 1,
      title: 'Sony WH-1000XM5 Review: Still the Best Noise-Cancelling Headphones in 2026?',
      image: '🎧',
      readTime: '10 min read',
      slug: 'sony-wh-1000xm5-review'
    },
    {
      id: 2,
      title: 'Dyson V15 Detect Review: The Ultimate Cordless Vacuum',
      image: '🧹',
      readTime: '8 min read',
      slug: 'dyson-v15-detect-review'
    },
    {
      id: 3,
      title: 'Instant Pot Duo Plus Review: Worth the Hype?',
      image: '🍲',
      readTime: '7 min read',
      slug: 'instant-pot-duo-plus-review'
    },
  ]

  const handleSearch = (e) => {
    e.preventDefault()
    // TODO: Implement search functionality
    console.log('Searching for:', searchQuery)
  }

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-navy-900 text-white py-16 md:py-24">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Side */}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Find the Best Products on Amazon
              </h1>
              <p className="text-lg text-gray-300 mb-8">
                Honest reviews, curated lists, and simple comparisons to help you make smarter buying decisions.
              </p>

              {/* Search Bar */}
              <form onSubmit={handleSearch} className="mb-8">
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    type="text"
                    placeholder="Search for product reviews, comparisons, or lists..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <button
                    type="submit"
                    className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
                  >
                    Search
                  </button>
                </div>
              </form>

              {/* Trust Statements */}
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-orange-500" />
                  <span className="text-gray-300">Honest & Unbiased Reviews</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-orange-500" />
                  <span className="text-gray-300">Top Product Recommendations</span>
                </div>
                <div className="flex items-center space-x-3">
                  <Check className="w-5 h-5 text-orange-500" />
                  <span className="text-gray-300">Amazon Affiliate Picks</span>
                </div>
              </div>
            </div>

            {/* Right Side - Hero Image */}
            <div className="hidden md:block">
              <div className="bg-navy-800 rounded-2xl p-8 h-96 flex items-center justify-center">
                <div className="text-8xl">📦🎧💻⌚</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-navy-900">Shop by Category</h2>
            <Link to="/categories" className="text-orange-500 hover:text-orange-600 font-semibold">
              View All Categories →
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="group"
              >
                <div className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-lg transition-shadow text-center">
                  <div className="text-5xl mb-4">{category.image}</div>
                  <h3 className="font-semibold text-navy-900 group-hover:text-orange-500 transition-colors">
                    {category.name}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Recommendations */}
      <section className="py-16 bg-gray-50">
        <div className="container-custom">
          <h2 className="text-3xl font-bold text-navy-900 mb-4">Featured Recommendations</h2>
          <p className="text-gray-600 mb-8">
            Our top picks, best lists, and comparisons to help you choose with confidence.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredArticles.map((article) => (
              <Link
                key={article.id}
                to={`/review/${article.id}`}
                className="group"
              >
                <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow">
                  <div className="bg-gray-100 h-48 flex items-center justify-center text-6xl">
                    {article.image}
                  </div>
                  <div className="p-6">
                    <span className="inline-block bg-orange-100 text-orange-600 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                      {article.type}
                    </span>
                    <h3 className="text-xl font-bold text-navy-900 mb-2 group-hover:text-orange-500 transition-colors">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">{article.description}</p>
                    <div className="flex items-center justify-between text-sm text-gray-500">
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
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-navy-900">Latest Reviews</h2>
            <Link to="/categories" className="text-orange-500 hover:text-orange-600 font-semibold">
              View All Reviews →
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {latestReviews.map((review) => (
              <Link
                key={review.id}
                to={`/review/${review.slug}`}
                className="group"
              >
                <div className="bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="bg-gray-100 h-48 flex items-center justify-center text-6xl">
                    {review.image}
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-bold text-navy-900 mb-2 group-hover:text-orange-500 transition-colors line-clamp-2">
                      {review.title}
                    </h3>
                    <span className="text-sm text-gray-500">{review.readTime}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-2">Curated Recommendations</h3>
              <p className="text-gray-600">Save time with our handpicked picks.</p>
            </div>

            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Heart className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-2">Honest & Practical Reviews</h3>
              <p className="text-gray-600">Clear pros, cons, and real-world use.</p>
            </div>

            <div className="text-center">
              <div className="bg-orange-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="w-8 h-8 text-orange-500" />
              </div>
              <h3 className="text-xl font-bold text-navy-900 mb-2">Better Buying Decisions</h3>
              <p className="text-gray-600">Compare, shortlist, and buy with confidence.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-navy-900 text-white">
        <div className="container-custom text-center">
          <h2 className="text-3xl font-bold mb-4">Get the Best Amazon Picks in Your Inbox</h2>
          <p className="text-gray-300 mb-8">
            Subscribe for new reviews, top deals, and buying guides.
          </p>

          <form className="max-w-md mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <button
                type="submit"
                className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors"
              >
                Subscribe
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  )
}

export default HomePage
