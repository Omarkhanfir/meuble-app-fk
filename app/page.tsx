'use client'

import { useState, useMemo } from 'react'
import { Navbar } from '@/components/navbar'
import { CatalogHeader } from '@/components/catalog/header'
import { CategoryFilter } from '@/components/catalog/category-filter'
import { ProductCard } from '@/components/catalog/product-card'
import { getCategories, getProducts } from '@/app/actions'
import { useEffect } from 'react'
import type { Category, Product } from '@/lib/data'

export default function Home() {
  const [categories, setCategories] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadData = async () => {
      try {
        const [categoriesData, productsData] = await Promise.all([
          getCategories(),
          getProducts(),
        ])
        setCategories(categoriesData)
        setProducts(productsData)
      } catch (error) {
        console.error('Failed to load data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  const filteredProducts = useMemo(() => {
    if (!selectedCategory) return products
    return products.filter((p) => p.categoryId === selectedCategory)
  }, [products, selectedCategory])

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <CatalogHeader />
      <CategoryFilter
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* Products Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {loading ? (
          <div className="flex items-center justify-center min-h-96">
            <p className="text-muted-foreground text-lg">Chargement des produits...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-96">
            <p className="text-muted-foreground text-lg mb-2">Aucun produit trouvé</p>
            <p className="text-muted-foreground text-sm">
              Veuillez sélectionner une autre catégorie
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {filteredProducts.map((product, idx) => (
              <div key={product.id} style={{ animationDelay: `${idx * 50}ms` }}>
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border/20 bg-card mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-serif font-bold text-primary text-lg mb-4">
                Meuble Faical Khanfir
              </h3>
              <p className="text-sm text-muted-foreground">
                Votre destination pour les meubles de luxe et d'élégance
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Contact</h4>
              <p className="text-sm text-muted-foreground">
                WhatsApp: <a href="tel:+21626760023" className="text-primary hover:underline">+216 26 760 023</a>
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">À Propos</h4>
              <p className="text-sm text-muted-foreground">
                Collection exclusive de meubles premium pour votre intérieur
              </p>
            </div>
          </div>
          <div className="border-t border-border/20 mt-8 pt-8 text-center">
            <p className="text-sm text-muted-foreground">
              © 2024 Meuble Faical Khanfir. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
