# Quick Start Guide - Pharmacy Management System

## Installation (5 minutes)

### 1. Clone Repository
```bash
git clone https://github.com/yourname/pharmacy-management.git
cd pharmacy-management
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Create Environment File
```bash
# Create .env.local in root directory
cat > .env.local << EOF
DATABASE_URL=postgresql://localhost:5432/pharmacy
JWT_SECRET=dev-secret-key-change-in-production
EOF
```

### 4. Set Up Database (Local PostgreSQL)
```bash
# Install PostgreSQL if not already installed
# macOS: brew install postgresql
# Ubuntu: sudo apt-get install postgresql
# Windows: Download from postgresql.org

# Create database
createdb pharmacy

# Run migrations
psql pharmacy < scripts/01-init-schema.sql
```

### 5. Start Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## First Login

**Admin Account:**
- Email: `admin@pharmacy.local`
- Password: `password`

**Pharmacist Account:**
- Email: `pharmacist@pharmacy.local`
- Password: `password`

## What to Test First

1. **Login Page** → Try both accounts
2. **Dashboard** → Explore the welcome screen
3. **Inventory** (Admin) → Add a test medicine
4. **POS** (Pharmacist) → Search and add item to cart
5. **Sales Reports** (Admin) → View analytics

## Directory Overview

```
pharmacy-management/
├── app/                    # Next.js pages and API routes
│   ├── api/               # Backend endpoints
│   ├── login/             # Login page
│   ├── dashboard/         # Main dashboard
│   ├── inventory/         # Inventory management
│   ├── pos/               # Point of sale
│   ├── sales/             # Sales reports
│   └── users/             # User management
├── components/            # Reusable React components
│   ├── ui/               # shadcn/ui components
│   ├── auth-provider.tsx # Auth context
│   ├── sidebar.tsx       # Navigation sidebar
│   ├── inventory/        # Inventory components
│   └── pos/              # POS components
├── lib/                  # Utilities and helpers
├── hooks/                # Custom React hooks
├── scripts/              # Database scripts
├── SETUP.md             # This file
├── DEPLOYMENT.md        # Production deployment
└── README.md            # Project documentation
```

## Common Tasks

### Add a New Medicine
1. Login as Admin
2. Click "Inventory" in sidebar
3. Click "Add Medicine" button
4. Fill in details:
   - SKU: Unique identifier
   - Name: Medicine name
   - Selling Price: Customer price
   - Cost Price: Purchase cost
5. Click "Add Medicine"

### Record Stock In
1. Go to Inventory → "Stock In / Batches" tab
2. Click "Add Stock"
3. Select medicine
4. Enter batch number
5. Set quantity and expiry date
6. Click "Add Batch"

### Process a Sale
1. Login as Pharmacist
2. Click "Point of Sale" in sidebar
3. Search for medicine name or SKU
4. Click a batch to add to cart
5. Adjust quantity if needed
6. Repeat for other items
7. Set discount if needed
8. Select payment method
9. Click "Complete Sale"
10. Confirm receipt number shows

### View Sales Report
1. Login as Admin
2. Click "Sales Reports" in sidebar
3. Choose date range (Today, Last 7 Days, Last 30 Days)
4. View metrics and charts
5. Scroll down for detailed breakdown

## Troubleshooting

### "Cannot connect to database" error
- Verify PostgreSQL is running: `brew services list` (macOS)
- Check DATABASE_URL in .env.local
- Ensure pharmacy database exists: `createdb pharmacy`

### "Port 3000 already in use"
- Kill process: `lsof -ti:3000 | xargs kill -9`
- Or use different port: `npm run dev -- -p 3001`

### Login not working
- Clear browser cookies and cache
- Check JWT_SECRET in .env.local
- Verify user credentials in mock data

### Changes not showing
- Clear `.next` folder: `rm -rf .next`
- Restart dev server
- Hard refresh browser (Ctrl+Shift+R)

## Need Help?

- Check README.md for features overview
- See DEPLOYMENT.md for production setup
- Review TESTING.md for testing procedures
- Check API endpoints in `app/api/`

## Next Steps

After familiarizing yourself with the MVP:

1. **Connect Real Database** - Replace mock data with PostgreSQL queries
2. **Implement Authentication** - Use real password hashing
3. **Add Error Handling** - Comprehensive error messages
4. **Set Up Logging** - Track system activity
5. **Configure Backups** - Automated database backups
6. **Deploy to Production** - Follow DEPLOYMENT.md guide

---

**Happy coding! 🎉**
