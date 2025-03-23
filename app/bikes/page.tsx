"use client"

import { useState, useEffect } from "react"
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
  const bikes = [
    {
      id: "road-cruiser",
      name: "Road Cruiser",
      image: "/images/bike-urban.png",
      price: "$49/day",
      description: bikeStyles[0].description,
      features: [
        "City commuting", 
        "Smooth riding", 
        "Lightweight frame", 
        "Reliable brakes", 
        "7-speed gears"
      ],
      color: bikeStyles[0].color
    },
    {
      id: "mountain-explorer",
      name: "Mountain Explorer",
      image: "/images/bike-mountain.png",
      price: "$59/day",
      description: bikeStyles[1].description,
      features: [
        "All-terrain", 
        "Premium suspension", 
        "Hydraulic brakes", 
        "Durable frame", 
        "21-speed gears"
      ],
      color: bikeStyles[1].color
    },
    {
      id: "racing-pro",
      name: "Racing Pro",
      image: "/images/bike-racing.png",
      price: "$69/day",
      description: bikeStyles[2].description,
      features: [
        "Aerodynamic", 
        "Carbon fiber", 
        "Lightweight", 
        "Performance focused", 
        "Electronic shifting"
      ],
      color: bikeStyles[2].color
    }
  ];

  // Update color when bike changes
  useEffect(() => {
    setActiveColor(bikes[currentBikeIndex].color);
    
    // Apply scrollbar custom style
    document.documentElement.style.setProperty('--scrollbar-thumb-color', activeColor);
  }, [currentBikeIndex, bikes, activeColor]);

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
    <div className="min-h-screen flex flex-col bg-white overflow-hidden">
      {!showFullScreen && <Header />}
      
      <motion.main 
        className="flex-1 relative flex flex-col mt-2 md:mt-4 px-4 sm:px-6 md:px-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        {/* Page header section */}
        {!showFullScreen && (
          <motion.div 
            className="w-full pt-4 md:pt-6 pb-6 md:pb-8"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <div className="max-w-6xl mx-auto">
              <div className="flex justify-between items-center mb-6 md:mb-8">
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
              
              <h1 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-800 mb-4">Our <span style={{ color: activeColor }} className="transition-colors duration-300">Bike Collection</span></h1>
              <p className="text-xs sm:text-sm text-gray-600 max-w-2xl">
                Explore our premium selection of bikes designed for every riding style and terrain. 
                From city commuting to mountain trails to racing circuits, we have the perfect bike for your needs.
                <span className="hidden sm:inline"> Hover and interact with the 3D showcase to get a closer look.</span>
              </p>
            </div>
          </motion.div>
        )}
        
        {/* Enhanced bike carousel */}
        <div className="flex-1 flex items-center justify-center w-full mt-2 md:mt-4 mb-6 md:mb-10">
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
      </motion.main>
      
      {!showFullScreen && <Footer />}
    </div>
  )
} 