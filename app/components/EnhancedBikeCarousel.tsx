"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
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
  const [isHovering, setIsHovering] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const currentBike = bikes[currentIndex];
  
  // Notify parent component when bike changes
  useEffect(() => {
    if (onBikeChange) {
      onBikeChange(currentIndex);
    }
  }, [currentIndex, onBikeChange]);
  
  // Auto-rotate carousel every 5 seconds if not hovering
  useEffect(() => {
    if (isHovering) return;
    
    const interval = setInterval(() => {
      setDirection(1);
      setCurrentIndex((prev) => (prev + 1) % bikes.length);
    }, 5000);
    
    return () => clearInterval(interval);
  }, [bikes.length, isHovering]);
  
  const goToPrevious = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? bikes.length - 1 : prev - 1));
  };
  
  const goToNext = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % bikes.length);
  };
  
  // Simplified animation variants
  const bikeVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 300 : -300,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.5 },
      }
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -300 : 300,
      opacity: 0,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.5 },
      }
    })
  };

  return (
    <div 
      className={`w-full relative bg-white ${fullscreen ? 'h-screen' : 'h-[600px] max-w-7xl mx-auto'}`}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      ref={containerRef}
    >
      {/* Content container */}
      <div className="relative z-10 h-full flex flex-col md:flex-row items-center justify-center">
        {/* Bike showcase */}
        <div className="w-full md:w-2/3 h-full relative flex items-center justify-center">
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
              <div className="relative w-[80%] h-[80%]">
                <Image 
                  src={currentBike.image} 
                  alt={currentBike.name}
                  fill
                  priority
                  className="object-contain"
                />
              </div>
            </motion.div>
          </AnimatePresence>
          
          {/* Navigation arrows */}
          <div className={`${fullscreen ? 'w-full px-12' : 'w-4/5'} absolute flex justify-between items-center`}>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={goToPrevious}
              className="w-10 h-10 rounded-full bg-white border border-gray-200 hover:border-amber-500 flex items-center justify-center text-gray-700"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 18l-6-6 6-6" />
              </svg>
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={goToNext}
              className="w-10 h-10 rounded-full bg-white border border-gray-200 hover:border-amber-500 flex items-center justify-center text-gray-700"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M9 18l6-6-6-6" />
              </svg>
            </motion.button>
          </div>
        </div>
        
        {/* Bike information */}
        <motion.div 
          className={`${fullscreen ? 'w-1/3 px-12' : 'w-full px-6 md:w-1/3'} h-full flex flex-col justify-center text-gray-800`}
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
              className="space-y-6"
            >
              <h2 className="text-3xl font-light">{currentBike.name}</h2>
              
              <div className="flex items-center">
                <div className="text-xl font-medium transition-colors duration-300" style={{ color: currentBike.color }}>{currentBike.price}</div>
                <div className="ml-2 py-1 px-3 bg-gray-100 rounded-full text-xs text-gray-600">Per day rental</div>
              </div>
              
              <p className="text-gray-600 text-sm">{currentBike.description}</p>
              
              <div>
                <h3 className="text-sm text-gray-800 font-medium mb-2">Features:</h3>
                <ul className="space-y-2">
                  {currentBike.features.map((feature, index) => (
                    <li key={index} className="flex items-start text-sm">
                      <svg className="w-4 h-4 mr-2 mt-0.5 transition-colors duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" style={{ color: currentBike.color }}>
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                      </svg>
                      <span className="text-gray-600">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="pt-2 flex gap-3">
                <button 
                  className="flex-1 py-2 rounded-full text-white text-sm transition-colors duration-300"
                  style={{ backgroundColor: currentBike.color }}
                >
                  Rent Now
                </button>
                <button className="flex-1 py-2 rounded-full border border-gray-300 hover:border-amber-500 text-gray-700 hover:text-amber-600 text-sm transition-colors">
                  Details
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
      
      {/* Bike selector dots */}
      <div className="absolute bottom-6 left-0 right-0 flex justify-center gap-3">
        {bikes.map((bike, index) => (
          <button
            key={`dot-${bike.id}`}
            onClick={() => {
              setDirection(index > currentIndex ? 1 : -1);
              setCurrentIndex(index);
            }}
            className="group"
          >
            <div 
              className="w-2 h-2 rounded-full transition-colors duration-300 group-hover:scale-125 transition-transform"
              style={{ 
                backgroundColor: index === currentIndex ? bike.color : '#d1d5db',
              }}
            />
          </button>
        ))}
      </div>
    </div>
  );
} 