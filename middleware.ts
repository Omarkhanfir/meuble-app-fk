import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

// List of emails allowed to access the admin dashboard
const ALLOWED_EMAILS = [
  "omarkhanfir93@gmail.com", 
  "faicalkhanfir@gmail.com"
]

const isProtectedRoute = createRouteMatcher(['/admin(.*)'])
const isPublicRoute = createRouteMatcher([
  '/', 
  '/sign-in(.*)', 
  '/sign-up(.*)',
  '/api/webhooks/clerk'
])

export default clerkMiddleware(async (auth, req) => {
  const { userId, sessionClaims } = await auth()

  // Bypass middleware for public routes
  if (isPublicRoute(req)) {
    return NextResponse.next()
  }

  if (isProtectedRoute(req)) {
    // First check if user is logged in
    if (!userId) {
      await auth.protect() // This will redirect to sign-in
      return
    }
    
    // Then check email for logged-in users
    const userEmail = (sessionClaims?.externalVerificationEmail || sessionClaims?.email) as string
    
    if (!ALLOWED_EMAILS.includes(userEmail)) {
      // If not allowed, redirect them to the homepage
      return NextResponse.redirect(new URL('/', req.url))
    }
  }
})

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
}