# Parrot For Instagram

A minimal landing page for Parrot For Instagram - cross-post your content from Instagram to Zora and start earning right now!

## Features

- 🦜 Clean, minimal non-scrollable landing page design
- 🔐 Privy authentication integration with Farcaster login
- 📊 PostgreSQL database integration to store user FIDs
- 🎨 Helvetica font styling with beautiful gradient background
- ⚡ Built with Next.js 15 and TypeScript

## Setup Instructions

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Environment Variables

Create a `.env.local` file in the root directory with the following variables:

```bash
# Privy Configuration
NEXT_PUBLIC_PRIVY_APP_ID=your_privy_app_id_here

# Database Configuration
DATABASE_URL=postgresql://username:password@localhost:5432/parrot_db
```

### 3. Set up Privy

1. Sign up at [privy.io](https://privy.io)
2. Create a new app
3. Configure Farcaster as a login method
4. Copy your App ID to the `NEXT_PUBLIC_PRIVY_APP_ID` environment variable

### 4. Set up PostgreSQL Database

1. Install and run PostgreSQL locally or use a cloud provider
2. Create a database called `parrot_db`
3. Update the `DATABASE_URL` with your database credentials

The database table will be created automatically when the first user signs up.

### 5. Run Development Server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) to see the landing page.

## API Endpoints

### POST /api/users

Stores user FID and wallet address in the database.

**Request Body:**
```json
{
  "fid": "string",
  "walletAddress": "string" // optional
}
```

## Tech Stack

- **Framework:** Next.js 15 with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS with Helvetica font
- **Authentication:** Privy with Farcaster integration
- **Database:** PostgreSQL with pg client
- **Deployment:** Ready for Vercel deployment

## Database Schema

The `users` table is automatically created with the following structure:

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  fid VARCHAR(255) UNIQUE NOT NULL,
  wallet_address VARCHAR(255),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```
