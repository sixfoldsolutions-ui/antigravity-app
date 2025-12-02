-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Users table (extends Supabase Auth)
create table public.profiles (
  id uuid references auth.users not null primary key,
  email text,
  full_name text,
  subscription_tier text default 'TRIAL', -- TRIAL, BASIC, GROWTH, ELITE
  goals_interests text[],
  tone text,
  schedule_start time,
  schedule_end time,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- Goals table
create table public.goals (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  description text not null,
  why text,
  schedule_days text[], -- e.g., ['Mon', 'Wed', 'Fri']
  schedule_time time,
  tone text, -- e.g., 'Energetic', 'Strict'
  timeline text,
  daily_expectations text,
  milestones text[],
  motivation_style text,
  active boolean default true,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- User Memories table
create table public.user_memories (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.profiles(id) not null,
  transcript text,
  sentiment text,
  achievements text[],
  struggles text[],
  last_call_summary text,
  goal_snapshot text, -- Snapshot of the goal at the time of the call
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS Policies (Basic setup)
alter table public.profiles enable row level security;
alter table public.goals enable row level security;
alter table public.user_memories enable row level security;

create policy "Users can view their own profile" on public.profiles for select using (auth.uid() = id);
create policy "Users can update their own profile" on public.profiles for update using (auth.uid() = id);

create policy "Users can view their own goals" on public.goals for select using (auth.uid() = user_id);
create policy "Users can insert their own goals" on public.goals for insert with check (auth.uid() = user_id);
create policy "Users can update their own goals" on public.goals for update using (auth.uid() = user_id);

create policy "Users can view their own memories" on public.user_memories for select using (auth.uid() = user_id);
