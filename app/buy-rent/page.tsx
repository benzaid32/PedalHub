"use client"

import { useState } from "react"
import Header from "../components/Header"
import Footer from "../components/Footer"
import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"
import { bikeStyles } from "../data/bikeData"

// Define plan data
const plans = [
  {
    id: "buy",
    title: "Buy",
    description: "Own your perfect bike and enjoy the freedom of the open road. All purchases come with our comprehensive warranty and after-sale service.",
    features: [
      "One-time payment or financing available",
      "Free assembly and first tune-up",
      "1-year comprehensive warranty",
      "30-day satisfaction guarantee",
      "Lifetime support from our expert team",
      "Access to exclusive owner events"
    ],
    ctaText: "Browse Bikes",
    ctaLink: "/bikes",
    highlight: false
  },
  {
    id: "subscribe",
    title: "Subscribe",
    description: "Enjoy all the benefits of ownership with the flexibility to upgrade. Perfect for those who want the latest models.",
    features: [
      "Monthly or annual subscription plans",
      "Free maintenance and repairs",
      "Upgrade your bike every 12 months",
      "Insurance included",
      "Dedicated customer support",
      "Cancel anytime with 30-day notice"
    ],
    ctaText: "View Plans",
    ctaLink: "#subscription-options",
    highlight: true
  },
  {
    id: "rent",
    title: "Rent",
    description: "Perfect for visitors, occasional riders, or those who want to try before they buy. Flexible rental options for any duration.",
    features: [
      "Hourly, daily, weekly, and monthly options",
      "All safety equipment included",
      "24/7 roadside assistance",
      "Free delivery for rentals over 3 days",
      "No deposit required",
      "Apply rental fee to purchase price"
    ],
    ctaText: "Rent Now",
    ctaLink: "#rental-options",
    highlight: false
  }
]

// Define subscription options
const subscriptionOptions = [
  {
    id: "basic",
    name: "Basic",
    price: 49,
    period: "monthly",
    description: "Essential subscription with standard bike options",
    features: [
      "Access to standard bike models",
      "Basic maintenance included",
      "Upgrade every 18 months",
      "Cancel anytime"
    ]
  },
  {
    id: "premium",
    name: "Premium",
    price: 89,
    period: "monthly",
    description: "Enhanced subscription with premium bike options",
    features: [
      "Access to premium bike models",
      "Priority maintenance & repairs",
      "Upgrade every 12 months",
      "Free accessories package",
      "Cancel anytime"
    ]
  },
  {
    id: "elite",
    name: "Elite",
    price: 129,
    period: "monthly",
    description: "Ultimate subscription with access to all bike models",
    features: [
      "Access to all bike models including limited editions",
      "Premium maintenance & repairs",
      "Upgrade every 6 months",
      "Complete accessories package",
      "Insurance with theft protection",
      "Dedicated personal consultant",
      "Cancel anytime"
    ]
  }
]

// Define rental options
const rentalOptions = [
  {
    id: "hourly",
    name: "Hourly",
    description: "Perfect for quick rides and sightseeing",
    rateFrom: 10,
    rateTo: 20,
    period: "per hour",
    features: [
      "All bike types available",
      "Helmet and lock included",
      "Min 2 hours, Max 8 hours",
      "ID required"
    ]
  },
  {
    id: "daily",
    name: "Daily",
    description: "Ideal for day trips and exploring the city",
    rateFrom: 30,
    rateTo: 60,
    period: "per day",
    features: [
      "All bike types available",
      "Helmet, lock, and repair kit included",
      "24-hour rental period",
      "Multi-day discounts available",
      "Credit card and ID required"
    ]
  },
  {
    id: "weekly",
    name: "Weekly",
    description: "Perfect for vacations and extended stays",
    rateFrom: 150,
    rateTo: 300,
    period: "per week",
    features: [
      "All bike types available",
      "Full safety kit included",
      "Free delivery and pickup",
      "Maintenance support included",
      "Credit card and ID required"
    ]
  }
]

