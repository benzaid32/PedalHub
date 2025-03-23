"use client"

import React from 'react';
import Link from 'next/link';
import { motion } from "framer-motion"

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-2 px-4 border-t border-gray-200">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
        <div className="flex items-center gap-2 mb-2 md:mb-0">
          <Link href="/" className="text-gray-600 hover:text-amber-600 text-xs transition-colors">
            © {currentYear} Pedal<span className="text-amber-600 font-medium">Hub</span>
          </Link>
          <span className="h-1 w-1 rounded-full bg-gray-300"></span>
          <Link href="#" className="text-gray-600 hover:text-amber-600 text-xs transition-colors">
            Privacy
          </Link>
          <span className="h-1 w-1 rounded-full bg-gray-300"></span>
          <Link href="#" className="text-gray-600 hover:text-amber-600 text-xs transition-colors">
            Terms
          </Link>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Twitter/X */}
          <motion.a 
            href="https://x.com/Benzaid_Said_" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-600 hover:text-amber-600 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M4 4l11.733 16h4.267l-11.733 -16z"/>
              <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/>
            </svg>
          </motion.a>
          
          {/* Instagram */}
          <motion.a 
            href="#" 
            className="text-gray-600 hover:text-amber-600 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </motion.a>
          
          {/* LinkedIn */}
          <motion.a 
            href="#" 
            className="text-gray-600 hover:text-amber-600 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </motion.a>
          
          {/* Facebook */}
          <motion.a 
            href="#" 
            className="text-gray-600 hover:text-amber-600 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
            </svg>
          </motion.a>

          {/* YouTube */}
          <motion.a 
            href="#" 
            className="text-gray-600 hover:text-amber-600 transition-colors"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path>
              <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon>
            </svg>
          </motion.a>
        </div>
      </div>
    </footer>
  );
} 