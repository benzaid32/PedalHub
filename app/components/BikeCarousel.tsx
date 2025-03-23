"use client"

import { useState, useEffect, useRef } from "react"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"

interface BikeCarouselProps {
  images: string[];
}

export default function BikeCarousel({ images }: BikeCarouselProps) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right
  const slideContainerRef = useRef<HTMLDivElement>(null);
  const [isHovering, setIsHovering] = useState(false);
  
  const nextImage = () => {
    setDirection(1);
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };
  
  const prevImage = () => {
    setDirection(-1);
    setCurrentImageIndex((prev) => (prev - 1 + images.length) % images.length);
  };
  
  // Auto-advance the carousel only when not hovering
  useEffect(() => {
    if (isHovering) return;
    
    const interval = setInterval(() => {
      nextImage();
    }, 5000);
    
    return () => clearInterval(interval);
  }, [isHovering]);

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      scale: 0.9,
      rotateY: direction > 0 ? 15 : -15,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      rotateY: 0,
      transition: {
        x: { type: "spring", stiffness: 300, damping: 30 },
        opacity: { duration: 0.5 },
        scale: { duration: 0.5 }
      }
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -1000 : 1000,
      opacity: 0,
      scale: 0.9,
      rotateY: direction > 0 ? -15 : 15,
    })
  };

  return (
    <div 
      className="relative perspective"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Left Arrow */}
      <motion.button 
        onClick={prevImage}
        className="absolute -left-8 md:-left-12 top-1/2 transform -translate-y-1/2 z-20 bg-amber-400 hover:bg-amber-500 text-[#2a3b30] rounded-full p-2 transition-colors"
        whileHover={{ scale: 1.2, boxShadow: "0 0 15px rgba(251, 191, 36, 0.7)" }}
        whileTap={{ scale: 0.9 }}
        aria-label="Previous image"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M15 18L9 12L15 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.button>
      
      {/* Bike Image Container - With 3D Animation */}
      <div
        ref={slideContainerRef}
        className="relative overflow-hidden rounded-lg group perspective w-full h-[500px] bg-gradient-to-b from-[#1a251e]/50 to-[#2a3b30]/50"
        style={{ perspective: "1000px" }}
      >
        {/* 3D Light Reflection Effect */}
        <div className="absolute inset-0 pointer-events-none bg-gradient-to-tr from-transparent via-white/5 to-transparent z-20 group-hover:opacity-100 opacity-0 transition-opacity duration-700" />
        
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={currentImageIndex}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5 }}
            className="absolute inset-0"
          >
            <div className="relative w-full h-full overflow-hidden rounded-lg">
              <div className="absolute inset-0 bg-gradient-to-t from-[#1a251e]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
              <Image 
                src={images[currentImageIndex]} 
                alt={`Bike ${currentImageIndex + 1}`}
                fill
                sizes="(max-width: 768px) 100vw, 750px"
                className="object-cover transform transition-transform duration-700 group-hover:scale-110" 
                priority
              />
            </div>
          </motion.div>
        </AnimatePresence>
        
        {/* 3D shine effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/10 via-white/5 to-black/10 mix-blend-overlay pointer-events-none" />
      </div>
      
      {/* Right Arrow */}
      <motion.button
        onClick={nextImage}
        className="absolute -right-8 md:-right-12 top-1/2 transform -translate-y-1/2 z-20 bg-amber-400 hover:bg-amber-500 text-[#2a3b30] rounded-full p-2 transition-colors"
        whileHover={{ scale: 1.2, boxShadow: "0 0 15px rgba(251, 191, 36, 0.7)" }}
        whileTap={{ scale: 0.9 }}
        aria-label="Next image"
      >
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 18L15 12L9 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </motion.button>
      
      {/* Image Indicators */}
      <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 flex space-x-3">
        {images.map((_, index) => (
          <motion.button 
            key={index}
            onClick={() => {
              setDirection(index > currentImageIndex ? 1 : -1);
              setCurrentImageIndex(index);
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 focus:outline-none ${
              index === currentImageIndex 
                ? 'bg-amber-400' 
                : 'bg-gray-500 hover:bg-gray-300'
            }`}
            whileHover={{ scale: 1.5 }}
            whileTap={{ scale: 0.9 }}
            animate={index === currentImageIndex ? { width: "2rem" } : { width: "0.75rem" }}
            aria-label={`Go to image ${index + 1}`}
          />
        ))}
      </div>
      
      {/* Image Counter */}
      <motion.div 
        className="absolute top-4 right-4 bg-gradient-to-r from-amber-600/90 to-amber-500/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium z-20"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        {currentImageIndex + 1} / {images.length}
      </motion.div>
    </div>
  );
} 