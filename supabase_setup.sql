-- Run this SQL in your project's Supabase SQL Editor.
create table if not exists public.cattle (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  breed text not null,
  price numeric not null,
  image_url text,
  created_at timestamp with time zone default now()
);

-- Public visitors can view listings; signed-in ranch owners can add listings.
alter table public.cattle enable row level security;
create policy "Cattle listings are viewable by everyone"
  on public.cattle for select using (true);
create policy "Signed-in users can add cattle listings"
  on public.cattle for insert to authenticated with check (true);
