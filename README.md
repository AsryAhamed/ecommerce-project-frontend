# E-Commerce Platform - Skye Clothing

A full-stack e-commerce application built with React, TypeScript, and Supabase.

## Project Structure
```
ecommerce-project/
├── client/          # Customer-facing website
└── admin/           # Admin panel
```

## Prerequisites

- Node.js 18+ and npm
- Supabase account
- Git

## Installation

### 1. Clone the repository
```bash
git clone <your-repo-url>
cd ecommerce-project
```

### 2. Setup Supabase

1. Create a new project at [supabase.com](https://supabase.com)
2. Run the SQL scripts from `SUPABASE_SETUP.sql` in the SQL Editor
3. Create a storage bucket named `products` (public)
4. Copy your Project URL and Anon Key

### 3. Setup Client Application
```bash
cd client
npm install
```

Create `.env` file:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Setup Admin Application
```bash
cd ../admin
npm install
```

Create `.env` file:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 5. Create Admin User

1. Sign up a user through Supabase Auth
2. Add the user to admin_users table:
```sql
INSERT INTO admin_users (id, email)
VALUES ('user_uuid_from_auth', 'admin@example.com');
```

## Running the Applications

### Client (Port 3000)
```bash
cd client
npm run dev
```

Open http://localhost:3000

### Admin (Port 3001)
```bash
cd admin
npm run dev
```

Open http://localhost:3001

## Building for Production

### Client
```bash
cd client
npm run build
```

### Admin
```bash
cd admin
npm run build
```

## Features

### Customer Website
- ✅ Home page with hero slider
- ✅ Product listing and filtering
- ✅ Product detail pages
- ✅ Shopping cart
- ✅ User authentication
- ✅ Checkout with WhatsApp integration
- ✅ Responsive design

### Admin Panel
- ✅ Dashboard with statistics
- ✅ Product management (CRUD)
- ✅ Category management
- ✅ Order management
- ✅ Image upload to Supabase Storage
- ✅ Order status updates

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS
- **Backend**: Supabase (PostgreSQL, Auth, Storage)
- **Build Tool**: Vite
- **Routing**: React Router v6
- **Icons**: Lucide React

## Security

- Row Level Security (RLS) enabled
- Admin-only access to management features
- Secure image uploads
- Protected admin routes

## Support

For issues or questions, please open an issue on GitHub.

## License

MIT