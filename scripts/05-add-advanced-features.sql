-- Extended schema for advanced pharmacy management features

-- Returns & Refunds
create table if not exists public.returns (
  id uuid primary key default gen_random_uuid(),
  sale_id uuid references public.sales(id) on delete cascade,
  return_date date not null,
  user_id uuid not null references auth.users(id),
  reason text not null,
  total_refund_amount numeric(10, 2) not null,
  created_at timestamp with time zone default now()
);

create table if not exists public.return_items (
  id uuid primary key default gen_random_uuid(),
  return_id uuid not null references public.returns(id) on delete cascade,
  medicine_id uuid not null references public.medicines(id),
  quantity_returned integer not null,
  refund_amount numeric(10, 2) not null
);

-- Expenses
create table if not exists public.expenses (
  id uuid primary key default gen_random_uuid(),
  expense_date date not null,
  category text not null check (category in ('RENT', 'ELECTRICITY', 'SALARIES', 'UTILITIES', 'MARKETING', 'MAINTENANCE', 'OTHER')),
  description text not null,
  amount numeric(10, 2) not null,
  user_id uuid not null references auth.users(id),
  created_at timestamp with time zone default now()
);

-- Drug Interactions
create table if not exists public.drug_interactions (
  id uuid primary key default gen_random_uuid(),
  medicine_id_1 uuid not null references public.medicines(id) on delete cascade,
  medicine_id_2 uuid not null references public.medicines(id) on delete cascade,
  severity text check (severity in ('LOW', 'MODERATE', 'HIGH', 'CRITICAL')),
  description text not null,
  created_at timestamp with time zone default now(),
  unique(medicine_id_1, medicine_id_2)
);

-- Narcotics/Restricted Substances Log
create table if not exists public.restricted_substances (
  id uuid primary key default gen_random_uuid(),
  medicine_id uuid not null references public.medicines(id),
  classification text not null,
  requires_script boolean default true,
  created_at timestamp with time zone default now()
);

create table if not exists public.narcotics_log (
  id uuid primary key default gen_random_uuid(),
  restricted_substance_id uuid not null references public.restricted_substances(id),
  sale_id uuid references public.sales(id),
  quantity_dispensed integer not null,
  dispensed_by uuid not null references auth.users(id),
  dispensed_at timestamp with time zone default now(),
  patient_name text not null,
  prescription_number text,
  created_at timestamp with time zone default now()
);

-- Loyalty Program
create table if not exists public.loyalty_program (
  id uuid primary key default gen_random_uuid(),
  customer_id text not null,
  total_points integer default 0,
  total_spent numeric(10, 2) default 0,
  tier text check (tier in ('BRONZE', 'SILVER', 'GOLD', 'PLATINUM')) default 'BRONZE',
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table if not exists public.loyalty_transactions (
  id uuid primary key default gen_random_uuid(),
  loyalty_id uuid not null references public.loyalty_program(id) on delete cascade,
  sale_id uuid references public.sales(id),
  points_earned integer,
  points_redeemed integer,
  transaction_type text,
  created_at timestamp with time zone default now()
);

-- Refill Reminders
create table if not exists public.refill_reminders (
  id uuid primary key default gen_random_uuid(),
  customer_id text not null,
  medicine_id uuid not null references public.medicines(id),
  last_purchase_date date not null,
  reminder_date date not null,
  contact_method text check (contact_method in ('SMS', 'WHATSAPP', 'EMAIL')),
  status text check (status in ('PENDING', 'SENT', 'COMPLETED')) default 'PENDING',
  created_at timestamp with time zone default now()
);

-- Online Orders
create table if not exists public.online_orders (
  id uuid primary key default gen_random_uuid(),
  order_number text unique not null,
  customer_email text not null,
  customer_phone text not null,
  order_date timestamp with time zone default now(),
  status text check (status in ('PENDING', 'PACKED', 'SHIPPED', 'DELIVERED', 'CANCELLED')) default 'PENDING',
  shipping_address text not null,
  total_amount numeric(10, 2) not null,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

create table if not exists public.online_order_items (
  id uuid primary key default gen_random_uuid(),
  online_order_id uuid not null references public.online_orders(id) on delete cascade,
  medicine_id uuid not null references public.medicines(id),
  quantity integer not null,
  price_at_order numeric(10, 2) not null
);

-- Enable RLS for all new tables
alter table public.returns enable row level security;
alter table public.return_items enable row level security;
alter table public.expenses enable row level security;
alter table public.drug_interactions enable row level security;
alter table public.restricted_substances enable row level security;
alter table public.narcotics_log enable row level security;
alter table public.loyalty_program enable row level security;
alter table public.loyalty_transactions enable row level security;
alter table public.refill_reminders enable row level security;
alter table public.online_orders enable row level security;
alter table public.online_order_items enable row level security;

-- RLS Policies for admin-only access
create policy "admin_access_returns" on public.returns for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'ADMIN')
);

create policy "admin_access_expenses" on public.expenses for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'ADMIN')
);

create policy "admin_access_drug_interactions" on public.drug_interactions for select using (true);

create policy "admin_access_narcotics_log" on public.narcotics_log for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'ADMIN')
);

create policy "admin_access_online_orders" on public.online_orders for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'ADMIN')
);

-- Create indexes for performance
create index idx_returns_date on public.returns(return_date);
create index idx_expenses_date on public.expenses(expense_date);
create index idx_narcotics_date on public.narcotics_log(dispensed_at);
create index idx_loyalty_customer on public.loyalty_program(customer_id);
create index idx_refill_reminders_date on public.refill_reminders(reminder_date);
create index idx_online_orders_status on public.online_orders(status);
