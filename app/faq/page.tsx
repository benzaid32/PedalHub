"use client"

import React, { useState } from 'react'
import Header from "../components/Header"
import Footer from "../components/Footer"
import { motion } from "framer-motion"

const faqs = [
  {
    question: "How do I choose the right bike for me?",
    answer: "Selecting the right bike depends on your intended use, terrain, fitness level, and budget. Our Urban bikes are perfect for city commutes, Mountain bikes for off-road adventures, and Racing bikes for speed enthusiasts. Visit our Bikes page to explore options or contact us for personalized recommendations."
  },
  {
    question: "Do you offer bike maintenance services?",
    answer: "Yes, we offer comprehensive maintenance services including tune-ups, repairs, cleaning, and component upgrades. Check our Services page for details on maintenance packages and pricing."
  },
  {
    question: "What's your return policy?",
    answer: "We offer a 30-day satisfaction guarantee on all new bikes. If you're not completely satisfied, you can return the bike in its original condition for a full refund or exchange. Rental equipment must be returned in good condition by the agreed return date."
  },
  {
    question: "Can I rent a bike before deciding to buy?",
    answer: "Absolutely! Our 'Try Before You Buy' program allows you to rent any bike model and deduct the rental cost from your purchase if you decide to buy. This is a great way to ensure the bike suits your needs before committing."
  },
  {
    question: "Do you offer delivery services?",
    answer: "Yes, we offer free local delivery for purchases over $500. For rentals and other purchases, delivery is available within a 25-mile radius for a small fee. Please contact us for specific delivery rates to your location."
  },
  {
    question: "What accessories do you recommend for new cyclists?",
    answer: "We recommend essential accessories including a quality helmet, bike lock, front and rear lights, water bottle and cage, and a basic repair kit. Additional accessories like racks, fenders, or specialized clothing depend on your riding style and needs."
  },
  {
    question: "How often should I service my bike?",
    answer: "For regular riders, we recommend a basic service every 3-6 months. This includes checking brakes, gears, tire pressure, and chain lubrication. A comprehensive service is recommended annually, including component inspection and replacement as needed."
  },
  {
    question: "Do you offer financing options?",
    answer: "Yes, we offer several financing options to make your purchase more affordable. These include layaway plans, monthly payment options, and seasonal promotions. Visit our Buy/Rent page or speak with our staff to learn more."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="min-h-screen bg-white">
      <Header />
      
      <main className="max-w-5xl mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-light text-gray-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-gray-600 max-w-3xl mx-auto">
            Find answers to common questions about our bikes, services, and policies. 
            Can't find what you're looking for? Contact us directly.
          </p>
        </motion.div>
        
        <div className="space-y-4 max-w-3xl mx-auto">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.1 }}
              className="border border-gray-200 rounded-lg overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center p-5 text-left"
              >
                <span className="font-medium text-gray-900">{faq.question}</span>
                <svg
                  className={`w-5 h-5 text-gray-500 transition-transform ${
                    openIndex === index ? "transform rotate-180" : ""
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              
              <motion.div
                initial={false}
                animate={{
                  height: openIndex === index ? "auto" : 0,
                  opacity: openIndex === index ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="p-5 pt-0 text-gray-600 bg-gray-50">
                  {faq.answer}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
        
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-16 text-center p-8 bg-gray-50 rounded-lg"
        >
          <h2 className="text-2xl font-light text-gray-900 mb-4">Still have questions?</h2>
          <p className="text-gray-600 mb-6">
            Our team is here to help with any other questions you might have.
          </p>
          <a
            href="mailto:contact@pedalhub.com"
            className="inline-block bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-full transition-colors"
          >
            Contact Us
          </a>
        </motion.div>
      </main>
      
      <Footer />
    </div>
  )
} 