import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server'

// List of emails allowed to access the admin dashboard
const ALLOWED_EMAILS = [
  "omarkhanfir93@gmail.com", 
  "faicalkhanfir@gmail.com"
]

const isProtectedRoute = createRouteMatcher(['/admin(.*)'])

export default clerkMiddleware(async (auth, req) => {
  const { userId, sessionClaims } = await auth()
  // Add this after the auth() call, before isProtectedRoute check
  const isSignInRoute = req.nextUrl.pathname === '/sign-in' || 
                     req.nextUrl.pathname.startsWith('/sign-in/')

  if (isSignInRoute) {
    return NextResponse.next()
  }

  // 1. If trying to access admin and not logged in, Clerk handles redirect to sign-in
  if (isProtectedRoute(req)) {
    await auth.protect()
    
    // 2. If logged in, check if the email is in the allowed list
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