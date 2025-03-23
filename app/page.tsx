"use client"

import React from 'react'
import Header from "./components/Header"
import Footer from "./components/Footer"
import { motion, AnimatePresence, useAnimation } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import BikeShowcase from './components/BikeShowcase'
import RideSection from './components/RideSection'
import AccessoriesSection from './components/AccessoriesSection'
import { bikeStyles } from './data/bikeData'

// Golden ratio constant
const GOLDEN_RATIO = 1.618;

export default function Home() {
  // State for bike styles
  const [activeBikeStyle, setActiveBikeStyle] = React.useState(0);
  const [autoRotate, setAutoRotate] = React.useState(true);
  const [hasInteracted, setHasInteracted] = React.useState(false);
  const centerImageControls = useAnimation();
  
  // State for left column (ride section)
  const [isHoveringLeft, setIsHoveringLeft] = React.useState(false);

  // State for right column (accessories section)
  const [activeAccessory, setActiveAccessory] = React.useState(0);
  const [isHoveringRight, setIsHoveringRight] = React.useState(false);
  
  // Handle bike style change
  const handleBikeStyleChange = (index: number) => {
    if (index === activeBikeStyle) return;
    
    setActiveBikeStyle(index);
    setHasInteracted(true);
    
    // Save to localStorage for components to access
    localStorage.setItem('activeBikeStyle', index.toString());
    
    // Animate the center image - slower transition
    centerImageControls.start({
      scale: [1.05, 1],
      opacity: [0.9, 1],
      transition: { duration: 1.2, ease: "easeInOut" }
    });
  };
  
  // Auto-rotate bike styles if user hasn't interacted - longer interval
  React.useEffect(() => {
    if (hasInteracted) return;
    
    // Preload all bike images to prevent flashing
    bikeStyles.forEach(style => {
      const img = document.createElement('img');
      img.src = style.image;
    });
    
    const interval = setInterval(() => {
      setActiveBikeStyle((prev) => {
        const newIndex = (prev + 1) % bikeStyles.length;
        // Save auto-rotated bike style to localStorage
        localStorage.setItem('activeBikeStyle', newIndex.toString());
        return newIndex;
      });
      
      // Animate the center image - slower and smoother transition
      centerImageControls.start({
        scale: [1.05, 1],
        opacity: [0.9, 1],
        transition: { duration: 1.2, ease: "easeInOut" }
      });
    }, 8000); // Increased from 5000 to 8000ms for more viewing time
    
    return () => clearInterval(interval);
  }, [hasInteracted, centerImageControls]);
  
  // Handle accessory dot click
  const handleAccessoryDotClick = (index: number) => {
    setActiveAccessory(index);
  };

  return (
    <div className="w-screen h-screen bg-white text-gray-800 overflow-hidden flex flex-col">
      <Header />
      
      <main className="flex-1 flex flex-col relative mt-10">
        <motion.div 
          className="flex-1 w-full max-w-screen-2xl mx-auto px-3 flex flex-col lg:flex-row items-center justify-between"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
          }}
        >
          {/* Left Section - Ride Section (Urban, Mountain, Racing) */}
          <motion.div 
            className="w-full pt-6 lg:w-1/5 lg:h-full relative"
            variants={{
              hidden: { opacity: 0, x: -30 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
            }}
          >
            <RideSection
              activeBikeStyle={activeBikeStyle}
              isHoveringLeft={isHoveringLeft}
              setIsHoveringLeft={setIsHoveringLeft}
            />
          </motion.div>
          
          {/* Center Section - Bike Showcase */}
          <motion.div 
            className="w-full lg:w-3/5 h-full z-10"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
            }}
          >
            <BikeShowcase 
              activeBikeStyle={activeBikeStyle}
              setActiveBikeStyle={setActiveBikeStyle}
              autoRotate={autoRotate}
              setAutoRotate={setAutoRotate}
            />
          </motion.div>
          
          {/* Right Section - Accessories */}
          <motion.div 
            className="w-full pt-6 pb-2 lg:w-1/5 lg:h-full relative"
            variants={{
              hidden: { opacity: 0, x: 30 },
              visible: { opacity: 1, x: 0, transition: { duration: 0.5 } }
            }}
          >
            <AccessoriesSection 
              activeAccessory={activeAccessory}
              setActiveAccessory={setActiveAccessory}
              isHoveringRight={isHoveringRight}
              setIsHoveringRight={setIsHoveringRight}
              activeBikeStyle={activeBikeStyle}
            />
          </motion.div>
        </motion.div>
      </main>
      
      <Footer />
    </div>
  )
}

