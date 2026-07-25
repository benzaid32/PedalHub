"use client"

import React, { useState } from 'react'
import Header from "../components/Header"
import Footer from "../components/Footer"
import { motion } from "framer-motion"

const faqs = [
  {
    question: "How do I choose the right bike for me?",
    answer: "Start with intended use, terrain, riding position, fit, and budget. Road-oriented city bikes suit paved commutes, mountain bikes are intended for rougher terrain, and racing categories favor a faster road position. Compare the categories on the Bikes page, then confirm the current model specifications before booking."
  },
  {
    question: "Do you offer bike maintenance services?",
    answer: "The Services page outlines tune-ups, workshop service, and performance setup. We inspect the bike first and confirm the scope, price, and timing before any work begins."
  },
  {
    question: "What's your return policy?",
    answer: "Return and warranty terms depend on the bike and purchase agreement. We confirm the applicable terms in writing before payment. Rental return conditions and timing are also included in the booking confirmation."
  },
  {
    question: "Can I rent a bike before deciding to buy?",
    answer: "You can ask to rent an available model before buying. If a purchase-credit offer is currently available, it will be shown in your written quote before you book; it is not assumed."
  },
  {
    question: "Do you offer delivery services?",
    answer: "Delivery availability and cost depend on your location, the bike, and the booking dates. Contact us with your postcode or address and we will confirm the current service area and full fee before booking."
  },
  {
    question: "What accessories do you recommend for new cyclists?",
    answer: "We recommend essential accessories including a quality helmet, bike lock, front and rear lights, water bottle and cage, and a basic repair kit. Additional accessories like racks, fenders, or specialized clothing depend on your riding style and needs."
  },
  {
    question: "How often should I service my bike?",
    answer: "Service timing depends on the manufacturer, mileage, weather, terrain, and storage. Inspect tires, brakes, lights, and the drivetrain before riding, follow the bike manufacturer's schedule, and book an inspection when braking, steering, or shifting changes."
  },
  {
    question: "Do you offer financing options?",
    answer: "Payment and financing options can change. Ask us for the current available methods, total cost, and written terms before choosing a bike."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <Header />
      
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-10 text-center sm:mb-12"
        >
          <h1 className="mb-4 text-3xl font-light leading-tight text-gray-900 sm:text-4xl">Frequently Asked Questions</h1>
          <p className="mx-auto max-w-3xl text-sm leading-6 text-gray-600 sm:text-base">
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
              className="overflow-hidden rounded-xl border border-gray-200 bg-white transition-shadow hover:shadow-sm"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="flex min-h-14 w-full items-center justify-between gap-4 p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-amber-500 sm:p-5"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <span className="text-sm font-medium leading-6 text-gray-900 sm:text-base">{faq.question}</span>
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
                id={`faq-answer-${index}`}
                initial={false}
                animate={{
                  height: openIndex === index ? "auto" : 0,
                  opacity: openIndex === index ? 1 : 0
                }}
                transition={{ duration: 0.3 }}
                className="overflow-hidden"
              >
                <div className="bg-gray-50 p-4 pt-0 text-sm leading-6 text-gray-600 sm:p-5 sm:pt-0 sm:text-base">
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
          className="mt-12 rounded-2xl bg-gray-50 p-6 text-center sm:mt-16 sm:p-8"
        >
          <h2 className="text-2xl font-light text-gray-900 mb-4">Still have questions?</h2>
          <p className="text-gray-600 mb-6">
            Our team is here to help with any other questions you might have.
          </p>
          <a
            href="mailto:contact@pedalhub.com?subject=PedalHub%20question"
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
