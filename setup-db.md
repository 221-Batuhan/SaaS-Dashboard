# Database Setup Instructions

## PostgreSQL Setup

1. Install PostgreSQL on your system
2. Create a new database:
   ```sql
   CREATE DATABASE saas_dashboard;
   ```

3. Create a `.env.local` file with your database connection:
   ```
   DATABASE_URL="postgresql://username:password@localhost:5432/saas_dashboard"
   NEXTAUTH_SECRET="your-secret-key-here"
   NEXTAUTH_URL="http://localhost:3000"
   STRIPE_SECRET_KEY="your-stripe-secret-key"
   STRIPE_PUBLISHABLE_KEY="your-stripe-publishable-key"
   ```

4. Run the migration:
   ```bash
   npm run db:migrate
   ```

## Alternative: Using SQLite for Development

If you prefer to use SQLite for development, update the `prisma/schema.prisma` file:

```prisma
datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}
```

And set your DATABASE_URL to:
```
DATABASE_URL="file:./dev.db"
```

Then run:
```bash
npm run db:push
```


