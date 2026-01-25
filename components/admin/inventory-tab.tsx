'use client'

import React, { useState, useRef } from "react"
import { motion, AnimatePresence } from 'framer-motion'
import { addProduct, deleteProduct } from '@/app/actions'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Trash2, Plus, Image as ImageIcon, Loader2, AlertTriangle } from 'lucide-react'
import { toast } from 'sonner'

interface InventoryTabProps {
  categories: any[]
  products: any[]
  onProductsChange: () => void
}

export function InventoryTab({ categories, products, onProductsChange }: InventoryTabProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isUploading, setIsUploading] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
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
      toast.success("Image chargée !")
    } catch (err) {
      toast.error("Échec de l'upload")
    } finally { setIsUploading(false) }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!formData.imageUrl) return toast.error("Ajoutez une photo d'abord")
    if (!formData.categoryId) return toast.error("Sélectionnez une catégorie")
    
    setIsSubmitting(true)
    try {
      const result = await addProduct({
        ...formData,
        price: parseFloat(formData.price),
      })
      if (result.success) {
        toast.success('Produit ajouté !')
        setFormData({ name: '', description: '', price: '', imageUrl: '', availableColors: '', categoryId: '' })
        onProductsChange()
      }
    } finally { setIsSubmitting(false) }
  }

  const confirmDelete = async () => {
    if (!productToDelete) return
    const result = await deleteProduct(productToDelete)
    if (result.success) {
      toast.success('Supprimé !')
      onProductsChange()
    }
    setProductToDelete(null)
  }

  return (
    <div className="space-y-8">
      {/* FORM SECTION */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-gold-border/20 rounded-xl p-6">
        <h3 className="text-xl font-serif font-bold text-primary mb-6">Nouveau Produit</h3>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input name="name" value={formData.name} onChange={handleInputChange} placeholder="Nom" required />
            <Input name="price" type="number" value={formData.price} onChange={handleInputChange} placeholder="Prix (TND)" required />
          </div>
          
          <select 
            name="categoryId" 
            value={formData.categoryId} 
            onChange={handleInputChange} 
            className="w-full h-10 px-3 rounded-md border border-gold-border/20 bg-background text-sm text-foreground"
            required
          >
            <option value="">Sélectionner une catégorie</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>{cat.name}</option>
            ))}
          </select>

          <Textarea name="description" value={formData.description} onChange={handleInputChange} placeholder="Description" required />
          
          <div onClick={() => fileInputRef.current?.click()} className="border-2 border-dashed border-gold-border/20 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer bg-primary/5">
            {formData.imageUrl ? (
              <img src={formData.imageUrl} alt="Preview" className="h-40 w-40 object-cover rounded-lg" />
            ) : (
              <>
                {isUploading ? <Loader2 className="animate-spin" /> : <ImageIcon size={40} className="text-primary/60" />}
                <p className="mt-2 text-sm text-muted-foreground">Télécharger une photo</p>
              </>
            )}
          </div>
          <input type="file" ref={fileInputRef} onChange={handleImageUpload} accept="image/*" className="hidden" />

          <Button type="submit" disabled={isSubmitting || isUploading} className="w-full bg-primary text-black font-bold h-12">
            {isSubmitting ? 'Enregistrement...' : 'Enregistrer le Produit'}
          </Button>
        </form>
      </motion.div>

      {/* LIST SECTION */}
      <div className="grid gap-3">
        {products.map((product) => (
          <div key={product.id} className="flex items-center gap-4 p-3 bg-card/50 border border-gold-border/10 rounded-xl">
            <img src={product.imageUrl} className="h-16 w-16 object-cover rounded-lg" alt="" />
            <div className="flex-1">
              <h4 className="font-semibold text-white">{product.name}</h4>
              <p className="text-primary font-bold">{product.price} TND</p>
            </div>
            <button onClick={() => setProductToDelete(product.id)} className="text-destructive"><Trash2 size={20} /></button>
          </div>
        ))}
      </div>

      {/* LUXURY DELETE MODAL */}
      <AnimatePresence>
        {productToDelete && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setProductToDelete(null)} className="absolute inset-0 bg-black/80 backdrop-blur-sm" />
            <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }} className="relative bg-[#0A0A0A] border border-primary/30 p-8 rounded-2xl max-w-sm w-full text-center">
              <AlertTriangle className="mx-auto mb-4 text-destructive" size={48} />
              <h2 className="text-2xl font-serif font-bold text-white mb-2">Supprimer?</h2>
              <p className="text-muted-foreground mb-8">Voulez-vous vraiment retirer cet article du catalogue ?</p>
              <div className="flex gap-3">
                <Button onClick={() => setProductToDelete(null)} variant="outline" className="flex-1">Non</Button>
                <Button onClick={confirmDelete} variant="destructive" className="flex-1">Oui, Supprimer</Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}