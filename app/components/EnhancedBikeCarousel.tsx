"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import Link from "next/link"
import { motion, AnimatePresence } from "framer-motion"

interface Bike {
  id: string;
  name: string;
  image: string;
  price: string;
  description: string;
  features: string[];
  color: string;
}

interface EnhancedBikeCarouselProps {
  bikes: Bike[];
  fullscreen?: boolean;
  onBikeChange?: (index: number) => void;
}

export default function EnhancedBikeCarousel({ 
  bikes, 
  fullscreen = false, 
  onBikeChange 
}: EnhancedBikeCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const containerRef = useRef<HTMLDivElement>(null);

  const currentBike = bikes[currentIndex];
  
  // Notify parent component when bike changes
  useEffect(() => {
    if (onBikeChange) {
      onBikeChange(currentIndex);
    }
  }, [currentIndex, onBikeChange]);
  
  const goToPrevious = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? bikes.length - 1 : prev - 1));
  };
  
  const goToNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % bikes.length);
  };
  
  // Enhanced animation variants
  const bikeVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.6 },
        scale: { duration: 0.6, ease: "easeOut" }
      }
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0,
      scale: 0.9,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.5 },
        scale: { duration: 0.5 }
      }
    })
  };

  return (
    <div 
      className={`relative w-full bg-white shadow-sm ${fullscreen ? 'min-h-dvh' : 'mx-auto min-h-[760px] max-w-7xl rounded-2xl border border-gray-100 sm:min-h-[820px] lg:h-[600px] lg:min-h-0'}`}
      ref={containerRef}
    >
      {/* Subtle background gradient */}
      <div 
        className="absolute inset-0 bg-gradient-to-b from-gray-50 to-white rounded-lg opacity-70 transition-opacity duration-700"
        style={{ 
          backgroundImage: `radial-gradient(circle at 50% 50%, ${currentBike.color}05, white)` 
        }}
      />
      
      {/* Content container */}
      <div className="relative z-10 flex h-full min-h-[inherit] flex-col items-center justify-center px-4 lg:flex-row lg:px-6">
        {/* Bike showcase */}
        <div className="relative flex h-[300px] w-full items-center justify-center sm:h-[360px] lg:h-full lg:w-2/3">
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentBike.id}
              className="absolute inset-0 flex items-center justify-center"
              custom={direction}
              variants={bikeVariants}
              initial="enter"
              animate="center"
              exit="exit"
            >
              <div className="relative h-[86%] w-[88%]">
                <Image 
                  src={currentBike.image} 
                  alt={currentBike.name}
                  fill
                  priority
                  sizes="(max-width: 768px) 85vw, (max-width: 1200px) 55vw, 45vw"
                  className="object-contain drop-shadow-md"
                />
              </div>
            </motion.div>
          </AnimatePresence>
          
          {/* Navigation arrows - larger on mobile */}
          <div className={`${fullscreen ? 'w-full px-1 sm:px-12' : 'w-full px-1 sm:w-[90%] sm:px-0'} absolute flex items-center justify-between`}>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={goToPrevious}
              className="flex h-11 w-11 touch-manipulation items-center justify-center rounded-full border border-gray-200 bg-white/95 text-gray-700 shadow-md transition-colors hover:border-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 sm:h-12 sm:w-12"
              aria-label="Previous bike"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={goToNext}
              className="flex h-11 w-11 touch-manipulation items-center justify-center rounded-full border border-gray-200 bg-white/95 text-gray-700 shadow-md transition-colors hover:border-amber-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 sm:h-12 sm:w-12"
              aria-label="Next bike"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </motion.button>
          </div>
        </div>
        
        {/* Bike information */}
        <motion.div 
          className={`${fullscreen ? 'w-full px-2 sm:px-6 lg:w-1/3 lg:px-12' : 'w-full px-2 sm:px-6 lg:w-1/3 lg:px-4'} flex h-auto flex-col justify-start pb-20 pt-4 text-gray-800 lg:h-full lg:justify-center lg:overflow-y-auto lg:pb-12 lg:pt-8`}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentBike.id + "-info"}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-5 lg:space-y-6"
            >
              <h2 className="text-2xl font-light sm:text-3xl">{currentBike.name}</h2>
              
              <div className="flex items-center">
                <div className="text-xl font-medium transition-colors duration-300" style={{ color: currentBike.color }}>{currentBike.price}</div>
                <div className="ml-2 rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">Rate confirmed at booking</div>
              </div>
              
              <p className="text-sm leading-6 text-gray-600">{currentBike.description}</p>
              
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="text-xs sm:text-sm text-gray-800 font-medium mb-3">Features:</h3>
                <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                  {currentBike.features.map((feature, index) => (
                    <li key={index} className="flex items-start text-xs sm:text-sm">
                      <svg className="w-4 h-4 mr-2 mt-0.5 transition-colors duration-300 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: currentBike.color }}>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="flex flex-col gap-3 pt-2 sm:flex-row lg:flex-col xl:flex-row">
                <Link
                  href="/buy-rent#rental-options"
                  className="inline-flex min-h-11 flex-1 touch-manipulation items-center justify-center rounded-full py-3 text-sm text-white shadow-sm transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
                  style={{ backgroundColor: currentBike.color }}
                >
                  Rent Now
                </Link>
                <Link
                  href="/buy-rent#plans"
                  className="min-h-11 flex-1 touch-manipulation rounded-full border border-gray-300 py-3 text-center text-sm text-gray-700 transition-colors hover:border-amber-500 hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                >
                  Buy options
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
      
      {/* Bike selector dots - larger on mobile */}
      <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-2 sm:bottom-5">
        {bikes.map((bike, index) => (
          <button
            key={`dot-${bike.id}`}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
            className="group p-2 touch-manipulation"
            aria-label={`Select ${bike.name}`}
            aria-pressed={index === currentIndex}
          >
            <motion.div 
              className="w-3 h-3 sm:w-2 sm:h-2 rounded-full transition-colors duration-300 group-hover:scale-125"
              style={{ 
                backgroundColor: index === currentIndex ? bike.color : '#d1d5db',
              }}
              whileHover={{ scale: 1.3 }}
              animate={index === currentIndex ? { scale: [1, 1.2, 1] } : { scale: 1 }}
              transition={{ duration: 0.5, repeat: index === currentIndex ? Infinity : 0, repeatType: "reverse" }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}
