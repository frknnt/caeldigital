# Cael Digital: yeni ana sayfa promptu (revize)

> **Nasıl kullanılır:** Bu dosyanın tamamını bir kerede gönderme. Önce "Ortak kurallar" + "Faz 0" + "Faz 1"i gönder. Faz 1 bitince ekran görüntülerine bak, onay ver ya da düzelttir. Sonra Faz 2'yi, en son Faz 3'ü gönder. Her faz bir önceki onaylanmadan başlamaz.
>
> Göndermeden önce `[DOLDUR]` yazan yerleri doldur ya da sil.

---

## Ortak kurallar (her fazla birlikte gönder)

Bu repo Cael Digital'in canlı sitesi (Next.js 15.5, App Router, Tailwind 4, Supabase). Senden Workly Up'ın (https://worklyup.com/tr/) **tasarım dilini** Cael'in kendi içeriğiyle uygulayan yeni bir ana sayfa istiyorum.

**"Benzerlik" ne demek, net olsun:**
- Aynı olacaklar: boşluk ritmi, tipografi ölçeği, renk tonu, header yoğunluğu, hero geometrisi (ortalı iki satır başlık + iki küçük pill buton + altından çıkan noktalı küre), bölümlerin sırası ve ağırlığı, hareketlerin sakinliği.
- Farklı olacaklar: logo, metinlerin tamamı, görseller, projeler, kod. Workly'nin hiçbir cümlesini (özellikle "Dijitalde daha yüksek bir standart." başlığını) kullanma, yakın parafrazını da yapma.

**Tek doğruluk kaynağı ölçümlerdir.** Bu promptta yazan bir sayı ile Faz 0'da Workly'den ölçtüğün değer çelişirse ölçülen değer kazanır. Bilinen ölçümler (1440×900): header 64px, hero H1 68px / ağırlık 400 / satır yüksekliği ~72px / genişlik ~920px, bölüm H2'leri **30px** / 400, alt başlıklar 22px / 500, SSS soruları 17px, body arka planı `#FDFCFC`, font Inter Tight. Büyük etki, H2'lerden değil 60px'lik ifade cümlelerinden ve boşluktan geliyor; H2'leri büyütme.

**Çalışma alanı ve güvenlik:**
- Canlı ana sayfaya (`app/page.tsx`, `components/ana-sayfa/*`) ve mevcut sayfalara dokunma. Her şeyi `app/yeni/` route'u ve `components/yeni/` altında kur. `app/yeni` sayfasına `robots: { index: false }` koy.
- Commit atma, paket yükseltme. Next.js'i yükseltme; kurulu sürümün API'lerini kullan (`node_modules/next` içindeki tipler referans).
- Yeni paket gerekiyorsa önce sor. Varsayılan: Aceternity, GSAP, Framer/Motion **yok**. Hareketler CSS transition/keyframe + gerektiğinde küçük bir client component ile yapılır. Küre SVG ya da `<canvas>` olur, harici globe kütüphanesi olmaz.
- Varsayılan Server Component. `"use client"` sadece etkileşim olan küçük parçalarda (sekmeler, karusel, slider, menü, akordeon).

**İçerik sözleşmesi (uydurma yok):**
- Hizmetler sadece şunlar: Web Hizmetleri, Sosyal Medya Yönetimi, Meta Reklam Yönetimi, Grafik Tasarım. Detayları `components/hizmetlerimiz/service-details.tsx` içinden al. Cael'in satmadığı hizmet (Shopify, AI kreatif, uluslararası pazara giriş vb.) yazma.
- Projeler Supabase `portfolios` tablosundan, yazılar `blogs` tablosundan gelir. Mevcut sayfaların bu verileri nasıl çektiğine bak ve aynı yolu kullan. Veri yoksa bölüm sessizce gizlenir, sahte kart koyma.
- İletişim bilgileri, sosyal hesaplar ve yasal linkler mevcut `components/layout/footer.tsx`'ten gelir.
- Müşteri adı, yorum, rakam, ödül, "X+ proje", yıl uydurma. Bilinmeyen her metni `{/* TODO: içerik */}` ile işaretle ve raporda listele.
- Marka rengi `#093efe`. Sayfanın ~%95'i siyah-beyaz-gri kalır; mavi en fazla 2-3 küçük detayda (aktif sekme çizgisi, küre üzerindeki İzmir noktası, link alt çizgisi) görünür.

**Yasaklar (görürsem iş başarısız sayılır):** mor/neon/gradient, gradient metin, glow, glassmorphism, her bölümü yuvarlak kart içine almak, bento grid, emoji ikon, büyük harf + geniş harf aralıklı etiketler, sürekli dönen/pulsing öğeler, 600+ font ağırlığı, birden fazla koyu (siyah) bölüm, sahte logo şeridi, "Neden biz?" / fiyat tablosu / dört ikonlu özellik kartları.

---

## Faz 0: Referansı ölç (kod yazmadan önce)

1. Built-in browser ile https://worklyup.com/tr/ adresini 1440×900 ve 390×844'te aç.
2. JavaScript ile şunları ölç ve `docs/workly-olcum.json` dosyasına yaz: header yüksekliği; H1/H2/H3, gövde metni, buton ve nav linklerinin `font-size`, `font-weight`, `line-height`, `letter-spacing`; hero içindeki başlık, paragraf, buton grubu ve kürenin `top` değerleri ve genişlikleri; buton yüksekliği/padding/radius; her `<section>`ın `top` ve `height` değeri; container max genişliği ve yan boşlukları; karusel kartının genişlik/yükseklik/radius'u.
3. Her iki genişlikte birer tam sayfa ekran görüntüsü al (`docs/ref/` altına).
4. Bana 10 satırlık bir özet ver: bu promptla çelişen değerler hangileri, sen hangisini kullanacaksın.

Siteye ulaşamazsan dur ve söyle; tahminle devam etme.

---

## Faz 1: Tokenlar + header + hero (burada dur, onay bekle)

**Tokenlar:** Ölçümlerden CSS değişkenleri çıkar (`--bg #FDFCFC`, `--fg #0A0A0A`, `--muted #5F5F5F`, `--border rgba(10,10,10,.12)`, `--accent #093efe`, tip ölçeği, boşluk ölçeği, radius'lar). Inter Tight'ı `next/font/google` ile yalnızca `/yeni` layout'una yükle.

**Header (Workly'deki gibi sade):** Solda logo (`public/caeldigitallogok.png`), hemen yanında nav: Hizmetler (açılır menü), Projeler, Hakkımızda, Blog. Sağda "İletişim" linki ve siyah pill "Projenizi başlatın" butonu. Sayfa üstünde şeffaf; kaydırınca hafif off-white blur + ince alt çizgi, yükseklik en fazla birkaç px küçülür. Hizmetler menüsü 4 hizmeti açıklamalarıyla gösteren geniş bir panel; klavye ile açılır/kapanır, `Esc` kapatır, odak görünür. Mobilde: logo + menü butonu, tam ekran off-white sayfa, hizmetler akordeon, dokunma alanları ≥44px.

**Hero:**
- Ortalı iki satırlık başlık, 4–7 kelime, Cael'in gerçek konumunu anlatan özgün bir cümle. 3 alternatif öner, birini uygula. `[DOLDUR: kendi başlığın varsa buraya yaz]`
- Altında 24–38 kelimelik ortalı paragraf (web sitesi, sosyal medya, reklam ve tasarımın tek ekipte toplandığını söylesin). En fazla 3 satır.
- İki pill buton yan yana: siyah "Projenizi başlatın" → `/iletisim`, çerçeveli "Ön görüşme planlayın" → `[DOLDUR: WhatsApp/telefon/form linki]`.
- Altından çıkan büyük, düşük kontrastlı **noktalı yarım küre** (masaüstünde ~800–950px genişlik, alt kısmı fold'un altında kırpılı). Türkiye/İzmir görünür yüzde; İzmir tek mavi nokta. Giriş animasyonu bir kez oynar (noktalar belirir, birkaç ince bağlantı çizgisi çizilir), sonra durur. Dönme yok.
- Sol alt rail "Kanallar": Google, Instagram, Facebook, WhatsApp, Web siteniz. Sağ alt rail "Neler yapıyoruz": 4 hizmet, her biri ilgili sayfaya link. Kart değil, düz metin listesi; küreyle aynı kompozisyonun parçası gibi dursun.
- Mobilde: başlık 40–48px, rail'ler hero altına yatay link satırlarına dönüşür, küre güçlü kırpılır, yatay taşma olmaz.

**Faz 1 bitiş kontrolü (hepsini yap, sonucu raporla):**
1. `/yeni` sayfasını ve Workly'yi 1440×900'de aynı anda ekran görüntüsü al, yan yana koy.
2. Kendi sayfanda Faz 0'daki ölçüm scriptini çalıştır; header yüksekliği, H1 boyutu/genişliği, paragraf genişliği, buton yüksekliği ve kürenin `top` değeri için Workly ile farkı tablo olarak ver. Hedef: ±%8 içinde. Dışında kalanı düzelt, tekrar ölç.
3. 390×844'te aynı kontrol + `document.documentElement.scrollWidth <= innerWidth`.
4. `npx tsc --noEmit` ve `npm run lint` temiz.
5. Dur. Bana iki ekran görüntüsü çiftini ve fark tablosunu göster, onay bekle.

---

## Faz 2: Bölümler (onaydan sonra; 3 parti halinde, her parti sonunda ekran görüntüsü)

Bölüm haritası (Workly'deki karşılığı → Cael'deki hali). Sırayı değiştirme.

| # | Bölüm | Cael içeriği | Veri |
|---|---|---|---|
| 1 | İfade bölümü | Küçük etiket "Yaklaşımımız" + Workly'deki gibi 60px civarı, 3–4 satırlık büyük ifade: müşterinin sizi Google'da bulması, Instagram'da incelemesi, sitenizde karar vermesi; her adımda aynı özen. Kart yok. | Metin |
| 2 | Hizmet stüdyosu | 01–04 numaralı hizmet listesi (solda) + değişen büyük görsel (sağda). Tıklama ve klavye ile seçilir. Mobilde akordeon. Sticky en fazla bu bölümde ve kısa. | `service-details.tsx`, `public/*.webp` görselleri |
| 3 | Seçili işler | Tek büyük kart + bir sonrakinin kenarı görünür; numara, başlık, kısa özet, hizmet etiketleri, önceki/sonraki butonları, "3 / 8" sayacı. Autoplay yok. Klavye ve kaydırma ile çalışır. | `portfolios` |
| 4 | Önce / sonra | Yenilenen bir site veya tasarımın eski/yeni karşılaştırması; sürüklenebilir tutamaç + klavye ile ok tuşları, 2–3 örnek seçilebilir. Gerçek örnek yoksa bölümü gizle ve TODO yaz. | `[DOLDUR: örnek görseller]` |
| 5 | Kanallar | 5 kanal (Google, Instagram, Facebook, WhatsApp, web sitesi): her biri kısa açıklama + ilgili hizmete link. Büyük görselli, açık zeminli, kart kalabalığı yok. | Metin |
| 6 | Süreç | "Önce / Ardından / Yayından sonra" üç sütun: Analiz, Tasarım ve geliştirme, Bakım ve büyüme; her birinde teslim edilenler. **Sayfadaki tek koyu bölüm bu.** | Metin |
| 7 | Hangi aşamadasınız? | Sekmeler: "Yeni bir işletmeyiz", "Sitemiz eskidi", "Sosyal medyamız durgun", "Reklam veriyoruz ama dönüş yok". Her sekme: kısa teşhis + önerilen hizmetler + link. ARIA tabs, ok tuşlarıyla gezinme. | Metin |
| 8 | Konsept galeri | Yavaş yatay akan geniş görseller; üstüne "Konsept çalışma" etiketi. Ekran dışında ve hover/focus'ta durur, durdur butonu var, reduced-motion'da hiç akmaz. Görsel yoksa gizle. | `[DOLDUR]` |
| 9 | Blog | 3 yazı, biri daha büyük; kategori, tarih, başlık, özet. Gölgeli kart yok, metin öncelikli. | `blogs` |
| 10 | Logolar | Sadece gerçek müşteri logoları, gri tonlu, eşit optik boyut, kartsız. Yoksa gizle. | `portfolios` logo alanı |
| 11 | SSS | İnce ayraçlı akordeon, artı/eksi, `<details>`/`<summary>` veya doğru ARIA. 5–6 gerçek soru (fiyatlandırma süreci, teslim süresi, bakım, reklam bütçesi vb.); cevabını bilmediğini TODO yap. | Metin |
| 12 | Kapanış | "Projenizi konuşalım." + kısa cümle + iki buton. Açık zemin. | Metin |
| 13 | Footer | Geniş, ferah: kimlik + kısa konum cümlesi, iletişim, sosyal, Hizmetler, Kanallar, Şirket, Yasal (KVKK dahil), en altta büyük marka satırı. | `footer.tsx` |

Parti 1: 1–4. Parti 2: 5–8. Parti 3: 9–13. Her parti sonunda: 1440 ve 390 ekran görüntüsü, tsc + lint, kısa not ("şunu Workly'den farklı yaptım, çünkü…").

**Hareket:** Bölüm girişleri 8–20px yukarı + opacity, 450–600ms, `cubic-bezier(0.22,1,0.36,1)`, bir kez. Her bölüm aynı animasyonu almasın; bazıları hiç animasyonsuz kalsın. Uzun paragraf animasyonu yok. İçerik JS çalışmadan da görünür olmalı (SEO). `prefers-reduced-motion`'da tüm dekoratif hareket kapalı.

---

## Faz 3: Kalite ve rapor

1. İki cila turu: her turda 1440, 1024, 768, 390 genişliklerde tam sayfa ekran görüntüsü al, Workly ile karşılaştır, en büyük 5 farkı listele, düzelt.
2. Kontroller: `npx tsc --noEmit`, `npm run lint`, `npm run build` başarılı; konsolda hata yok; hiçbir genişlikte yatay taşma yok; tüm görseller `next/image` ve boyutlu; skip link, görünür focus, tüm ikon butonlarında `aria-label`, metin kontrastı ≥4.5:1.
3. Lighthouse (mobil) çalıştırabiliyorsan skorları yaz; çalıştıramıyorsan "ölçülmedi" yaz, tahmin etme.
4. Rapor (kısa):
   - Oluşturulan dosyalar
   - Workly ile ölçülen fark tablosu (son hali)
   - Bilerek farklı bıraktığın 3–5 karar ve nedeni
   - TODO kalan içerikler (liste)
   - Gizlenen bölümler ve neden (veri yok vb.)
   - Kontrol sonuçları (geçti/geçmedi + çıktı)
   - `/yeni`'yi ana sayfaya taşımak için gereken adımlar (yapma, sadece yaz)
