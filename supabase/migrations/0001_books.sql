-- Create books table with RLS enabled
create table public.books (
  id           uuid primary key default gen_random_uuid(),
  user_id      uuid not null references auth.users(id) on delete cascade,
  title        text not null,
  author       text not null,
  cover_url    text,
  status       text not null default 'want_to_read'
               check (status in ('reading', 'completed', 'want_to_read')),
  rating       smallint check (rating between 1 and 5),
  memo         text,
  started_at   date,
  finished_at  date,
  created_at   timestamptz not null default now()
);

-- Create index for faster user queries
create index books_user_id_idx on public.books (user_id);

-- Enable RLS
alter table public.books enable row level security;

-- RLS Policies - users can only access their own books
create policy "select own books" on public.books
  for select using (auth.uid() = user_id);

create policy "insert own books" on public.books
  for insert with check (auth.uid() = user_id);

create policy "update own books" on public.books
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "delete own books" on public.books
  for delete using (auth.uid() = user_id);
