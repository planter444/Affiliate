import React from 'react'
import { ShoppingCart, ExternalLink, Mail, Share2 } from 'lucide-react'
import { Link } from 'react-router-dom'

const Footer = () => {
  return (
    <footer className="bg-navy-900 text-white">
      <div className="container-custom py-8 md:py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {/* Column 1: Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center space-x-2 mb-3">
              <ShoppingCart className="w-6 h-6 md:w-7 md:h-7 text-orange-500" />
              <span className="text-base md:text-lg font-bold">EvitReviews</span>
            </div>
            <p className="text-gray-300 text-xs md:text-sm mb-2">
              Smart Choices. Better Products. Everyday.
            </p>
            <p className="text-gray-400 text-[10px] md:text-xs leading-relaxed">
              Discover honest product reviews, buying guides, and recommendations for the best products on Amazon.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h3 className="text-xs md:text-sm font-semibold mb-3 md:mb-4 uppercase tracking-wide text-gray-300">Quick Links</h3>
            <ul className="space-y-1 md:space-y-2">
              <li><Link to="/" className="text-gray-400 hover:text-orange-500 transition-colors text-xs md:text-sm">Home</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-xs md:text-sm">Categories</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-xs md:text-sm">Reviews</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-xs md:text-sm">Best Lists</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-xs md:text-sm">Comparisons</Link></li>
            </ul>
          </div>

          {/* Column 3: Information */}
          <div>
            <h3 className="text-xs md:text-sm font-semibold mb-3 md:mb-4 uppercase tracking-wide text-gray-300">Information</h3>
            <ul className="space-y-1 md:space-y-2">
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-xs md:text-sm">About Us</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-xs md:text-sm">Contact Us</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-xs md:text-sm">Privacy Policy</Link></li>
              <li><Link to="/categories" className="text-gray-400 hover:text-orange-500 transition-colors text-xs md:text-sm">Affiliate Disclosure</Link></li>
            </ul>
          </div>

          {/* Column 4: Follow Us */}
          <div>
            <h3 className="text-xs md:text-sm font-semibold mb-3 md:mb-4 uppercase tracking-wide text-gray-300">Follow Us</h3>
            <div className="flex space-x-3 md:space-x-4">
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Share2 className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <Mail className="w-4 h-4 md:w-5 md:h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors">
                <ExternalLink className="w-4 h-4 md:w-5 md:h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-6 md:mt-8 pt-4 md:pt-6 text-center text-gray-500 text-[10px] md:text-xs">
          <p>&copy; 2026 EvitReviews. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
