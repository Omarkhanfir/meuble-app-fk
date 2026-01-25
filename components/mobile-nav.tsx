'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { UserButton } from '@clerk/nextjs'
import { useAuth } from '@clerk/nextjs'

export function MobileNav() {
  const [open, setOpen] = useState(false)
  const { isSignedIn } = useAuth()

  return (
    <div className="md:hidden flex items-center gap-2">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setOpen(!open)}
        className="text-foreground"
      >
        {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </Button>

      {isSignedIn ? (
        <UserButton />
      ) : (
        <Link href="/admin">
          <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
            Sign In
          </Button>
        </Link>
      )}

      {open && (
        <div className="absolute top-16 left-0 right-0 bg-card border-b border-border p-4 flex flex-col gap-4 z-50">
          <Link
            href="/"
            className="text-foreground hover:text-primary transition"
            onClick={() => setOpen(false)}
          >
            Catalog
          </Link>
          {isSignedIn && (
            <Link
              href="/admin"
              className="text-foreground hover:text-primary transition"
              onClick={() => setOpen(false)}
            >
              Admin
            </Link>
          )}
        </div>
      )}
    </div>
  )
}
