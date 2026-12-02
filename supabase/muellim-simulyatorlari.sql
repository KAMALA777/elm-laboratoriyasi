-- Müəllim simulyatorları: yalnız admin tərəfindən təsdiqlənmiş müəllim simulyator hazırlaya bilər,
-- hazırlanan simulyatoru hamı yalnız admin "paylaşmağa icazə" verəndən sonra görür.
-- Şagird (və ya təsdiqlənməmiş istifadəçi) simulyator yarada bilməz: bu qayda bazanın özündə (RLS) yoxlanılır, yalnız saytda yox.
-- schema.sql-dən sonra işə salın: Supabase → SQL Editor → New query → bu faylı yapışdırın → Run. Bir neçə dəfə işə salmaq təhlükəsizdir.

-- 1) Müəllim müraciəti: istifadəçi "müəlliməm" deyə müraciət edir, admin təsdiq edir.
--    Profildəki "Mən kiməm?" seçimini hər kəs özü dəyişə bilər, ona görə icazə üçün ondan istifadə etmirik.
create table if not exists public.muellim_muraciet (
  user_id uuid primary key references auth.users(id) on delete cascade,
  status text not null default 'gozleyir' check (status in ('gozleyir', 'tesdiq', 'redd')),
  created_at timestamptz not null default now(),
  reviewed_at timestamptz
);

alter table public.muellim_muraciet enable row level security;

drop policy if exists "Öz müraciətini görür" on public.muellim_muraciet;
create policy "Öz müraciətini görür" on public.muellim_muraciet
  for select using (auth.uid() = user_id);

-- İstifadəçi yalnız özü üçün və yalnız "gözləyir" vəziyyətində müraciət yarada bilər (özünü təsdiqləyə bilməz)
drop policy if exists "Özü üçün müraciət edir" on public.muellim_muraciet;
create policy "Özü üçün müraciət edir" on public.muellim_muraciet
  for insert with check (auth.uid() = user_id and status = 'gozleyir');

-- Gözləyən müraciətini geri götürə bilər (təsdiqlənmiş və ya rədd edilmişi yox)
drop policy if exists "Gözləyən müraciətini geri götürür" on public.muellim_muraciet;
create policy "Gözləyən müraciətini geri götürür" on public.muellim_muraciet
  for delete using (auth.uid() = user_id and status = 'gozleyir');
-- Yeniləmə siyasəti yoxdur: statusu yalnız admin funksiyası dəyişir.

-- Cari istifadəçi təsdiqlənmiş müəllimdir (və ya admindir)?
create or replace function public.is_teacher()
returns boolean
language sql
security definer set search_path = public
stable
as $$
  select public.is_admin()
      or exists (select 1 from public.muellim_muraciet where user_id = auth.uid() and status = 'tesdiq');
$$;

grant execute on function public.is_teacher() to anon, authenticated;

-- 2) Müəllim simulyatorları (addım-addım simulyator: hər addımda düymə və nəticə cümləsi)
create or replace function public.addimlar_duzgundur(a jsonb)
returns boolean
language sql
immutable
as $$
  select jsonb_typeof(a) = 'array'
     and jsonb_array_length(a) between 2 and 8
     and not exists (
       select 1 from jsonb_array_elements(a) x
       where jsonb_typeof(x) <> 'object'
          or jsonb_typeof(x->'ikon') is distinct from 'string'
          or jsonb_typeof(x->'dugme') is distinct from 'string'
          or jsonb_typeof(x->'metn') is distinct from 'string'
          or char_length(x->>'ikon') > 8
          or char_length(btrim(x->>'dugme')) not between 1 and 40
          or char_length(btrim(x->>'metn')) not between 1 and 200
     );
$$;

