"use client"

import { useState, useEffect, useMemo } from "react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import EnhancedBikeCarousel from "../components/EnhancedBikeCarousel"
import { motion } from "framer-motion"
import Link from "next/link"
import { bikeStyles } from "../data/bikeData"

export default function BikesPage() {
  const [showFullScreen, setShowFullScreen] = useState(false);
  const [currentBikeIndex, setCurrentBikeIndex] = useState(0);
  const [activeColor, setActiveColor] = useState(bikeStyles[0].color);
  
  // Convert bikeStyles data to the format needed for EnhancedBikeCarousel
  const bikes = useMemo(() => [
    {
      id: "road-cruiser",
      name: "Road Cruiser",
      image: "/images/bike-urban.png",
      price: "Daily rental",
      description: bikeStyles[0].description,
      features: [
        "Paved-road category",
        "Everyday commuting",
        "Upright-use option",
        "Specification on request",
        "Availability confirmed"
      ],
      color: bikeStyles[0].color
    },
    {
      id: "mountain-explorer",
      name: "Mountain Explorer",
      image: "/images/bike-mountain.png",
      price: "Daily rental",
      description: bikeStyles[1].description,
      features: [
        "Trail-oriented category",
        "Rougher terrain",
        "Suspension spec on request",
        "Components confirmed",
        "Availability confirmed"
      ],
      color: bikeStyles[1].color
    },
    {
      id: "racing-pro",
      name: "Racing Pro",
      image: "/images/bike-racing.png",
      price: "Daily rental",
      description: bikeStyles[2].description,
      features: [
        "Road-performance category",
        "Forward riding position",
        "Frame spec on request",
        "Components confirmed",
        "Availability confirmed"
      ],
      color: bikeStyles[2].color
    }
  ], []);

  // Update color when bike changes
  useEffect(() => {
    const nextColor = bikes[currentBikeIndex].color;
    setActiveColor(nextColor);
    
    // Apply scrollbar custom style
    document.documentElement.style.setProperty('--scrollbar-thumb-color', nextColor);
  }, [currentBikeIndex, bikes]);

  // Add dynamic scrollbar styles
  useEffect(() => {
    const styleElement = document.createElement('style');
    styleElement.textContent = `
      ::-webkit-scrollbar {
        width: 10px;
        height: 10px;
      }
      ::-webkit-scrollbar-track {
        background: #f1f1f1;
        border-radius: 5px;
      }
      ::-webkit-scrollbar-thumb {
        background: var(--scrollbar-thumb-color, ${activeColor});
        border-radius: 5px;
        transition: background-color 0.3s ease;
      }
      ::-webkit-scrollbar-thumb:hover {
        background: var(--scrollbar-thumb-color-hover, ${activeColor}dd);
      }
      @media (max-width: 768px) {
        ::-webkit-scrollbar {
          width: 6px;
          height: 6px;
        }
      }
    `;
    document.head.appendChild(styleElement);
    
    return () => {
      document.head.removeChild(styleElement);
    };
  }, []);

  return (
    <div className="min-h-dvh flex flex-col bg-white">
      {!showFullScreen && <Header />}
      
      <main className="relative flex flex-1 flex-col px-4 sm:px-6 lg:px-8">
        {/* Page header section */}
        {!showFullScreen && (
          <motion.div 
            className="w-full pb-6 pt-7 sm:pt-10 md:pb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="max-w-6xl mx-auto">
              <div className="mb-6 flex items-center justify-between md:mb-8">
                <Link 
                  href="/"
                  className="text-gray-600 hover:text-gray-900 transition-colors flex items-center gap-2 text-sm"
                  aria-label="Back to home"
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M19 12H5M12 19l-7-7 7-7" />
                  </svg>
                  <span className="hidden sm:inline">Back to home</span>
                </Link>
                
                <button 
                  onClick={() => setShowFullScreen(true)}
                  className="transition-colors flex items-center gap-2 text-sm duration-300 p-2 rounded-full touch-manipulation"
                  style={{ color: activeColor }}
                  aria-label="Fullscreen mode"
                >
                  <span className="hidden sm:inline">Fullscreen mode</span>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M8 3H5a2 2 0 0 0-2 2v3m18 0V5a2 2 0 0 0-2-2h-3m0 18h3a2 2 0 0 0 2-2v-3M3 16v3a2 2 0 0 0 2 2h3" />
                  </svg>
                </button>
              </div>
              
              <h1 className="mb-4 text-3xl font-light text-gray-800 sm:text-4xl">Our <span style={{ color: activeColor }} className="transition-colors duration-300">Bike Collection</span></h1>
              <p className="max-w-2xl text-sm leading-6 text-gray-600">
                Compare three distinct bike styles for city streets, mountain trails, and faster road riding.
                <span className="hidden sm:inline"> Use the controls to inspect each model and its intended use.</span>
              </p>
            </div>
          </motion.div>
        )}
        
        {/* Enhanced bike carousel */}
        <div className="mb-8 flex w-full flex-1 items-center justify-center md:mb-12">
          <EnhancedBikeCarousel 
            bikes={bikes} 
            fullscreen={showFullScreen} 
            onBikeChange={setCurrentBikeIndex}
          />
        </div>
        
        {/* Fullscreen exit button */}
        {showFullScreen && (
          <button 
            onClick={() => setShowFullScreen(false)}
            className="fixed top-4 right-4 md:top-6 md:right-6 z-30 bg-gray-100/80 hover:bg-gray-200/90 backdrop-blur-sm p-2 rounded-full transition-colors shadow-sm duration-300 touch-manipulation"
            aria-label="Exit fullscreen"
            style={{ color: activeColor }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M8 3v3a2 2 0 0 1-2 2H3m18 0h-3a2 2 0 0 1-2-2V3m0 18v-3a2 2 0 0 1 2-2h3M3 16h3a2 2 0 0 1 2 2v3" />
            </svg>
          </button>
        )}
      </main>
      
      {!showFullScreen && <Footer />}
    </div>
  )
}
