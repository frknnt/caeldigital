-- =====================================================================
-- Cael Digital – Yeni admin paneli tabloları
-- Supabase panelinde: SQL Editor > New query > bu dosyanın tamamını yapıştır > Run
--
-- Kurulanlar:
--   projects       Portfolyo sayfası ve ana sayfadaki "Öne Çıkan Çalışmalarımız"
--   client_logos   Ana sayfa ve Hakkımızda'daki müşteri logoları
--   faqs           Ana sayfadaki sık sorulan sorular
--   site_settings  E-posta, telefon, konum, sosyal medya adresleri (tek satır)
--   service_pages  Hizmet sayfalarının panelden kaydedilen metinleri
--
-- Kurallar: ziyaretçi (anon) sadece yayındaki kayıtları okur, giriş yapmış admin her şeyi yönetir.
-- İlk kayıtlar sitedeki mevcut içerikle doldurulur; tablo doluysa tekrar eklenmez.
-- Dosya tekrar çalıştırılabilir. Eski "portfolios" tablosuna dokunulmaz.
-- Görseller mevcut "portfolio-images" deposuna yüklenir (supabase-guvenlik-rls.sql kuralları geçerli).
-- =====================================================================

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  sector text not null default '',
  home_sector text not null default '',
  description text not null default '',
  services text[] not null default '{}',
  image_url text not null default '',
  image_alt text not null default '',
  card_type text not null default 'site' check (card_type in ('site', 'logo')),
  site_url text,
  home_label text not null default '',
  show_on_home boolean not null default false,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.client_logos (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  logo_url text not null default '',
  logo_color_url text not null default '',
  hero_height integer not null default 34,
  about_height integer not null default 34,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.faqs (
  id uuid primary key default gen_random_uuid(),
  question text not null,
  answer text not null,
  is_published boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id integer primary key default 1 check (id = 1),
  email text not null default '',
  phone text not null default '',
  location text not null default '',
  instagram_url text not null default '',
  facebook_url text not null default '',
  updated_at timestamptz not null default now()
);

create table if not exists public.service_pages (
  slug text primary key,
  content jsonb not null,
  updated_at timestamptz not null default now()
);

-- ---------- Güvenlik kuralları ----------
do $$
declare
  t text;
  r record;
begin
  foreach t in array array['projects', 'client_logos', 'faqs', 'site_settings', 'service_pages'] loop
    execute format('alter table public.%I enable row level security', t);
    for r in select policyname from pg_policies where schemaname = 'public' and tablename = t loop
      execute format('drop policy %I on public.%I', r.policyname, t);
    end loop;
    execute format('create policy "Admin yonetir" on public.%I for all to authenticated using (true) with check (true)', t);
  end loop;
end $$;

create policy "Herkes yayindakileri okur" on public.projects for select to anon using (is_published = true);
create policy "Herkes yayindakileri okur" on public.client_logos for select to anon using (is_published = true);
create policy "Herkes yayindakileri okur" on public.faqs for select to anon using (is_published = true);
create policy "Herkes okur" on public.site_settings for select to anon using (true);
create policy "Herkes okur" on public.service_pages for select to anon using (true);

-- ---------- İlk kayıtlar (sitedeki mevcut içerik) ----------
insert into public.projects (name, sector, home_sector, description, services, image_url, image_alt, card_type, site_url, home_label, show_on_home, is_published, sort_order)
select * from (values
  ('Harmony Balaton Villa', 'Konaklama, Macaristan', 'Konaklama', 'Dört dilde yayın yapan, müsaitlik sorgulayıp rezervasyon talebi alan bir villa sitesi.', array['Web sitesi']::text[], '/web-tasarim/harmony-vitrin.webp', 'Harmony Balaton Villa web sitesi dizüstü bilgisayar ekranında', 'site', 'https://harmonybalatonvilla.com', 'Web Sitesi', true, true, 1),
  ('Red Design Building', 'Ticari mekân tasarımı, İzmir', 'Ticari Mekân Tasarımı', 'Kafe ve ticari mekân projelerini sergileyen, proje görüşmesine yönlendiren marka sitesinin arayüzünü tasarlayıp siteyi hayata geçirdik.', array['UI tasarımı', 'Web sitesi']::text[], '/web-tasarim/rdb-ui-kart.webp', 'Red Design Building web sitesi arayüzü', 'site', 'https://rdb.caeldigital.com', 'Web Sitesi', false, true, 2),
  ('Akdoğan Sürücü Kursu', 'Sürücü kursu, Buca', 'Sürücü Kursu', 'Ehliyet sınıflarını ve eğitim sürecini anlatan, ön kayda yönlendiren bir kurum sitesi.', array['Web sitesi']::text[], '/web-tasarim/ascw-vitrin.webp', 'Akdoğan Sürücü Kursu web sitesi dizüstü bilgisayar ekranında', 'site', 'https://ascw.caeldigital.com', 'Web Sitesi', true, true, 3),
  ('Mito Gusto', 'Pasta ve Tatlı Ürünleri', 'Pasta & Tatlı', 'Kullanıcı dostu arayüz ve güçlü görsel dil ile Mitogusto’nun dijital marka deneyimi güçlendirildi.', array['Web sitesi', 'Katalog tasarımı']::text[], '/web-tasarim/mito-vitrin-tam.webp', 'Mito Gusto web sitesi dizüstü bilgisayar ekranında', 'site', 'https://mitogusto.com.tr', 'Web Sitesi', true, true, 4),
  ('AS-DEM', 'Endüstriyel Mutfak Cihazları', 'Endüstriyel Mutfak', 'Modern, mobil uyumlu ve kurumsal bir web sitesiyle Asdem’in dijitalde daha profesyonel görünmesi sağlandı.', array['Web sitesi', 'Katalog tasarımı']::text[], '/web-tasarim/asdem-katalog-kart.webp', 'AS-DEM endüstriyel mutfak cihazları kataloğunun ön ve arka kapağı', 'site', null, 'Katalog Tasarımı', true, true, 5),
  ('Fıstık Besi&Tarım', 'Besi&Tarım', 'Besi & Tarım', 'Doğal üretim kimliğini modern, sade ve güven veren bir kurumsal tasarım diliyle yansıtan kartvizit çalışması hazırlandı.', array['Grafik tasarım']::text[], '/web-tasarim/fistik-kartvizit-kart.webp', 'Fıstık Besi&Tarım kartvizit tasarımı', 'site', null, 'Grafik Tasarım', false, true, 6)
) as v
where not exists (select 1 from public.projects);

insert into public.client_logos (name, logo_url, logo_color_url, hero_height, about_height, is_published, sort_order)
select * from (values
  ('Harmony Balaton Villa', '/musteriler/harmony.png', '/musteriler/renkli/harmony.png', 30, 26, true, 1),
  ('Akdoğan Sürücü Kursu', '/musteriler/akdogan.png', '/musteriler/renkli/akdogan.png', 40, 44, true, 2),
  ('Mito Gusto', '/musteriler/mito-gusto.png', '/musteriler/renkli/mito-gusto.png', 38, 34, true, 3),
  ('AS-DEM', '/musteriler/asdem.png', '/musteriler/renkli/asdem.png', 34, 38, true, 4),
  ('Red Design Building', '/musteriler/red-design-building.png', '/musteriler/renkli/red-design-building.png', 30, 28, true, 5),
  ('Fıstık Besi&Tarım', '/musteriler/fistik-besitarim.png', '/musteriler/renkli/fistik-besitarim.png', 36, 38, true, 6)
) as v
where not exists (select 1 from public.client_logos);

insert into public.faqs (question, answer, is_published, sort_order)
select * from (values
  ('Bir proje süreci' || chr(10) || 'nasıl ilerliyor?', 'Önce kısa bir tanışma görüşmesiyle markanızı ve hedeflerinizi dinliyoruz. Ardından kapsamı ve takvimi netleştiren bir teklif hazırlıyoruz; onayınızla tasarım, geliştirme ve yayın adımlarına geçiyoruz. Her aşamada sizden onay alarak ilerliyoruz.', true, 1),
  ('Web sitem' || chr(10) || 'ne kadar sürede hazır olur?', 'Süre, sayfa sayısına ve istenen özelliklere göre değişir. Tanışma görüşmesinden sonra size net bir takvim veriyoruz ve süreç boyunca nerede olduğumuzu düzenli olarak paylaşıyoruz.', true, 2),
  ('Sosyal medya yönetimine' || chr(10) || 'neler dahil?', 'İçerik planlama, post ve story tasarımları, metin yazımı, paylaşım takvimi ve aylık raporlama. Profilinizin bütün görünümünü markanızın diliyle uyumlu hale getiriyoruz.', true, 3),
  ('Meta reklam bütçesini' || chr(10) || 'kim yönetiyor?', 'Reklam bütçesi sizin hesabınızdan harcanır; biz hedef kitleyi, kreatifleri ve bütçe dağılımını yönetiyoruz. Sonuçları düzenli olarak raporluyor, performansa göre kampanyaları optimize ediyoruz.', true, 4),
  ('İşten memnun kalmazsam' || chr(10) || 'ne oluyor?', 'Her teslimden önce sizin onayınızı alıyoruz ve geri bildirimlerinize göre revizyon yapıyoruz. Amacımız, ortaya çıkan işin markanızı gerçekten temsil etmesi.', true, 5),
  ('Sadece tek bir hizmet' || chr(10) || 'alabilir miyim?', 'Elbette. Web sitesi, sosyal medya, reklam veya grafik tasarım hizmetlerimizi ayrı ayrı da alabilirsiniz. Birlikte alındığında ise tüm kanallarda aynı dil ve aynı özenle ilerliyoruz.', true, 6)
) as v
where not exists (select 1 from public.faqs);

insert into public.site_settings (id, email, phone, location, instagram_url, facebook_url)
values (1, 'destek@caeldigital.com', '+90 544 633 43 57', 'Türkiye, İzmir', 'https://instagram.com/caeldigitalcom', 'https://www.facebook.com/profile.php?id=61574537097317')
on conflict (id) do nothing;
