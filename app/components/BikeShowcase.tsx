import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { bikeStyles } from '../data/bikeData';

interface BikeShowcaseProps {
  activeBikeStyle: number;
  setActiveBikeStyle: React.Dispatch<React.SetStateAction<number>>;
}

export const BikeShowcase: React.FC<BikeShowcaseProps> = ({
  activeBikeStyle,
  setActiveBikeStyle
}) => {
  const [imgLoaded, setImgLoaded] = useState<boolean[]>(Array(bikeStyles.length).fill(false));
  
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
      className="relative flex w-full flex-col items-center justify-center"
      initial="hidden"
      animate="visible"
      variants={{
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { delay: 0.3, duration: 0.7 } }
      }}
    >
      {/* Main Image Container */}
      <div className="relative flex h-[min(76vw,22rem)] w-full items-center justify-center sm:h-[24rem] md:h-[28rem] lg:h-[min(60vh,36rem)] lg:min-h-[25rem]">
        <div
          className="absolute inset-x-[8%] bottom-[8%] h-[18%] rounded-[50%] opacity-20 blur-2xl transition-colors duration-700"
          style={{ backgroundColor: bikeStyles[activeBikeStyle].color }}
          aria-hidden="true"
        />

        {/* Bike Images */}
        <div className="relative flex h-full w-full max-w-5xl items-center justify-center">
          <AnimatePresence mode="wait">
            {bikeStyles.map((style, index) => (
              activeBikeStyle === index && (
                <motion.div
                  key={`bike-${style.id}`}
                  className="relative flex h-full w-full items-center justify-center"
                  initial={{ opacity: 0, scale: 0.9, y: 12 }}
                  animate={{ 
                    opacity: 1, 
                    scale: 1,
                    y: 0,
                    transition: { duration: 0.7, ease: "easeOut" }
                  }}
                  exit={{ opacity: 0, scale: 0.92, y: -8, transition: { duration: 0.35 } }}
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
                      fill
                      className="object-contain p-2 drop-shadow-[0_22px_18px_rgba(15,23,42,0.16)] sm:p-5 lg:p-2"
                      priority={true}
                      sizes="(max-width: 640px) 94vw, (max-width: 1024px) 82vw, 60vw"
                    />
                  )}
                </motion.div>
              )
            ))}
          </AnimatePresence>
        </div>
      </div>
      
      <div className="pt-1 sm:pt-2">
        {/* Enhanced Bike Type Label with color matching and subtle animation */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`bike-label-${activeBikeStyle}`}
            className="relative mb-3 text-center"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.4 }}
          >
            <div className="flex flex-col items-center">
              <span 
                className="text-sm font-semibold tracking-wide text-gray-800 md:text-base"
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
      <div className="flex justify-center gap-1" role="group" aria-label="Choose a bike style">
        {bikeStyles.map((style, index) => (
          <motion.button
            key={`selector-${style.id}`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            onClick={() => {
              setActiveBikeStyle(index);
            }}
            aria-label={`Show ${style.label} bike`}
            aria-pressed={activeBikeStyle === index}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
          >
            <div 
              className={`h-2.5 w-2.5 rounded-full transition-transform ${
                activeBikeStyle === index ? '' : 'bg-gray-300'
              }`}
              style={{
                backgroundColor: activeBikeStyle === index ? style.color : '',
                transform: activeBikeStyle === index ? 'scale(1.25)' : 'scale(1)'
              }}
            />
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default BikeShowcase;
