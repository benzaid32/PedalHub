"use client"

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
    description: "Choose a bike for the way you actually ride. Current stock, total price, and model-specific terms are confirmed before payment.",
    features: [
      "Current stock confirmed before payment",
      "Assembly options shown with the quote",
      "Model-specific warranty terms in writing",
      "Return terms shown before checkout",
      "Test rides available by appointment",
      "No unapproved workshop add-ons"
    ],
    ctaText: "Browse Bikes",
    ctaLink: "/bikes",
    highlight: false
  },
  {
    id: "subscribe",
    title: "Subscribe",
    description: "Ask about longer-term access without buying upfront. Available models and every recurring term are disclosed before signup.",
    features: [
      "Availability varies by bike model",
      "Maintenance scope listed per plan",
      "Upgrade windows shown before signup",
      "Coverage options disclosed upfront",
      "Support terms included in the quote",
      "Cancellation terms shown before checkout"
    ],
    ctaText: "View Plans",
    ctaLink: "#subscription-options",
    highlight: true
  },
  {
    id: "rent",
    title: "Rent",
    description: "Request a bike for a short ride, a day, or a longer stay. The total, equipment, deposit, and pickup terms are confirmed first.",
    features: [
      "Hourly, daily, and weekly requests",
      "Equipment options shown at booking",
      "Support terms confirmed before pickup",
      "Delivery subject to the service area",
      "Deposit terms shown upfront",
      "Ask about current purchase-credit offers"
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
    rateLabel: "Rate on request",
    description: "A simple starting point for selected everyday bikes.",
    features: [
      "Eligible models listed in your quote",
      "Maintenance scope stated upfront",
      "Upgrade terms shown before signup",
      "Cancellation terms in writing"
    ]
  },
  {
    id: "premium",
    name: "Premium",
    rateLabel: "Rate on request",
    description: "More model choice and workshop support, subject to availability.",
    features: [
      "Eligible models listed in your quote",
      "Workshop terms stated upfront",
      "Upgrade terms shown before signup",
      "Accessory options priced separately",
      "Cancellation terms in writing"
    ]
  },
  {
    id: "elite",
    name: "Elite",
    rateLabel: "Rate on request",
    description: "A tailored plan for riders who need broader model access.",
    features: [
      "Eligible models listed in your quote",
      "Workshop terms stated upfront",
      "Upgrade options depend on availability",
      "Accessory options priced separately",
      "Coverage options disclosed in writing",
      "A named contact for plan questions",
      "Cancellation terms in writing"
    ]
  }
]

// Define rental options
const rentalOptions = [
  {
    id: "hourly",
    name: "Hourly",
    description: "For a short local ride or a quick test of a bike style.",
    rateLabel: "Rate on request",
    features: [
      "Available bikes confirmed at booking",
      "Equipment options listed in the quote",
      "Minimum duration confirmed upfront",
      "ID and deposit terms disclosed first"
    ]
  },
  {
    id: "daily",
    name: "Daily",
    description: "For a full day of commuting, sightseeing, or trail time.",
    rateLabel: "Rate on request",
    features: [
      "Available bikes confirmed at booking",
      "Equipment options listed in the quote",
      "Return time confirmed before pickup",
      "Multi-day pricing shown when available",
      "ID and deposit terms disclosed first"
    ]
  },
  {
    id: "weekly",
    name: "Weekly",
    description: "For longer stays or a sustained trial of a riding routine.",
    rateLabel: "Rate on request",
    features: [
      "Available bikes confirmed at booking",
      "Equipment options listed in the quote",
      "Delivery quoted by service area",
      "Support scope confirmed upfront",
      "ID and deposit terms disclosed first"
    ]
  }
]

