// Mock data store for the furniture catalog
export interface Category {
  id: string
  name: string
  createdAt: Date
}

export interface Product {
  id: string
  name: string
  description: string
  price: number
  imageUrl: string
  availableColors: string[]
  isAvailable: boolean
  categoryId: string
  createdAt: Date
  updatedAt: Date
}

// Initial mock data
export const mockCategories: Category[] = [
  { id: '1', name: 'Sofas', createdAt: new Date() },
  { id: '2', name: 'Chairs', createdAt: new Date() },
  { id: '3', name: 'Tables', createdAt: new Date() },
  { id: '4', name: 'Beds', createdAt: new Date() },
  { id: '5', name: 'Storage', createdAt: new Date() },
]

export const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Italian Leather Sofa',
    description: 'Luxurious Italian leather sofa with premium craftsmanship. Perfect for modern living spaces.',
    price: 4500,
    imageUrl: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=400&h=300&fit=crop',
    availableColors: ['Black', 'Cognac', 'Cream'],
    isAvailable: true,
    categoryId: '1',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '2',
    name: 'Velvet Accent Chair',
    description: 'Elegant velvet chair with gold accents. A statement piece for any room.',
    price: 1800,
    imageUrl: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=300&fit=crop',
    availableColors: ['Emerald', 'Navy', 'Burgundy'],
    isAvailable: true,
    categoryId: '2',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '3',
    name: 'Marble Coffee Table',
    description: 'Premium marble top table with brass base. Contemporary elegance.',
    price: 2200,
    imageUrl: 'https://images.unsplash.com/photo-1506439773649-6e0eb8cfb237?w=400&h=300&fit=crop',
    availableColors: ['White Marble', 'Black Marble'],
    isAvailable: true,
    categoryId: '3',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '4',
    name: 'Platform Bed Frame',
    description: 'Sleek platform bed with walnut wood finish. Minimalist design meets luxury.',
    price: 3500,
    imageUrl: 'https://images.unsplash.com/photo-1540932239986-310128078ceb?w=400&h=300&fit=crop',
    availableColors: ['Walnut', 'Oak', 'Ebony'],
    isAvailable: true,
    categoryId: '4',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '5',
    name: 'Storage Cabinet',
    description: 'Modern storage solution with glass doors and adjustable shelves.',
    price: 2800,
    imageUrl: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=300&fit=crop',
    availableColors: ['Black', 'White', 'Gray'],
    isAvailable: true,
    categoryId: '5',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
  {
    id: '6',
    name: 'Sectional Sofa',
    description: 'Modular sectional with customizable configuration. Perfect for large spaces.',
    price: 5500,
    imageUrl: 'https://images.unsplash.com/photo-1592078615290-033ee584e267?w=400&h=300&fit=crop',
    availableColors: ['Gray', 'Beige', 'Charcoal'],
    isAvailable: true,
    categoryId: '1',
    createdAt: new Date(),
    updatedAt: new Date(),
  },
]

// In-memory storage
let categories = [...mockCategories]
let products = [...mockProducts]

export const dataStore = {
  getCategories: () => categories,
  getProducts: () => products,
  getProductsByCategory: (categoryId: string) =>
    products.filter((p) => p.categoryId === categoryId),
  addProduct: (product: Product) => {
    products.push(product)
    return product
  },
  updateProduct: (id: string, updates: Partial<Product>) => {
    const index = products.findIndex((p) => p.id === id)
    if (index !== -1) {
      products[index] = { ...products[index], ...updates, updatedAt: new Date() }
      return products[index]
    }
    return null
  },
  deleteProduct: (id: string) => {
    products = products.filter((p) => p.id !== id)
  },
  addCategory: (category: Category) => {
    categories.push(category)
    return category
  },
  updateCategory: (id: string, updates: Partial<Category>) => {
    const index = categories.findIndex((c) => c.id === id)
    if (index !== -1) {
      categories[index] = { ...categories[index], ...updates }
      return categories[index]
    }
    return null
  },
  deleteCategory: (id: string) => {
    categories = categories.filter((c) => c.id !== id)
    products = products.filter((p) => p.categoryId !== id)
  },
}
