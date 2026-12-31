-- Pharmacy Management System Tables (Supabase)
-- This script creates all tables after auth.users are set up

-- Public profiles table (tracks admin/pharmacist roles)
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text check (role in ('ADMIN', 'PHARMACIST')) default 'PHARMACIST',
  created_at timestamp with time zone default now()
);

alter table public.profiles enable row level security;

-- Allow users to view their own profile
create policy "profiles_select_own" on public.profiles
  for select using (auth.uid() = id);

create policy "profiles_insert_own" on public.profiles
  for insert with check (auth.uid() = id);

create policy "profiles_update_own" on public.profiles
  for update using (auth.uid() = id);

-- Medicines table (visible to all authenticated users)
create table if not exists public.medicines (
  id uuid primary key default gen_random_uuid(),
  sku text unique not null,
  name text not null,
  category text not null,
  description text,
  cost_price numeric(10, 2) not null,
  selling_price numeric(10, 2) not null,
  reorder_level integer default 10,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

alter table public.medicines enable row level security;

-- Allow authenticated users to view medicines
create policy "medicines_select_all" on public.medicines
  for select using (true);

-- Only admins can create/update medicines
create policy "medicines_insert_admin" on public.medicines
  for insert with check (
    exists (
      select 1 from public.profiles 
      where id = auth.uid() and role = 'ADMIN'
    )
  );

create policy "medicines_update_admin" on public.medicines
  for update using (
    exists (
      select 1 from public.profiles 
      where id = auth.uid() and role = 'ADMIN'
    )
  );

-- Medicine batches table
create table if not exists public.medicine_batches (
  id uuid primary key default gen_random_uuid(),
  medicine_id uuid not null references public.medicines(id) on delete cascade,
  batch_number text not null,
  quantity_in_stock integer not null default 0,
  expiry_date date not null,
  date_received date not null,
  supplier_name text,
  created_at timestamp with time zone default now(),
  unique(medicine_id, batch_number)
);

alter table public.medicine_batches enable row level security;

create policy "batches_select_all" on public.medicine_batches
  for select using (true);

create policy "batches_insert_admin" on public.medicine_batches
  for insert with check (
    exists (
      select 1 from public.profiles 
      where id = auth.uid() and role = 'ADMIN'
    )
  );

create policy "batches_update_admin" on public.medicine_batches
  for update using (
    exists (
      select 1 from public.profiles 
      where id = auth.uid() and role = 'ADMIN'
    )
  );

-- Sales table
create table if not exists public.sales (
  id uuid primary key default gen_random_uuid(),
  date date not null,
  user_id uuid not null references auth.users(id) on delete set null,
  subtotal numeric(10, 2) not null,
  discount_amount numeric(10, 2) default 0,
  tax_amount numeric(10, 2) default 0,
  total_amount numeric(10, 2) not null,
  receipt_number text unique not null,
  payment_method text not null,
  created_at timestamp with time zone default now()
);

alter table public.sales enable row level security;

create policy "sales_select_admin" on public.sales
  for select using (
    exists (
      select 1 from public.profiles 
      where id = auth.uid() and role = 'ADMIN'
    )
  );

create policy "sales_insert_all" on public.sales
  for insert with check (auth.uid() = user_id);

-- Sale items table
create table if not exists public.sale_items (
  id uuid primary key default gen_random_uuid(),
  sale_id uuid not null references public.sales(id) on delete cascade,
  medicine_id uuid not null references public.medicines(id),
  batch_id uuid not null references public.medicine_batches(id),
  quantity_sold integer not null,
  unit_price_at_sale numeric(10, 2) not null,
  line_total numeric(10, 2) not null
);

alter table public.sale_items enable row level security;

create policy "sale_items_select" on public.sale_items
  for select using (
    exists (
      select 1 from public.sales s
      where s.id = sale_items.sale_id and (
        s.user_id = auth.uid() or
        exists (
          select 1 from public.profiles 
          where id = auth.uid() and role = 'ADMIN'
        )
      )
    )
  );

-- Inventory adjustments table
create table if not exists public.inventory_adjustments (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null references public.medicine_batches(id),
  adjustment_type text not null check (adjustment_type in ('DAMAGED', 'THEFT', 'COUNT_VARIANCE')),
  quantity_adjusted integer not null,
  reason text,
  user_id uuid not null references auth.users(id),
  created_at timestamp with time zone default now()
);

alter table public.inventory_adjustments enable row level security;

create policy "adjustments_select_admin" on public.inventory_adjustments
  for select using (
    exists (
      select 1 from public.profiles 
      where id = auth.uid() and role = 'ADMIN'
    )
  );

create policy "adjustments_insert_admin" on public.inventory_adjustments
  for insert with check (
    exists (
      select 1 from public.profiles 
      where id = auth.uid() and role = 'ADMIN'
    )
  );

-- Create indexes for performance
create index idx_medicines_sku on public.medicines(sku);
create index idx_medicines_name on public.medicines(name);
create index idx_batches_medicine_id on public.medicine_batches(medicine_id);
create index idx_batches_expiry on public.medicine_batches(expiry_date);
create index idx_sales_date on public.sales(date);
create index idx_sales_user_id on public.sales(user_id);
create index idx_sale_items_sale_id on public.sale_items(sale_id);
create index idx_adjustments_batch_id on public.inventory_adjustments(batch_id);
