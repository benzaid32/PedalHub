import type React from "react"
import "./globals.css"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import Script from "next/script"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Pedahub - Bike Rental & Sales",
  description: "Your biking safety",
  generator: 'v0.dev',
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
    userScalable: true
  }
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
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



import './globals.css'