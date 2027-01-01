import React, { useState, useEffect, useRef } from 'react'
import { Search, X } from 'lucide-react'
import { Link } from 'react-router-dom'

const SearchModal = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const searchRef = useRef(null)

  // Sample search data - in production, this would come from the API
  const searchData = [
    { type: 'category', name: 'Electronics', slug: 'electronics' },
    { type: 'category', name: 'Home & Kitchen', slug: 'home-kitchen' },
    { type: 'category', name: 'Computers & Accessories', slug: 'computers-accessories' },
    { type: 'category', name: 'Health & Personal Care', slug: 'health-personal-care' },
    { type: 'category', name: 'Office Products', slug: 'office-products' },
    { type: 'category', name: 'Outdoor & Sports', slug: 'outdoor-sports' },
    { type: 'article', name: 'Sony WH-1000XM5 Review', slug: 'sony-wh-1000xm5-review' },
    { type: 'article', name: 'Best 5 Headphones for Work', slug: 'best-5-headphones-work' },
    { type: 'article', name: 'Logitech MX Master 3S Review', slug: 'logitech-mx-master-3s-review' },
    { type: 'article', name: 'Amazon Echo (5th Gen) Review', slug: 'amazon-echo-5th-gen-review' },
    { type: 'article', name: 'Best 10 Air Fryers', slug: 'best-10-air-fryers' },
    { type: 'article', name: 'Apple Watch vs Samsung Galaxy Watch', slug: 'apple-watch-vs-samsung' },
  ]

  useEffect(() => {
    if (isOpen && searchRef.current) {
      searchRef.current.focus()
    }
  }, [isOpen])

  useEffect(() => {
    if (query.length > 0) {
      const filtered = searchData.filter(item =>
        item.name.toLowerCase().includes(query.toLowerCase())
      )
      setSuggestions(filtered)
    } else {
      setSuggestions([])
    }
  }, [query])

  const handleSuggestionClick = (suggestion) => {
    const link = suggestion.type === 'category'
      ? `/category/${suggestion.slug}`
      : `/review/${suggestion.slug}`
    window.location.href = link
    onClose()
    setQuery('')
  }

  const handleClear = () => {
    setQuery('')
    if (searchRef.current) {
      searchRef.current.focus()
    }
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-start justify-center pt-20 px-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-2xl p-4">
        <div className="flex items-center gap-3 mb-4">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            ref={searchRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search categories, reviews, comparisons..."
            className="flex-1 text-gray-900 text-lg focus:outline-none"
            autoFocus
          />
          {query && (
            <button
              onClick={handleClear}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="w-5 h-5" />
            </button>
          )}
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {suggestions.length > 0 && (
          <div className="max-h-96 overflow-y-auto">
            {suggestions.map((suggestion, index) => (
              <button
                key={index}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full text-left px-4 py-3 hover:bg-gray-50 rounded-lg transition-colors flex items-center gap-3"
              >
                <span className="text-xs font-semibold text-orange-500 uppercase">
                  {suggestion.type}
                </span>
                <span className="text-gray-900">{suggestion.name}</span>
              </button>
            ))}
          </div>
        )}

        {query && suggestions.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No results found for "{query}"
          </div>
        )}

        {query.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            Start typing to search categories, reviews, and comparisons
          </div>
        )}
      </div>
    </div>
  )
}

export default SearchModal
