"use client"

import React from 'react'
import Header from "./components/Header"
import Footer from "./components/Footer"
import { motion } from "framer-motion"
import BikeShowcase from './components/BikeShowcase'
import RideSection from './components/RideSection'
import AccessoriesSection from './components/AccessoriesSection'

export default function Home() {
  // State for bike styles
  const [activeBikeStyle, setActiveBikeStyle] = React.useState(0);
  // State for left column (ride section)
  const [isHoveringLeft, setIsHoveringLeft] = React.useState(false);

  // State for right column (accessories section)
  const [activeAccessory, setActiveAccessory] = React.useState(0);
  const [isHoveringRight, setIsHoveringRight] = React.useState(false);
  
  return (
    <div className="min-h-dvh bg-white text-gray-800 overflow-x-clip flex flex-col">
      <Header />
      
      <main className="relative flex flex-1 flex-col">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[32rem] overflow-hidden" aria-hidden="true">
          <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-amber-100/50 blur-3xl sm:h-96 sm:w-96" />
          <div className="absolute -left-20 top-1/2 h-52 w-52 rounded-full bg-emerald-100/40 blur-3xl" />
        </div>

        <motion.div 
          className="relative mx-auto grid w-full max-w-[1600px] flex-1 grid-cols-1 items-center gap-8 px-4 py-6 sm:px-6 sm:py-8 md:grid-cols-2 lg:min-h-[calc(100dvh-8.5rem)] lg:grid-cols-[minmax(190px,1fr)_minmax(0,3.2fr)_minmax(220px,1.1fr)] lg:gap-4 lg:px-8 lg:py-4 xl:gap-8"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.2 } }
          }}
        >
          {/* Left Section - Ride Section (Urban, Mountain, Racing) */}
          <motion.div 
            className="relative order-2 w-full self-center lg:order-1"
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
            className="relative z-10 order-1 w-full md:col-span-2 lg:order-2 lg:col-span-1"
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0, transition: { duration: 0.7 } }
            }}
          >
            <BikeShowcase 
              activeBikeStyle={activeBikeStyle}
              setActiveBikeStyle={setActiveBikeStyle}
            />
          </motion.div>
          
          {/* Right Section - Accessories */}
          <motion.div 
            className="relative order-3 w-full self-center"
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
