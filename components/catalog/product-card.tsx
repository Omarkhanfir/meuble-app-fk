'use client'

import { motion } from 'framer-motion'
import { useState } from 'react'
import type { Product } from '@/lib/data'
import { ShoppingCart } from 'lucide-react'
import { DetailDrawer } from './detail-drawer'

interface ProductCardProps {
  product: Product
}

export function ProductCard({ product }: ProductCardProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
        className="group cursor-pointer"
      >
        <div
          onClick={() => setIsOpen(true)}
          className="relative overflow-hidden rounded-lg border border-border/40 bg-card hover:border-primary/50 transition-all duration-300"
        >
          {/* Product Image */}
          <div className="relative h-64 md:h-80 w-full overflow-hidden bg-secondary">
            <img
              src={product.imageUrl || "/placeholder.svg"}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />

            {/* Overlay with Price */}
            <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
              <div className="text-center">
                <p className="text-primary text-3xl font-bold font-serif mb-3">
                  {product.price.toFixed(2)} TND
                </p>
                <button className="flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors">
                  <ShoppingCart size={20} />
                  View Details
                </button>
              </div>
            </div>

            {/* Availability Badge */}
            {!product.isAvailable && (
              <div className="absolute top-4 right-4 bg-destructive text-destructive-foreground px-3 py-1 rounded-full text-xs font-semibold">
                Unavailable
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="p-4 md:p-6">
            <h3 className="text-lg font-serif font-bold text-foreground mb-2 line-clamp-2">
              {product.name}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
              {product.description}
            </p>
            <div className="flex items-center justify-between">
              <p className="text-primary font-bold text-lg">
                {product.price.toFixed(2)} TND
              </p>
              {product.availableColors && product.availableColors.length > 0 && (
                <div className="text-xs text-muted-foreground">
                  {product.availableColors.length} colors
                </div>
              )}
            </div>
          </div>
        </div>
      </motion.div>

      <DetailDrawer product={product} open={isOpen} onOpenChange={setIsOpen} />
    </>
  )
}
