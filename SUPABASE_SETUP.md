# Supabase Setup Instructions for A-Pharma

## Step 1: Run Database Migrations

Your Supabase database is currently empty. You need to run the SQL migration scripts to create the necessary tables.

1. Go to your Supabase Project Dashboard
2. Navigate to **SQL Editor**
3. Create a new query and copy-paste the contents of `/scripts/02-create-pharmacy-tables.sql`
4. Click **Run** to execute the migration
5. Repeat for `/scripts/03-seed-demo-data.sql` (this adds sample medicines and customers)

## Step 2: Create Auth Users

1. In Supabase Dashboard, go to **Authentication** → **Users**
2. Click **Create User** and add:
   - **Admin User:**
     - Email: `admin@pharmacy.local`
     - Password: `password`
   - **Pharmacist User:**
     - Email: `pharmacist@pharmacy.local`
     - Password: `password`

## Step 3: Add User Profiles

After creating the auth users, you need to add their profiles:

1. Go to **SQL Editor** in Supabase
2. Run this SQL to add admin profile:
   ```sql
   INSERT INTO profiles (id, full_name, role)
   SELECT id, 'Admin User', 'ADMIN' FROM auth.users WHERE email = 'admin@pharmacy.local';
   ```
3. Run this SQL to add pharmacist profile:
   ```sql
   INSERT INTO profiles (id, full_name, role)
   SELECT id, 'Pharmacist User', 'PHARMACIST' FROM auth.users WHERE email = 'pharmacist@pharmacy.local';
   ```

## Step 4: Login to A-Pharma

Now you can login with:
- **Admin:** `admin@pharmacy.local` / `password`
- **Pharmacist:** `pharmacist@pharmacy.local` / `password`

## Troubleshooting

If you still see "Failed to fetch" errors:
1. Verify all environment variables are set (check Vars section)
2. Make sure the database migrations have been run
3. Confirm auth users exist in Supabase Auth section
4. Check that profiles table has entries for the users