-- Mənbələrin (PDF, şəkil, video, YouTube, TRIMS, e-dərslik, mətn) quruluşunu yoxlayır.
-- Yüklənən faylın yolu mütləq "<müəllim id>/<simulyator id>/..." olmalıdır ki, başqasının faylına keçid vermək olmasın.
create or replace function public.menbeler_duzgundur(m jsonb, p_owner uuid, p_id uuid)
returns boolean
language sql
immutable
as $$
  select jsonb_typeof(m) = 'array'
     and jsonb_array_length(m) <= 10
     and not exists (
       select 1 from jsonb_array_elements(m) x
       where jsonb_typeof(x) <> 'object'
          or coalesce(x->>'nov', '') not in ('pdf', 'sekil', 'video', 'youtube', 'trims', 'ederslik', 'metn')
          or jsonb_typeof(x->'ad') is distinct from 'string'
          or char_length(btrim(x->>'ad')) not between 1 and 120
          or (x->>'nov' in ('pdf', 'sekil', 'video') and not (
                jsonb_typeof(x->'yol') = 'string'
                and char_length(x->>'yol') <= 300
                and position('..' in x->>'yol') = 0
                and left(x->>'yol', char_length(p_owner::text || '/' || p_id::text || '/')) = p_owner::text || '/' || p_id::text || '/'))
          or (x->>'nov' = 'youtube' and coalesce(x->>'url', '') !~ '^https://(www\.|m\.)?(youtube\.com|youtu\.be)/[^[:space:]<>"]{1,200}$')
          or (x->>'nov' in ('trims', 'ederslik') and (coalesce(x->>'url', '') !~ '^https://[^[:space:]<>"]{4,}$' or char_length(x->>'url') > 500))
          or (x->>'nov' = 'metn' and (jsonb_typeof(x->'metn') is distinct from 'string' or char_length(btrim(x->>'metn')) not between 1 and 5000))
     );
$$;

create table if not exists public.teacher_sims (
  id uuid primary key default gen_random_uuid(),
  owner uuid not null default auth.uid() references auth.users(id) on delete cascade,
  ad text not null check (char_length(btrim(ad)) between 3 and 80),
  fenn text not null check (fenn in ('fizika', 'kimya', 'biologiya', 'riyaziyyat', 'cografiya', 'informatika')),
  seviyye text not null check (seviyye in ('ibtidai', 'orta', 'yuxari')),
  ikon text not null default '🔬' check (char_length(ikon) between 1 and 8),
  qisa text not null check (char_length(btrim(qisa)) between 5 and 200),
  baslangic text not null default '' check (char_length(baslangic) <= 200),
  addimlar jsonb not null check (public.addimlar_duzgundur(addimlar)),
  son text not null check (char_length(btrim(son)) between 5 and 300),
  menbeler jsonb not null default '[]'::jsonb,
  -- qaralama: yalnız müəllim görür; gozleyir: admin yoxlayır; tesdiq: hamı görür; redd: admin geri qaytarıb
  status text not null default 'qaralama' check (status in ('qaralama', 'gozleyir', 'tesdiq', 'redd')),
  admin_qeyd text check (char_length(admin_qeyd) <= 300),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  reviewed_at timestamptz
);

-- Cədvəl əvvəlcədən yaranıbsa, mənbələr sütunu və onun yoxlaması əlavə olunur
alter table public.teacher_sims add column if not exists menbeler jsonb not null default '[]'::jsonb;
alter table public.teacher_sims drop constraint if exists teacher_sims_menbeler_duzgun;
alter table public.teacher_sims add constraint teacher_sims_menbeler_duzgun check (public.menbeler_duzgundur(menbeler, owner, id));

create index if not exists teacher_sims_status_idx on public.teacher_sims (status);
create index if not exists teacher_sims_owner_idx on public.teacher_sims (owner);

alter table public.teacher_sims enable row level security;

-- Oxumaq: təsdiqlənmiş simulyatorları hamı (girişsiz də) görür; müəllim özününkünü; admin hamısını
drop policy if exists "Təsdiqlənmişləri hamı görür" on public.teacher_sims;
create policy "Təsdiqlənmişləri hamı görür" on public.teacher_sims
  for select using (status = 'tesdiq' or auth.uid() = owner or public.is_admin());

