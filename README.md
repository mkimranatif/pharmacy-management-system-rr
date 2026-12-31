# Pharmacy Management System - MVP

A modern, digital solution for single-location independent pharmacies to manage inventory and process sales efficiently.

## Features

### Core Modules

#### 1. Authentication & Access Control
- Secure login with JWT tokens and HTTP-only cookies
- Two user roles: Admin (Owner) and Pharmacist
- Role-based access to features

#### 2. Inventory Management
- Add new medicines with SKU, pricing, and reorder levels
- Record batches with expiry date tracking
- Real-time stock level monitoring
- Low stock and expiring soon alerts
- Inventory adjustment tracking

#### 3. Point of Sale (POS)
- Fast medicine search with real-time results
- Batch-aware inventory (prevent selling expired medicines)
- Shopping cart with quantity management
- Discount system (fixed or percentage-based)
- Multiple payment methods (Cash, Card, Mobile)
- Receipt generation and tracking

#### 4. Admin Dashboard & Reporting
- Sales analytics by period (today, 7 days, 30 days)
- Profit margin calculations
- Top-selling medicines visualization
- Revenue vs. cost comparison charts
- User/staff management

## Demo Credentials

**Admin Account:**
- Email: `admin@pharmacy.local`
- Password: `password`

**Pharmacist Account:**
- Email: `pharmacist@pharmacy.local`
- Password: `password`

## Tech Stack

- **Frontend:** Next.js 15 + React 19 + TypeScript
- **Styling:** Tailwind CSS v4 + shadcn/ui components
- **Backend:** Next.js API Routes + Node.js
- **Database:** PostgreSQL (configured with Neon)
- **Authentication:** NextAuth.js + JWT
- **Charts:** Recharts

## Project Structure

```
├── app/
│   ├── api/              # API routes
│   ├── login/            # Login page
│   ├── dashboard/        # Welcome dashboard
│   ├── inventory/        # Inventory management
│   ├── pos/              # Point of sale
│   ├── medicines/        # Medicine search (for pharmacists)
│   ├── sales/            # Sales reports
│   └── users/            # User management
├── components/
│   ├── ui/               # shadcn/ui components
│   ├── inventory/        # Inventory forms & tables
│   ├── pos/              # POS components
│   └── auth-provider.tsx # Auth context
├── hooks/                # Custom React hooks
├── lib/                  # Utilities and helpers
└── scripts/              # Database migration scripts
```

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Database

Run the SQL migration script to create tables:

```bash
# In development, execute the contents of scripts/01-init-schema.sql in your PostgreSQL database
```

### 3. Environment Variables

Create a `.env.local` file:

```
DATABASE_URL=postgresql://user:password@localhost:5432/pharmacy
JWT_SECRET=your-secret-key-change-in-production
```

### 4. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and log in with demo credentials.

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Current user info
- `POST /api/auth/logout` - Logout

### Medicines
- `GET /api/medicines` - List all medicines
- `GET /api/medicines/[id]` - Get medicine details
- `POST /api/medicines` - Add new medicine
- `GET /api/medicines/search?q=query` - Search medicines

### Batches
- `GET /api/batches` - List all batches
- `POST /api/batches` - Add new batch (stock in)

### Sales
- `GET /api/sales` - List sales
- `POST /api/sales` - Record a sale

### Reports
- `GET /api/reports/sales?period=today|week|month` - Sales report

## Next Steps (Phase 2)

Features to add after MVP validation:

1. **Database Integration** - Replace mock data with real PostgreSQL queries
2. **Insurance Claims** - Integration with insurance billing systems
3. **Customer Profiles** - Track customer purchases and history
4. **Loyalty Program** - Points and rewards system
5. **Barcode Support** - Barcode scanner integration
6. **Receipt Printing** - Hardware printer integration
7. **Multi-branch Support** - Expand to multiple locations
8. **Advanced Analytics** - More detailed reporting and forecasting
9. **Email Notifications** - Stock alerts and receipts via email
10. **Mobile App** - Native mobile application for pharmacists

## Security Notes

- Replace demo credentials immediately
- Use bcrypt for password hashing in production
- Implement rate limiting on authentication endpoints
- Add CSRF protection
- Use environment variables for all secrets
- Implement request validation and sanitization
- Add audit logging for critical operations

## Support

For issues or questions, contact your development team or refer to the documentation.

---

**Version:** 1.0.0 MVP
**Last Updated:** January 2025
```

```tsx file="" isHidden
