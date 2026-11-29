-- İstəyə bağlı əlavə: "Hesabım" səhifəsindəki "Tarixçəni təmizlə" düyməsi üçün.
-- Əsas schema.sql-də test nəticələrini silmək icazəsi yoxdur. Bu düymənin işləməsini istəyirsinizsə,
-- Supabase → SQL Editor-də bu faylı da işə salın. İstifadəçi yalnız ÖZ nəticələrini silə bilər.
drop policy if exists "Öz nəticələrini silir" on public.quiz_results;
create policy "Öz nəticələrini silir" on public.quiz_results
  for delete using (auth.uid() = user_id);
