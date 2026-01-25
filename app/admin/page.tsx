'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { SignedIn, SignedOut, SignIn } from '@clerk/nextjs'
import { Navbar } from '@/components/navbar'
import { AdminHeader } from '@/components/admin/header'
import { InventoryTab } from '@/components/admin/inventory-tab'
import { CategoriesTab } from '@/components/admin/categories-tab'
import { getCategories, getProducts } from '@/app/actions'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import type { Category, Product } from '@/lib/data'

function AdminDashboard() {
  const [categories, setCategories] = useState<Category[]>([])
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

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

  useEffect(() => {
    loadData()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <AdminHeader />
        <div className="flex items-center justify-center min-h-96">
          <p className="text-muted-foreground text-lg">Loading admin dashboard...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <AdminHeader />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <Tabs defaultValue="inventory" className="w-full">
            <TabsList className="grid w-full max-w-md grid-cols-2 mb-8 bg-card border border-border/40">
              <TabsTrigger value="inventory" className="font-semibold">
                Inventory
              </TabsTrigger>
              <TabsTrigger value="categories" className="font-semibold">
                Categories
              </TabsTrigger>
            </TabsList>

            <TabsContent value="inventory" className="space-y-6">
              <InventoryTab
                categories={categories}
                products={products}
                onProductsChange={loadData}
              />
            </TabsContent>

            <TabsContent value="categories" className="space-y-6">
              <CategoriesTab
                categories={categories}
                onCategoriesChange={loadData}
              />
            </TabsContent>
          </Tabs>
        </motion.div>
      </main>
    </div>
  )
}

export default function AdminPage() {
  return (
    <>
      <SignedIn>
        <AdminDashboard />
      </SignedIn>
      <SignedOut>
        <div className="min-h-screen bg-background">
          <Navbar />
          <div className="flex items-center justify-center min-h-[calc(100vh-64px)] p-4">
            <div className="w-full max-w-md">
              <div className="mb-8 text-center">
                <h1 className="text-3xl font-serif font-bold text-primary mb-2">FK Admin</h1>
                <p className="text-muted-foreground">Sign in to access the admin dashboard</p>
              </div>
              <div className="flex justify-center">
                <SignIn routing="hash" />
              </div>
            </div>
          </div>
        </div>
      </SignedOut>
    </>
  )
}
