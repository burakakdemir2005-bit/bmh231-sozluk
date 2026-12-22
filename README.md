# BMH231 Kavram Sözlüğü

BMH231 Web Programlama dersi (2026–2027 Güz) Final Projesi kapsamında düz HTML, CSS ve JavaScript ile geliştirilmiş dinamik kavram sözlüğü uygulamasıdır.

## Öğrenci Bilgileri

- **Ad Soyad:** Burak Akdemir
- **Öğrenci No:** 16008124066
- **Canlı Site:** `https://burakakdemir2005-bit.github.io/bmh231-sozluk/`
- **Depo:** `https://github.com/burakakdemir2005-bit/bmh231-sozluk`

## Özellikler

1. **Veriyi Çekme ve Durum Yönetimi:** Sayfa açıldığında `kavramlar.json` dosyası `fetch`, `async/await`, `response.ok` kontrolü ve `try/catch` ile asenkron olarak çekilir. Yükleme sırasında *"Kavramlar yükleniyor..."*, hata durumunda anlaşılır hata iletisi gösterilir.
2. **Dinamik Kart Üretimi:** `<main>` içindeki kart kapsayıcısı başlangıçta boştur; her kavram `kartlariCiz(liste)` fonksiyonu içinde `document.createElement` ve `textContent` kullanılarak `<article>` kartı olarak oluşturulur.
3. **Türkçe Duyarlı Canlı Arama:** `input` olayı ile hem terim hem tanım alanında `toLocaleLowerCase("tr")` kullanılarak büyük/küçük harf duyarsız arama yapılır (`İ`/`i` ve `I`/`ı` uyumlu). Üstte *"N kavram gösteriliyor"*, eşleşme yoksa *"Aramanıza uygun kavram yok."* iletisi gösterilir.
4. **Hafta Süzgeci:** Hafta 3–12 düğmeleri ve *"Tümü"* seçeneği `.secili` sınıfıyla görsel olarak vurgulanır ve arama kutusuyla eşzamanlı çalışır.
5. **İçerik:** Hafta 3 ile Hafta 12 arasındaki ders konularını kapsayan 36 kavram ve örnek içerir.
6. **Ek Özellik (Seçenek A — Tema Düğmesi):** Üst bölümdeki tema düğmesi `document.body.classList.toggle("koyu-tema")` ile açık ve koyu tema arasında geçiş yapar ve kullanıcı tercihini `localStorage` üzerinde saklar.

## Dosya Yapısı

- `index.html` — Semantik HTML5 sayfa iskeleti ve boş kart kapsayıcısı
- `stil.css` — Açık/koyu tema değişkenleri ve duyarlı (responsive) tasarım kuralları
- `betik.js` — `fetch`, DOM kart üretimi, Türkçe arama, hafta süzgeci ve tema geçişi
- `kavramlar.json` — Hafta 3–12 aralığını kapsayan 36 kavramlık JSON veri dosyası
- `README.md` — Proje açıklaması ve kullanım bilgileri

## Yerel Çalıştırma

`fetch("kavramlar.json")` çağrısı tarayıcı güvenlik politikası gereği `file://` protokolünde çalışmaz. Yerel bilgisayarda test etmek için VS Code **Live Server** eklentisini kullanabilir veya proje klasöründe şu komutu çalıştırabilirsiniz:

```bash
python -m http.server 8000
```

Ardından tarayıcıda `http://localhost:8000` adresini açabilirsiniz.
