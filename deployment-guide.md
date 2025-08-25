# Deployment Guide

## 1. Database Setup (Supabase)

### Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Note your project reference and database password

### Get Database Connection String
1. Go to Settings > Database
2. Copy the connection string
3. Replace `[YOUR-PASSWORD]` and `[YOUR-PROJECT-REF]` with your actual values

### Run Database Migration
```bash
npm run db:generate
npm run db:migrate
```

## 2. Environment Variables Setup

### Local Development (.env.local)
```
DATABASE_URL="postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres"
NEXTAUTH_SECRET="your-secret-key-here"
NEXTAUTH_URL="http://localhost:3000"
STRIPE_SECRET_KEY="sk_test_your-stripe-test-secret-key"
STRIPE_PUBLISHABLE_KEY="pk_test_your-stripe-test-publishable-key"
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="pk_test_your-stripe-test-publishable-key"
STRIPE_WEBHOOK_SECRET="whsec_your-stripe-webhook-secret"
```

### Production (Vercel Environment Variables)
1. Go to your Vercel project settings
2. Add the following environment variables:
   - `DATABASE_URL`
   - `NEXTAUTH_SECRET`
   - `NEXTAUTH_URL`
   - `STRIPE_SECRET_KEY`
   - `STRIPE_PUBLISHABLE_KEY`
   - `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
   - `STRIPE_WEBHOOK_SECRET`

## 3. Stripe Configuration

### Test Mode Setup
1. Use test keys for development
2. Set up webhook endpoint: `https://your-app.vercel.app/api/stripe/webhook`
3. Add events: `customer.subscription.created`, `customer.subscription.updated`, `customer.subscription.deleted`, `invoice.payment_succeeded`, `invoice.payment_failed`

### Production Mode Setup
1. Switch to live keys
2. Update webhook endpoint
3. Test webhook delivery

## 4. Vercel Deployment

### Deploy to Vercel
1. Push code to GitHub
2. Connect repository to Vercel
3. Configure build settings:
   - Framework Preset: Next.js
   - Build Command: `npm run build`
   - Output Directory: `.next`
   - Install Command: `npm install`

### Environment Variables in Vercel
1. Go to Project Settings > Environment Variables
2. Add all production environment variables
3. Redeploy after adding variables

## 5. Post-Deployment Steps

### Database Migration
```bash
npm run db:migrate
```

### Verify Deployment
1. Check all pages load correctly
2. Test authentication flow
3. Verify Stripe integration
4. Test webhook endpoints

### Monitoring
1. Set up Vercel Analytics
2. Monitor database performance
3. Check Stripe webhook delivery
4. Set up error tracking

## 6. Security Checklist

- [ ] Use strong NEXTAUTH_SECRET
- [ ] Use live Stripe keys in production
- [ ] Secure database connection
- [ ] Enable HTTPS
- [ ] Set up proper CORS
- [ ] Validate webhook signatures
- [ ] Use environment variables for all secrets

## 7. Performance Optimization

- [ ] Enable Next.js caching
- [ ] Optimize images
- [ ] Use CDN for static assets
- [ ] Monitor bundle size
- [ ] Enable compression


