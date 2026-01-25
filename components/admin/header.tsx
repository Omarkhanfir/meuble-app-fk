'use client'

import { UserButton } from '@clerk/nextjs'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'

export function AdminHeader() {
  const router = useRouter()

  return (
    <header className="border-b border-border/20 bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-between">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="text-2xl font-serif font-bold text-primary cursor-pointer hover:text-primary/80 transition-colors" onClick={() => router.push('/')}>
            FK Admin
          </h1>
          <p className="text-xs text-muted-foreground">Admin Dashboard</p>
        </motion.div>
        <div className="flex items-center gap-4">
          <UserButton afterSignOutUrl="/" />
        </div>
      </div>
    </header>
  )
}
