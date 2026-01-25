'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { addCategory, deleteCategory } from '@/app/actions'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Trash2, Plus, Loader2, AlertTriangle } from 'lucide-react'
import { toast } from 'sonner'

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
  
  // Custom Delete Modal State
  const [categoryToDelete, setCategoryToDelete] = useState<{id: string, name: string} | null>(null)

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newCategory.trim()) return toast.error('Entrez un nom de catégorie')

    setIsSubmitting(true)
    try {
      const result = await addCategory(newCategory)
      if (result.success) {
        toast.success('Catégorie ajoutée !')
        setNewCategory('')
        onCategoriesChange()
      } else {
        toast.error(result.error || 'Erreur lors de l\'ajout')
      }
    } catch (error) {
      toast.error('Erreur de connexion')
    } finally {
      setIsSubmitting(false)
    }
  }

  const confirmDelete = async () => {
    if (!categoryToDelete) return
    
    const result = await deleteCategory(categoryToDelete.id)
    if (result.success) {
      toast.success('Catégorie supprimée')
      onCategoriesChange()
    } else {
      toast.error('Erreur lors de la suppression')
    }
    setCategoryToDelete(null)
  }

  return (
    <div className="space-y-8">
      {/* ADD CATEGORY FORM */}
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="bg-card border border-gold-border/20 rounded-xl p-6">
        <h3 className="text-xl font-serif font-bold text-primary mb-6 italic">Gérer les Catégories</h3>
        
        <form onSubmit={handleAddCategory} className="flex gap-3">
          <Input
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="Ex: Salons, Chambres..."
            className="bg-background/50 border-gold-border/20"
          />
          <Button type="submit" disabled={isSubmitting} className="bg-primary text-black font-bold px-8">
            {isSubmitting ? <Loader2 className="animate-spin" size={20} /> : <Plus size={20} />}
            Ajouter
          </Button>
        </form>
      </motion.div>

      {/* CATEGORIES LIST */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {categories.map((cat) => (
          <div key={cat.id} className="flex items-center justify-between p-4 bg-card/50 border border-gold-border/10 rounded-xl group hover:border-primary/40 transition-all">
            <span className="font-semibold text-white">{cat.name}</span>
            <button 
              onClick={() => setCategoryToDelete({id: cat.id, name: cat.name})} 
              className="p-2 text-destructive/60 hover:text-destructive hover:bg-destructive/10 rounded-lg transition-colors"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>

      {/* LUXURY DELETE MODAL */}
      <AnimatePresence>
        {categoryToDelete && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setCategoryToDelete(null)} 
              className="absolute inset-0 bg-black/80 backdrop-blur-sm" 
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }} 
              animate={{ scale: 1, opacity: 1 }} 
              exit={{ scale: 0.9, opacity: 0 }} 
              className="relative bg-[#0A0A0A] border border-primary/30 p-8 rounded-2xl max-w-sm w-full text-center shadow-[0_0_50px_rgba(212,175,55,0.1)]"
            >
              <div className="w-16 h-16 bg-destructive/10 text-destructive rounded-full flex items-center justify-center mx-auto mb-4 border border-destructive/20">
                <AlertTriangle size={32} />
              </div>
              <h2 className="text-2xl font-serif font-bold text-white mb-2">Attention</h2>
              <p className="text-muted-foreground mb-1">Voulez-vous supprimer la catégorie </p>
              <p className="text-primary font-bold mb-8 italic">"{categoryToDelete.name}" ?</p>
              
              <div className="flex gap-3">
                <button 
                  onClick={() => setCategoryToDelete(null)} 
                  className="flex-1 py-3 rounded-xl border border-white/10 text-white font-semibold hover:bg-white/5 transition-all"
                >
                  Annuler
                </button>
                <button 
                  onClick={confirmDelete} 
                  className="flex-1 py-3 rounded-xl bg-destructive text-white font-semibold hover:bg-destructive/90 transition-all shadow-lg shadow-destructive/20"
                >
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