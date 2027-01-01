import React, { useState } from 'react'
import { ShoppingCart, Search, Menu, X, ChevronDown } from 'lucide-react'
import { Link } from 'react-router-dom'
import SearchModal from './SearchModal'

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [isCategoriesOpen, setIsCategoriesOpen] = useState(false)
  const [isSearchOpen, setIsSearchOpen] = useState(false)

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 h-[60px] md:h-[70px]">
      <div className="container-custom">
        <div className="flex items-center justify-between h-full">
          {/* Logo */}
          <div className="flex items-center space-x-2 md:space-x-3">
            <ShoppingCart className="w-5 h-5 md:w-8 md:h-8 text-orange-500 flex-shrink-0" />
            <div className="flex-shrink-0">
              <Link to="/" className="text-sm md:text-xl font-bold text-navy-900 block leading-tight">Everyday Picks</Link>
              <p className="text-[9px] md:text-xs text-gray-500 leading-tight">Smart Choices. Better Products. Everyday.</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-700 hover:text-orange-500 transition-colors text-sm font-medium">
              Home
            </Link>

            {/* Categories Dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
                className="flex items-center space-x-1 text-gray-700 hover:text-orange-500 transition-colors text-sm font-medium"
              >
                <span>Categories</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {isCategoriesOpen && (
                <div className="absolute top-full left-0 mt-2 w-48 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-50">
                  <Link
                    to="/categories"
                    className="block px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-500 transition-colors text-sm"
                    onClick={() => setIsCategoriesOpen(false)}
                  >
                    Reviews
                  </Link>
                  <Link
                    to="/categories"
                    className="block px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-500 transition-colors text-sm"
                    onClick={() => setIsCategoriesOpen(false)}
                  >
                    Comparisons
                  </Link>
                  <Link
                    to="/categories"
                    className="block px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-500 transition-colors text-sm"
                    onClick={() => setIsCategoriesOpen(false)}
                  >
                    Best Lists
                  </Link>
                </div>
              )}
            </div>

            <Link to="/categories" className="text-gray-700 hover:text-orange-500 transition-colors text-sm font-medium">
              Reviews
            </Link>
            <Link to="/categories" className="text-gray-700 hover:text-orange-500 transition-colors text-sm font-medium">
              Comparisons
            </Link>
            <Link to="/categories" className="text-gray-700 hover:text-orange-500 transition-colors text-sm font-medium">
              Best Lists
            </Link>
            <Link to="/categories" className="text-gray-700 hover:text-orange-500 transition-colors text-sm font-medium">
              About
            </Link>
            <Link to="/categories" className="text-gray-700 hover:text-orange-500 transition-colors text-sm font-medium">
              Contact
            </Link>

            {/* Search Icon */}
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="text-gray-700 hover:text-orange-500 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>
          </div>

          {/* Mobile Navigation */}
          <div className="flex items-center space-x-2 md:hidden">
            {/* Search Icon */}
            <button 
              onClick={() => setIsSearchOpen(true)}
              className="text-gray-700 hover:text-orange-500 transition-colors"
            >
              <Search className="w-5 h-5" />
            </button>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu - Push down instead of overlay */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 transition-all duration-300">
          <div className="px-4 py-4 space-y-3">
            <Link
              to="/"
              className="block text-gray-700 hover:text-orange-500 transition-colors text-sm font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Home
            </Link>

            {/* Mobile Categories */}
            <div>
              <button
                onClick={() => setIsCategoriesOpen(!isCategoriesOpen)}
                className="flex items-center justify-between w-full text-gray-700 hover:text-orange-500 transition-colors text-sm font-medium"
              >
                <span>Categories</span>
                <ChevronDown className="w-4 h-4" />
              </button>

              {isCategoriesOpen && (
                <div className="pl-4 mt-2 space-y-2">
                  <Link
                    to="/categories"
                    className="block text-gray-600 hover:text-orange-500 transition-colors text-sm"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Reviews
                  </Link>
                  <Link
                    to="/categories"
                    className="block text-gray-600 hover:text-orange-500 transition-colors text-sm"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Comparisons
                  </Link>
                  <Link
                    to="/categories"
                    className="block text-gray-600 hover:text-orange-500 transition-colors text-sm"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Best Lists
                  </Link>
                </div>
              )}
            </div>

            <Link
              to="/categories"
              className="block text-gray-700 hover:text-orange-500 transition-colors text-sm font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Reviews
            </Link>
            <Link
              to="/categories"
              className="block text-gray-700 hover:text-orange-500 transition-colors text-sm font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Comparisons
            </Link>
            <Link
              to="/categories"
              className="block text-gray-700 hover:text-orange-500 transition-colors text-sm font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Best Lists
            </Link>
            <Link
              to="/categories"
              className="block text-gray-700 hover:text-orange-500 transition-colors text-sm font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              About
            </Link>
            <Link
              to="/categories"
              className="block text-gray-700 hover:text-orange-500 transition-colors text-sm font-medium"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              Contact
            </Link>

            <button className="flex items-center space-x-2 text-gray-700 hover:text-orange-500 transition-colors text-sm font-medium">
              <Search className="w-5 h-5" />
              <span>Search</span>
            </button>
          </div>
        </div>
      )}

      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
    </nav>
  )
}

export default Navbar