export default function BuyRentPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <Header />
      
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        {/* Hero section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-12 text-center sm:mb-16"
        >
          <h1 className="mb-4 text-3xl font-light leading-tight text-gray-900 sm:text-4xl">
            Choose How You <span className="text-amber-600">Ride</span>
          </h1>
          <p className="mx-auto max-w-3xl text-sm leading-6 text-gray-600 sm:text-base">
            Compare ways to buy, subscribe, or rent without placeholder pricing or hidden assumptions.
            Availability and the full total are confirmed before you commit.
          </p>
          <p className="mx-auto mt-5 max-w-2xl rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2 text-xs leading-5 text-amber-900 sm:rounded-full">
            Live rates depend on the bike, duration, and availability. Your quote includes the full current terms.
          </p>
        </motion.div>
        
        {/* Plans section */}
        <section id="plans" className="mb-16 scroll-mt-24 sm:mb-20">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex h-full flex-col overflow-hidden rounded-2xl border ${
                  plan.highlight 
                    ? 'border-amber-400 shadow-lg' 
                    : 'border-gray-200'
                }`}
              >
                <div className={`flex h-full flex-col p-5 sm:p-6 ${plan.highlight ? 'bg-amber-50' : 'bg-white'}`}>
                  <h3 className="text-2xl font-medium text-gray-900 mb-2">{plan.title}</h3>
                  <p className="mb-6 text-sm leading-6 text-gray-600 lg:min-h-24 xl:min-h-20">{plan.description}</p>
                  <ul className="mb-8 flex-1 space-y-3">
                    {plan.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <svg className="w-5 h-5 text-amber-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-600 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={plan.ctaLink}
                    className={`flex min-h-11 w-full items-center justify-center rounded-full py-3 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 ${
                      plan.highlight 
                        ? 'bg-amber-600 hover:bg-amber-700 text-white' 
                        : 'bg-white border border-amber-600 text-amber-600 hover:bg-amber-50'
                    }`}
                  >
                    {plan.ctaText}
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
        
        {/* Bike showcase */}
        <section className="mb-16 sm:mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 text-center sm:mb-10"
          >
            <h2 className="mb-4 text-2xl font-light text-gray-900 sm:text-3xl">
              Our Bike Collection
            </h2>
            <p className="mx-auto max-w-3xl text-sm leading-6 text-gray-600 sm:text-base">
              Explore our range of high-quality bikes, designed for every terrain and riding style.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {bikeStyles.map((bike, index) => (
              <motion.div
                key={bike.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="overflow-hidden rounded-2xl border border-gray-200 bg-white transition-shadow hover:shadow-md"
              >
                <div className="p-5 sm:p-6">
                  <div className="flex items-center mb-4">
                    <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mr-3">
                      <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        {bike.id === "road" && (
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
                  <p className="mb-6 text-sm leading-6 text-gray-600 lg:min-h-20">{bike.description}</p>
                  <div className="relative mb-6 h-48 overflow-hidden rounded-xl sm:h-52">
                    <Image
                      src={bike.image}
                      alt={`${bike.label} bike`}
                      fill
                      sizes="(max-width: 768px) 92vw, (max-width: 1024px) 44vw, 30vw"
                      style={{ objectFit: 'contain' }}
                    />
                  </div>
                  <Link
                    href="/bikes"
                    className="flex min-h-11 w-full items-center justify-center rounded-full border border-gray-300 py-2 text-gray-700 transition-colors hover:border-amber-500 hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                  >
                    View Details
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
        
        {/* Subscription options */}
        <section id="subscription-options" className="mb-16 scroll-mt-24 sm:mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 text-center sm:mb-10"
          >
            <h2 className="mb-4 text-2xl font-light text-gray-900 sm:text-3xl">
              Subscription Plans
            </h2>
            <p className="mx-auto max-w-3xl text-sm leading-6 text-gray-600 sm:text-base">
              Compare each option, then request the current eligible models, recurring rate,
              maintenance scope, and cancellation terms.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {subscriptionOptions.map((option, index) => (
              <motion.div
                key={option.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`flex h-full flex-col overflow-hidden rounded-2xl border ${
                  option.id === "premium" 
                    ? 'border-amber-400 shadow-lg' 
                    : 'border-gray-200'
                }`}
              >
                <div className={`flex h-full flex-col p-5 sm:p-6 ${option.id === "premium" ? 'bg-amber-50' : 'bg-white'}`}>
                  <h3 className="text-xl font-medium text-gray-900 mb-1">{option.name}</h3>
                  <div className="mb-4">
                    <span className="text-xl font-semibold text-gray-900">{option.rateLabel}</span>
                  </div>
                  <p className="mb-6 text-sm leading-6 text-gray-600 lg:min-h-12">{option.description}</p>
                  <ul className="mb-8 flex-1 space-y-3">
                    {option.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <svg className="w-5 h-5 text-amber-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-600 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`mailto:contact@pedalhub.com?subject=${encodeURIComponent(`${option.name} subscription plan`)}`}
                    className={`flex min-h-11 w-full items-center justify-center rounded-full py-3 font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 ${
                    option.id === "premium" 
                      ? 'bg-amber-600 hover:bg-amber-700 text-white' 
                      : 'bg-white border border-amber-600 text-amber-600 hover:bg-amber-50'
                  }`}
                  >
                    Choose Plan
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </section>
        
        {/* Rental options */}
        <section id="rental-options" className="mb-16 scroll-mt-24 sm:mb-20">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="mb-8 text-center sm:mb-10"
          >
            <h2 className="mb-4 text-2xl font-light text-gray-900 sm:text-3xl">
              Rental Options
            </h2>
            <p className="mx-auto max-w-3xl text-sm leading-6 text-gray-600 sm:text-base">
              Request a rental for a few hours, a day, or a longer stay. We confirm availability,
              equipment, deposit, delivery, and the total before booking.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {rentalOptions.map((option, index) => (
              <motion.div
                key={option.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-gray-200"
              >
                <div className="flex h-full flex-col p-5 sm:p-6">
                  <h3 className="text-xl font-medium text-gray-900 mb-1">{option.name}</h3>
                  <div className="mb-4">
                    <span className="text-xl font-semibold text-gray-900">{option.rateLabel}</span>
                  </div>
                  <p className="mb-6 text-sm leading-6 text-gray-600 lg:min-h-12">{option.description}</p>
                  <ul className="mb-8 flex-1 space-y-3">
                    {option.features.map((feature, i) => (
                      <li key={i} className="flex items-start">
                        <svg className="w-5 h-5 text-amber-500 mr-2 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-600 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <a
                    href={`mailto:contact@pedalhub.com?subject=${encodeURIComponent(`${option.name} bike rental`)}`}
                    className="flex min-h-11 w-full items-center justify-center rounded-full border border-amber-600 bg-white py-3 font-medium text-amber-600 transition-colors hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                  >
                    Reserve Now
                  </a>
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
          className="mb-12 rounded-2xl bg-gray-50 p-6 text-center sm:p-8 lg:p-10"
        >
          <h2 className="mb-4 text-2xl font-light text-gray-900 sm:text-3xl">
            Ready to Get Started?
          </h2>
          <p className="mx-auto mb-8 max-w-3xl text-sm leading-6 text-gray-600 sm:text-base">
            Email us with your terrain, riding position, budget, and preferred dates.
            We will reply with current models, complete terms, and test-ride availability.
          </p>
          <div className="flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
            <Link
              href="/bikes"
              className="flex min-h-11 w-full items-center justify-center rounded-full bg-amber-600 px-6 py-3 font-medium text-white transition-colors hover:bg-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 sm:w-auto"
            >
              Browse Bikes
            </Link>
            <a
              href="mailto:contact@pedalhub.com?subject=Help%20choosing%20a%20bike"
              className="flex min-h-11 w-full items-center justify-center rounded-full border border-gray-300 bg-white px-6 py-3 font-medium text-gray-700 transition-colors hover:border-amber-500 hover:text-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 sm:w-auto"
            >
              Email Us
            </a>
          </div>
        </motion.section>
      </main>
      
      <Footer />
    </div>
  )
}
