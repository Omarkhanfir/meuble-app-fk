'use client'

import React from "react"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { addCategory, deleteCategory } from '@/app/actions'
import type { Category } from '@/lib/data'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Trash2, Plus } from 'lucide-react'
import { toast } from 'sonner'

interface CategoriesTabProps {
  categories: Category[]
  onCategoriesChange: () => void
}

export function CategoriesTab({ categories, onCategoriesChange }: CategoriesTabProps) {
  const [newCategory, setNewCategory] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newCategory.trim()) {
      toast.error('Please enter a category name')
      return
    }

    setIsSubmitting(true)
    try {
      const result = await addCategory(newCategory)
      if (result.success) {
        toast.success('Category added successfully!')
        setNewCategory('')
        onCategoriesChange()
      } else {
        toast.error(result.error || 'Failed to add category')
      }
    } catch (error) {
      toast.error('An error occurred')
      console.error(error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleDeleteCategory = async (id: string, name: string) => {
    if (confirm(`Are you sure you want to delete "${name}"? All products in this category will be deleted.`)) {
      try {
        const result = await deleteCategory(id)
        if (result.success) {
          toast.success('Category deleted successfully!')
          onCategoriesChange()
        } else {
          toast.error(result.error || 'Failed to delete category')
        }
      } catch (error) {
        toast.error('An error occurred')
        console.error(error)
      }
    }
  }

  return (
    <div className="space-y-8">
      {/* Add Category Form */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-card border border-border/40 rounded-lg p-6 md:p-8"
      >
        <h3 className="text-xl font-serif font-bold text-primary mb-6">
          Add New Category
        </h3>

        <form onSubmit={handleAddCategory} className="flex flex-col sm:flex-row gap-3">
          <Input
            type="text"
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="e.g., Salons, Bedrooms, Dining..."
            className="flex-1"
          />
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            type="submit"
            disabled={isSubmitting}
            className="flex items-center justify-center gap-2 bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg font-semibold disabled:opacity-50 transition-all whitespace-nowrap"
          >
            <Plus size={20} />
            {isSubmitting ? 'Adding...' : 'Add'}
          </motion.button>
        </form>
      </motion.div>

      {/* Categories List */}
      <div>
        <h3 className="text-xl font-serif font-bold text-primary mb-4">
          Categories ({categories.length})
        </h3>

        {categories.length === 0 ? (
          <div className="text-center py-12 bg-card border border-border/40 rounded-lg">
            <p className="text-muted-foreground">
              No categories yet. Create your first category above!
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((category) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="flex items-center justify-between p-4 bg-card border border-border/40 rounded-lg hover:border-primary/50 transition-all group"
              >
                <h4 className="font-semibold text-foreground group-hover:text-primary transition-colors">
                  {category.name}
                </h4>
                <button
                  onClick={() => handleDeleteCategory(category.id, category.name)}
                  className="p-2 hover:bg-destructive/10 rounded-lg text-destructive opacity-0 group-hover:opacity-100 transition-all"
                >
                  <Trash2 size={18} />
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
