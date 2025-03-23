"use client"

import { motion } from "framer-motion"

export default function ScrollIndicator() {
  return (
    <motion.div 
      className="mt-20 mb-10 relative flex flex-col items-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1, duration: 0.7 }}
    >
      <motion.span 
        className="text-gray-300 text-sm mb-2 tracking-wider"
        animate={{ y: [0, 5, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Scroll Down
      </motion.span>
      <div className="relative">
        <motion.div
          className="absolute inset-0 rounded-full bg-amber-400/30 blur-sm"
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.3, 0.8, 0.3]
          }}
          transition={{ 
            duration: 2, 
            repeat: Infinity,
            repeatType: "loop"
          }}
        />
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ 
            duration: 1.5, 
            repeat: Infinity, 
            repeatType: "loop" 
          }}
          className="relative z-10"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-amber-400">
            <path d="M7 13L12 18L17 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M7 7L12 12L17 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      </div>
      
      {/* Line indicator */}
      <motion.div 
        className="absolute bottom-[-60px] w-0.5 h-12 bg-gradient-to-b from-amber-400 to-transparent"
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 48, opacity: 1 }}
        transition={{ 
          duration: 1,
          delay: 0.5
        }}
      />
    </motion.div>
  )
} 