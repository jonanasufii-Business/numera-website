-- =====================================================================
-- Numera website: storage for demo requests, applications and messages
-- Safe to run more than once.
--
-- Security model: the website connects with the public (anon/publishable)
-- key and may only INSERT. There is no SELECT/UPDATE/DELETE policy for
-- the website, so nothing can be read back through it. You view and manage
-- submissions in the Supabase dashboard (Table Editor), which bypasses RLS.
-- =====================================================================

create table if not exists public.website_submissions (
  id            uuid primary key,
  kind          text not null check (kind in ('demo-request', 'application', 'contact')),
  status        text not null default 'new'
                check (status in ('new', 'contacted', 'in-review', 'approved', 'rejected', 'archived')),
  created_at    timestamptz not null default now(),
  company_name  text check (char_length(company_name) <= 120),
  contact_name  text not null check (char_length(contact_name) between 1 and 100),
  email         text not null check (char_length(email) between 3 and 160),
  phone         text check (char_length(phone) <= 32),
  country       text check (char_length(country) <= 60),
  payload       jsonb not null default '{}'::jsonb,
  logo_path     text check (char_length(logo_path) <= 300),
  source        text not null default 'numera-business.com',
  notes         text
);

comment on table public.website_submissions is
  'Forms from numera-business.com. Status workflow: new → contacted / in-review → approved / rejected / archived.';

create index if not exists website_submissions_created_idx on public.website_submissions (created_at desc);
create index if not exists website_submissions_kind_status_idx on public.website_submissions (kind, status);

alter table public.website_submissions enable row level security;

-- The website may add new rows only, always starting as "new".
drop policy if exists "Website can submit forms" on public.website_submissions;
create policy "Website can submit forms"
  on public.website_submissions
  for insert
  to anon
  with check (status = 'new' and notes is null);

-- Least privilege for the public role: insert only, no reads.
revoke all on table public.website_submissions from anon;
grant insert on table public.website_submissions to anon;

-- ---------------------------------------------------------------------
-- Private bucket for logos uploaded with company applications
-- ---------------------------------------------------------------------
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('application-logos', 'application-logos', false, 2097152,
        array['image/png', 'image/jpeg', 'image/webp'])
on conflict (id) do update
  set public = false,
      file_size_limit = excluded.file_size_limit,
      allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Website can upload application logos" on storage.objects;
create policy "Website can upload application logos"
  on storage.objects
  for insert
  to anon
  with check (bucket_id = 'application-logos');
