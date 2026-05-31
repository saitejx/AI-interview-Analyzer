-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Table: public.users
-- Supabase handles auth.users, but we keep a public profile table linked to it.
create table public.users (
  id uuid references auth.users(id) on delete cascade primary key,
  email text not null,
  full_name text,
  avatar_url text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for users
alter table public.users enable row level security;
create policy "Users can view own profile." on public.users for select using (auth.uid() = id);
create policy "Users can update own profile." on public.users for update using (auth.uid() = id);

-- Table: public.interviews
create table public.interviews (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  role text not null,
  experience_level text not null,
  status text default 'pending' check (status in ('pending', 'completed', 'failed')),
  overall_score integer,
  technical_score integer,
  communication_score integer,
  confidence_score integer,
  strengths text[],
  weaknesses text[],
  recommendations text[],
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for interviews
alter table public.interviews enable row level security;
create policy "Users can manage own interviews." on public.interviews for all using (auth.uid() = user_id);

-- Table: public.questions
create table public.questions (
  id uuid default uuid_generate_v4() primary key,
  interview_id uuid references public.interviews(id) on delete cascade not null,
  question_text text not null,
  order_index integer not null,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for questions
alter table public.questions enable row level security;
create policy "Users can view questions for own interviews." on public.questions for select using (
  exists (select 1 from public.interviews where id = questions.interview_id and user_id = auth.uid())
);
create policy "Users can insert questions for own interviews." on public.questions for insert with check (
  exists (select 1 from public.interviews where id = questions.interview_id and user_id = auth.uid())
);

-- Table: public.answers
create table public.answers (
  id uuid default uuid_generate_v4() primary key,
  question_id uuid references public.questions(id) on delete cascade not null,
  transcript text,
  duration_seconds integer,
  word_count integer,
  speaking_speed_wpm integer,
  filler_words_count jsonb, -- e.g., {"um": 2, "like": 5}
  improved_answer text,
  feedback text,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- RLS for answers
alter table public.answers enable row level security;
create policy "Users can view answers for own questions." on public.answers for select using (
  exists (
    select 1 from public.questions q
    join public.interviews i on i.id = q.interview_id
    where q.id = answers.question_id and i.user_id = auth.uid()
  )
);
create policy "Users can insert answers for own questions." on public.answers for insert with check (
  exists (
    select 1 from public.questions q
    join public.interviews i on i.id = q.interview_id
    where q.id = answers.question_id and i.user_id = auth.uid()
  )
);

-- Function to handle new user signup
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email, full_name, avatar_url)
  values (new.id, new.email, new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'avatar_url');
  return new;
end;
$$ language plpgsql security definer;

-- Trigger for new user signup
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();
