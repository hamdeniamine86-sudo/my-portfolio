create table if not exists public.reviews (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(btrim(name)) between 1 and 80),
  rating smallint not null check (rating between 1 and 5),
  review text not null check (length(btrim(review)) between 1 and 2000),
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

alter table public.reviews enable row level security;

drop policy if exists "Anyone can read approved reviews" on public.reviews;
create policy "Anyone can read approved reviews"
  on public.reviews for select to anon
  using (status = 'approved');

drop policy if exists "Anyone can submit pending reviews" on public.reviews;
create policy "Anyone can submit pending reviews"
  on public.reviews for insert to anon
  with check (status = 'pending');

revoke insert on table public.reviews from anon;
grant select on table public.reviews to anon;
grant insert (name, rating, review) on table public.reviews to anon;
