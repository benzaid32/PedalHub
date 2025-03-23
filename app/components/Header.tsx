"use client"

import { useState } from "react"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="w-full py-4 sm:py-3 px-4 sticky top-0 bg-white/95 backdrop-blur-sm z-40 shadow-sm sm:shadow-none mb-4 sm:mb-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Enhanced Logo with animation */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="relative"
        >
          <Link href="/" className="text-gray-800 hover:text-gray-900 transition-colors text-lg md:text-lg font-medium tracking-tight">
            Pedal<span className="text-amber-600 font-bold">Hub</span>
            <motion.span 
              className="absolute -bottom-1 left-0 h-[2px] bg-amber-600" 
              initial={{ width: "0%" }}
              whileHover={{ width: "100%" }}
              transition={{ duration: 0.3 }}
            />
          </Link>
        </motion.div>
        
        {/* Main Navigation - Desktop */}
        <nav className="hidden md:flex items-center gap-8">
          <Link
            href="/"
            className="text-gray-600 hover:text-gray-900 hover:underline transition-colors text-sm font-light py-1"
          >
            Home
          </Link>
          <Link
            href="/bikes"
            className="text-gray-600 hover:text-gray-900 hover:underline transition-colors text-sm font-light py-1"
          >
            Bikes
          </Link>
          <Link
            href="/services"
            className="text-gray-600 hover:text-gray-900 hover:underline transition-colors text-sm font-light py-1"
          >
            Services
          </Link>
          <Link
            href="/faq"
            className="text-gray-600 hover:text-gray-900 hover:underline transition-colors text-sm font-light py-1"
          >
            FAQ
          </Link>
        </nav>
        
        {/* Action Button */}
        <Link 
          href="/buy-rent" 
          className="hidden md:block text-sm bg-transparent border border-amber-600/50 text-amber-600 hover:bg-amber-600/10 px-5 py-1.5 rounded-full transition-colors"
        >
          Buy / Rent
        </Link>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-gray-600 hover:text-gray-900 p-2 touch-manipulation"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {isMenuOpen ? (
              <path d="M18 6 6 18M6 6l12 12"/>
            ) : (
              <path d="M4 12h16M4 6h16M4 18h16"/>
            )}
          </svg>
        </button>
      </div>
      
      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            className="md:hidden px-4 bg-white/95 absolute left-0 right-0 shadow-md"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="flex flex-col border-t border-gray-200 py-3">
              <Link
                href="/"
                className="text-gray-600 hover:text-gray-900 transition-colors text-base py-3 touch-manipulation"
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link
                href="/bikes"
                className="text-gray-600 hover:text-gray-900 transition-colors text-base py-3 touch-manipulation"
                onClick={() => setIsMenuOpen(false)}
              >
                Bikes
              </Link>
              <Link
                href="/services"
                className="text-gray-600 hover:text-gray-900 transition-colors text-base py-3 touch-manipulation"
                onClick={() => setIsMenuOpen(false)}
              >
                Services
              </Link>
              <Link
                href="/faq"
                className="text-gray-600 hover:text-gray-900 transition-colors text-base py-3 touch-manipulation"
                onClick={() => setIsMenuOpen(false)}
              >
                FAQ
              </Link>
              <Link 
                href="/buy-rent" 
                className="text-amber-600 hover:text-amber-700 transition-colors mt-2 text-base bg-amber-50 py-3 px-3 text-center rounded-md touch-manipulation"
                onClick={() => setIsMenuOpen(false)}
              >
                Buy / Rent Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
} 