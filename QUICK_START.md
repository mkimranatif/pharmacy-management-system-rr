# Pharmacy Management System - Quick Start Guide

## Step 1: Create Supabase Users

1. Go to your **Supabase Dashboard** (https://supabase.com)
2. Click on your project → **Authentication** → **Users**
3. Click **Create User** button and add:

   **Admin User:**
   - Email: `admin@pharmacy.local`
   - Password: `password123`
   
   **Pharmacist User:**
   - Email: `pharmacist@pharmacy.local`
   - Password: `password123`

## Step 2: Create User Profiles

1. In Supabase Dashboard, go to **SQL Editor**
2. Click **New Query** and paste:

```sql
-- Create admin profile
INSERT INTO public.profiles (id, full_name, role)
SELECT id, 'Admin User', 'ADMIN' 
FROM auth.users 
WHERE email = 'admin@pharmacy.local'
ON CONFLICT (id) DO UPDATE SET full_name = 'Admin User', role = 'ADMIN';

-- Create pharmacist profile
INSERT INTO public.profiles (id, full_name, role)
SELECT id, 'Pharmacist User', 'PHARMACIST' 
FROM auth.users 
WHERE email = 'pharmacist@pharmacy.local'
ON CONFLICT (id) DO UPDATE SET full_name = 'Pharmacist User', role = 'PHARMACIST';
```

3. Click **Run** to execute

## Step 3: Set Up Database Tables

1. In Supabase SQL Editor, create a new query
2. Copy and paste the SQL from `/scripts/02-create-pharmacy-tables.sql`
3. Click **Run**

## Step 4: Seed Demo Data (Optional)

1. Create another new query
2. Copy and paste the SQL from `/scripts/03-seed-demo-data.sql`
3. Click **Run**

## Step 5: Login to the App

1. In the v0 preview, click the **Login** button
2. Use one of the credentials you created:
   - Admin: `admin@pharmacy.local` / `password123`
   - Pharmacist: `pharmacist@pharmacy.local` / `password123`
3. You're in! Start using the system

## Troubleshooting

### Login Still Failing?
- Check browser console (F12) for error messages
- Ensure users were created in Supabase Auth section
- Verify the profiles table has entries for your users
- Make sure environment variables are set correctly:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

### Database Tables Missing?
- Ensure you ran the SQL from `/scripts/02-create-pharmacy-tables.sql`
- Check Supabase Table Editor to see if tables exist

### Still Having Issues?
- Check the browser console (F12 → Console tab) for debug messages
- Look for `[v0]` prefixed logs for detailed information
