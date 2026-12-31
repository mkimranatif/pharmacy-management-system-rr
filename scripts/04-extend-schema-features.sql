-- Extended Pharmacy Management System Features
-- Adds customers, receipts, stock adjustments, and notifications tables

-- Customers table for tracking customer purchases (for loyalty features)
create table if not exists public.customers (
  id uuid primary key default gen_random_uuid(),
  phone_number text unique,
  email text,
  full_name text,
  address text,
  city text,
  postal_code text,
  total_purchases numeric(10, 2) default 0,
  total_points integer default 0,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

alter table public.customers enable row level security;

create policy "customers_select_admin" on public.customers
  for select using (
    exists (
      select 1 from public.profiles 
      where id = auth.uid() and role = 'ADMIN'
    )
  );

create policy "customers_insert_all" on public.customers
  for insert with check (true);

create policy "customers_update_admin" on public.customers
  for update using (
    exists (
      select 1 from public.profiles 
      where id = auth.uid() and role = 'ADMIN'
    )
  );

-- Add customer_id to sales table
alter table public.sales add column if not exists customer_id uuid references public.customers(id) on delete set null;
alter table public.sales add column if not exists notes text;

-- Receipts table for printable receipts
create table if not exists public.receipts (
  id uuid primary key default gen_random_uuid(),
  sale_id uuid not null references public.sales(id) on delete cascade,
  receipt_format text default 'STANDARD',
  printed_at timestamp with time zone,
  emailed_at timestamp with time zone,
  email_to text,
  created_at timestamp with time zone default now()
);

alter table public.receipts enable row level security;

create policy "receipts_select" on public.receipts
  for select using (
    exists (
      select 1 from public.sales s
      where s.id = receipts.sale_id and (
        s.user_id = auth.uid() or
        exists (
          select 1 from public.profiles 
          where id = auth.uid() and role = 'ADMIN'
        )
      )
    )
  );

-- Enhanced inventory adjustments with more granular tracking
create table if not exists public.stock_adjustments (
  id uuid primary key default gen_random_uuid(),
  medicine_id uuid not null references public.medicines(id) on delete cascade,
  batch_id uuid not null references public.medicine_batches(id) on delete cascade,
  adjustment_type text not null check (adjustment_type in ('DAMAGED', 'THEFT', 'COUNT_VARIANCE', 'EXPIRED', 'MANUAL', 'RETURN')),
  quantity_changed integer not null,
  reason text not null,
  notes text,
  user_id uuid not null references auth.users(id),
  before_quantity integer not null,
  after_quantity integer not null,
  created_at timestamp with time zone default now()
);

alter table public.stock_adjustments enable row level security;

create policy "adjustments_select_admin" on public.stock_adjustments
  for select using (
    exists (
      select 1 from public.profiles 
      where id = auth.uid() and role = 'ADMIN'
    )
  );

create policy "adjustments_insert_admin" on public.stock_adjustments
  for insert with check (
    exists (
      select 1 from public.profiles 
      where id = auth.uid() and role = 'ADMIN'
    )
  );

-- Expiry notifications table
create table if not exists public.expiry_notifications (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null references public.medicine_batches(id) on delete cascade,
  medicine_id uuid not null references public.medicines(id) on delete cascade,
  days_until_expiry integer not null,
  is_read boolean default false,
  read_at timestamp with time zone,
  read_by uuid references auth.users(id),
  created_at timestamp with time zone default now()
);

alter table public.expiry_notifications enable row level security;

create policy "notifications_select_admin" on public.expiry_notifications
  for select using (
    exists (
      select 1 from public.profiles 
      where id = auth.uid() and role = 'ADMIN'
    )
  );

-- Barcode mappings for scanner integration
create table if not exists public.barcode_mappings (
  id uuid primary key default gen_random_uuid(),
  medicine_id uuid not null references public.medicines(id) on delete cascade,
  batch_id uuid references public.medicine_batches(id) on delete set null,
  barcode_number text unique not null,
  barcode_type text default 'EAN13',
  created_at timestamp with time zone default now()
);

alter table public.barcode_mappings enable row level security;

create policy "barcodes_select_all" on public.barcode_mappings
  for select using (true);

create policy "barcodes_insert_admin" on public.barcode_mappings
  for insert with check (
    exists (
      select 1 from public.profiles 
      where id = auth.uid() and role = 'ADMIN'
    )
  );

-- Update medicines table to include barcode field
alter table public.medicines add column if not exists barcode text unique;

-- Create indexes for new tables
create index if not exists idx_customers_phone on public.customers(phone_number);
create index if not exists idx_customers_email on public.customers(email);
create index if not exists idx_receipts_sale_id on public.receipts(sale_id);
create index if not exists idx_stock_adjustments_medicine_id on public.stock_adjustments(medicine_id);
create index if not exists idx_stock_adjustments_batch_id on public.stock_adjustments(batch_id);
create index if not exists idx_stock_adjustments_user_id on public.stock_adjustments(user_id);
create index if not exists idx_expiry_notifications_batch_id on public.expiry_notifications(batch_id);
create index if not exists idx_expiry_notifications_is_read on public.expiry_notifications(is_read);
create index if not exists idx_barcode_mappings_barcode on public.barcode_mappings(barcode_number);
create index if not exists idx_barcode_mappings_medicine_id on public.barcode_mappings(medicine_id);
create index if not exists idx_medicines_barcode on public.medicines(barcode);