-- Yaratmaq: yalnız təsdiqlənmiş müəllim, yalnız özü üçün, yalnız qaralama və ya "gözləyir" kimi
drop policy if exists "Müəllim simulyator yaradır" on public.teacher_sims;
create policy "Müəllim simulyator yaradır" on public.teacher_sims
  for insert with check (auth.uid() = owner and public.is_teacher() and status in ('qaralama', 'gozleyir'));

-- Redaktə: müəllim yalnız özününkünü; özü "tesdiq" qoya bilməz (paylaşma icazəsini yalnız admin verir)
drop policy if exists "Müəllim öz simulyatorunu redaktə edir" on public.teacher_sims;
create policy "Müəllim öz simulyatorunu redaktə edir" on public.teacher_sims
  for update using (auth.uid() = owner and public.is_teacher())
  with check (auth.uid() = owner and status in ('qaralama', 'gozleyir'));

-- Silmək: müəllim özününkünü, admin istənilənini
drop policy if exists "Müəllim və admin silir" on public.teacher_sims;
create policy "Müəllim və admin silir" on public.teacher_sims
  for delete using (auth.uid() = owner or public.is_admin());

-- Müəllim redaktə edəndə admin qərarı sahələri sıfırlanır; updated_at avtomatik yenilənir
create or replace function public.teacher_sims_yenilenende()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  if not public.is_admin() then
    new.owner = old.owner;
    new.created_at = old.created_at;
    new.reviewed_at = old.reviewed_at;
    new.admin_qeyd = case when new.status = 'gozleyir' then null else old.admin_qeyd end;
  end if;
  return new;
end;
$$;

drop trigger if exists teacher_sims_yenilenende on public.teacher_sims;
create trigger teacher_sims_yenilenende before update on public.teacher_sims
  for each row execute function public.teacher_sims_yenilenende();

-- 3) Admin funksiyaları (yalnız admins cədvəlində olan istifadəçi işlədə bilər)

-- Müəllim müraciətləri: yalnız ad (Google-dan) və tarix göstərilir, e-poçt göstərilmir
create or replace function public.admin_muellim_muracietleri()
returns table (user_id uuid, ad text, status text, created_at timestamptz)
language plpgsql
security definer set search_path = public
stable
as $$
begin
  if not public.is_admin() then raise exception 'icazə yoxdur'; end if;
  return query
    select m.user_id, coalesce(p.full_name, 'Adsız istifadəçi'), m.status, m.created_at
    from public.muellim_muraciet m left join public.profiles p on p.id = m.user_id
    order by (m.status = 'gozleyir') desc, m.created_at desc;
end;
$$;

create or replace function public.admin_muellim_qerar(p_user_id uuid, p_tesdiq boolean)
returns void
language plpgsql
security definer set search_path = public
as $$
begin
  if not public.is_admin() then raise exception 'icazə yoxdur'; end if;
  update public.muellim_muraciet
    set status = case when p_tesdiq then 'tesdiq' else 'redd' end, reviewed_at = now()
    where user_id = p_user_id;
  -- Müəllimlikdən çıxarılanın paylaşılmış simulyatorları da gizlədilir
  if not p_tesdiq then
    update public.teacher_sims set status = 'redd', admin_qeyd = 'Müəllim icazəsi götürüldü.', reviewed_at = now()
      where owner = p_user_id and status in ('gozleyir', 'tesdiq');
  end if;
end;
$$;

-- Simulyator üçün qərar: p_tesdiq = true → paylaşılır; false → geri qaytarılır (səbəb yazılır)
create or replace function public.admin_sim_qerar(p_id uuid, p_tesdiq boolean, p_qeyd text default null)
returns void
language plpgsql
security definer set search_path = public
as $$
begin
  if not public.is_admin() then raise exception 'icazə yoxdur'; end if;
  update public.teacher_sims
    set status = case when p_tesdiq then 'tesdiq' else 'redd' end,
        admin_qeyd = case when p_tesdiq then null else left(nullif(btrim(coalesce(p_qeyd, '')), ''), 300) end,
        reviewed_at = now()
    where id = p_id;
