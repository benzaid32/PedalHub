"use client"

import React from 'react'
import Header from "../components/Header"
import Footer from "../components/Footer"
import { motion } from "framer-motion"
import Link from "next/link"
import Image from "next/image"

export default function ServicesPage() {
  const services = [
    {
      id: "repair",
      name: "Bike Repair & Maintenance",
      description: "Our certified technicians can fix anything from flat tires to complex drivetrain issues. We offer tune-ups, component replacements, and full overhauls.",
      icon: "🔧",
      color: "#22c55e", // Green
      image: "/images/bike-repair.jpg"
    },
    {
      id: "fitting",
      name: "Professional Bike Fitting",
      description: "Get the perfect fit for maximum comfort and efficiency. Our expert fitting service helps prevent injuries and enhances your riding experience.",
      icon: "📏",
      color: "#f97316", // Orange
      image: "/images/bike-fitting.jpg"
    },
    {
      id: "customization",
      name: "Custom Builds & Upgrades",
      description: "Dream it, build it. From custom paint jobs to component selection, we'll help create your perfect ride with premium parts and expert assembly.",
      icon: "⚙️",
      color: "#3b82f6", // Blue
      image: "/images/bike-custom.jpg"
    },
    {
      id: "lessons",
      name: "Riding Lessons & Tours",
      description: "New to cycling or looking to improve? Our instructors offer private lessons and guided tours for all skill levels on road, trail, or city routes.",
      icon: "🗺️",
      color: "#8b5cf6", // Purple
      image: "/images/bike-lessons.jpg"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      
      <main className="flex-1 mt-10">
        <div className="max-w-6xl mx-auto px-4">
          {/* Page header */}
          <div className="text-center mb-12">
            <motion.h1 
              className="text-3xl md:text-4xl font-light text-gray-800 mb-3"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Our <span className="text-amber-600">Services</span>
            </motion.h1>
            <motion.p 
              className="text-gray-600 max-w-2xl mx-auto text-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              From routine maintenance to custom builds, our expert staff is dedicated to keeping you riding smoothly and safely. 
              All services include a complimentary safety check and cleaning.
            </motion.p>
          </div>
          
          {/* Services grid */}
          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1 }
            }}
            initial="hidden"
            animate="visible"
            transition={{ 
              staggerChildren: 0.2,
              delayChildren: 0.3
            }}
          >
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                className="bg-gray-50 rounded-lg overflow-hidden shadow-sm border border-gray-100 flex flex-col"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
                }}
              >
                <div className="aspect-video relative bg-gray-100">
                  <div className="absolute inset-0 flex items-center justify-center bg-gray-200">
                    <span className="text-4xl">{service.icon}</span>
                  </div>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span 
                      className="text-2xl" 
                      style={{ color: service.color }}
                    >
                      {service.icon}
                    </span>
                    <h2 className="text-xl text-gray-800 font-light">{service.name}</h2>
                  </div>
                  <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                  <div className="mt-auto pt-2">
                    <motion.button
                      className="px-4 py-1.5 rounded-full text-xs font-medium border transition-colors"
                      style={{ 
                        borderColor: `${service.color}40`,
                        color: service.color
                      }}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      Learn more
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
          
          {/* Call to action */}
          <motion.div 
            className="bg-gray-50 rounded-lg p-8 text-center mb-12"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.7 }}
          >
            <h2 className="text-2xl text-gray-800 font-light mb-3">Ready to book a service?</h2>
            <p className="text-gray-600 text-sm mb-5 max-w-2xl mx-auto">
              Schedule an appointment online or visit our shop during business hours. 
              We typically complete most services within 24-48 hours, depending on parts availability.
            </p>
            <Link href="/buy-rent">
              <motion.button
                className="px-6 py-2 rounded-full text-sm font-medium bg-amber-600 text-white shadow-sm"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Book Service
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  )
} 