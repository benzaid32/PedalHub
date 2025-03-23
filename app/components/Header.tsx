"use client"

import { useState } from "react"
import Link from "next/link"
import { motion } from "framer-motion"

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="w-full py-1 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Enhanced Logo with animation */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="relative"
        >
          <Link href="/" className="text-gray-800 hover:text-gray-900 transition-colors text-base md:text-lg font-medium tracking-tight">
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
            className="text-gray-600 hover:text-gray-900 hover:underline transition-colors text-xs font-light"
          >
            Home
          </Link>
          <Link
            href="/bikes"
            className="text-gray-600 hover:text-gray-900 hover:underline transition-colors text-xs font-light"
          >
            Bikes
          </Link>
          <Link
            href="/services"
            className="text-gray-600 hover:text-gray-900 hover:underline transition-colors text-xs font-light"
          >
            Services
          </Link>
          <Link
            href="/faq"
            className="text-gray-600 hover:text-gray-900 hover:underline transition-colors text-xs font-light"
          >
            FAQ
          </Link>
        </nav>
        
        {/* Action Button */}
        <Link 
          href="/buy-rent" 
          className="hidden md:block text-xs bg-transparent border border-amber-600/50 text-amber-600 hover:bg-amber-600/10 px-3 py-1 rounded-full transition-colors"
        >
          Buy / Rent
        </Link>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-gray-600 hover:text-gray-900"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {isMenuOpen ? (
              <path d="M18 6 6 18M6 6l12 12"/>
            ) : (
              <path d="M4 12h16M4 6h16M4 18h16"/>
            )}
          </svg>
        </button>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <motion.div 
          className="md:hidden pt-2 pb-1 px-4"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex flex-col gap-2 border-t border-gray-200 pt-2">
            <Link
              href="/"
              className="text-gray-600 hover:text-gray-900 transition-colors text-xs"
              onClick={() => setIsMenuOpen(false)}
            >
              Home
            </Link>
            <Link
              href="/bikes"
              className="text-gray-600 hover:text-gray-900 transition-colors text-xs"
              onClick={() => setIsMenuOpen(false)}
            >
              Bikes
            </Link>
            <Link
              href="/services"
              className="text-gray-600 hover:text-gray-900 transition-colors text-xs"
              onClick={() => setIsMenuOpen(false)}
            >
              Services
            </Link>
            <Link
              href="/faq"
              className="text-gray-600 hover:text-gray-900 transition-colors text-xs"
              onClick={() => setIsMenuOpen(false)}
            >
              FAQ
            </Link>
            <Link 
              href="/buy-rent" 
              className="text-amber-600 hover:text-amber-700 transition-colors mt-1 text-xs"
              onClick={() => setIsMenuOpen(false)}
            >
              Buy / Rent Now
            </Link>
          </div>
        </motion.div>
      )}
    </header>
  )
} 