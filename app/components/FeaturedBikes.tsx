"use client"

import { useRef, useEffect } from "react"
import { motion, useInView, useAnimation } from "framer-motion"

export default function FeaturedBikes() {
  const controls = useAnimation();
  const ref = useRef(null);
  const isInView = useInView(ref, { once: false, amount: 0.3 });
  
  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [controls, isInView]);
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        delayChildren: 0.3,
        staggerChildren: 0.2
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5, ease: "easeOut" }
    }
  };
  
  const bikes = [
    {
      name: "Mountain Explorer",
      price: "Rate on request",
      features: ["All-terrain", "Premium gears", "Lightweight"],
      color: "from-amber-400 to-amber-500"
    },
    {
      name: "Urban Cruiser",
      price: "Rate on request",
      features: ["City comfort", "Hybrid design", "Easy ride"],
      color: "from-emerald-400 to-emerald-600"
    },
    {
      name: "Speed Master",
      price: "Rate on request",
      features: ["Racing", "Performance", "Aerodynamic"],
      color: "from-sky-400 to-indigo-500"
    }
  ];

  return (
    <section ref={ref} className="w-full py-16 mt-10">
      <motion.div 
        animate={{ opacity: [0.85, 1, 0.85] }}
        transition={{ duration: 4, repeat: Infinity }}
        className="mb-16 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="inline-block"
        >
          <h2 className="text-white text-3xl md:text-4xl font-bold mb-3 relative inline-block">
            Featured <span className="text-amber-400">Bikes</span>
            <motion.span 
              className="absolute bottom-0 left-0 h-1 bg-gradient-to-r from-amber-400 to-transparent"
              initial={{ width: 0 }}
              animate={{ width: "100%" }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
          </h2>
        </motion.div>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="text-gray-300 max-w-2xl mx-auto mt-4"
        >
          Choose from our premium selection of high-quality bikes for any terrain or adventure
        </motion.p>
      </motion.div>
      
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate={controls}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-4"
      >
        {bikes.map((bike, i) => (
          <motion.div 
            key={i}
            variants={itemVariants}
            whileHover={{ y: -10, transition: { duration: 0.3 } }}
            className="rounded-xl overflow-hidden bg-gradient-to-b from-[#1e2922] to-[#2a3b30] border border-gray-800 group"
          >
            {/* Image Container */}
            <div className="h-48 bg-gradient-to-tr from-[#1a251e] to-[#2a3b30] relative overflow-hidden">
              {/* Placeholder for bike images */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                  className="text-gray-600 w-full h-full flex items-center justify-center"
                >
                  <div className="relative w-full h-full">
                    <div className="absolute inset-0 bg-black/20" />
                    <div className="absolute inset-0 flex items-center justify-center text-white font-medium">
                      Bike Image {i+1}
                    </div>
                  </div>
                </motion.div>
              </div>
              
              {/* Price Tag */}
              <div className="absolute top-4 right-4 bg-gradient-to-r from-amber-600/90 to-amber-500/90 backdrop-blur-sm text-white px-3 py-1 rounded-full text-sm font-medium z-10">
                {bike.price}
              </div>
              
              {/* Shine effect */}
              <motion.div 
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-[-20deg] translate-x-[-100%] group-hover:translate-x-[100%]"
                transition={{ duration: 0.8, ease: "easeInOut" }}
              />
            </div>
            
            {/* Content */}
            <div className="p-5 relative z-10">
              <div className="flex justify-between items-center mb-3">
                <h3 className="text-white font-semibold text-lg group-hover:text-amber-400 transition-colors">
                  {bike.name}
                </h3>
                <div className={`h-2 w-2 rounded-full bg-gradient-to-r ${bike.color}`}>
                  <motion.div 
                    animate={{ 
                      boxShadow: ["0 0 0px transparent", `0 0 8px #f59e0b`, "0 0 0px transparent"]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-full h-full rounded-full"
                  />
                </div>
              </div>
              
              <p className="text-gray-400 text-sm mb-4">Premium mountain bike with all terrain capabilities.</p>
              
              {/* Features */}
              <div className="flex flex-wrap gap-2 mb-4">
                {bike.features.map((feature, idx) => (
                  <span 
                    key={idx} 
                    className="text-xs text-gray-300 bg-gray-800/50 px-2 py-1 rounded-full"
                  >
                    {feature}
                  </span>
                ))}
              </div>
              
              <motion.button 
                whileHover={{ x: 5 }}
                whileTap={{ scale: 0.95 }}
                className="text-amber-400 text-sm font-medium group-hover:text-amber-300 transition-colors flex items-center"
              >
                View Details
                <motion.svg 
                  xmlns="http://www.w3.org/2000/svg" 
                  className="h-4 w-4 ml-1 inline"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity }}
                  viewBox="0 0 20 20" 
                  fill="currentColor"
                >
                  <path fillRule="evenodd" d="M12.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L14.586 11H3a1 1 0 110-2h11.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                </motion.svg>
              </motion.button>
            </div>
            
            {/* Bottom gradient border */}
            <div className="h-1 w-full bg-gradient-to-r from-transparent via-amber-400/30 to-transparent" />
          </motion.div>
        ))}
      </motion.div>
      
      {/* More bikes button */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1, duration: 0.5 }}
        className="flex justify-center mt-12"
      >
        <motion.button
          whileHover={{ scale: 1.05, y: -5 }}
          whileTap={{ scale: 0.95 }}
          className="bg-gradient-to-r from-amber-500 to-amber-600 text-[#1a251e] py-3 px-8 rounded-full font-medium flex items-center"
        >
          Browse All Bikes
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
          </svg>
        </motion.button>
      </motion.div>
    </section>
  )
}
