-- =====================================================================
-- Cael Digital – Supabase güvenlik kuralları (RLS)
-- Supabase panelinde: SQL Editor > New query > bu dosyanın tamamını yapıştır > Run
--
-- Mantık:
--   * Ziyaretçiler (anon) sadece: form gönderebilir, yayınlanmış blog/portfolyo okuyabilir.
--   * Giriş yapmış kullanıcılar (admin) her şeyi yönetebilir.
--   * ÖNEMLİ: Authentication > Sign In / Providers > "Allow new users to sign up"
--     KAPALI olmalı. Açıksa herkes kendine hesap açıp admin yetkisi alır.
--
-- Dosya tekrar çalıştırılabilir; eski kuralları silip yeniden oluşturur.
-- =====================================================================

-- ---------- İletişim formları ----------
alter table public.contact_forms enable row level security;

do $$ declare r record; begin
  for r in select policyname from pg_policies where schemaname='public' and tablename='contact_forms' loop
    execute format('drop policy %I on public.contact_forms', r.policyname);
  end loop;
end $$;

create policy "Ziyaretci form gonderebilir"
  on public.contact_forms for insert
  to anon, authenticated
  with check (
    char_length(coalesce(full_name, '')) between 1 and 120
    and char_length(coalesce(phone, '')) between 5 and 30
    and char_length(coalesce(message, '')) between 1 and 5000
  );

create policy "Admin formlari okuyabilir"
  on public.contact_forms for select
  to authenticated
  using (true);

create policy "Admin formlari guncelleyebilir"
  on public.contact_forms for update
  to authenticated
  using (true) with check (true);

create policy "Admin formlari silebilir"
  on public.contact_forms for delete
  to authenticated
  using (true);

-- ---------- Blog yazıları ----------
alter table public.blogs enable row level security;

do $$ declare r record; begin
  for r in select policyname from pg_policies where schemaname='public' and tablename='blogs' loop
    execute format('drop policy %I on public.blogs', r.policyname);
  end loop;
end $$;

create policy "Herkes yayinlanmis bloglari okur"
  on public.blogs for select
  to anon
  using (status = 'published');

create policy "Admin bloglari yonetir"
  on public.blogs for all
  to authenticated
  using (true) with check (true);

-- ---------- Portfolyo ----------
alter table public.portfolios enable row level security;

do $$ declare r record; begin
  for r in select policyname from pg_policies where schemaname='public' and tablename='portfolios' loop
    execute format('drop policy %I on public.portfolios', r.policyname);
  end loop;
end $$;

create policy "Herkes yayinlanmis portfolyoyu okur"
  on public.portfolios for select
  to anon
  using (is_published = true);

create policy "Admin portfolyoyu yonetir"
  on public.portfolios for all
  to authenticated
  using (true) with check (true);

-- ---------- Görsel depoları (Storage) ----------
-- Görseller herkese açık link ile gösterilir (bucket "public" olmalı),
-- ama yükleme / değiştirme / silme sadece admin'e açık.
drop policy if exists "Admin gorsel yukler" on storage.objects;
drop policy if exists "Admin gorsel gunceller" on storage.objects;
drop policy if exists "Admin gorsel siler" on storage.objects;

create policy "Admin gorsel yukler"
  on storage.objects for insert
  to authenticated
  with check (bucket_id in ('blog-images', 'portfolio-images'));

create policy "Admin gorsel gunceller"
  on storage.objects for update
  to authenticated
  using (bucket_id in ('blog-images', 'portfolio-images'));

create policy "Admin gorsel siler"
  on storage.objects for delete
  to authenticated
  using (bucket_id in ('blog-images', 'portfolio-images'));

-- ---------- Kontrol ----------
-- Çalıştırdıktan sonra kuralları görmek için:
-- select tablename, policyname, roles, cmd from pg_policies
--  where schemaname in ('public','storage') order by tablename;
