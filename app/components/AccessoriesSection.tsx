import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { accessoryCategories, titleVariants, bikeStyles } from '../data/bikeData';

interface AccessoriesSectionProps {
  activeAccessory: number;
  setActiveAccessory: (index: number) => void;
  isHoveringRight: boolean;
  setIsHoveringRight: (isHovering: boolean) => void;
  activeBikeStyle: number;
}

export const AccessoriesSection: React.FC<AccessoriesSectionProps> = ({
  activeAccessory,
  setActiveAccessory,
  isHoveringRight,
  setIsHoveringRight,
  activeBikeStyle
}) => {
  // Current accent color based on bike style passed as props
  const accentColor = bikeStyles[activeBikeStyle].color;

  // Professional SVG icons instead of emojis
  const icons = [
    // Safety Gear icon (helmet)
    <svg key="safety" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M12 2a9 9 0 0 1 9 9v1.5A3.5 3.5 0 0 1 17.5 16h-11A3.5 3.5 0 0 1 3 12.5V11a9 9 0 0 1 9-9Z"></path>
      <path d="M8 16v2"></path>
      <path d="M16 16v2"></path>
      <path d="M12 16v5"></path>
    </svg>,
    
    // Performance Parts icon (gear)
    <svg key="performance" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <circle cx="12" cy="12" r="10"></circle>
      <path d="M14.31 8 20.05 17.94"></path>
      <path d="M9.69 8 3.95 17.94"></path>
      <path d="M12 12m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"></path>
      <path d="M12 2v2"></path>
      <path d="M12 22v-2"></path>
      <path d="m17 20.66-1-1.73"></path>
      <path d="M11 10.27 7 3.34"></path>
    </svg>,
    
    // Comfort Add-ons icon (glove)
    <svg key="comfort" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M18 11V6a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v0"></path>
      <path d="M14 10V4a2 2 0 0 0-2-2v0a2 2 0 0 0-2 2v2"></path>
      <path d="M10 10V2a2 2 0 0 0-2 2v0a2 2 0 0 0-2 2v4"></path>
      <path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"></path>
    </svg>
  ];

  return (
    <motion.div 
      className="relative flex h-full flex-col items-center rounded-2xl border border-gray-100 bg-white/80 px-5 py-6 text-center shadow-[0_18px_50px_-36px_rgba(15,23,42,0.35)] backdrop-blur-sm sm:px-6 lg:items-start lg:border-transparent lg:bg-transparent lg:px-3 lg:py-0 lg:text-left lg:shadow-none"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
      }}
      onMouseEnter={() => setIsHoveringRight(true)}
      onMouseLeave={() => setIsHoveringRight(false)}
    >
      {/* Enhanced animated gradient background */}
      <motion.div 
        className="absolute -inset-2 rounded-xl opacity-0 z-0"
        animate={{ 
          opacity: isHoveringRight ? 0.1 : 0
        }}
        style={{
          background: isHoveringRight 
            ? `radial-gradient(circle at 70% 30%, ${accentColor}, transparent 70%)` 
            : "none"
        }}
        transition={{ duration: 0.5 }}
      />
      
      {/* Animated title with enhanced color accent */}
      <div className="relative mb-3">
        <Link href="/accessories" passHref>
          <motion.h2 
            className="group inline-flex cursor-pointer flex-wrap items-center justify-center gap-2 text-xl font-light leading-snug text-gray-800 lg:justify-start lg:text-2xl"
            whileHover={{ x: -3 }}
          >
            Accessory <span className="inline-block relative">
              <AnimatePresence mode="wait">
                <motion.span
                  key={`title-${activeBikeStyle}-${activeAccessory}`}
                  className="inline-block"
                  initial="hidden"
                  animate="visible"
                  exit="hidden"
                  variants={titleVariants}
                  transition={{ duration: 0.4 }}
                  style={{ 
                    color: accentColor,
                    textShadow: `0 0 10px ${accentColor}50`
                  }}
                >
                  Collection
                </motion.span>
              </AnimatePresence>
            </span>
            <motion.span 
              className="text-xs opacity-0 group-hover:opacity-100 transition-opacity font-medium"
              style={{ color: accentColor }}
              initial={{ x: -10, opacity: 0 }}
              animate={{ x: 0, opacity: 0 }}
              whileHover={{ opacity: 1 }}
            >
              Discover
              <motion.span 
                className="inline-block ml-1"
                animate={{ x: [0, 3, 0] }}
                transition={{ 
                  repeat: Infinity, 
                  repeatType: "loop", 
                  duration: 1.5,
                  repeatDelay: 0.5
                }}
              >
                →
              </motion.span>
            </motion.span>
          </motion.h2>
        </Link>
      </div>
      
      {/* Dynamic description - With enhanced styling */}
      <AnimatePresence mode="wait">
        <motion.p 
          key={`desc-acc-${activeAccessory}`}
          className="relative mb-5 max-w-md text-sm leading-6 text-gray-600 lg:max-w-[220px] lg:text-xs"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {accessoryCategories[activeAccessory].description}
        </motion.p>
      </AnimatePresence>
      
      {/* Accessory type badges - Improved with professional icons */}
      <div className="mt-1 flex max-w-full flex-wrap justify-center gap-2 lg:justify-start">
        {accessoryCategories.map((category, index) => (
          <motion.button
            key={`acc-${index}`}
            className={`flex min-h-11 items-center gap-2 rounded-full text-xs transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 lg:min-h-0 ${
              activeAccessory === index 
                ? 'border bg-white px-3 py-1.5 shadow-sm'
                : 'bg-transparent border border-transparent px-2 py-1.5'
            }`}
            style={{ 
              color: activeAccessory === index 
                ? accentColor
                : 'rgb(107, 114, 128)',
              borderColor: activeAccessory === index ? `${accentColor}30` : 'transparent'
            }}
            onClick={() => setActiveAccessory(index)}
            aria-label={`Show ${category.name}`}
            aria-pressed={activeAccessory === index}
            whileHover={{ 
              scale: 1.05, 
              backgroundColor: 'rgba(255, 255, 255, 0.8)',
              boxShadow: '0 2px 5px rgba(0,0,0,0.05)'
            }}
            whileTap={{ scale: 0.95 }}
          >
            <motion.div 
              className={`flex items-center justify-center ${
                activeAccessory === index 
                  ? 'opacity-100'
                  : 'opacity-75'
              }`}
              whileHover={{ scale: 1.1 }}
            >
              {icons[index]}
            </motion.div>
            
            <AnimatePresence>
              {activeAccessory === index && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="overflow-hidden whitespace-nowrap font-medium"
                >
                  {category.name}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default AccessoriesSection;
