'use server'

import { db } from '@/lib/db' // This connects to your real Neon database
import { revalidatePath } from 'next/cache'

// --- CATEGORY ACTIONS ---

export async function getCategories() {
  try {
    return await db.category.findMany({
      orderBy: { createdAt: 'desc' }
    })
  } catch (error) {
    console.error('Failed to fetch categories:', error)
    return []
  }
}

export async function addCategory(name: string) {
  try {
    const category = await db.category.create({
      data: { name: name.trim() }
    })
    revalidatePath('/')
    return { success: true, category }
  } catch (error) {
    return { success: false, error: 'Category already exists or database error' }
  }
}

export async function deleteCategory(id: string) {
  try {
    await db.category.delete({ where: { id } })
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    return { success: false, error: 'Failed to delete category' }
  }
}

// --- PRODUCT ACTIONS ---

export async function getProducts() {
  try {
    return await db.product.findMany({
      include: { category: true },
      orderBy: { createdAt: 'desc' }
    })
  } catch (error) {
    console.error('Failed to fetch products:', error)
    return []
  }
}

export async function addProduct(data: {
  name: string
  description: string
  price: number
  imageUrl: string
  availableColors: string
  categoryId: string
}) {
  try {
    const product = await db.product.create({
      data: {
        name: data.name,
        description: data.description,
        price: data.price,
        imageUrl: data.imageUrl,
        availableColors: data.availableColors,
        categoryId: data.categoryId,
        isAvailable: true
      }
    })
    revalidatePath('/')
    return { success: true, product }
  } catch (error) {
    console.error('Prisma Error:', error)
    return { success: false, error: 'Failed to save product to database' }
  }
}

export async function deleteProduct(id: string) {
  try {
    await db.product.delete({ where: { id } })
    revalidatePath('/')
    return { success: true }
  } catch (error) {
    return { success: false, error: 'Failed to delete product' }
  }
}