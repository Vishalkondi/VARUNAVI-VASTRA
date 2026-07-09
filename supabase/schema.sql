-- Varunavi Vastra — Supabase / Postgres schema
-- Run this in the Supabase SQL editor (or via `supabase db push`).

create extension if not exists "uuid-ossp";

-- ─────────────────────────────────────────────
-- PRODUCTS
-- ─────────────────────────────────────────────
create table if not exists products (
  id uuid primary key default uuid_generate_v4(),
  slug text unique not null,
  name text not null,
  description text,
  category text not null,
  fabric text,
  price integer not null,              -- stored in paise (₹1 = 100)
  compare_at_price integer,
  stock integer not null default 0,
  images text[] not null default '{}',
  is_featured boolean not null default false,
  created_at timestamptz not null default now()
);

create index if not exists idx_products_category on products (category);
create index if not exists idx_products_featured on products (is_featured);

-- ─────────────────────────────────────────────
-- ORDERS
-- ─────────────────────────────────────────────
create table if not exists orders (
  id uuid primary key default uuid_generate_v4(),
  user_email text not null,
  items jsonb not null,                -- array of { product_id, name, image, price, quantity }
  address jsonb not null,              -- { full_name, phone, line1, line2, city, state, pincode }
  subtotal integer not null,
  shipping integer not null default 0,
  total integer not null,
  status text not null default 'pending'
    check (status in ('pending','paid','packed','shipped','delivered','cancelled')),
  razorpay_order_id text,
  razorpay_payment_id text,
  created_at timestamptz not null default now()
);

create index if not exists idx_orders_status on orders (status);
create index if not exists idx_orders_email on orders (user_email);

-- ─────────────────────────────────────────────
-- ROW LEVEL SECURITY
-- ─────────────────────────────────────────────
alter table products enable row level security;
alter table orders enable row level security;

-- Anyone (including anonymous shoppers) can read products
create policy "Public can view products"
  on products for select
  using (true);

-- Only authenticated users (admins) can write products.
-- Pair this with Supabase Auth: create admin users via the dashboard,
-- and only give those credentials to store staff.
create policy "Authenticated users can manage products"
  on products for all
  using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- Orders are created by the checkout API (service role), never directly by shoppers.
-- Authenticated (admin) users can view and update all orders.
create policy "Authenticated users can view orders"
  on orders for select
  using (auth.role() = 'authenticated');

create policy "Authenticated users can update orders"
  on orders for update
  using (auth.role() = 'authenticated');

-- ─────────────────────────────────────────────
-- ENQUIRIES (custom orders, bulk orders, general questions)
-- ─────────────────────────────────────────────
create table if not exists enquiries (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  phone text not null,
  email text,
  occasion text,
  budget text,
  message text not null,
  status text not null default 'new'
    check (status in ('new','contacted','closed')),
  created_at timestamptz not null default now()
);

create index if not exists idx_enquiries_status on enquiries (status);

alter table enquiries enable row level security;

-- Anyone can submit an enquiry (the public enquiry form)
create policy "Anyone can submit an enquiry"
  on enquiries for insert
  with check (true);

-- Only authenticated admins can read or update enquiries
create policy "Authenticated users can view enquiries"
  on enquiries for select
  using (auth.role() = 'authenticated');

create policy "Authenticated users can update enquiries"
  on enquiries for update
  using (auth.role() = 'authenticated');

-- ─────────────────────────────────────────────
-- REVIEWS
-- ─────────────────────────────────────────────
create table if not exists reviews (
  id uuid primary key default uuid_generate_v4(),
  product_id uuid not null references products(id) on delete cascade,
  name text not null,
  rating smallint not null check (rating between 1 and 5),
  comment text not null,
  created_at timestamptz not null default now()
);

create index if not exists idx_reviews_product on reviews (product_id);

alter table reviews enable row level security;

-- Anyone can read reviews (they're shown publicly on product pages)
create policy "Public can view reviews"
  on reviews for select
  using (true);

-- Anyone can submit a review (the public review form on product pages)
create policy "Anyone can submit a review"
  on reviews for insert
  with check (true);

-- Only authenticated admins can delete reviews (moderation)
create policy "Authenticated users can delete reviews"
  on reviews for delete
  using (auth.role() = 'authenticated');

-- ─────────────────────────────────────────────
-- SEED DATA (placeholder products — replace with real photography)
-- ─────────────────────────────────────────────
insert into products (slug, name, description, category, fabric, price, compare_at_price, stock, images, is_featured)
values
  ('kanchipuram-maroon-zari', 'Kanchipuram Silk — Maroon Zari Border', 'Handwoven Kanchipuram silk saree with a temple-motif zari border and contrast pallu.', 'Kanjeevaram', 'Pure Mulberry Silk', 1249900, 1599900, 6, array['/images/products/kanjeevaram-maroon.svg'], true),
  ('banarasi-emerald-gold', 'Banarasi Silk — Emerald & Gold', 'Classic Banarasi weave with an all-over gold booti and a rich emerald base.', 'Banarasi', 'Banarasi Silk', 989900, null, 4, array['/images/products/banarasi-emerald.svg'], true),
  ('cotton-handloom-indigo', 'Handloom Cotton — Indigo Ikat', 'Breathable handloom cotton with a traditional ikat weave, perfect for daily wear.', 'Cotton Sarees', 'Handloom Cotton', 259900, 329900, 12, array['/images/products/cotton-indigo.svg'], false),
  ('designer-blush-sequin', 'Designer Georgette — Blush Sequin', 'Contemporary georgette saree with hand-embroidered sequin work, ready to drape.', 'Designer Sarees', 'Georgette', 459900, 599900, 8, array['/images/products/designer-blush.svg'], true),
  ('bridal-lehenga-crimson', 'Bridal Lehenga — Crimson & Gold', 'Heavy zardozi bridal lehenga with a dupatta and matching blouse.', 'Lehengas', 'Velvet & Silk', 2899900, 3499900, 3, array['/images/products/bridal-lehenga.svg'], true),
  ('festive-kurta-set-mustard', 'Festive Kurta Set — Mustard Chikankari', 'Chikankari-embroidered kurta set with matching palazzo and dupatta.', 'Kurta Sets', 'Cotton Silk', 379900, null, 10, array['/images/products/kurta-mustard.svg'], false)
on conflict (slug) do nothing;

-- Demo reviews for the seeded products above (safe to delete once you have real ones)
insert into reviews (product_id, name, rating, comment)
select id, name, rating, comment from (
  values
    ('kanchipuram-maroon-zari', 'Priya R.', 5, 'The zari work was even richer in person. Draped beautifully for my sister''s wedding.'),
    ('kanchipuram-maroon-zari', 'Meera S.', 4, 'Gorgeous saree, slightly heavier than expected but the finish is excellent.'),
    ('banarasi-emerald-gold', 'Anjali M.', 5, 'The gold booti work catches the light so well. Received so many compliments.'),
    ('cotton-handloom-indigo', 'Kavita S.', 5, 'Handloom cotton that actually breathes in summer. My go-to for office wear now.'),
    ('designer-blush-sequin', 'Ritu P.', 4, 'Lovely sequin work, ready to wear straight out of the box.'),
    ('bridal-lehenga-crimson', 'Sneha K.', 5, 'Wore this for my reception — the zardozi detailing is stunning in photos.')
) as seed(slug, name, rating, comment)
join products on products.slug = seed.slug;
