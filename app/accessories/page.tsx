"use client"

import React from 'react'
import Header from "../components/Header"
import Footer from "../components/Footer"
import { motion } from "framer-motion"
import { accessoryCategories, bikeStyles } from "../data/bikeData"

export default function AccessoryCollectionPage() {
  // Starting with the first bike style color by default
  const accentColor = bikeStyles[0].color;

  return (
    <div className="min-h-dvh flex flex-col bg-white">
      <Header />

      <main className="flex-1 py-10 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Page header */}
          <div className="mb-10 text-center sm:mb-12">
            <motion.h1
              className="mb-3 text-3xl font-light leading-tight text-gray-800 sm:text-4xl"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Accessory <span style={{ color: accentColor }}>Collection</span>
            </motion.h1>
            <motion.p
              className="mx-auto max-w-2xl text-sm leading-6 text-gray-600 sm:text-base"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              Start with fit, compatibility, and the kind of riding you do.
              We group accessories by safety, bike setup, and comfort so the shortlist stays useful.
            </motion.p>
          </div>

          {/* Accessories grid */}
          <motion.div
            className="mb-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8"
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
                className="flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-gray-50 shadow-sm"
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
                <div className="flex flex-1 flex-col p-5 sm:p-6">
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
                  <p className="mb-4 text-sm leading-6 text-gray-600">{category.description}</p>
                  <div className="mt-auto pt-2">
                    <a
                      href={`mailto:contact@pedalhub.com?subject=${encodeURIComponent(`${category.name} availability`)}`}
                      className="inline-flex min-h-10 items-center rounded-full border px-4 py-2 text-xs font-medium transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                      style={{
                        borderColor: `${category.color}40`,
                        color: category.color
                      }}
                    >
                      Ask about {category.name}
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Call to action */}
          <motion.div
            className="mb-12 rounded-2xl bg-gray-50 p-6 text-center sm:p-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
          >
            <h2 className="text-2xl text-gray-800 font-light mb-3">Build a practical setup for your ride</h2>
            <p className="text-gray-600 text-sm mb-5 max-w-2xl mx-auto">
              Tell us your bike, route, and priorities. We will confirm compatibility, current availability, and the total before you buy.
            </p>
            <a
              href="mailto:contact@pedalhub.com?subject=Accessory%20recommendation"
              className="inline-flex min-h-11 items-center rounded-full bg-amber-600 px-6 py-2 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              Ask about accessories
            </a>
          </motion.div>
        </div>
      </main>

      <Footer />
    </div>
  )
}
