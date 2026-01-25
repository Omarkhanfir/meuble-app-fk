import React from "react"
import type { Metadata } from 'next'
import { Inter, Playfair_Display, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import { ClerkProvider } from '@clerk/nextjs'
import './globals.css'

const inter = Inter({ subsets: ["latin"], variable: '--font-sans' });
const playfair = Playfair_Display({ subsets: ["latin"], variable: '--font-serif', weight: ['400', '500', '600', '700'] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'Meuble Faical Khanfir - Luxury Furniture Catalog',
  description: 'Discover our exclusive collection of luxury furniture. Premium quality pieces crafted for elegance and sophistication.',
  icons: {
    icon: '/fk-logo.jpg',
    apple: '/fk-logo.jpg',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <ClerkProvider>
      <html lang="en" className={`${inter.variable} ${playfair.variable}`} suppressHydrationWarning>
        <body className={`font-sans antialiased bg-background text-foreground`}>
          {children}
          <Analytics />
        </body>
      </html>
    </ClerkProvider>
  )
}