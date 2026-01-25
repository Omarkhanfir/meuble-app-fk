'use client'

import { motion } from 'framer-motion'
import type { Product } from '@/lib/data'
import { Sheet, SheetContent, SheetHeader, SheetTitle } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import { X, MessageCircle } from 'lucide-react'

interface DetailDrawerProps {
  product: Product
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function DetailDrawer({ product, open, onOpenChange }: DetailDrawerProps) {
  const whatsappNumber = '+21626760023'
  const message = `Bonjour Meuble Faical Khanfir, je suis intéressé par le produit ${product.name}.`
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent side="right" className="w-full sm:w-[540px] overflow-y-auto">
        <SheetHeader className="mb-6">
          <SheetTitle className="text-2xl font-serif text-foreground">
            {product.name}
          </SheetTitle>
        </SheetHeader>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          {/* Product Image */}
          <div className="relative h-96 rounded-lg overflow-hidden bg-secondary border border-border/40">
            <img
              src={product.imageUrl || "/placeholder.svg"}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Price */}
          <div className="border-b border-border/20 pb-6">
            <p className="text-sm text-muted-foreground mb-2">Prix</p>
            <p className="text-4xl font-serif font-bold text-primary">
              {product.price.toFixed(2)} TND
            </p>
          </div>

          {/* Description */}
          <div className="border-b border-border/20 pb-6">
            <p className="text-sm font-semibold text-foreground mb-3">Description</p>
            <p className="text-base text-muted-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* Available Colors */}
          {product.availableColors && product.availableColors.length > 0 && (
            <div className="border-b border-border/20 pb-6">
              <p className="text-sm font-semibold text-foreground mb-3">Couleurs Disponibles</p>
              <div className="flex flex-wrap gap-2">
                {product.availableColors.map((color, idx) => (
                  <span
                    key={idx}
                    className="px-3 py-1 rounded-full bg-secondary text-sm text-foreground border border-border/40"
                  >
                    {color}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Availability */}
          <div className="border-b border-border/20 pb-6">
            <p className="text-sm font-semibold text-foreground mb-2">Disponibilité</p>
            <p className={product.isAvailable ? 'text-green-500 font-semibold' : 'text-destructive font-semibold'}>
              {product.isAvailable ? '✓ En Stock' : 'Indisponible'}
            </p>
          </div>

          {/* WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <Button
                className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground text-base font-bold flex items-center justify-center gap-2 rounded-lg transition-all duration-300"
              >
                <MessageCircle size={24} />
                Commander via WhatsApp
              </Button>
            </a>
          </motion.div>

          {/* Close Button */}
          <button
            onClick={() => onOpenChange(false)}
            className="absolute top-4 right-4 p-2 hover:bg-secondary rounded-lg transition-colors"
          >
            <X size={24} className="text-foreground" />
          </button>
        </motion.div>
      </SheetContent>
    </Sheet>
  )
}
