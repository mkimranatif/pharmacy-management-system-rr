-- Seed demo users using Supabase Auth (requires manual setup in Supabase console)
-- After creating users in Supabase console, run this to set their profiles:

-- First, get the user IDs from auth.users table after manual creation
-- Then update profiles accordingly

-- For now, create demo profiles (you'll need to create actual auth users first)
-- Insert demo medicines
insert into public.medicines (sku, name, category, cost_price, selling_price, reorder_level) values
('MED001', 'Paracetamol 500mg', 'Painkillers', 2.50, 5.00, 20),
('MED002', 'Amoxicillin 250mg', 'Antibiotics', 3.00, 7.50, 15),
('MED003', 'Vitamin C 1000mg', 'Vitamins', 1.50, 3.50, 30),
('MED004', 'Ibuprofen 200mg', 'Painkillers', 2.00, 4.50, 25),
('MED005', 'Metformin 500mg', 'Diabetes', 1.20, 3.00, 20);

-- Insert demo batches
insert into public.medicine_batches (medicine_id, batch_number, quantity_in_stock, expiry_date, date_received, supplier_name)
SELECT id, 'BATCH001', 100, DATE '2026-12-31', DATE '2025-01-15', 'MedSupply Co.' FROM public.medicines WHERE sku = 'MED001'
union all 
select id, 'BATCH001', 80, '2026-06-30', '2024-02-10', 'PharmaDist Ltd.' from public.medicines where sku = 'MED002'
union all
select id, 'BATCH001', 150, '2025-09-15', '2024-03-05', 'Vitamin Plus Inc.' from public.medicines where sku = 'MED003'
union all
select id, 'BATCH001', 120, '2026-08-20', '2024-01-20', 'MedSupply Co.' from public.medicines where sku = 'MED004'
union all
select id, 'BATCH001', 60, '2026-03-10', '2024-02-28', 'DiabetesMax Ltd.' from public.medicines where sku = 'MED005';
