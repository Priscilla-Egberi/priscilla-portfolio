-- Run this entire script in Supabase Dashboard > SQL Editor.
create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  title text not null,
  category text not null default 'Other',
  description text default '',
  cover_url text default '',
  media_url text default '',
  media_type text not null default 'image' check (media_type in ('image','video')),
  project_url text default '',
  technologies text[] not null default '{}',
  featured boolean not null default false,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create table if not exists public.portfolio_settings (
  id uuid primary key default gen_random_uuid(),
  owner_id uuid not null default auth.uid() references auth.users(id) on delete cascade,
  name text not null default 'Priscilla Egberi',
  greeting text default '', headline text default '', introduction text default '',
  availability text default '', email text default '', linkedin_url text default '',
  github_url text default '', instagram_url text default '', portrait_url text default '',
  reasons_json jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);
alter table public.projects enable row level security;
alter table public.portfolio_settings enable row level security;
drop policy if exists "Public can read published projects" on public.projects;
create policy "Public can read published projects" on public.projects for select using (published = true or auth.uid() = owner_id);
drop policy if exists "Owner manages projects" on public.projects;
create policy "Owner manages projects" on public.projects for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
drop policy if exists "Public can read portfolio settings" on public.portfolio_settings;
create policy "Public can read portfolio settings" on public.portfolio_settings for select using (true);
drop policy if exists "Owner manages portfolio settings" on public.portfolio_settings;
create policy "Owner manages portfolio settings" on public.portfolio_settings for all using (auth.uid() = owner_id) with check (auth.uid() = owner_id);
create unique index if not exists one_settings_row_per_owner on public.portfolio_settings(owner_id);
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('portfolio-media','portfolio-media',true,52428800,array['image/jpeg','image/png','image/webp','image/gif','video/mp4','video/webm','video/quicktime'])
on conflict (id) do update set public=true, file_size_limit=52428800;
drop policy if exists "Authenticated owner uploads portfolio media" on storage.objects;
create policy "Authenticated owner uploads portfolio media" on storage.objects for insert to authenticated with check (bucket_id='portfolio-media');
drop policy if exists "Authenticated owner updates portfolio media" on storage.objects;
create policy "Authenticated owner updates portfolio media" on storage.objects for update to authenticated using (bucket_id='portfolio-media') with check (bucket_id='portfolio-media');
drop policy if exists "Public reads portfolio media" on storage.objects;
create policy "Public reads portfolio media" on storage.objects for select using (bucket_id='portfolio-media');
