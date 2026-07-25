import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { bikeStyles, titleVariants, GOLDEN_RATIO } from '../data/bikeData';

interface RideSectionProps {
  activeBikeStyle: number;
  isHoveringLeft: boolean;
  setIsHoveringLeft: (isHovering: boolean) => void;
}

export const RideSection: React.FC<RideSectionProps> = ({
  activeBikeStyle,
  isHoveringLeft,
  setIsHoveringLeft
}) => {
  return (
    <motion.div 
      className="relative flex h-full flex-col items-center rounded-2xl border border-gray-100 bg-white/80 px-5 py-6 text-center shadow-[0_18px_50px_-36px_rgba(15,23,42,0.35)] backdrop-blur-sm sm:px-6 lg:items-end lg:border-transparent lg:bg-transparent lg:px-3 lg:py-0 lg:text-right lg:shadow-none"
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
      }}
      onMouseEnter={() => setIsHoveringLeft(true)}
      onMouseLeave={() => setIsHoveringLeft(false)}
    >
      {/* Enhanced animated gradient background */}
      <motion.div 
        className="absolute -inset-2 rounded-xl opacity-0 z-0"
        animate={{ 
          opacity: isHoveringLeft ? 0.1 : 0
        }}
        style={{
          background: isHoveringLeft 
            ? `radial-gradient(circle at 30% 30%, ${bikeStyles[activeBikeStyle].color}, transparent 70%)` 
            : "none"
        }}
        transition={{ duration: 0.5 }}
      />
      
      {/* Animated title with enhanced color accent */}
      <div className="relative mb-3">
        <h2 className="text-xl font-light leading-snug text-gray-800 lg:text-2xl">
          Ride <span className="inline-block relative">
            <AnimatePresence mode="wait">
              <motion.span
                key={`title-${activeBikeStyle}`}
                className="inline-block"
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={titleVariants}
                transition={{ duration: 0.4 }}
                style={{ 
                  color: bikeStyles[activeBikeStyle].color,
                  textShadow: `0 0 10px ${bikeStyles[activeBikeStyle].color}50`
                }}
              >
                {bikeStyles[activeBikeStyle].label}
              </motion.span>
            </AnimatePresence>
          </span>, Ride Easy
        </h2>
      </div>
      
      {/* Dynamic description - With enhanced styling */}
      <AnimatePresence mode="wait">
        <motion.p 
          key={`desc-bike-${activeBikeStyle}`}
          className="relative mb-5 max-w-md text-sm leading-6 text-gray-600 lg:max-w-[220px] lg:text-xs"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {bikeStyles[activeBikeStyle].description}
        </motion.p>
      </AnimatePresence>
      
      {/* Enhanced button with stronger effects */}
      <div className="relative z-20">
        <Link href="/bikes" passHref>
          <div className="cursor-pointer block">
            <motion.div
              className="relative"
              whileHover="hover"
              whileTap="tap"
            >
              {/* Animated background glow */}
              <motion.div 
                className="absolute -inset-1 rounded-full opacity-0 blur-md z-0"
                style={{ backgroundColor: bikeStyles[activeBikeStyle].color }}
                variants={{
                  hover: { opacity: 0.2, scale: 1.1 },
                  tap: { opacity: 0.3, scale: 0.98 }
                }}
              />
            
              <motion.div
                className="relative z-10 flex min-h-11 cursor-pointer items-center gap-1.5 rounded-full border px-5 py-2 text-sm font-medium transition-colors lg:min-h-0 lg:px-4 lg:py-1.5 lg:text-xs"
                style={{ 
                  borderColor: `${bikeStyles[activeBikeStyle].color}50`,
                  color: bikeStyles[activeBikeStyle].color
                }}
                variants={{
                  hover: { x: 5, scale: 1.05 },
                  tap: { scale: 0.98 }
                }}
              >
                <span>Explore</span>
                <motion.svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  width="14" 
                  height="14" 
                  viewBox="0 0 24 24" 
                  fill="none" 
                  stroke="currentColor" 
                  strokeWidth="2" 
                  strokeLinecap="round" 
                  strokeLinejoin="round"
                  variants={{
                    hover: { x: 5 },
                    tap: { x: 0 }
                  }}
                >
                  <path d="M5 12h14m-7-7 7 7-7 7" />
                </motion.svg>
              </motion.div>
            </motion.div>
          </div>
        </Link>
      </div>
    </motion.div>
  );
};

export default RideSection;
