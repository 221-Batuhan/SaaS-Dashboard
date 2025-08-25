# SaaS Dashboard

A modern SaaS dashboard built with Next.js, TypeScript, TailwindCSS, and Prisma.

## Features

- Next.js 14 with App Router
- TypeScript for type safety
- TailwindCSS for styling
- Prisma ORM with PostgreSQL
- NextAuth.js for authentication
- Stripe integration for payments
- Recharts for data visualization
- React Hook Form with Zod validation

## Quick Start

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env.local` file with the following variables:
   ```
   DATABASE_URL="postgresql://username:password@localhost:5432/saas_dashboard"
   NEXTAUTH_SECRET="your-secret-key-here"
   NEXTAUTH_URL="http://localhost:3000"
   STRIPE_SECRET_KEY="your-stripe-secret-key"
   STRIPE_PUBLISHABLE_KEY="your-stripe-publishable-key"
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY="your-stripe-publishable-key"
   STRIPE_WEBHOOK_SECRET="your-stripe-webhook-secret"
   ```

4. Set up the database:
   ```bash
   npm run db:generate
   npm run db:migrate
   ```

5. Run the development server:
   ```bash
   npm run dev
   ```

6. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Deployment

### Prerequisites
- Vercel account
- Supabase account
- Stripe account

### Steps
1. **Set up Supabase Database**:
   - Create a new Supabase project
   - Get your database connection string
   - Update your environment variables

2. **Deploy to Vercel**:
   - Push your code to GitHub
   - Connect your repository to Vercel
   - Add environment variables in Vercel dashboard
   - Deploy

3. **Configure Stripe**:
   - Set up webhook endpoints
   - Update to production keys
   - Test payment flows

For detailed deployment instructions, see [deployment-guide.md](./deployment-guide.md).

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate Prisma client
- `npm run db:migrate` - Run database migrations
- `npm run db:studio` - Open Prisma Studio
- `npm run db:reset` - Reset database and run migrations
- `npm run db:deploy` - Deploy database migrations

## Project Structure

```
src/
├── app/                 # Next.js App Router pages
├── components/          # Reusable components
├── lib/                 # Utility functions and configurations
└── types/              # TypeScript type definitions
```

## Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NEXTAUTH_SECRET` | Secret key for NextAuth.js | Yes |
| `NEXTAUTH_URL` | Your application URL | Yes |
| `STRIPE_SECRET_KEY` | Stripe secret key | Yes |
| `STRIPE_PUBLISHABLE_KEY` | Stripe publishable key | Yes |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY` | Public Stripe key | Yes |
| `STRIPE_WEBHOOK_SECRET` | Stripe webhook secret | Yes |

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the ISC License.
