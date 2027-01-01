import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronRight, Check, X, ExternalLink, ChevronDown, ChevronUp } from 'lucide-react'
import Helmet from '../components/Helmet'

const ReviewPage = () => {
  const { slug } = useParams()
  const [openFaq, setOpenFaq] = useState(null)

  const pageTitle = 'Sony WH-1000XM5 Review: Still the Best Noise-Cancelling Headphones in 2026?'
  const pageDescription = 'Comprehensive review of the Sony WH-1000XM5 noise-cancelling headphones. Features, performance, pros and cons, and our verdict.'

  const faqs = [
    {
      id: 1,
      question: 'Is the Sony WH-1000XM5 still worth buying in 2026?',
      answer: 'Yes, the Sony WH-1000XM5 remains one of the best noise-cancelling headphones on the market in 2026. Its industry-leading noise cancellation, excellent sound quality, and comfortable design make it a top choice for most users.'
    },
    {
      id: 2,
      question: 'How long does the battery last?',
      answer: 'The battery lasts up to 30 hours with noise cancellation enabled, and up to 40 hours without noise cancellation. A quick 3-minute charge gives you 3 hours of playback.'
    },
    {
      id: 3,
      question: 'Can I use it for calls and online meetings?',
      answer: 'Yes, the WH-1000XM5 features excellent microphone quality with beamforming technology that clearly picks up your voice while reducing background noise, making it perfect for calls and meetings.'
    },
    {
      id: 4,
      question: 'Does it work well with both Android and iPhone?',
      answer: 'Absolutely. The headphones connect seamlessly via Bluetooth to both Android and iOS devices. You can also use the Sony Headphones Connect app on both platforms for additional features.'
    },
    {
      id: 5,
      question: "What's included in the box?",
      answer: 'The box includes the Sony WH-1000XM5 headphones, a USB-C charging cable, a 3.5mm audio cable, and a carrying case.'
    }
  ]

  const toggleFaq = (id) => {
    setOpenFaq(openFaq === id ? null : id)
  }

  return (
    <div>
      <Helmet
        title={pageTitle}
        description={pageDescription}
        image="https://via.placeholder.com/1200x630"
        url={window.location.href}
      />

      {/* Breadcrumb */}
      <div className="bg-gray-50 py-3 md:py-4">
        <div className="container-custom">
          <nav className="text-xs md:text-sm text-gray-600">
            <Link to="/" className="hover:text-orange-500">Home</Link>
            <ChevronRight className="w-3 h-3 md:w-4 md:h-4 inline mx-1" />
            <Link to="/categories" className="hover:text-orange-500">Electronics</Link>
            <ChevronRight className="w-3 h-3 md:w-4 md:h-4 inline mx-1" />
            <Link to="/category/electronics" className="hover:text-orange-500">Headphones</Link>
            <ChevronRight className="w-3 h-3 md:w-4 md:h-4 inline mx-1" />
            <span className="text-gray-900">Sony WH-1000XM5 Review</span>
          </nav>
        </div>
      </div>

      <div className="container-custom py-6 md:py-8 px-4 md:px-8">
        <div className="grid lg:grid-cols-3 gap-6 md:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 min-w-0">
            {/* Article Header */}
            <div className="mb-6 md:mb-8">
              <h1 className="text-xl md:text-2xl lg:text-3xl font-bold text-navy-900 mb-3 md:mb-4 break-words">
                Sony WH-1000XM5 Review: Still the Best Noise-Cancelling Headphones in 2026?
              </h1>

              {/* Affiliate Disclosure */}
              <div className="bg-orange-50 border border-orange-200 rounded-lg p-3 md:p-4 mb-3 md:mb-4">
                <p className="text-orange-800 text-xs md:text-sm font-medium">
                  As an Amazon Associate I earn from qualifying purchases.
                </p>
              </div>

              <div className="flex flex-wrap items-center space-x-2 text-xs md:text-sm text-gray-600 mb-3 md:mb-4">
                <span>Updated: Dec 20, 2026</span>
                <span>•</span>
                <span>10 min read</span>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full">Headphones</span>
                <span className="bg-gray-100 text-gray-700 text-xs px-3 py-1 rounded-full">Electronics</span>
              </div>
            </div>

            {/* Introduction */}
            <div className="mb-8">
              <p className="text-gray-700 leading-relaxed">
                The Sony WH-1000XM5 has been the gold standard for noise-cancelling headphones since its release. In this comprehensive review, we'll dive deep into its features, performance, and whether it's still the right choice for you in 2026. From sound quality to battery life, we cover everything you need to know.
              </p>
            </div>

            {/* Main Product Section */}
            <div className="bg-white border border-gray-200 rounded-xl p-6 mb-8">
              <div className="grid md:grid-cols-2 gap-6">
                {/* Product Image */}
                <div className="bg-gray-100 rounded-lg h-64 flex items-center justify-center">
                  <div className="text-8xl">🎧</div>
                </div>

                {/* Product Info */}
                <div>
                  <h2 className="text-2xl font-bold text-navy-900 mb-2">Sony WH-1000XM5</h2>
                  <p className="text-gray-600 mb-4">Wireless Noise-Cancelling Headphones</p>

                  <ul className="space-y-2 mb-6">
                    <li className="flex items-start space-x-2">
                      <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Excellent noise cancellation</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Rich and clear sound</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Very comfortable for long use</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Long battery life (up to 30 hours)</span>
                    </li>
                    <li className="flex items-start space-x-2">
                      <Check className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-700">Great for travel, work, and everyday use</span>
                    </li>
                  </ul>

                  <a
                    href="https://amazon.com"
                    target="_blank"
                    rel="sponsored nofollow"
                    className="inline-flex items-center justify-center w-full bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors space-x-2"
                  >
                    <span>Check Price on Amazon</span>
                    <ExternalLink className="w-4 h-4" />
                  </a>
                  <p className="text-center text-sm text-gray-500 mt-2">Opens in a new tab</p>
                </div>
              </div>
            </div>

            {/* Quick Picks Comparison - Cards on mobile, table on desktop */}
            <div className="mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-4 md:mb-6">Quick Picks: How It Compares</h2>

              {/* Mobile: Comparison Cards */}
              <div className="md:hidden space-y-4">
                <div className="bg-white border border-gray-200 rounded-xl p-4">
                  <h3 className="font-bold text-navy-900 mb-3">Sony WH-1000XM5</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Noise Cancellation:</span>
                      <span className="font-medium">Excellent</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Battery Life:</span>
                      <span className="font-medium">30 hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Comfort:</span>
                      <span className="font-medium">Very Good</span>
                    </div>
                    <div className="mt-3">
                      <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full">Best Overall</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-4">
                  <h3 className="font-bold text-navy-900 mb-3">Bose QuietComfort Ultra</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Noise Cancellation:</span>
                      <span className="font-medium">Excellent</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Battery Life:</span>
                      <span className="font-medium">24 hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Comfort:</span>
                      <span className="font-medium">Excellent</span>
                    </div>
                    <div className="mt-3">
                      <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded-full">Great Alternative</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white border border-gray-200 rounded-xl p-4">
                  <h3 className="font-bold text-navy-900 mb-3">Sennheiser Momentum 4</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Noise Cancellation:</span>
                      <span className="font-medium">Good</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Battery Life:</span>
                      <span className="font-medium">60 hours</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Comfort:</span>
                      <span className="font-medium">Good</span>
                    </div>
                    <div className="mt-3">
                      <span className="bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded-full">Longer Battery</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Desktop: Table */}
              <div className="hidden md:block overflow-x-auto">
                <table className="w-full bg-white border border-gray-200 rounded-lg">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-navy-900">Model</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-navy-900">Noise Cancellation</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-navy-900">Battery Life</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-navy-900">Comfort</th>
                      <th className="px-4 py-3 text-left text-sm font-semibold text-navy-900">Our Take</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-t border-gray-200">
                      <td className="px-4 py-3 text-sm font-medium text-navy-900">Sony WH-1000XM5</td>
                      <td className="px-4 py-3 text-sm text-gray-700">Excellent</td>
                      <td className="px-4 py-3 text-sm text-gray-700">30 hours</td>
                      <td className="px-4 py-3 text-sm text-gray-700">Very Good</td>
                      <td className="px-4 py-3">
                        <span className="bg-green-100 text-green-800 text-xs font-semibold px-2 py-1 rounded-full">Best Overall</span>
                      </td>
                    </tr>
                    <tr className="border-t border-gray-200">
                      <td className="px-4 py-3 text-sm font-medium text-navy-900">Bose QuietComfort Ultra</td>
                      <td className="px-4 py-3 text-sm text-gray-700">Excellent</td>
                      <td className="px-4 py-3 text-sm text-gray-700">24 hours</td>
                      <td className="px-4 py-3 text-sm text-gray-700">Excellent</td>
                      <td className="px-4 py-3">
                        <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded-full">Great Alternative</span>
                      </td>
                    </tr>
                    <tr className="border-t border-gray-200">
                      <td className="px-4 py-3 text-sm font-medium text-navy-900">Sennheiser Momentum 4</td>
                      <td className="px-4 py-3 text-sm text-gray-700">Good</td>
                      <td className="px-4 py-3 text-sm text-gray-700">60 hours</td>
                      <td className="px-4 py-3 text-sm text-gray-700">Good</td>
                      <td className="px-4 py-3">
                        <span className="bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded-full">Longer Battery</span>
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* Pros and Cons - Side by side on mobile */}
            <div className="grid grid-cols-2 gap-3 md:gap-6 mb-8">
              {/* Pros */}
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 md:p-6">
                <h3 className="text-base md:text-xl font-bold text-green-800 mb-3 md:mb-4">Pros</h3>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-green-900 text-xs md:text-sm">Industry-leading noise cancellation</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-green-900 text-xs md:text-sm">Great sound quality</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-green-900 text-xs md:text-sm">Lightweight and very comfortable</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-green-900 text-xs md:text-sm">Up to 30 hours of battery life</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-green-600 mt-0.5 flex-shrink-0" />
                    <span className="text-green-900 text-xs md:text-sm">Reliable Bluetooth connection</span>
                  </li>
                </ul>
              </div>

              {/* Cons */}
              <div className="bg-red-50 border border-red-200 rounded-xl p-4 md:p-6">
                <h3 className="text-base md:text-xl font-bold text-red-800 mb-3 md:mb-4">Cons</h3>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2">
                    <X className="w-4 h-4 md:w-5 md:h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <span className="text-red-900 text-xs md:text-sm">A bit pricey</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <X className="w-4 h-4 md:w-5 md:h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <span className="text-red-900 text-xs md:text-sm">No folding design</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <X className="w-4 h-4 md:w-5 md:h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <span className="text-red-900 text-xs md:text-sm">Case is slightly bulky</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <X className="w-4 h-4 md:w-5 md:h-5 text-red-600 mt-0.5 flex-shrink-0" />
                    <span className="text-red-900 text-xs md:text-sm">Not water-resistant</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Who It Is For and Who Should Avoid It - Side by side on mobile */}
            <div className="grid grid-cols-2 gap-3 md:gap-6 mb-8">
              {/* Who It Is For */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 md:p-6">
                <h3 className="text-base md:text-xl font-bold text-blue-800 mb-3 md:mb-4">Who It Is For</h3>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-xs md:text-sm">Frequent travelers</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-xs md:text-sm">Remote workers and professionals</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-xs md:text-sm">Music lovers who want high-quality sound</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <Check className="w-4 h-4 md:w-5 md:h-5 text-blue-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-xs md:text-sm">Anyone who values strong noise cancellation</span>
                  </li>
                </ul>
              </div>

              {/* Who Should Avoid It */}
              <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-4 md:p-6">
                <h3 className="text-base md:text-xl font-bold text-yellow-800 mb-3 md:mb-4">Who Should Avoid It</h3>
                <ul className="space-y-2">
                  <li className="flex items-start space-x-2">
                    <X className="w-4 h-4 md:w-5 md:h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-xs md:text-sm">If you're on a tight budget</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <X className="w-4 h-4 md:w-5 md:h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-xs md:text-sm">If you prefer a more compact, foldable design</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <X className="w-4 h-4 md:w-5 md:h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-700 text-xs md:text-sm">If you need water or sweat resistance for workouts</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* Key Features and Performance */}
            <div className="mb-6 md:mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-3 md:mb-4">Key Features and Performance</h2>
              <div className="bg-gray-100 rounded-lg h-48 md:h-64 mb-3 md:mb-4 flex items-center justify-center">
                <div className="text-6xl md:text-8xl">🎧</div>
              </div>
              <p className="text-gray-700 leading-relaxed text-sm md:text-base">
                The Sony WH-1000XM5 features advanced noise cancellation technology that adapts to your environment. With multiple microphones on each earcup, it effectively blocks out a wide range of frequencies, from low rumbles to high-pitched sounds. The sound profile is well-balanced, with clear highs, rich mids, and punchy bass that doesn't overpower.
              </p>
            </div>

            {/* FAQ */}
            <div className="mb-6 md:mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-4 md:mb-6">Frequently Asked Questions (FAQ)</h2>
              <div className="space-y-3 md:space-y-4">
                {faqs.map((faq) => (
                  <div key={faq.id} className="border border-gray-200 rounded-lg">
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full px-4 md:px-6 py-3 md:py-4 text-left flex items-center justify-between bg-white hover:bg-gray-50 transition-colors"
                    >
                      <span className="font-medium text-navy-900 text-sm md:text-base">{faq.question}</span>
                      {openFaq === faq.id ? (
                        <ChevronUp className="w-4 h-4 md:w-5 md:h-5 text-gray-500 flex-shrink-0" />
                      ) : (
                        <ChevronDown className="w-4 h-4 md:w-5 md:h-5 text-gray-500 flex-shrink-0" />
                      )}
                    </button>
                    {openFaq === faq.id && (
                      <div className="px-4 md:px-6 py-3 md:py-4 bg-gray-50 border-t border-gray-200">
                        <p className="text-gray-700 text-sm md:text-base">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Final Verdict */}
            <div className="bg-navy-50 border border-navy-200 rounded-xl p-4 md:p-6 mb-6 md:mb-8">
              <h2 className="text-xl md:text-2xl font-bold text-navy-900 mb-3 md:mb-4">Final Verdict</h2>
              <p className="text-gray-700 leading-relaxed mb-4 md:mb-6 text-sm md:text-base">
                The Sony WH-1000XM5 remains one of the best noise-cancelling headphones available in 2026. With its exceptional noise cancellation, comfortable design, and excellent sound quality, it's a top choice for anyone looking for premium wireless headphones. While it comes at a premium price, the features and performance justify the investment for most users.
              </p>
              <a
                href="https://amazon.com"
                target="_blank"
                rel="sponsored nofollow"
                className="inline-flex items-center justify-center w-full md:w-auto bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-lg font-semibold transition-colors space-x-2"
              >
                <span>Check Price on Amazon</span>
                <ExternalLink className="w-4 h-4" />
              </a>
              <p className="text-center text-xs md:text-sm text-gray-500 mt-2">Opens in a new tab</p>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="space-y-6">
              {/* About This Review */}
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg font-bold text-navy-900 mb-4">About This Review</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li><span className="font-medium">Updated:</span> Dec 20, 2026</li>
                  <li><span className="font-medium">Read Time:</span> 10 min</li>
                  <li><span className="font-medium">Category:</span> Electronics</li>
                </ul>
              </div>

              {/* Related Reviews */}
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg font-bold text-navy-900 mb-4">Related Reviews</h3>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <Link key={i} to="/review/test" className="block group">
                      <div className="flex space-x-3">
                        <div className="bg-gray-100 w-16 h-16 rounded-lg flex items-center justify-center text-2xl flex-shrink-0">
                          🎧
                        </div>
                        <div>
                          <h4 className="text-sm font-medium text-navy-900 group-hover:text-orange-500 transition-colors line-clamp-2">
                            Related Headphone Review {i}
                          </h4>
                          <span className="text-xs text-gray-500">8 min read</span>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Categories */}
              <div className="bg-white border border-gray-200 rounded-xl p-6">
                <h3 className="text-lg font-bold text-navy-900 mb-4">Categories</h3>
                <ul className="space-y-2">
                  {['Electronics', 'Headphones', 'Audio', 'Wireless'].map((cat) => (
                    <li key={cat}>
                      <Link to="/category/electronics" className="text-gray-600 hover:text-orange-500 transition-colors text-sm">
                        {cat}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Newsletter */}
              <div className="bg-navy-900 text-white rounded-xl p-6">
                <h3 className="text-lg font-bold mb-2">Get the Best Picks</h3>
                <p className="text-gray-300 text-sm mb-4">Subscribe for new reviews and deals.</p>
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full px-4 py-2 rounded-lg text-gray-900 text-sm mb-3"
                />
                <button className="w-full bg-orange-500 hover:bg-orange-600 text-white px-4 py-2 rounded-lg font-semibold text-sm transition-colors">
                  Subscribe
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ReviewPage
