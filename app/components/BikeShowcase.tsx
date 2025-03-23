import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { bikeStyles } from '../data/bikeData';

interface BikeShowcaseProps {
  activeBikeStyle: number;
  setActiveBikeStyle: React.Dispatch<React.SetStateAction<number>>;
  autoRotate: boolean;
  setAutoRotate: (autoRotate: boolean) => void;
}

export const BikeShowcase: React.FC<BikeShowcaseProps> = ({
  activeBikeStyle,
  setActiveBikeStyle,
  autoRotate,
  setAutoRotate
}) => {
  const [imgLoaded, setImgLoaded] = useState<boolean[]>(Array(bikeStyles.length).fill(false));
  
  // Handle auto-rotation of bike styles
  useEffect(() => {
    if (!autoRotate) return;
    
    const rotationInterval = setInterval(() => {
      setActiveBikeStyle(prev => (prev + 1) % bikeStyles.length);
    }, 5000); // Slower rotation (5 seconds)
    
    return () => clearInterval(rotationInterval);
  }, [autoRotate, setActiveBikeStyle]);
  
  // Preload images
  useEffect(() => {
    bikeStyles.forEach((style, index) => {
      const img = document.createElement('img');
      img.onload = () => {
        setImgLoaded(prev => {
          const newState = [...prev];
          newState[index] = true;
          return newState;
        });
      };
      img.onerror = (e) => {
        console.error(`Error loading image: ${style.image}`, e);
      };
      img.src = style.image;
    });
  }, []);

  return (
    <motion.div 
      className="flex flex-col items-center justify-center relative w-full h-full"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { delay: 0.3, duration: 0.7 } }
      }}
    >
      {/* Main Image Container */}
      <div className="relative flex justify-center items-center w-full 
        h-[40vh] md:h-[45vh] lg:h-[55vh] xl:h-[60vh]">

        {/* Bike Images */}
        <div className="relative h-full w-full flex items-center justify-center">
          <AnimatePresence mode="wait">
            {bikeStyles.map((style, index) => (
              activeBikeStyle === index && (
                <motion.div
                  key={`bike-${style.id}`}
                  className="relative h-full w-full flex items-center justify-center"
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1.5, 
                    transition: { duration: 0.8 }
                  }}
                  exit={{ opacity: 0, scale: 0.7, transition: { duration: 0.5 } }}
                  onMouseEnter={() => setAutoRotate(false)}
                  onMouseLeave={() => setAutoRotate(true)}
                >
                  {/* Image with fallback */}
                  {!imgLoaded[index] ? (
                    <div className="flex flex-col items-center justify-center text-center">
                      <div className="animate-pulse bg-gray-100 rounded-lg h-40 w-40 flex items-center justify-center">
                        <span className="text-xl">{style.icon}</span>
                      </div>
                      <p className="mt-2 text-sm text-gray-600">Loading {style.label} bike...</p>
                    </div>
                  ) : (
                    <Image
                      src={style.image}
                      alt={`${style.label} Bike`}
                      width={500}
                      height={500}
                      className="object-contain max-h-full"
                      priority={true}
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 70vw, 60vw"
                    />
                  )}
                </motion.div>
              )
            ))}
          </AnimatePresence>
        </div>
      </div>
      
      <div className="pt-4">
        {/* Enhanced Bike Type Label with color matching and subtle animation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`bike-label-${activeBikeStyle}`}
            className="text-center mb-4 relative"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex flex-col items-center">
              <span 
                className="text-gray-800 text-sm md:text-base font-semibold tracking-wide"
                style={{ color: bikeStyles[activeBikeStyle].color }}
              >
                {bikeStyles[activeBikeStyle].label}
              </span>
              <div 
                className="h-0.5 w-8 mt-1 rounded-full" 
                style={{ backgroundColor: bikeStyles[activeBikeStyle].color }}
              />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      
      {/* Simplified Bike Style Selector */}
      <div className="flex justify-center gap-3">
        {bikeStyles.map((style, index) => (
          <motion.button
            key={`selector-${style.id}`}
            className={`relative flex items-center justify-center`}
            onClick={() => {
              setActiveBikeStyle(index);
              setAutoRotate(false);
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <div 
              className={`w-2 h-2 rounded-full ${
                activeBikeStyle === index ? '' : 'bg-gray-300'
              }`}
              style={{
                backgroundColor: activeBikeStyle === index ? style.color : ''
              }}
            />
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default BikeShowcase; 