export default function BuyRentPage() {
  const [activeSection, setActiveSection] = useState<string>("plans")

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 py-12">
        {/* Hero section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-light text-gray-900 mb-4">
            Choose Your Perfect <span className="text-amber-600">Ride</span>
          </h1>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Whether you're looking to buy, subscribe, or rent, we have options to match your lifestyle 
            and budget. All our bikes are maintained to the highest standards for your safety and enjoyment.
          </p>
        </motion.div>
        
        {/* Plans section */}
        <section id="plans" className="mb-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`rounded-xl overflow-hidden border ${
                  plan.highlight 
                    ? 'border-amber-400 shadow-lg' 
                    : 'border-gray-200'
                }`}
              >
                <div className={`p-6 ${plan.highlight ? 'bg-amber-50' : 'bg-white'}`}>
                  <h3 className="text-2xl font-medium text-gray-900 mb-2">{plan.title}</h3>
                  <p className="text-gray-600 mb-6 h-16">{plan.description}</p>
                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <svg className="w-5 h-5 text-amber-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-600 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={plan.ctaLink}>
                    <button className={`w-full py-3 rounded-full transition-colors ${
                      plan.highlight 
                        ? 'bg-amber-600 hover:bg-amber-700 text-white' 
                        : 'bg-white border border-amber-600 text-amber-600 hover:bg-amber-50'
                    }`}>
                      {plan.ctaText}
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
        
        {/* Bike showcase */}
        <section className="mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-light text-gray-900 mb-4">
              Our Bike Collection
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Explore our range of high-quality bikes, designed for every terrain and riding style.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {bikeStyles.map((bike, index) => (
              <motion.div
                key={bike.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-md transition-shadow"
              >
                <div className="p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                      <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {bike.id === "urban" && (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                        )}
                        {bike.id === "mountain" && (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M18 15l-6-6-6 6M6 9l6-6 6 6" />
                        )}
                        {bike.id === "racing" && (
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M5 3v4M3 5h4M6 17v4M4 19h4M13 3l3 3m0 0l3 3m-3-3v12" />
                        )}
                      </svg>
                    </div>
                    <h3 className="text-xl font-medium text-gray-900">{bike.label} Bikes</h3>
                  </div>
                  <p className="text-gray-600 mb-6 h-16">{bike.description}</p>
                  <div className="h-40 relative rounded-lg overflow-hidden mb-6">
                    <Image
                      src={bike.image}
                      alt={`${bike.label} bike`}
                      fill
                      style={{ objectFit: 'contain' }}
                      priority
                    />
                  </div>
                  <Link href="/bikes">
                    <button className="w-full py-2 rounded-full border border-gray-300 text-gray-700 hover:border-amber-500 hover:text-amber-600 transition-colors">
                      View Details
                    </button>
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
        
        {/* Subscription options */}
        <section id="subscription-options" className="mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-light text-gray-900 mb-4">
              Subscription Plans
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Enjoy the freedom of riding without the commitment of ownership. 
              Our subscription plans include maintenance and the ability to upgrade.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {subscriptionOptions.map((option, index) => (
              <motion.div
                key={option.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`rounded-xl overflow-hidden border ${
                  option.id === "premium" 
                    ? 'border-amber-400 shadow-lg' 
                    : 'border-gray-200'
                }`}
              >
                <div className={`p-6 ${option.id === "premium" ? 'bg-amber-50' : 'bg-white'}`}>
                  <h3 className="text-xl font-medium text-gray-900 mb-1">{option.name}</h3>
                  <div className="mb-4">
                    <span className="text-3xl font-bold text-gray-900">${option.price}</span>
                    <span className="text-gray-600 text-sm">/{option.period}</span>
                  </div>
                  <p className="text-gray-600 mb-6 text-sm h-12">{option.description}</p>
                  <ul className="space-y-3 mb-8">
                    {option.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <svg className="w-5 h-5 text-amber-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-600 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className={`w-full py-3 rounded-full transition-colors ${
                    option.id === "premium" 
                      ? 'bg-amber-600 hover:bg-amber-700 text-white' 
                      : 'bg-white border border-amber-600 text-amber-600 hover:bg-amber-50'
                  }`}>
                    Choose Plan
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
        
        {/* Rental options */}
        <section id="rental-options" className="mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl font-light text-gray-900 mb-4">
              Rental Options
            </h2>
            <p className="text-gray-600 max-w-3xl mx-auto">
              Flexible rental periods to suit your needs, whether it's for a few hours or several weeks.
              All rentals include necessary safety equipment.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {rentalOptions.map((option, index) => (
              <motion.div
                key={option.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="rounded-xl overflow-hidden border border-gray-200"
              >
                <div className="p-6">
                  <h3 className="text-xl font-medium text-gray-900 mb-1">{option.name}</h3>
                  <div className="mb-4">
                    <span className="text-2xl font-bold text-gray-900">${option.rateFrom}</span>
                    {option.rateTo > option.rateFrom && (
                      <span className="text-gray-900"> - ${option.rateTo}</span>
                    )}
                    <span className="text-gray-600 text-sm"> {option.period}</span>
                  </div>
                  <p className="text-gray-600 mb-6 text-sm h-12">{option.description}</p>
                  <ul className="space-y-3 mb-8">
                    {option.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <svg className="w-5 h-5 text-amber-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-600 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full py-3 rounded-full bg-white border border-amber-600 text-amber-600 hover:bg-amber-50 transition-colors">
                    Reserve Now
                  </button>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
        
        {/* CTA Section */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="bg-gray-50 rounded-xl p-8 text-center mb-12"
        >
          <h2 className="text-3xl font-light text-gray-900 mb-4">
            Ready to Get Started?
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto mb-8">
            Contact us today to discuss your options or visit our store for a test ride.
            Our knowledgeable staff will help you find the perfect bike for your needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link href="/bikes">
              <button className="px-6 py-3 rounded-full bg-amber-600 hover:bg-amber-700 text-white transition-colors">
                Browse Bikes
              </button>
            </Link>
            <a href="tel:+1234567890">
              <button className="px-6 py-3 rounded-full bg-white border border-gray-300 text-gray-700 hover:border-amber-500 hover:text-amber-600 transition-colors">
                Call Us
              </button>
            </a>
          </div>
        </motion.section>
      </main>
      
      <Footer />
    </div>
  )
} 