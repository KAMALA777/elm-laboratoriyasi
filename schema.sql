-- Elm Laboratoriyası: Supabase bazasının sxemi (tam versiya)
-- Supabase → SQL Editor → New query → bu faylı yapışdırın → Run

-- 1) Profillər: Google ilə ilk girişdə avtomatik yaranır
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  avatar_url text,
  role text check (role in ('sagird', 'muellim', 'valideyn')),
  grade_level text check (grade_level in ('ibtidai', 'orta', 'yuxari')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  last_login timestamptz not null default now()
);

alter table public.profiles enable row level security;

drop policy if exists "Öz profilini görür" on public.profiles;
create policy "Öz profilini görür" on public.profiles
  for select using (auth.uid() = id);

drop policy if exists "Öz profilini yeniləyir" on public.profiles;
create policy "Öz profilini yeniləyir" on public.profiles
  for update using (auth.uid() = id);

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', new.raw_user_meta_data->>'name'),
    new.raw_user_meta_data->>'avatar_url'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 2) Seçilmiş simulyatorlar (yalnız daxil olmuş istifadəçi, yalnız özününkü)
create table if not exists public.favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  sim_id text not null,
  created_at timestamptz not null default now(),
  primary key (user_id, sim_id)
);

alter table public.favorites enable row level security;

drop policy if exists "Öz seçilmişləri" on public.favorites;
create policy "Öz seçilmişləri" on public.favorites
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 3) Mini-test nəticələri
create table if not exists public.quiz_results (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  sim_id text not null,
  score int not null check (score >= 0),
  total int not null check (total > 0),
  created_at timestamptz not null default now()
);

alter table public.quiz_results enable row level security;

drop policy if exists "Öz nəticələrini görür" on public.quiz_results;
create policy "Öz nəticələrini görür" on public.quiz_results
  for select using (auth.uid() = user_id);

drop policy if exists "Öz nəticəsini yazır" on public.quiz_results;
create policy "Öz nəticəsini yazır" on public.quiz_results
  for insert with check (auth.uid() = user_id);

-- 4) Açılış sayğacı: hamı oxuya bilər, artırmaq yalnız funksiya ilə
create table if not exists public.sim_views (
  sim_id text primary key,
  views bigint not null default 0,
  updated_at timestamptz not null default now()
);

alter table public.sim_views enable row level security;

drop policy if exists "Sayğacı hamı görür" on public.sim_views;
create policy "Sayğacı hamı görür" on public.sim_views
  for select using (true);

create or replace function public.increment_view(p_sim_id text)
returns bigint
language plpgsql
security definer set search_path = public
as $$
declare v bigint;
begin
  if p_sim_id !~ '^[a-z0-9_-]{1,40}$' then
    raise exception 'yanlış sim_id';
  end if;
  insert into public.sim_views (sim_id, views) values (p_sim_id, 1)
  on conflict (sim_id) do update
    set views = public.sim_views.views + 1, updated_at = now()
  returning views into v;
  return v;
end;
$$;

grant execute on function public.increment_view(text) to anon, authenticated;

-- 5) Əlçatanlıq ayarları (yalnız texniki seçimlər, heç bir sağlamlıq məlumatı yoxdur)
create table if not exists public.user_settings (
  user_id uuid primary key references auth.users(id) on delete cascade,
  font_scale int not null default 100 check (font_scale in (100, 125, 150)),
  high_contrast boolean not null default false,
  dark_mode boolean,
  dyslexia_font boolean not null default false,
  simple_mode boolean not null default false,
  calm_mode boolean not null default false,
  tts_enabled boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

alter table public.user_settings enable row level security;

drop policy if exists "Öz ayarları" on public.user_settings;
create policy "Öz ayarları" on public.user_settings
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

-- 6) updated_at sahəsini avtomatik yeniləyən trigger
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists profiles_updated_at on public.profiles;
create trigger profiles_updated_at before update on public.profiles
  for each row execute function public.set_updated_at();

drop trigger if exists user_settings_updated_at on public.user_settings;
create trigger user_settings_updated_at before update on public.user_settings
  for each row execute function public.set_updated_at();

-- 7) Hesabı tam silmək (cascade ilə profil, ayarlar, seçilmişlər, nəticələr də silinir)
create or replace function public.delete_my_account()
returns void
language plpgsql
security definer set search_path = public
as $$
begin
  if auth.uid() is null then
    raise exception 'daxil olmamısınız';
  end if;
  delete from auth.users where id = auth.uid();
end;
$$;

revoke execute on function public.delete_my_account() from public, anon;
grant execute on function public.delete_my_account() to authenticated;

-- 8) Adminlər (qrup üzvləri). Əlavə etmək üçün Supabase → Table Editor → admins → Insert row
--    və ya: insert into public.admins (user_id) select id from auth.users where email = 'sizin@gmail.com';
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admins enable row level security;
-- Siyasət yoxdur: cədvəli brauzerdən heç kim oxuya bilmir, yalnız funksiyalar yoxlayır.

create or replace function public.is_admin()
returns boolean
language sql
security definer set search_path = public
stable
as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;

grant execute on function public.is_admin() to authenticated;

-- 9) Admin statistikası: yalnız ümumi rəqəmlər, heç bir şəxsi məlumat yoxdur
create or replace function public.admin_stats()
returns json
language plpgsql
security definer set search_path = public
stable
as $$
declare result json;
begin
  if not public.is_admin() then
    raise exception 'icazə yoxdur';
  end if;
  select json_build_object(
    'users_total', (select count(*) from public.profiles),
    'users_last_7_days', (select count(*) from public.profiles where created_at > now() - interval '7 days'),
    'roles', (select coalesce(json_object_agg(coalesce(role, 'secilmeyib'), n), '{}'::json)
              from (select role, count(*) n from public.profiles group by role) r),
    'views', (select coalesce(json_agg(json_build_object('sim_id', sim_id, 'views', views) order by views desc), '[]'::json)
              from public.sim_views),
    'quizzes', (select coalesce(json_agg(json_build_object('sim_id', sim_id, 'count', n, 'avg_percent', p) order by n desc), '[]'::json)
                from (select sim_id, count(*) n, round(avg(100.0 * score / total)) p
                      from public.quiz_results group by sim_id) q)
  ) into result;
  return result;
end;
$$;

grant execute on function public.admin_stats() to authenticated;

-- 10) Canlı sayğac üçün Realtime
do $$
begin
  if not exists (
    select 1 from pg_publication_tables
    where pubname = 'supabase_realtime' and schemaname = 'public' and tablename = 'sim_views'
  ) then
    alter publication supabase_realtime add table public.sim_views;
  end if;
end;
$$;
