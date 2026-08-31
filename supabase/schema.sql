-- IronLog — Supabase schema
-- Chạy toàn bộ file này trong Supabase Dashboard → SQL Editor → New query → Run

create extension if not exists "pgcrypto";

-- Buổi tập: mỗi buổi lưu nguyên khối exercises/sets dạng jsonb, khớp với UserData trong app
create table if not exists public.workout_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  program_name text,
  date date not null,
  started_at bigint not null,
  ended_at bigint,
  duration_sec integer not null default 0,
  exercises jsonb not null default '[]'::jsonb,
  created_at timestamptz not null default now()
);

create index if not exists workout_sessions_user_id_idx on public.workout_sessions (user_id);

-- Bài tập tự do do người dùng tự thêm
create table if not exists public.custom_exercises (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  name text not null,
  "group" text not null,
  muscle text not null,
  icon text not null default '📝',
  created_at timestamptz not null default now()
);

create index if not exists custom_exercises_user_id_idx on public.custom_exercises (user_id);

-- Ngày nghỉ được đánh dấu chủ động (không tính vào việc đứt streak)
create table if not exists public.rest_days (
  user_id uuid not null references auth.users (id) on delete cascade,
  date date not null,
  primary key (user_id, date)
);

-- Bật Row Level Security: mỗi người dùng chỉ thấy/sửa được dữ liệu của chính mình
alter table public.workout_sessions enable row level security;
alter table public.custom_exercises enable row level security;
alter table public.rest_days enable row level security;

create policy "select own sessions" on public.workout_sessions
  for select using (auth.uid() = user_id);
create policy "insert own sessions" on public.workout_sessions
  for insert with check (auth.uid() = user_id);
create policy "update own sessions" on public.workout_sessions
  for update using (auth.uid() = user_id);
create policy "delete own sessions" on public.workout_sessions
  for delete using (auth.uid() = user_id);

create policy "select own custom exercises" on public.custom_exercises
  for select using (auth.uid() = user_id);
create policy "insert own custom exercises" on public.custom_exercises
  for insert with check (auth.uid() = user_id);

create policy "select own rest days" on public.rest_days
  for select using (auth.uid() = user_id);
create policy "insert own rest days" on public.rest_days
  for insert with check (auth.uid() = user_id);
create policy "delete own rest days" on public.rest_days
  for delete using (auth.uid() = user_id);
