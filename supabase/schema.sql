-- Montage Media Haus: production schema. Run in Supabase SQL Editor.
-- Create ONE owner account in Supabase Authentication (disable public sign-ups),
-- then insert that account's UUID into public.super_admins as shown below.
create extension if not exists pgcrypto;
create table if not exists public.super_admins(singleton boolean primary key default true check(singleton), user_id uuid not null unique references auth.users(id) on delete cascade, created_at timestamptz not null default now());
create or replace function public.is_super_admin() returns boolean language sql stable security definer set search_path=public as $$ select exists(select 1 from public.super_admins where user_id=auth.uid()); $$;
revoke all on function public.is_super_admin() from public; grant execute on function public.is_super_admin() to authenticated;
create table if not exists public.projects(id uuid primary key default gen_random_uuid(),title text not null,category text not null,description text default '',image_url text default '',video_url text default '',published boolean not null default false,created_at timestamptz not null default now());
create table if not exists public.services(id uuid primary key default gen_random_uuid(),name text not null,slug text unique not null,description text default '',published boolean not null default true,created_at timestamptz not null default now());
create table if not exists public.bookings(id uuid primary key default gen_random_uuid(),name text not null,email text not null,phone text not null,service text not null,preferred_date date,location text,details text,status text not null default 'new' check(status in ('new','contacted','confirmed','completed','cancelled')),created_at timestamptz not null default now());
create table if not exists public.enquiries(id uuid primary key default gen_random_uuid(),name text not null,email text not null,phone text,service text,message text not null,status text not null default 'new',created_at timestamptz not null default now());
create table if not exists public.posts(id uuid primary key default gen_random_uuid(),title text not null,slug text unique not null,excerpt text default '',body text not null,published boolean not null default false,created_at timestamptz not null default now());
create table if not exists public.testimonials(id uuid primary key default gen_random_uuid(),client_name text not null,organisation text,quote text not null,published boolean not null default false,created_at timestamptz not null default now());
create table if not exists public.packages(id uuid primary key default gen_random_uuid(),name text not null,service text not null,price numeric(12,2),currency text not null default 'GHS',description text,active boolean not null default true,created_at timestamptz not null default now());
alter table public.super_admins enable row level security;alter table public.projects enable row level security;alter table public.services enable row level security;alter table public.bookings enable row level security;alter table public.enquiries enable row level security;alter table public.posts enable row level security;alter table public.testimonials enable row level security;alter table public.packages enable row level security;
create policy "super admin reads own row" on public.super_admins for select to authenticated using(user_id=auth.uid());
create policy "public reads published projects" on public.projects for select to anon,authenticated using(published=true);
create policy "admin manages projects" on public.projects for all to authenticated using(public.is_super_admin()) with check(public.is_super_admin());
create policy "public reads published services" on public.services for select to anon,authenticated using(published=true);
create policy "admin manages services" on public.services for all to authenticated using(public.is_super_admin()) with check(public.is_super_admin());
create policy "public creates bookings" on public.bookings for insert to anon,authenticated with check(true);
create policy "admin manages bookings" on public.bookings for all to authenticated using(public.is_super_admin()) with check(public.is_super_admin());
create policy "public creates enquiries" on public.enquiries for insert to anon,authenticated with check(true);
create policy "admin manages enquiries" on public.enquiries for all to authenticated using(public.is_super_admin()) with check(public.is_super_admin());
create policy "public reads published posts" on public.posts for select to anon,authenticated using(published=true);
create policy "admin manages posts" on public.posts for all to authenticated using(public.is_super_admin()) with check(public.is_super_admin());
create policy "public reads published testimonials" on public.testimonials for select to anon,authenticated using(published=true);
create policy "admin manages testimonials" on public.testimonials for all to authenticated using(public.is_super_admin()) with check(public.is_super_admin());
create policy "public reads active packages" on public.packages for select to anon,authenticated using(active=true);
create policy "admin manages packages" on public.packages for all to authenticated using(public.is_super_admin()) with check(public.is_super_admin());
-- Provision exactly one owner: insert into public.super_admins(user_id) values ('AUTH-USER-UUID-HERE');
-- Disable sign-ups in Supabase Auth settings. Never expose a service-role key in browser code.

-- Public portfolio media bucket; uploads/deletes remain Super Admin-only.
insert into storage.buckets(id,name,public) values('media','media',true) on conflict(id) do nothing;
drop policy if exists "public reads montage media" on storage.objects;
create policy "public reads montage media" on storage.objects for select to anon,authenticated using(bucket_id='media');
drop policy if exists "super admin uploads montage media" on storage.objects;
create policy "super admin uploads montage media" on storage.objects for insert to authenticated with check(bucket_id='media' and public.is_super_admin());
drop policy if exists "super admin updates montage media" on storage.objects;
create policy "super admin updates montage media" on storage.objects for update to authenticated using(bucket_id='media' and public.is_super_admin()) with check(bucket_id='media' and public.is_super_admin());
drop policy if exists "super admin deletes montage media" on storage.objects;
create policy "super admin deletes montage media" on storage.objects for delete to authenticated using(bucket_id='media' and public.is_super_admin());
