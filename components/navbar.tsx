'use client'

import Link from 'next/link'
import Image from 'next/image'
import { UserButton } from '@clerk/nextjs'
import { useAuth } from '@clerk/nextjs'
import { MobileNav } from './mobile-nav'
import { Button } from '@/components/ui/button'

export function Navbar() {
  const { isSignedIn } = useAuth()

  return (
    <nav className="border-b border-border bg-card">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link
            href="/"
            className="flex items-center gap-2 hover:opacity-80 transition"
          >
            <Image
              src="/fk-logo.jpg"
              alt="FK Logo"
              width={40}
              height={40}
              className="rounded-full"
            />
            <span className="hidden sm:inline font-serif text-xl font-bold text-primary">FK</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="text-foreground hover:text-primary transition font-medium"
            >
              Catalog
            </Link>
            {isSignedIn && (
              <Link
                href="/admin"
                className="text-foreground hover:text-primary transition font-medium"
              >
                Admin
              </Link>
            )}
          </div>

          <div className="hidden md:flex items-center gap-4">
            {isSignedIn ? (
              <UserButton />
            ) : (
              <Link href="/admin">
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                  Sign In
                </Button>
              </Link>
            )}
          </div>

          <MobileNav />
        </div>
      </div>
    </nav>
  )
}
