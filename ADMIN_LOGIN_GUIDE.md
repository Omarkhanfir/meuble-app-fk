# FK Admin Login & Authentication Setup Guide

## Current Authentication Setup

### What's Configured:
1. **Middleware**: Uses modern `clerkMiddleware` from Clerk, doesn't block public routes
2. **Sign-In Page**: `/app/sign-in/[[...index]]/page.tsx` with Clerk's `<SignIn>` component
3. **Sign-Up Page**: `/app/sign-up/[[...index]]/page.tsx` with Clerk's `<SignUp>` component
4. **Admin Layout**: `/app/admin/layout.tsx` protects the `/admin` route with `<SignedOut>` redirect
5. **Admin Page**: `/app/admin/page.tsx` displays the dashboard to authenticated users
6. **Navbar**: Shows "Sign In" button when logged out, "UserButton" when logged in

### Environment Variables Required:
```
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_publishable_key
CLERK_SECRET_KEY=your_secret_key
```

These must be set in your Vercel project settings under "Vars".

## Testing the Authentication Flow

### Step 1: Set Up Clerk Environment Variables
1. Go to Vercel project settings → "Vars"
2. Add `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` with your Clerk publishable key
3. Add `CLERK_SECRET_KEY` with your Clerk secret key
4. Redeploy the project

### Step 2: Test the Public Catalog (No Auth Required)
- Visit `/` - should see the full product catalog with no login required
- Browse products, filter by category
- This page works without any authentication

### Step 3: Test Authentication Flow
1. Visit `/auth-test` - this page shows your authentication status
2. Click "Go to Sign In"
3. You should see the Clerk sign-in form styled with FK's black and gold theme
4. Sign up for a new account OR sign in with an existing account

### Step 4: Test Admin Dashboard Access
1. Once signed in, return to `/` and navigate to `/admin`
2. OR directly visit `/admin` after signing in
3. You should see the admin dashboard with:
   - Inventory management tab
   - Categories management tab
   - Add/edit/delete functionality for all items

### Step 5: Test Protected Route Behavior
1. Open a new private/incognito window
2. Try to visit `/admin` directly without signing in
3. You should be redirected to `/sign-in` automatically

## Troubleshooting

### "Content Blocked" Error
**Cause**: Clerk environment variables not set
**Solution**: 
1. Go to Vercel → Project Settings → Vars
2. Add both CLERK environment variables
3. Redeploy

### Sign-In Page Not Showing Clerk Form
**Cause**: ClerkProvider not properly initialized or environment variables missing
**Solution**:
1. Clear browser cache and cookies
2. Verify environment variables are set
3. Check browser console for errors
4. Try `/auth-test` page first to verify Clerk is loaded

### "Admin Button" Not Appearing in Navbar
**Cause**: useAuth hook not showing isSignedIn as true
**Solution**:
1. Make sure you're fully signed in
2. The navbar uses `useAuth()` to check signed-in status
3. Check browser DevTools → Application → Cookies for `__session` cookie

### Admin Dashboard Shows "Redirecting to Sign-In"
**Cause**: Successfully reached `/admin` but not authenticated, or authentication check in layout
**Solution**:
1. This is expected behavior for unauthenticated users
2. You'll be automatically redirected to `/sign-in`
3. Sign in and return to `/admin`

## Key Files Structure

```
/app
  /admin
    layout.tsx        - Protects with <SignedIn> / <SignedOut>
    page.tsx          - Dashboard UI
  /sign-in
    [[...index]]/page.tsx  - Clerk <SignIn> component
  /sign-up
    [[...index]]/page.tsx  - Clerk <SignUp> component
  /auth-test/page.tsx      - Debug page to check auth status
  layout.tsx               - Root layout with ClerkProvider
/middleware.ts             - Clerk middleware (non-blocking)
/components
  /navbar.tsx              - Shows auth state and sign-in button
```

## Admin Dashboard Capabilities

Once logged in, admins can:
- **View all products** with full details
- **Add new products** with name, description, price, category, colors
- **Edit existing products** - update any product details
- **Delete products** - remove items from inventory
- **Manage categories** - add new categories or delete existing ones
- **Update inventory** in real-time

All changes are stored in the in-memory data store for this v0 preview.

## Security Notes

- Admin routes are protected by Clerk authentication
- The `/admin` layout will redirect unauthenticated users to `/sign-in`
- Public pages (catalog) remain accessible to everyone
- Clerk handles session management securely
