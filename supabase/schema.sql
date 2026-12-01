-- CodWebX admin panel schema. Run ONCE in Supabase > SQL Editor (paste everything, click Run).

create table if not exists admins (email text primary key);
alter table admins enable row level security; -- no policies = nobody can read it directly

create or replace function is_admin() returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from admins where lower(email) = lower(auth.jwt() ->> 'email'));
$$;

create table if not exists case_studies (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  client text,
  category text,
  summary text,
  content text,
  image_url text,
  tags text[] default '{}',
  published boolean default false,
  created_at timestamptz default now()
);

create table if not exists blog_posts (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  summary text,
  content text,
  image_url text,
  tags text[] default '{}',
  published boolean default false,
  created_at timestamptz default now()
);

create table if not exists demos (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text,
  description text,
  demo_url text,
  image_url text,
  sort_order int default 0,
  published boolean default false,
  created_at timestamptz default now()
);

create table if not exists pricing_plans (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text,
  price text,
  features text[] default '{}',
  sort_order int default 0,
  published boolean default false,
  created_at timestamptz default now()
);

create table if not exists site_settings (
  key text primary key,
  value jsonb
);

do $$
declare t text;
begin
  foreach t in array array['case_studies','blog_posts','demos','pricing_plans'] loop
    execute format('alter table %I enable row level security', t);
    execute format('drop policy if exists "public read" on %I', t);
    execute format('drop policy if exists "admin all" on %I', t);
    execute format('create policy "public read" on %I for select using (published = true)', t);
    execute format('create policy "admin all" on %I for all using (is_admin()) with check (is_admin())', t);
  end loop;
end $$;

alter table site_settings enable row level security;
drop policy if exists "public read" on site_settings;
drop policy if exists "admin all" on site_settings;
create policy "public read" on site_settings for select using (true);
create policy "admin all" on site_settings for all using (is_admin()) with check (is_admin());

-- Pricing stays hidden on the public site until you switch it on in /admin.
insert into site_settings (key, value) values ('show_pricing', 'false'::jsonb)
on conflict (key) do nothing;

-- Image uploads (public bucket "media"; only admins can upload or delete)
insert into storage.buckets (id, name, public) values ('media', 'media', true)
on conflict (id) do nothing;

drop policy if exists "media public read" on storage.objects;
drop policy if exists "media admin insert" on storage.objects;
drop policy if exists "media admin update" on storage.objects;
drop policy if exists "media admin delete" on storage.objects;
create policy "media public read" on storage.objects for select using (bucket_id = 'media');
create policy "media admin insert" on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and is_admin());
create policy "media admin update" on storage.objects for update to authenticated
  using (bucket_id = 'media' and is_admin());
create policy "media admin delete" on storage.objects for delete to authenticated
  using (bucket_id = 'media' and is_admin());

-- AFTER you create your admin user (Authentication > Users), run this with YOUR email:
-- insert into admins (email) values ('your-email@example.com');
