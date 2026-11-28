# Sollux New — qeydlər: nə edildi (addım-addım)

## 1. Analiz

- `.fig` faylı açıldı. Bu fayl ZIP arxividir, içindəki `canvas.fig` isə kiwi formatında binar fayldır. Onu oxumaq üçün dekoder yazıldı.
- Fayldan 628 element, 48 şəkil və Figma-dakı bütün qeydlər (6 bölmə) çıxarıldı.
- Hər elementin dəqiq dəyərləri `design/spec.json` faylına yazıldı (492 element): mövqe, ölçü, rəng, şrift, padding, gap.
- Figma çərçivəsinin 1920×4048 ölçülü dəqiq render-i hazırlandı. Hərflərin forması da `.fig`-dən götürüldü. Bu render test üçün etalondur.

## 2. Sayt

- Texnologiya: sadə HTML + CSS + JS. Framework yoxdur, `index.html` iki kliklə açılır.
- Bütün ikonlar və loqo `.fig`-dəki vektorlardan SVG kimi çıxarıldı. Kafellərdəki mockup-lar (MacBook, iPad, iPhone) SVG kimi yığıldı.
- Hero-da lampalar ayrıca qatlardır. Lampasız arxa fon avtomatik bərpa edildi.

Figma qeydlərinin hamısı yerinə yetirildi:

| Qeyd | Edilən |
|---|---|
| Menu hover | Ağ fon və qara elementlər, 250 ms |
| Lampalar | Kursorla tərpənir (parallax). Klikləyəndə yanır: işıq, şüa konusu və səhnə qaralır |
| Slider | Hər 3 saniyədən bir dəyişir, crossfade 600 ms, scale 1.05 → 1, sarı progress bar |
| Kafellər | Şəkil hover-də 1.1 böyüyür, düymə #4A4A4A olur |
| Shader | WebGL ilə, 24 saniyəlik dövr, kəsilmədən fasiləsiz dövr edir |

- Responsiv versiya hazırlandı: 1920, 768 və 375 px, mobil menyu ilə.

## 3. Test (`tools/test.js`, nəticə `test/report.md`-də)

| Test | Nəticə |
|---|---|
| Rəqəmlər (x, y, en, hündürlük, şrift, rəng, radius, padding, gap) | **1220 / 1220 ✅** |
| İnteraksiyalar (slider, lampa, hover, shader) | **11 / 11 ✅** |
| Overlay: hero | 99,2% eyni piksel |
| Overlay: kafellər | 98,9% |
| Overlay: footer | 97,1% |
| Göndərdiyiniz ayrı şəkillər (lampa-1, 2, 3, slayd-2) | Ölçüləri eynidir, piksellər 100% / 100% / 100% / 99,98% eynidir |
| Göndərdiyiniz tam səhifə şəkli (`landing-pelny.webp`) | Hero 97,9%, kafellər 96,4%, footer 95,3%. Fərq yalnız şəkil 949px-ə kiçildildiyi üçün hərf kənarlarındadır |
| Konsol xətaları | 0 |

## 4. Test zamanı tapılan və düzəldilən səhvlər

1. Footer 48px uzun idi: link sətirlərinin hündürlüyü səhv idi. Düzəldildi.
2. Footer-in alt 3 sütunu bərabər deyildi. Grid ilə düzəldildi (hər biri 512px).
3. Footer-də "gap", bayraq sırasının eni və mükafat şəkillərinin hündürlüyü səhv idi. Düzəldildi.
4. Figma mətn qutularını tam piksələ yuvarlaqlaşdırır (14.3 → 14). Bu fərq menyu və footer-də 1–3px sürüşmə yaradırdı. Eyni yuvarlaqlaşdırma tətbiq edildi.
5. Konfiqurator kafelində rəng dairəsinin ortasında boşluq yox idi. Düzəldildi.
6. Shader bölməsində başlıq 7% böyük idi, düymə və alt mətn isə 14–18px yuxarıda idi. Ölçülüb ±1px dəqiqliklə düzəldildi.
7. Shader dalğaları "buludlu" görünürdü. Referensə uyğun olaraq hamar diaqonal işıq zolaqlarına çevrildi.
8. `index.html` birbaşa açılanda (`file://`) ikonlar görünmürdü. İkonlar HTML-in içinə yerləşdirildi, indi serversiz də işləyir.
9. Mobil versiyada shader başlığında sətirlər arası məsafə çox böyük idi. Düzəldildi.
10. Ekran ölçüsü dəyişəndə shader bölməsi ekrandan kənardadırsa, qara qalırdı. İndi dərhal yenidən çəkilir. Bu səhvin təkrarlanmaması üçün testə ayrıca yoxlama əlavə edildi.
11. Göndərdiyiniz lampa PNG-lərinin kənarları daha təmizdir. Saytda onlar istifadə edildi.
13. Ödəniş (10) və mükafat (6) loqoları saytda rəngli idi, `.fig`-də isə boz idi ("vibrance −1" filtri). Alət bu filtri oxumurdu, ona görə test də səhvi görmürdü. Düzəldildi: sayt (`grayscale`), test etalonu və testə yeni "saturation" yoxlaması (16 loqo).
14. Telefonda (≤640px) footer sütunları qarışıq düzülürdü: bəziləri tək, bəziləri yan-yana. Səbəb: uzun linklər (~170px) ekranın yarısına sığmırdı. İndi 5 sütunun hamısı alt-alta, tək sütunda düzülür.
12. Ekran eni 900–1700px olanda hero-dakı sol ox başlığın üstünə düşürdü. Mətnə sol və sağdan boşluq verildi. 1920-də heç nə dəyişmədi.

## 5. Qalan fərqlər və səbəbləri

- **Shader bölməsi piksel üzrə ~36% uyğundur.** Bu animasiyadır, dizaynda isə statik şəkil var. Mətn və düymə ayrıca ölçülüb və ±1px dəqiqlikdədir.
- **Shader mətni dizaynda 8px soldadır.** Dizayndakı şəkil skrollbarı olan ekranın görüntüsüdür, saytda isə mətn tam ortadadır. Bu, bilərəkdən edilib.
- **Qalan 1–3% piksel fərqi:** Chrome və Figma hərf kənarlarını fərqli hamarlayır. Bir də WebP sıxılması təsir edir.

## 6. Göndərməzdən əvvəl

- Söhbət `conversation-log/conversation.json` faylına ixrac edilib. E-poçt və istifadəçi adınız təmizlənib.
- Ən son yeniləmə üçün sonda yenidən bunu işlədin: `node tools/export-chat.js`
- Böyük faylları (`design/idomods.fig`, `design/img`, `design/fig`, `tools/node_modules`) göndərməyə ehtiyac yoxdur. Onlar `.gitignore`-dadır.
