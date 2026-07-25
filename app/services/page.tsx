"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, CheckCircle2, Clock3, Gauge, ShieldCheck, Wrench } from "lucide-react"
import Header from "../components/Header"
import Footer from "../components/Footer"

const services = [
  {
    title: "Essential Tune-Up",
    description: "A complete safety and performance check for smooth, reliable everyday riding.",
    price: "Quote after inspection",
    turnaround: "Timing confirmed at drop-off",
    icon: Gauge,
    features: ["Brake and gear adjustment", "Chain clean and lubrication", "Tire and safety inspection"],
  },
  {
    title: "Full Workshop Service",
    description: "A deep mechanical reset for high-mileage bikes and riders preparing for a new season.",
    price: "Quote after inspection",
    turnaround: "Timing confirmed at drop-off",
    icon: Wrench,
    features: ["Full drivetrain service", "Wheel and bearing inspection", "Complete torque and safety check"],
  },
  {
    title: "Performance Setup",
    description: "Precision fit and component tuning tailored to your body, goals, and riding style.",
    price: "Quote after assessment",
    turnaround: "By appointment",
    icon: ShieldCheck,
    features: ["Rider position assessment", "Suspension and cockpit setup", "Personalized upgrade advice"],
  },
]

const process = [
  { step: "01", title: "Book", copy: "Choose a service and a time that works for you." },
  { step: "02", title: "Inspect", copy: "We assess the bike and confirm the work before starting." },
  { step: "03", title: "Ride", copy: "Collect a fully checked bike, ready for the road or trail." },
]

export default function ServicesPage() {
  return (
    <div className="flex min-h-dvh flex-col bg-white">
      <Header />

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-gray-100">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div className="absolute -right-24 top-0 h-72 w-72 rounded-full bg-amber-100/70 blur-3xl" />
            <div className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-emerald-100/50 blur-3xl" />
          </div>
          <motion.div
            className="relative mx-auto max-w-6xl px-4 py-14 text-center sm:px-6 sm:py-20 lg:px-8 lg:py-24"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <span className="mb-4 inline-flex rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-amber-800">
              Expert bike care
            </span>
            <h1 className="mx-auto max-w-3xl text-3xl font-light leading-tight text-gray-950 sm:text-4xl lg:text-5xl">
              Know what your bike needs <span className="text-amber-600">before work begins</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
              Routine adjustments, mechanical service, and rider setup all begin with an inspection and a confirmed scope.
            </p>
            <Link
              href="mailto:contact@pedalhub.com?subject=Bike%20service%20booking"
              className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-gray-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-amber-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
            >
              Book a service <ArrowRight className="h-4 w-4" />
            </Link>
          </motion.div>
        </section>

        <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20" aria-labelledby="service-options">
          <div className="mb-9 text-center sm:mb-12">
            <h2 id="service-options" className="text-2xl font-light text-gray-950 sm:text-3xl">
              Workshop services
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
              We inspect first, confirm the scope, price, and timing, then start only with your approval.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.article
                  key={service.title}
                  className="flex h-full flex-col rounded-2xl border border-gray-200 bg-white p-6 shadow-[0_18px_55px_-42px_rgba(15,23,42,0.55)] transition-all hover:-translate-y-1 hover:border-amber-200 hover:shadow-[0_24px_65px_-40px_rgba(15,23,42,0.45)]"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                >
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-50 text-amber-700">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-950">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-gray-600">{service.description}</p>
                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-gray-950 px-3 py-1 text-xs font-semibold text-white">{service.price}</span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-gray-100 px-3 py-1 text-xs text-gray-600">
                      <Clock3 className="h-3.5 w-3.5" /> {service.turnaround}
                    </span>
                  </div>
                  <ul className="mt-6 flex-1 space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2 text-sm leading-5 text-gray-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link
                    href={`mailto:contact@pedalhub.com?subject=${encodeURIComponent(service.title)}`}
                    className="mt-7 inline-flex min-h-11 items-center justify-center rounded-full border border-amber-600 px-5 py-2 text-sm font-semibold text-amber-700 transition-colors hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2"
                  >
                    Book this service
                  </Link>
                </motion.article>
              )
            })}
          </div>
        </section>

        <section className="bg-gray-950 text-white">
          <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
            <div className="mb-9 text-center">
              <h2 className="text-2xl font-light sm:text-3xl">Simple from drop-off to ride-out</h2>
            </div>
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
              {process.map((item) => (
                <div key={item.step} className="text-center sm:text-left">
                  <span className="text-xs font-bold tracking-[0.2em] text-amber-400">{item.step}</span>
                  <h3 className="mt-2 text-lg font-semibold">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-300">{item.copy}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
