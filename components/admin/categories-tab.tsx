'use client'

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { addCategory, deleteCategory } from '@/app/actions'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Trash2, Plus, Loader2 } from 'lucide-react'
import { toast } from 'sonner'

// We define the type here to match your Prisma database exactly
interface Category {
  id: string
  name: string
}

interface CategoriesTabProps {
  categories: Category[]
  onCategoriesChange: () => void
}

export function CategoriesTab({ categories, onCategoriesChange }: CategoriesTabProps) {
  const [newCategory, setNewCategory] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newCategory.trim()) return toast.error('Entrez un nom de catégorie')

    setIsSubmitting(true)
    try {
      const result = await addCategory(newCategory)
      if (result.success) {
        toast.success('Catégorie ajoutée !')
        setNewCategory('')
        onCategoriesChange() // This refreshes the list on the screen
      } else {
        toast.error(result.error || 'Erreur lors de l\'ajout')
      }
    } catch (error) {
      toast.error('Erreur de connexion')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDelete = async (id: string) => {
    if (!confirm('Voulez-vous supprimer cette catégorie ?')) return
    
    const result = await deleteCategory(id)
    if (result.success) {
      toast.success('Supprimé')
      onCategoriesChange()
    } else {
      toast.error('Erreur lors de la suppression')
    }
  }

  return (
    <div className="space-y-8">
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-gold-border/20 rounded-xl p-6">
        <h3 className="text-xl font-serif font-bold text-primary mb-6 italic">Gérer les Catégories</h3>
        
        <form onSubmit={handleAddCategory} className="flex gap-3">
          <Input
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="Ex: Salons, Chambres..."
            className="bg-background/50 border-gold-border/20"
          />
          <Button type="submit" disabled={isSubmitting} className="bg-primary text-black font-bold">
            {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : <Plus size={20} />}
            Ajouter
          </Button>
        </form>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <div key={cat.id} className="flex items-center justify-between p-4 bg-card/50 border border-gold-border/10 rounded-xl group hover:border-primary/40 transition-all">
            <span className="font-semibold text-white">{cat.name}</span>
            <button onClick={() => handleDelete(cat.id)} className="p-2 text-destructive/60 hover:text-destructive hover:bg-destructive/10 rounded-lg">
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}