"use client"

import React from 'react'
import Header from "../components/Header"
import Footer from "../components/Footer"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"
import { accessoryCategories, bikeStyles } from "../data/bikeData"

export default function AccessoryCollectionPage() {
  // Starting with the first bike style color by default
  const accentColor = bikeStyles[0].color;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-1 mt-10">
        <div className="max-w-6xl mx-auto px-4">
          {/* Page header */}
          <div className="text-center mb-12">
            <motion.h1 
              className="text-3xl md:text-4xl font-light text-gray-800 mb-3"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Accessory <span style={{ color: accentColor }}>Collection</span>
            </motion.h1>
            <motion.p 
              className="text-gray-600 max-w-2xl mx-auto text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Enhance your cycling experience with our premium selection of bike accessories.
              From essential safety gear to performance parts and comfort add-ons, we've got everything you need.
            </motion.p>
          </div>
          
          {/* Accessories grid */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 }
            }}
            initial="hidden"
            animate="visible"
            transition={{ 
              staggerChildren: 0.2,
              delayChildren: 0.3
            }}
          >
            {accessoryCategories.map((category, index) => (
              <motion.div
                key={index}
                className="bg-gray-50 rounded-lg overflow-hidden shadow-sm border border-gray-100 flex flex-col"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                }}
              >
                <div className="aspect-video relative bg-gray-100 overflow-hidden">
                  <div 
                    className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-white to-gray-100"
                    style={{ 
                      background: `linear-gradient(135deg, white, ${category.color}15)`
                    }}
                  >
                    {index === 0 && (
                      // Safety Gear icon (helmet)
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke={category.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-16 opacity-80">
                        <path d="M12 2a9 9 0 0 1 9 9v1.5A3.5 3.5 0 0 1 17.5 16h-11A3.5 3.5 0 0 1 3 12.5V11a9 9 0 0 1 9-9Z"></path>
                        <path d="M8 16v2"></path>
                        <path d="M16 16v2"></path>
                        <path d="M12 16v5"></path>
                      </svg>
                    )}
                    {index === 1 && (
                      // Performance Parts icon (gear)
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke={category.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-16 opacity-80">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M14.31 8 20.05 17.94"></path>
                        <path d="M9.69 8 3.95 17.94"></path>
                        <path d="M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"></path>
                        <path d="M12 2v2"></path>
                        <path d="M12 22v-2"></path>
                        <path d="m17 20.66-1-1.73"></path>
                        <path d="M11 10.27 7 3.34"></path>
                      </svg>
                    )}
                    {index === 2 && (
                      // Comfort Add-ons icon (glove)
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke={category.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-16 h-16 opacity-80">
                        <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"></path>
                        <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"></path>
                        <path d="M10 10V2a2 2 0 0 0-2 2v0a2 2 0 0 0-2 2v4"></path>
                        <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"></path>
                      </svg>
                    )}
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span 
                      className="flex items-center justify-center" 
                      style={{ color: category.color }}
                    >
                      {index === 0 && (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                          <path d="M12 2a9 9 0 0 1 9 9v1.5A3.5 3.5 0 0 1 17.5 16h-11A3.5 3.5 0 0 1 3 12.5V11a9 9 0 0 1 9-9Z"></path>
                          <path d="M8 16v2"></path>
                          <path d="M16 16v2"></path>
                          <path d="M12 16v5"></path>
                        </svg>
                      )}
                      {index === 1 && (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                          <circle cx="12" cy="12" r="10"></circle>
                          <path d="M14.31 8 20.05 17.94"></path>
                          <path d="M9.69 8 3.95 17.94"></path>
                          <path d="M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"></path>
                          <path d="M12 2v2"></path>
                          <path d="M12 22v-2"></path>
                          <path d="m17 20.66-1-1.73"></path>
                          <path d="M11 10.27 7 3.34"></path>
                        </svg>
                      )}
                      {index === 2 && (
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                          <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"></path>
                          <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"></path>
                          <path d="M10 10V2a2 2 0 0 0-2 2v0a2 2 0 0 0-2 2v4"></path>
                          <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"></path>
                        </svg>
                      )}
                    </span>
                    <h2 className="text-xl text-gray-800 font-light">{category.name}</h2>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{category.description}</p>
                  <div className="mt-auto pt-2">
                    <motion.button
                      className="px-4 py-1.5 rounded-full text-xs font-medium border transition-colors"
                      style={{ 
                        borderColor: `${category.color}40`,
                        color: category.color
                      }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Browse {category.name}
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          {/* Call to action */}
          <motion.div 
            className="bg-gray-50 rounded-lg p-8 text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
          >
            <h2 className="text-2xl text-gray-800 font-light mb-3">Find the perfect accessories for your ride</h2>
            <p className="text-gray-600 text-sm mb-5 max-w-2xl mx-auto">
              Browse our complete collection online or visit our store for expert advice on choosing the right accessories for your cycling style and needs.
            </p>
            <Link href="/buy-rent">
              <motion.button
                className="px-6 py-2 rounded-full text-sm font-medium bg-amber-600 text-white shadow-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Shop Accessories
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
} 