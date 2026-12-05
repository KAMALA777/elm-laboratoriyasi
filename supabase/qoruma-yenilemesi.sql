-- Qoruma yeniləməsi: baxış sayğacını və test nəticələrini saxtalaşdırmaqdan qoruyur.
-- schema.sql artıq işə salınıbsa, Supabase → SQL Editor → New query → bu faylı yapışdırın → Run.
-- Faylı bir neçə dəfə işə salmaq təhlükəsizdir.

-- 1) Sayğac yalnız saytda olan simulyatorlar üçün artır.
--    Əvvəl hər kəs istənilən uydurma adla (məs. "abc") yeni sətir yarada bilirdi.
--    Yeni simulyator əlavə edəndə onun id-sini aşağıdakı siyahıya da yazın.
create or replace function public.increment_view(p_sim_id text)
returns bigint
language plpgsql
security definer set search_path = public
as $$
declare v bigint;
begin
  if p_sim_id is null or p_sim_id not in
     ('ohm', 'atis', 'ph', 'bitki', 'qics', 'ekosistem', 'kesrler', 'fesiller', 'robot', 'sulfat', 'qicsyol') then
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

-- Əvvəl yaranmış uydurma sətirləri silirik (əsl simulyatorların sayğacına toxunulmur)
delete from public.sim_views
where sim_id not in ('ohm', 'atis', 'ph', 'bitki', 'qics', 'ekosistem', 'kesrler', 'fesiller', 'robot', 'sulfat', 'qicsyol');

-- 2) Test balı 0 ilə cəm arasında olmalıdır, cəm isə ən çox 20 sual.
--    Əvvəl bal cəmdən böyük yazıla bilirdi (məs. 99 / 3) və admin səhifəsində orta bal 100%-i keçirdi.
--    Köhnə səhv sətirlər varsa, əvvəlcə silinir, sonra qayda əlavə olunur.
delete from public.quiz_results where score > total or total > 20;

alter table public.quiz_results drop constraint if exists quiz_results_bal_duzgun;
alter table public.quiz_results
  add constraint quiz_results_bal_duzgun check (score >= 0 and score <= total and total <= 20);

-- Qeyd: sayğacı eyni simulyator üçün dəfələrlə çağırmaq hələ də mümkündür (anonim ziyarətçini
-- tanımaq üçün şəxsi məlumat toplamalı olardıq). Sayt bir seansda bir baxışı sayır.
