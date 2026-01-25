# 🎯 Quick Start - Admin Login Setup

## Step 1: Get Your Clerk Keys (2 minutes)

1. Go to [clerk.com](https://clerk.com)
2. Sign in to your account (or create one)
3. Create a new application for "FK Furniture"
4. Copy these two keys:
   - **Publishable Key** (starts with `pk_`)
   - **Secret Key** (starts with `sk_`)

Keep these keys safe - you'll need them next.

## Step 2: Add Keys to Vercel (3 minutes)

1. Go to your Vercel project dashboard
2. Click **Settings** → **Environment Variables**
3. Add two new variables:

   **Variable 1:**
   - Name: `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
   - Value: `pk_...` (paste your publishable key)

   **Variable 2:**
   - Name: `CLERK_SECRET_KEY`
   - Value: `sk_...` (paste your secret key)

4. Click "Save"

## Step 3: Redeploy (1 minute)

1. Go back to your Vercel project
2. Click **Deployments**
3. Click the three dots on the latest deployment
4. Click **Redeploy**
5. Wait for the build to complete (usually 2-3 minutes)

## Step 4: Test Admin Login (5 minutes)

1. **Test the public catalog:**
   - Visit `https://yourproject.vercel.app/`
   - See products without logging in ✅

2. **Test the login:**
   - Click "Sign In" button in navbar
   - You should see Clerk's sign-in form (styled in black and gold)
   - Sign up with a new account or use a test email

3. **Test the admin dashboard:**
   - After signing in, click the "Admin" link in navbar
   - You should see the admin dashboard
   - Try adding a new product
   - Try adding a new category

4. **Test signing out:**
   - Click your profile in navbar
   - Click "Sign Out"
   - You're back to the homepage

## ✅ You're Done!

If all steps above work without "Content Blocked" errors, your admin login is fully set up!

### What You Can Now Do:

- ✅ Sign up new admin accounts
- ✅ Sign in with existing accounts  
- ✅ Access the protected admin dashboard
- ✅ Add, edit, and delete products
- ✅ Manage product categories
- ✅ Sign out securely

### Features:

**Public Catalog (No Login Required):**
- Browse all products
- View product details
- Filter by category
- Responsive mobile design

**Admin Dashboard (Login Required):**
- Add new products with photos
- Edit product details (name, price, description)
- Delete products
- Add new categories
- Delete categories
- Real-time inventory management

### Design:

- Premium black (#000000) and gold (#D4AF37) theme
- Luxury Playfair Display font for headings
- Clean, modern interface
- Mobile responsive
- Professional admin dashboard

## Troubleshooting

**"Content Blocked" Error?**
- Double-check your Clerk keys are correct
- Make sure you've added them to Vercel, not just local `.env`
- Redeploy after adding environment variables
- Clear browser cache and try again

**Sign-in form not showing?**
- Visit `https://yourproject.vercel.app/auth-test` to test
- Check that your Clerk keys are working
- Try in a private/incognito window

**Can't access admin page?**
- You must be signed in first
- Sign out and sign back in if having issues
- The layout will redirect you to sign-in if not authenticated

## Need More Help?

- **Setup guide**: See `/ADMIN_LOGIN_GUIDE.md`
- **Technical details**: See `/AUTHENTICATION_FIX_SUMMARY.md`
- **Verification checklist**: See `/AUTHENTICATION_VERIFICATION.md`
- **Clerk docs**: https://clerk.com/docs

---

**That's it!** Your FK Luxury Furniture Catalog with admin authentication is ready to use! 🎉
