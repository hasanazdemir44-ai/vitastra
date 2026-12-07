# Vitastra Next.js — Son Sürüm

Bu proje Vitastra ana sayfasının Next.js App Router sürümüdür. Üç PDF `public/assets/` içinde hazırdır ve **Hizmetler** menüsündeki üç bağlantı doğrudan bu PDF'leri açar.

## En kolay çalıştırma (Windows)

1. ZIP'i bir klasöre çıkarın.
2. `START-VITASTRA.bat` dosyasına çift tıklayın.
3. İlk çalıştırmada `npm install` otomatik yapılır.
4. Site `http://localhost:3000` adresinde açılır.

> Next.js projesindeki HTML dosyalarını tarayıcıya çift tıklayıp `C:/...` veya `file:///...` üzerinden açmayın. Next.js bir geliştirme sunucusu üzerinden çalışmalıdır.

## Terminal ile çalıştırma

```bash
npm install
npm run dev
```

Ardından:

```text
http://localhost:3000
```

## PDF bağlantıları

### Hizmetler
- Kanada Eğitim Danışmanlığı → `https://claude.ai/artifact/9JuKkrEk1nxdnbYvKrCRYy`
- Kanada Lise Danışmanlığı → `https://claude.ai/artifact/3SAWcgLfretrqKYGgSWXnx`
- VitaMinds® Değerlendirmesi → `https://claude.ai/artifact/KByis2y8fiB2nvxm7B21kn#top`

### Kanada'da Eğitim
- Kanada'da Lise → `https://claude.ai/artifact/3SAWcgLfretrqKYGgSWXnx`
- College / Lisans / Yüksek Lisans → `https://claude.ai/artifact/9JuKkrEk1nxdnbYvKrCRYy`

Eski bağlantılar da boşa düşmez. `/hizmetler/vitaminds`, `/hizmetler/kanada-egitim-danismanligi` ve `/hizmetler/kanada-lise-danismanligi` için Next.js yönlendirme sayfaları eklenmiştir ve ilgili PDF'e aktarılır.

## Assets

PDF'ler hazırdır:

```text
publichttps://claude.ai/artifact/9JuKkrEk1nxdnbYvKrCRYy
publichttps://claude.ai/artifact/3SAWcgLfretrqKYGgSWXnx
publichttps://claude.ai/artifact/KByis2y8fiB2nvxm7B21kn#top
```

Orijinal sitedeki görseller sizde mevcutsa `public/assets/` içine ekleyin:

```text
vitastra-logo-dark.png
vitastra-logo-light.png
miray-ziylan.png
miray-ziylan-imza.png
```


## Ön Değerlendirme Formu
- Site içi form sayfası: `/on-degerlendirme`
- Monday WorkForms iframe entegrasyonu
- Yanıtlar Monday hesabındaki forma/panoya kaydedilir; e-posta bildirimi Monday otomasyonundan ayrıca etkinleştirilmelidir.
