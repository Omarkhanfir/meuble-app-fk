'use client'

import { motion } from 'framer-motion'
import Image from 'next/image'

export function CatalogHeader() {
  return (
    <header className="border-b border-border/20 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <div className="flex items-center justify-center mb-6">
            <Image
              src="/fk-logo.jpg"
              alt="FK Logo"
              width={80}
              height={80}
              className="rounded-full"
            />
          </div>
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-4">
            FK - Meuble Faical Khanfir
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover our exclusive collection of luxury furniture, crafted with precision and elegance
          </p>
        </motion.div>
      </div>
    </header>
  )
}
