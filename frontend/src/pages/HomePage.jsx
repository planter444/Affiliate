import React, { useState, useEffect, useRef } from 'react'
import { Search, Check, Star, Heart, Shield, Mail, ShieldCheck, Zap, Tag, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import Helmet from '../components/Helmet'

const HomePage = () => {
  const [searchQuery, setSearchQuery] = useState('')
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [suggestions, setSuggestions] = useState([])
  const searchInputRef = useRef(null)

  const pageTitle = 'EvitReviews - Smart Choices. Better Products. Everyday.'
  const pageDescription = 'Honest reviews, curated lists, and simple comparisons to help you make smarter buying decisions on Amazon.'

  // Sample search data - this would come from the API in production
  const searchData = [
    { type: 'category', name: 'Electronics', slug: 'electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop' },
    { type: 'category', name: 'Home & Kitchen', slug: 'home-kitchen', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=100&h=100&fit=crop' },
    { type: 'category', name: 'Computers & Accessories', slug: 'computers-accessories', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=100&h=100&fit=crop' },
    { type: 'category', name: 'Health & Personal Care', slug: 'health-personal-care', image: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=100&h=100&fit=crop' },
    { type: 'category', name: 'Office Products', slug: 'office-products', image: 'https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?w=100&h=100&fit=crop' },
    { type: 'category', name: 'Outdoor & Sports', slug: 'outdoor-sports', image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=100&h=100&fit=crop' },
    { type: 'article', name: 'Sony WH-1000XM5 Review', slug: 'sony-wh-1000xm5-review', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop' },
    { type: 'article', name: 'Best 5 Headphones for Work', slug: 'best-5-headphones-work', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=100&h=100&fit=crop' },
    { type: 'article', name: 'Logitech MX Master 3S Review', slug: 'logitech-mx-master-3s-review', image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=100&h=100&fit=crop' },
    { type: 'article', name: 'Amazon Echo (5th Gen) Review', slug: 'amazon-echo-5th-gen-review', image: 'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=100&h=100&fit=crop' },
    { type: 'article', name: 'Best 10 Air Fryers', slug: 'best-10-air-fryers', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=100&h=100&fit=crop' },
    { type: 'article', name: 'Apple Watch vs Samsung Galaxy Watch', slug: 'apple-watch-vs-samsung', image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=100&h=100&fit=crop' },
  ]

  useEffect(() => {
    if (searchQuery.length > 0) {
      const filtered = searchData.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase())
      )
      setSuggestions(filtered)
      setShowSuggestions(true)
    } else {
      setSuggestions([])
      setShowSuggestions(false)
    }
  }, [searchQuery])

  const handleSearch = (e) => {
    e.preventDefault()
    console.log('Searching for:', searchQuery)
    // In production, this would navigate to a search results page
  }

  const handleSuggestionClick = (suggestion) => {
    const link = suggestion.type === 'category'
      ? `/category/${suggestion.slug}`
      : `/review/${suggestion.slug}`
    window.location.href = link
    setSearchQuery('')
    setShowSuggestions(false)
  }

  const handleClearSearch = () => {
    setSearchQuery('')
    setShowSuggestions(false)
    if (searchInputRef.current) {
      searchInputRef.current.focus()
    }
  }

  const categories = [
    { id: 1, name: 'Electronics', image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=300&h=200&fit=crop' },
    { id: 2, name: 'Home & Kitchen', image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop' },
    { id: 3, name: 'Computers & Accessories', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=300&h=200&fit=crop' },
    { id: 4, name: 'Health & Personal Care', image: 'https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?w=300&h=200&fit=crop' },
    { id: 5, name: 'Office Products', image: 'https://images.unsplash.com/photo-1599839575945-a9e5af0c3fa5?w=300&h=200&fit=crop' },
    { id: 6, name: 'Outdoor & Sports', image: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=300&h=200&fit=crop' },
  ]

  const featuredArticles = [
    {
      id: 1,
      badge: 'Best 5',
      badgeColor: 'bg-blue-500',
      title: 'Best 5 Headphones for Work and Everyday Use',
      description: 'Comfortable, great sound, and excellent value for money.',
      type: 'Review Guide',
      readTime: '8 min read',
      image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=250&fit=crop'
    },
    {
      id: 2,
      badge: 'Comparison',
      badgeColor: 'bg-purple-500',
      title: 'Apple Watch vs Samsung Galaxy Watch: Which One Should You Buy?',
      description: 'A side-by-side comparison to help you choose the right smartwatch.',
      type: 'Comparison',
      readTime: '10 min read',
      image: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=250&fit=crop'
    },
    {
      id: 3,
      badge: 'Best 10',
      badgeColor: 'bg-orange-500',
      title: 'Best 10 Air Fryers for Healthy Cooking in 2026',
      description: 'Top-rated air fryers for small, medium, and large families.',
      type: 'Best Picks',
      readTime: '12 min read',
      image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&h=250&fit=crop'
    },
  ]

  const latestReviews = [
    {
      id: 1,
      title: 'Lenovo IdeaPad 5 Review: A Great Everyday Laptop?',
      image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=180&h=150&fit=crop',
      readTime: '7 min read',
      slug: 'lenovo-idepad-5-review'
    },
    {
      id: 2,
      title: 'Logitech MX Master 3S Review: Still Worth It?',
      image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=180&h=150&fit=crop',
      readTime: '6 min read',
      slug: 'logitech-mx-master-3s-review'
    },
    {
      id: 3,
      title: 'Amazon Echo (5th Gen) Review: Smarter and More Useful',
      image: 'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=180&h=150&fit=crop',
      readTime: '8 min read',
      slug: 'amazon-echo-5th-gen-review'
    },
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

      {/* Hero Section - Compact on mobile, fixed height on desktop */}
      <section className="bg-navy-900 text-white py-3 md:py-0 md:h-[300px]">
        <div className="container-custom">
          <div className="grid md:grid-cols-2 gap-3 md:gap-8 items-center">
            {/* Left Column */}
            <div className="flex flex-col justify-center">
              <h1 className="text-base md:text-3xl lg:text-4xl font-bold mb-1.5 md:mb-3 leading-tight">
                Find the Best Products on <span className="text-orange-500">Amazon</span>
              </h1>
              <p className="text-gray-300 text-[10px] md:text-sm md:text-base mb-2 md:mb-4 max-w-lg">
                Honest reviews, curated lists, and simple comparisons to help you make smarter buying decisions.
              </p>

              {/* Search Bar - Single horizontal container with autocomplete */}
              <div className="relative mb-2 md:mb-4">
                <form onSubmit={handleSearch}>
                  <div className="flex items-center bg-white rounded-lg overflow-hidden">
                    <div className="relative flex-1">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 md:w-4 md:h-4 text-gray-400" />
                      <input
                        ref={searchInputRef}
                        type="text"
                        placeholder="Search for product reviews, comparisons, or lists..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        onFocus={() => searchQuery.length > 0 && setShowSuggestions(true)}
                        className="w-full pl-9 md:pl-10 pr-8 md:pr-4 py-2 md:py-2.5 text-gray-900 text-xs md:text-sm focus:outline-none"
                      />
                      {searchQuery && (
                        <button
                          type="button"
                          onClick={handleClearSearch}
                          className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                        >
                          <X className="w-3.5 h-3.5 md:w-4 md:h-4" />
                        </button>
                      )}
                    </div>
                    <button
                      type="submit"
                      className="bg-orange-500 hover:bg-orange-600 text-white px-3 md:px-5 py-2 md:py-2.5 font-semibold transition-colors text-xs md:text-sm whitespace-nowrap"
                    >
                      Search
                    </button>
                  </div>
                </form>

                {/* Search Suggestions Dropdown */}
                {showSuggestions && suggestions.length > 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 z-50 max-h-80 overflow-y-auto">
                    {suggestions.map((suggestion, index) => (
                      <button
                        key={index}
                        onClick={() => handleSuggestionClick(suggestion)}
                        className="w-full text-left px-4 py-3 hover:bg-gray-50 transition-colors flex items-center gap-3 border-b border-gray-100 last:border-0"
                      >
                        {suggestion.image && (
                          <img
                            src={suggestion.image}
                            alt={suggestion.name}
                            className="w-10 h-10 md:w-12 md:h-12 object-cover rounded-lg flex-shrink-0"
                          />
                        )}
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-semibold text-orange-500 uppercase mb-0.5">
                            {suggestion.type}
                          </div>
                          <div className="text-sm font-medium text-navy-900 truncate">
                            {suggestion.name}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}

                {showSuggestions && suggestions.length === 0 && (
                  <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-lg shadow-xl border border-gray-200 p-4 z-50">
                    <p className="text-sm text-gray-500 text-center">No results found for "{searchQuery}"</p>
                  </div>
                )}
              </div>

              {/* Trust Statements - Icon left, text right, two lines */}
              <div className="grid grid-cols-3 gap-1 md:gap-4 text-[9px] md:text-xs md:text-sm">
                <div className="flex items-center space-x-1 md:space-x-2">
                  <div className="w-5 h-5 md:w-6 md:h-6 rounded-full border-2 border-orange-500 flex items-center justify-center flex-shrink-0">
                    <ShieldCheck className="w-2.5 h-2.5 md:w-3 md:h-3 text-orange-500" />
                  </div>
                  <span className="text-gray-300 text-left leading-tight">Honest & Unbiased Reviews</span>
                </div>
                <div className="flex items-center space-x-1 md:space-x-2">
                  <div className="w-5 h-5 md:w-6 md:h-6 rounded-full border-2 border-orange-500 flex items-center justify-center flex-shrink-0">
                    <Zap className="w-2.5 h-2.5 md:w-3 md:h-3 text-orange-500" />
                  </div>
                  <span className="text-gray-300 text-left leading-tight">Top Product Recommendations</span>
                </div>
                <div className="flex items-center space-x-1 md:space-x-2">
                  <div className="w-5 h-5 md:w-6 md:h-6 rounded-full border-2 border-orange-500 flex items-center justify-center flex-shrink-0">
                    <Tag className="w-2.5 h-2.5 md:w-3 md:h-3 text-orange-500" />
                  </div>
                  <span className="text-gray-300 text-left leading-tight">Amazon Affiliate Picks</span>
                </div>
              </div>
            </div>

            {/* Right Column - Product Image (Desktop: right side, Mobile: below trust) */}
            <div className="md:flex items-center justify-center h-full pt-2 md:pt-4">
              <img
                src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?w=600&h=400&fit=crop"
                alt="Products"
                className="w-full h-[120px] md:h-[240px] object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Shop by Category - 3 columns on mobile, 6 on desktop */}
      <section className="py-6 md:py-8 md:py-10 bg-white">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-3 md:mb-4 md:mb-6 gap-2">
            <h2 className="text-lg md:text-xl md:text-2xl font-bold text-navy-900">Shop by Category</h2>
            <Link to="/categories" className="text-orange-500 hover:text-orange-600 font-semibold text-xs md:text-sm">
              View All Categories →
            </Link>
          </div>

          <div className="grid grid-cols-3 md:grid-cols-3 lg:grid-cols-6 gap-2 md:gap-3 md:gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="group"
              >
                <div className="bg-white border border-gray-200 rounded-lg overflow-hidden hover:shadow-md transition-shadow">
                  <div className="h-20 md:h-24 md:h-28 overflow-hidden">
                    <img
                      src={category.image}
                      alt={category.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-1.5 md:p-2 md:p-3 text-center">
                    <h3 className="font-bold text-navy-900 group-hover:text-orange-500 transition-colors text-[10px] md:text-xs md:text-sm leading-tight">
                      {category.name}
                    </h3>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Recommendations - Stacked on mobile */}
      <section className="py-8 md:py-10 bg-white">
        <div className="container-custom">
          <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-2">Featured Recommendations</h2>
          <p className="text-gray-600 text-sm mb-4 md:mb-6">
            Our top picks, best lists, and comparisons to help you choose with confidence.
          </p>

          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {featuredArticles.map((article) => (
              <Link
                key={article.id}
                to={`/review/${article.id}`}
                className="group"
              >
                <div className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                  <div className="relative h-36 md:h-44 overflow-hidden">
                    <img
                      src={article.image}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className={`absolute top-2 md:top-3 left-2 md:left-3 ${article.badgeColor} text-white text-[10px] md:text-xs font-semibold px-2 py-1 rounded`}>
                      {article.badge}
                    </span>
                  </div>
                  <div className="p-3 md:p-4">
                    <h3 className="text-sm md:text-base font-bold text-navy-900 mb-2 group-hover:text-orange-500 transition-colors line-clamp-2">
                      {article.title}
                    </h3>
                    <p className="text-gray-600 text-xs mb-3 line-clamp-2">{article.description}</p>
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>{article.type}</span>
                      <span>{article.readTime}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Reviews - Stacked on mobile with dividers */}
      <section className="py-8 md:py-10 bg-white">
        <div className="container-custom">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-4 md:mb-6 gap-2">
            <h2 className="text-xl md:text-2xl font-bold text-navy-900">Latest Reviews</h2>
            <Link to="/categories" className="text-orange-500 hover:text-orange-600 font-semibold text-sm">
              View All Reviews →
            </Link>
          </div>

          <div className="flex flex-col md:grid md:grid-cols-3 gap-4 md:gap-6 divide-y md:divide-y-0 md:divide-x divide-gray-200">
            {latestReviews.map((review, index) => (
              <Link
                key={review.id}
                to={`/review/${review.slug}`}
                className="group flex gap-4 items-center py-4 md:py-2"
              >
                <div className="w-[120px] h-[100px] md:w-[160px] md:h-[140px] flex-shrink-0">
                  <img
                    src={review.image}
                    alt={review.title}
                    className="w-full h-full object-contain rounded-lg"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-sm font-bold text-navy-900 mb-1 group-hover:text-orange-500 transition-colors line-clamp-2">
                    {review.title}
                  </h3>
                  <span className="text-xs text-gray-500">{review.readTime}</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Value Proposition - Stacked on mobile */}
      <section className="py-6 md:py-8 bg-gray-50">
        <div className="container-custom">
          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-orange-500 flex items-center justify-center flex-shrink-0">
                <Star className="w-4 h-4 md:w-5 md:h-5 text-orange-500" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-navy-900 mb-1">Curated Recommendations</h3>
                <p className="text-xs text-gray-600">Save time with our handpicked picks.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-orange-500 flex items-center justify-center flex-shrink-0">
                <Heart className="w-4 h-4 md:w-5 md:h-5 text-orange-500" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-navy-900 mb-1">Honest & Practical Reviews</h3>
                <p className="text-xs text-gray-600">Clear pros, cons, and real-world use.</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 md:w-10 md:h-10 rounded-full border-2 border-orange-500 flex items-center justify-center flex-shrink-0">
                <Shield className="w-4 h-4 md:w-5 md:h-5 text-orange-500" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-navy-900 mb-1">Better Buying Decisions</h3>
                <p className="text-xs text-gray-600">Compare, shortlist, and buy with confidence.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter - Separate Rounded Banner */}
      <section className="py-8 md:py-10 bg-white">
        <div className="container-custom">
          <div className="bg-navy-900 rounded-2xl px-6 py-6 md:px-8 md:py-8 md:py-10">
            <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6">
              <div className="flex items-center gap-3 md:gap-4 w-full md:w-auto">
                <Mail className="w-8 h-8 md:w-10 md:h-10 text-orange-500 flex-shrink-0" />
                <div className="text-white text-center md:text-left">
                  <h2 className="text-lg md:text-xl font-bold mb-1">Get the Best Amazon Picks in Your Inbox</h2>
                  <p className="text-gray-300 text-xs md:text-sm">
                    Subscribe for new reviews, top deals, and buying guides.
                  </p>
                </div>
              </div>
              <form className="w-full md:w-auto">
                <div className="flex flex-col sm:flex-row gap-2">
                  <input
                    type="email"
                    placeholder="Enter your email address"
                    className="flex-1 md:w-80 px-4 py-2.5 rounded-lg text-gray-900 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
                  />
                  <button
                    type="submit"
                    className="bg-orange-500 hover:bg-orange-600 text-white px-6 py-2.5 rounded-lg font-semibold transition-colors text-sm whitespace-nowrap"
                  >
                    Subscribe
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
