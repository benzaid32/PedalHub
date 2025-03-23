import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { accessoryCategories, titleVariants } from '../data/bikeData';

interface AccessoriesSectionProps {
  activeAccessory: number;
  setActiveAccessory: (index: number) => void;
  isHoveringRight: boolean;
  setIsHoveringRight: (isHovering: boolean) => void;
}

export const AccessoriesSection: React.FC<AccessoriesSectionProps> = ({
  activeAccessory,
  setActiveAccessory,
  isHoveringRight,
  setIsHoveringRight
}) => {
  return (
    <motion.div 
      className="flex flex-col items-center lg:items-start text-center lg:text-left px-3"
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
            ? `radial-gradient(circle at 70% 30%, ${accessoryCategories[activeAccessory].color}, transparent 70%)` 
            : "none"
        }}
        transition={{ duration: 0.5 }}
      />
      
      {/* Animated title with enhanced color accent */}
      <div className="relative mb-2">
        <h2 className="text-gray-800 text-xl lg:text-2xl font-light">
          Accessory <span className="inline-block relative">
            <AnimatePresence mode="wait">
              <motion.span
                key={`title-${activeAccessory}`}
                className="inline-block"
                initial="hidden"
                animate="visible"
                exit="hidden"
                variants={titleVariants}
                transition={{ duration: 0.4 }}
                style={{ 
                  color: accessoryCategories[activeAccessory].color,
                  textShadow: `0 0 10px ${accessoryCategories[activeAccessory].color}50`
                }}
              >
                Collection
              </motion.span>
            </AnimatePresence>
          </span>
        </h2>
      </div>
      
      {/* Dynamic description - With enhanced styling */}
      <AnimatePresence mode="wait">
        <motion.p 
          key={`desc-acc-${activeAccessory}`}
          className="text-gray-600 mb-2 relative leading-snug text-xs max-w-[200px]"
          style={{ lineHeight: `${1.5}rem` }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
        >
          {accessoryCategories[activeAccessory].description}
        </motion.p>
      </AnimatePresence>
      
      {/* Accessory type badges */}
      <div className="flex justify-center lg:justify-start gap-2 mt-1">
        {accessoryCategories.map((category, index) => (
          <motion.button
            key={`acc-${index}`}
            className={`transition-all duration-300 text-xs rounded-full flex items-center gap-1.5 px-2 py-1 ${
              activeAccessory === index 
                ? 'bg-gray-100 shadow-sm border border-gray-200' 
                : 'bg-transparent border border-transparent'
            }`}
            style={{ 
              color: activeAccessory === index 
                ? accessoryCategories[index].color
                : 'rgb(107, 114, 128)' 
            }}
            onClick={() => setActiveAccessory(index)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="text-lg">{category.icon}</span>
            {activeAccessory === index && (
              <motion.span
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: 'auto' }}
                exit={{ opacity: 0, width: 0 }}
                className="overflow-hidden whitespace-nowrap"
              >
                {category.name}
              </motion.span>
            )}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
};

export default AccessoriesSection; 