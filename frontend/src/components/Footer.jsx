import React from 'react'
import { ShoppingCart, Share2, Mail, Globe } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-custom py-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <ShoppingCart className="w-7 h-7 text-orange-500" />
              <span className="text-lg font-bold">EvitReviews</span>
            </div>
            <p className="text-gray-400 text-xs">
              Smart Choices. Better Products. Everyday.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-sm font-semibold mb-3 uppercase tracking-wide text-gray-300">Quick Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Home</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Categories</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Reviews</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Best Lists</Link></li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="text-sm font-semibold mb-3 uppercase tracking-wide text-gray-300">Information</h3>
            <ul className="space-y-2">
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">About Us</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Contact Us</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Privacy Policy</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-sm">Affiliate Disclosure</Link></li>
            </ul>
          </div>

          {/* Follow Us */}
          <div>
            <h3 className="text-sm font-semibold mb-3 uppercase tracking-wide text-gray-300">Follow Us</h3>
            <div className="flex space-x-3">
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Share2 className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Mail className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-6 pt-4 text-center text-gray-500 text-xs">
          <p>&copy; 2026 EvitReviews. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
