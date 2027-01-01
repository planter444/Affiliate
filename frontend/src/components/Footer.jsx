import React from 'react'
import { ShoppingCart, Youtube, Facebook, X, Instagram } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-custom py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Column 1: Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <ShoppingCart className="w-7 h-7 text-orange-500" />
              <span className="text-lg font-bold">EvitReviews</span>
            </div>
            <p className="text-gray-300 text-sm mb-2">
              Smart Choices. Better Products. Everyday.
            </p>
            <p className="text-gray-400 text-xs leading-relaxed">
              Discover honest product reviews, buying guides, and recommendations for the best products on Amazon.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-sm font-semibold mb-4 uppercase tracking-wide text-gray-300">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Home</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Categories</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Reviews</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Best Lists</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Comparisons</Link></li>
            </ul>
          </div>

          {/* Column 3: Information */}
          <div>
            <h3 className="text-sm font-semibold mb-4 uppercase tracking-wide text-gray-300">Information</h3>
            <ul className="space-y-2">
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">About Us</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Contact Us</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Privacy Policy</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Affiliate Disclosure</Link></li>
            </ul>
          </div>

          {/* Column 4: Follow Us */}
          <div>
            <h3 className="text-sm font-semibold mb-4 uppercase tracking-wide text-gray-300">Follow Us</h3>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <X className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-500 text-xs">
          <p>&copy; 2026 EvitReviews. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
