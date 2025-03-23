"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import BikeCarousel from "./BikeCarousel"
import { motion } from "framer-motion"

export default function HeroSection() {
  // List of bike images
  const bikeImages = [
    "/images/bike2.png",
    "/images/bike2.png",
    "/images/bike2.png"
  ];
  
  const containerRef = useRef<HTMLDivElement>(null);

  // Text animation variants
  const titleVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.3 + (i * 0.1),
        duration: 0.8,
        ease: "easeOut"
      }
    })
  };
  
  const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  };
  
  // Parallax effect
  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const scrollY = window.scrollY;
      const section = containerRef.current;
      const speed = 0.2;
      
      section.style.transform = `translateY(${scrollY * speed}px)`;
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="flex flex-col md:flex-row w-full items-center gap-8 md:gap-16 relative">
      {/* Background gradient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full max-w-4xl max-h-4xl rounded-full bg-amber-500/5 blur-[120px] -z-10" />
      
      {/* Left side content - takes ~61.8% of space */}
      <div className="w-full md:w-[61.8%] flex items-center justify-center">
        <BikeCarousel images={bikeImages} />
      </div>
      
      {/* Right side content - takes ~38.2% of space */}
      <motion.div 
        ref={containerRef}
        initial="hidden"
        animate="visible"
        className="w-full md:w-[38.2%] flex flex-col items-center md:items-start text-center md:text-left mt-16 md:mt-0"
      >
        <motion.div 
          className="text-amber-400 mb-3 transform hover:rotate-45 duration-300 relative"
          whileHover={{ scale: 1.2, rotate: 180 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            animate={{ 
              boxShadow: ["0 0 5px rgba(251, 191, 36, 0.2)", "0 0 20px rgba(251, 191, 36, 0.6)", "0 0 5px rgba(251, 191, 36, 0.2)"]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              repeatType: "reverse"
            }}
            className="absolute inset-0 rounded-full"
          />
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"
              fill="currentColor"
            />
          </svg>
        </motion.div>
        
        <motion.p 
          custom={0}
          variants={titleVariants}
          className="text-gray-400 uppercase tracking-wider text-sm mb-3 relative"
        >
          <span className="relative z-10">YOUR BIKING SAFETY</span>
          <motion.span
            className="absolute -left-2 top-0 w-0 h-full bg-amber-400/10 rounded-sm -z-0"
            animate={{ width: "calc(100% + 16px)" }}
            transition={{ duration: 1, delay: 0.5 }}
          />
        </motion.p>
        
        <div className="overflow-hidden mb-8">
          <motion.h1 
            custom={1}
            variants={titleVariants}
            className="text-white text-4xl md:text-5xl lg:text-6xl font-bold tracking-wider leading-tight"
          >
            <span className="block mb-2 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">BIKE</span>
            <span className="bg-gradient-to-r from-amber-400 to-amber-500 bg-clip-text text-transparent">RENTAL</span>
            <span className="mx-2 text-white">&</span>
            <span className="bg-gradient-to-r from-amber-500 to-amber-400 bg-clip-text text-transparent">SALES</span>
          </motion.h1>
        </div>
        
        <motion.p 
          variants={fadeInUp}
          className="text-gray-300 mb-10 max-w-md relative"
        >
          <span className="relative">
            Experience the freedom of the open road with our premium bike selection. 
            Safety, comfort, and style - all in one place.
            <motion.span 
              className="absolute -bottom-2 left-0 h-0.5 bg-gradient-to-r from-amber-400/40 to-transparent"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 1.2, duration: 1 }}
            />
          </span>
        </motion.p>
        
        <motion.div 
          variants={fadeInUp}
          className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 w-full sm:w-auto"
        >
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="#"
              className="flex items-center justify-center px-8 py-3 border-2 border-amber-400 text-amber-400 rounded-full uppercase text-sm font-medium hover:bg-amber-400 hover:text-[#2a3b30] transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto group relative overflow-hidden"
            >
              <span className="relative z-10">Explore</span>
              <span className="absolute inset-0 bg-amber-400 transform -translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Link>
          </motion.div>
          
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Link
              href="#"
              className="flex items-center justify-center px-8 py-3 bg-white text-[#2a3b30] border-2 border-white rounded-full uppercase text-sm font-medium hover:bg-transparent hover:text-white transition-all duration-300 transform hover:-translate-y-1 w-full sm:w-auto group relative overflow-hidden"
            >
              <span className="relative z-10">Rent</span>
              <span className="absolute inset-0 bg-transparent transform translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Link>
          </motion.div>
        </motion.div>
        
        {/* Feature badges */}
        <div className="flex flex-wrap justify-center md:justify-start gap-3 mt-8">
          {['Premium', 'Safe', 'Eco-friendly'].map((feature, index) => (
            <motion.div
              key={feature}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.5 + (index * 0.2) }}
              className="flex items-center gap-1 bg-gradient-to-r from-[#2a3b30] to-[#1e2922] px-3 py-1 rounded-full border border-amber-400/30"
            >
              <span className="text-amber-400 text-xs">✓</span>
              <span className="text-gray-300 text-xs">{feature}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
} 