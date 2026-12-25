-- Run this once in the Supabase SQL editor (Project > SQL Editor > New query).
create extension if not exists "pgcrypto";

create table if not exists public.leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  email text not null,
  business_name text,
  website text,
  industry text,
  service_interest text,
  business_challenge text,
  budget text,
  project_details text,
  conversation_summary text,
  lead_status text not null default 'new' check (lead_status in ('new','contacted','qualified','won','lost','spam'))
);
create index if not exists leads_email_created_idx on public.leads (email, created_at desc);

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  lead_id uuid references public.leads(id) on delete cascade,
  session_id text,
  messages jsonb not null default '[]'::jsonb
);
create index if not exists conversations_lead_idx on public.conversations (lead_id);

-- Row Level Security: enabled with NO policies, so the public (anon) key can read and write nothing.
-- Only the backend, using the service-role key (which bypasses RLS), can touch these tables.
alter table public.leads enable row level security;
alter table public.conversations enable row level security;
revoke all on public.leads from anon, authenticated;
revoke all on public.conversations from anon, authenticated;
