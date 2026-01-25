'use client'

import React, { useState, useRef } from "react"
import { motion, AnimatePresence } from 'framer-motion'
import { addProduct, deleteProduct } from '@/app/actions'
import type { Category, Product } from '@/lib/data'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Trash2, Plus, Image as ImageIcon, Loader2, AlertTriangle, X } from 'lucide-react'
import { toast } from 'sonner'

interface InventoryTabProps {
  categories: Category[]
  products: Product[]
  onProductsChange: () => void
}

export function InventoryTab({ categories, products, onProductsChange }: InventoryTabProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  // Custom Delete Modal State
  const [productToDelete, setProductToDelete] = useState<string | null>(null)

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    imageUrl: '',
    availableColors: '',
    categoryId: '',
  })

  const CLOUDINARY_UPLOAD_PRESET = "meuble_preset"
  const CLOUDINARY_CLOUD_NAME = "dnlnxxdyo"

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    setIsUploading(true)
    const data = new FormData()
    data.append("file", file)
    data.append("upload_preset", CLOUDINARY_UPLOAD_PRESET)

    try {
      const res = await fetch(`https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/image/upload`, {
        method: "POST",
        body: data,
      })
      const fileData = await res.json()
      setFormData((prev) => ({ ...prev, imageUrl: fileData.secure_url }))
      toast.success("Image uploaded!")
    } catch (err) {
      toast.error("Upload failed")
    } finally { setIsUploading(false) }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.imageUrl) return toast.error("Upload an image first")
    setIsSubmitting(true)
    try {
      const result = await addProduct({
        ...formData,
        price: parseFloat(formData.price),
        categoryId: formData.categoryId || categories[0]?.id,
      })
      if (result.success) {
        toast.success('Product added!')
        setFormData({ name: '', description: '', price: '', imageUrl: '', availableColors: '', categoryId: '' })
        onProductsChange()
      }
    } finally { setIsSubmitting(false) }
  }

  const confirmDelete = async () => {
    if (!productToDelete) return
    const result = await deleteProduct(productToDelete)
    if (result.success) {
      toast.success('Product removed')
      onProductsChange()
    }
    setProductToDelete(null)
  }

  return (
    <div className="space-y-8">
      {/* FORM SECTION */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-gold-border/20 rounded-xl p-6 shadow-2xl">
        <h3 className="text-xl font-serif font-bold text-primary mb-6 italic">Nouveau Produit</h3>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input name="name" value={formData.name} onChange={handleInputChange} placeholder="Nom du produit" required className="bg-background/50 border-gold-border/20" />
            <Input name="price" type="number" value={formData.price} onChange={handleInputChange} placeholder="Prix (TND)" required className="bg-background/50 border-gold-border/20" />
          </div>
          <Textarea name="description" value={formData.description} onChange={handleInputChange} placeholder="Description" required className="bg-background/50 border-gold-border/20" />
          
          <div onClick={() => fileInputRef.current?.click()} className="group border-2 border-dashed border-gold-border/20 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:border-primary/50 transition-all bg-primary/5">
            {formData.imageUrl ? (
              <img src={formData.imageUrl} alt="Preview" className="h-40 w-40 object-cover rounded-lg border border-primary/20" />
            ) : (
              <>
                {isUploading ? <Loader2 className="animate-spin text-primary" /> : <ImageIcon size={40} className="text-primary/60 group-hover:text-primary" />}
                <p className="mt-2 text-sm text-muted-foreground group-hover:text-primary">Ajouter une photo</p>
              </>
            )}
          </div>
          <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />

          <Button type="submit" disabled={isSubmitting || isUploading} className="w-full bg-primary hover:bg-primary/90 text-black font-bold h-12">
            {isSubmitting ? 'Enregistrement...' : 'Ajouter au Catalogue'}
          </Button>
        </form>
      </motion.div>

      {/* LIST SECTION */}
      <div className="space-y-4">
        <h3 className="text-xl font-serif font-bold text-primary italic">Inventaire Actuel</h3>
        <div className="grid gap-3">
          {products.map((product) => (
            <div key={product.id} className="flex items-center gap-4 p-3 bg-card/50 border border-gold-border/10 rounded-xl hover:border-primary/30 transition-all">
              <img src={product.imageUrl} className="h-16 w-16 object-cover rounded-lg border border-gold-border/10" alt="" />
              <div className="flex-1">
                <h4 className="font-semibold text-white">{product.name}</h4>
                <p className="text-primary font-bold">{product.price} TND</p>
              </div>
              <button onClick={() => setProductToDelete(product.id)} className="p-2 text-destructive/70 hover:text-destructive hover:bg-destructive/10 rounded-full transition-all">
                <Trash2 size={20} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* LUXURY DELETE MODAL */}
      <AnimatePresence>
        {productToDelete && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setProductToDelete(null)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative bg-[#0A0A0A] border border-primary/30 p-8 rounded-2xl max-w-sm w-full shadow-[0_0_50px_rgba(212,175,55,0.1)] text-center">
              <div className="w-16 h-16 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mx-auto mb-4 border border-destructive/20">
                <AlertTriangle size={32} />
              </div>
              <h2 className="text-2xl font-serif font-bold text-white mb-2">Confirmation</h2>
              <p className="text-muted-foreground mb-8">Voulez-vous vraiment supprimer cet article du catalogue ?</p>
              <div className="flex gap-3">
                <button onClick={() => setProductToDelete(null)} className="flex-1 py-3 rounded-xl border border-white/10 text-white font-semibold hover:bg-white/5 transition-all">
                  Annuler
                </button>
                <button onClick={confirmDelete} className="flex-1 py-3 rounded-xl bg-destructive text-white font-semibold hover:bg-destructive/90 transition-all">
                  Supprimer
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}