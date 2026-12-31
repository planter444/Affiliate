import React from 'react'
import { ShoppingCart, Facebook, Twitter, Instagram, Youtube } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-custom py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Column 1: Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <ShoppingCart className="w-8 h-8 text-orange-500" />
              <span className="text-xl font-bold">EvitReviews</span>
            </div>
            <p className="text-gray-300 text-sm mb-4">
              Smart Choices. Better Products. Everyday.
            </p>
            <p className="text-gray-400 text-sm">
              Your trusted source for honest product reviews and recommendations.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-gray-300 hover:text-orange-500 transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-gray-300 hover:text-orange-500 transition-colors text-sm">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-gray-300 hover:text-orange-500 transition-colors text-sm">
                  Reviews
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-gray-300 hover:text-orange-500 transition-colors text-sm">
                  Best Lists
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-gray-300 hover:text-orange-500 transition-colors text-sm">
                  Comparisons
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Information */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Information</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/categories" className="text-gray-300 hover:text-orange-500 transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-gray-300 hover:text-orange-500 transition-colors text-sm">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-gray-300 hover:text-orange-500 transition-colors text-sm">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-gray-300 hover:text-orange-500 transition-colors text-sm">
                  Affiliate Disclosure
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Follow Us */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-orange-500 transition-colors">
                <Facebook className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-orange-500 transition-colors">
                <Twitter className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-orange-500 transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
              <a href="#" className="text-gray-300 hover:text-orange-500 transition-colors">
                <Youtube className="w-6 h-6" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400 text-sm">
          <p>&copy; 2026 EvitReviews. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
