import type React from "react"
import "./globals.css"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import Script from "next/script"
import MotionProvider from "./components/MotionProvider"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: {
    default: "PedalHub | Bikes for City, Trail & Road",
    template: "%s | PedalHub",
  },
  description: "Explore bikes, compare ownership and rental options, and request transparent workshop quotes from PedalHub.",
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  userScalable: true
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <MotionProvider>{children}</MotionProvider>
        <Script id="viewport-height-fix" strategy="afterInteractive">
          {`
            // Set the value of vh to the actual viewport height
            const updateVh = () => {
              let vh = window.innerHeight * 0.01;
              document.documentElement.style.setProperty('--vh', \`\${vh}px\`);
            };
            
            // Initial call and event listener
            updateVh();
            window.addEventListener('resize', updateVh);
            window.addEventListener('orientationchange', updateVh);
          `}
        </Script>
      </body>
    </html>
  )
}