end;
$$;

-- Admin üçün simulyatorlar siyahısı (müəllimin adı və mənbə sayı ilə)
drop function if exists public.admin_muellim_simleri();
create or replace function public.admin_muellim_simleri()
returns table (id uuid, ad text, fenn text, seviyye text, ikon text, qisa text, addim_sayi int, menbe_sayi int, status text, muellim text, updated_at timestamptz)
language plpgsql
security definer set search_path = public
stable
as $$
begin
  if not public.is_admin() then raise exception 'icazə yoxdur'; end if;
  return query
    select t.id, t.ad, t.fenn, t.seviyye, t.ikon, t.qisa, jsonb_array_length(t.addimlar), jsonb_array_length(t.menbeler), t.status,
           coalesce(p.full_name, 'Adsız müəllim'), t.updated_at
    from public.teacher_sims t left join public.profiles p on p.id = t.owner
    where t.status <> 'qaralama'
    order by (t.status = 'gozleyir') desc, t.updated_at desc;
end;
$$;

revoke execute on function public.admin_muellim_muracietleri() from public, anon;
revoke execute on function public.admin_muellim_qerar(uuid, boolean) from public, anon;
revoke execute on function public.admin_sim_qerar(uuid, boolean, text) from public, anon;
revoke execute on function public.admin_muellim_simleri() from public, anon;
grant execute on function public.admin_muellim_muracietleri() to authenticated;
grant execute on function public.admin_muellim_qerar(uuid, boolean) to authenticated;
grant execute on function public.admin_sim_qerar(uuid, boolean, text) to authenticated;
grant execute on function public.admin_muellim_simleri() to authenticated;

-- 4) Mənbə faylları (PDF, şəkil, video) üçün Supabase Storage qovluğu
--    Qovluq gizlidir (public = false): fayla yalnız aşağıdakı qaydalar icazə verəndə müvəqqəti link alınır.
--    Ən böyük fayl 50 MB (Supabase pulsuz planının həddi). SVG qəbul edilmir (içində skript ola bilər).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('menbeler', 'menbeler', false, 52428800,
        array['application/pdf', 'image/png', 'image/jpeg', 'image/webp', 'image/gif', 'video/mp4', 'video/webm'])
on conflict (id) do update
  set public = false, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

-- Görmək: müəllim öz fayllarını, admin hamısını, qalanlar isə yalnız təsdiqlənmiş simulyatorda istifadə olunan faylı
drop policy if exists "Mənbə fayllarını görmək" on storage.objects;
create policy "Mənbə fayllarını görmək" on storage.objects
  for select using (
    bucket_id = 'menbeler' and (
      (storage.foldername(name))[1] = auth.uid()::text
      or public.is_admin()
      or exists (
        select 1 from public.teacher_sims t
        where t.id::text = (storage.foldername(name))[2]
          and t.owner::text = (storage.foldername(name))[1]
          and t.status = 'tesdiq'
          and t.menbeler @> jsonb_build_array(jsonb_build_object('yol', name))
      )
    )
  );

-- Yükləmək: yalnız təsdiqlənmiş müəllim, yalnız öz qovluğuna, yalnız hələ paylaşılmamış öz simulyatoru üçün
drop policy if exists "Mənbə faylı yükləmək" on storage.objects;
create policy "Mənbə faylı yükləmək" on storage.objects
  for insert with check (
    bucket_id = 'menbeler'
    and (storage.foldername(name))[1] = auth.uid()::text
    and public.is_teacher()
    and exists (
      select 1 from public.teacher_sims t
      where t.id::text = (storage.foldername(name))[2] and t.owner = auth.uid() and t.status <> 'tesdiq'
    )
  );

-- Silmək: müəllim öz fayllarını, admin istənilənini
drop policy if exists "Mənbə faylını silmək" on storage.objects;
create policy "Mənbə faylını silmək" on storage.objects
  for delete using (bucket_id = 'menbeler' and ((storage.foldername(name))[1] = auth.uid()::text or public.is_admin()));
