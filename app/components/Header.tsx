"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"

const navItems = [
  { href: "/", label: "Home" },
  { href: "/bikes", label: "Bikes" },
  { href: "/services", label: "Services" },
  { href: "/accessories", label: "Accessories" },
  { href: "/faq", label: "FAQ" },
]

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const pathname = usePathname()

  const isActive = (href: string) =>
    href === "/" ? pathname === href : pathname.startsWith(href)

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-[100] isolate w-full border-b border-gray-100 bg-white px-4 py-3 shadow-[0_8px_30px_-24px_rgba(15,23,42,0.4)] sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-[1600px] items-center justify-between">
        <div className="relative z-10">
          <Link
            href="/"
            className="rounded-md text-xl font-medium tracking-tight text-gray-800 transition-colors hover:text-gray-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-4"
            onClick={() => setIsMenuOpen(false)}
          >
            Pedal<span className="font-bold text-amber-600">Hub</span>
          </Link>
        </div>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {navItems.map((item) => {
            const active = isActive(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`relative rounded-md py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 ${
                  active ? "text-gray-950" : "text-gray-600 hover:text-gray-950"
                }`}
              >
                {item.label}
                <span
                  className={`absolute inset-x-0 -bottom-0.5 mx-auto h-0.5 rounded-full bg-amber-500 transition-all ${
                    active ? "w-full opacity-100" : "w-0 opacity-0"
                  }`}
                  aria-hidden="true"
                />
              </Link>
            )
          })}
        </nav>

        <Link
          href="/buy-rent"
          aria-current={isActive("/buy-rent") ? "page" : undefined}
          className={`hidden min-h-10 items-center rounded-full border px-5 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 focus-visible:ring-offset-2 lg:flex ${
            isActive("/buy-rent")
              ? "border-amber-600 bg-amber-600 text-white"
              : "border-amber-600/50 bg-transparent text-amber-700 hover:bg-amber-50"
          }`}
        >
          Buy / Rent
        </Link>

        <button
          className="relative z-10 min-h-11 min-w-11 touch-manipulation rounded-full p-2 text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500 lg:hidden"
          onClick={() => setIsMenuOpen((open) => !open)}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
        >
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            {isMenuOpen ? (
              <path d="M18 6 6 18M6 6l12 12" />
            ) : (
              <path d="M4 12h16M4 6h16M4 18h16" />
            )}
          </svg>
        </button>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              id="mobile-navigation"
              className="absolute left-0 right-0 top-full z-0 border-b border-gray-100 bg-white px-4 shadow-xl shadow-gray-900/5 lg:hidden"
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <nav className="mx-auto flex max-w-[1600px] flex-col py-3" aria-label="Mobile navigation">
                {navItems.map((item) => {
                  const active = isActive(item.href)
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`touch-manipulation rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                        active
                          ? "bg-amber-50 text-amber-800"
                          : "text-gray-700 hover:bg-gray-50 hover:text-gray-950"
                      }`}
                      onClick={() => setIsMenuOpen(false)}
                    >
                      {item.label}
                    </Link>
                  )
                })}
                <Link
                  href="/buy-rent"
                  className="mt-2 touch-manipulation rounded-lg bg-amber-600 px-3 py-3 text-center text-base font-semibold text-white transition-colors hover:bg-amber-700"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Buy / Rent
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
      <div className="h-[69px] shrink-0 lg:h-[65px]" aria-hidden="true" />
    </>
  )
}
