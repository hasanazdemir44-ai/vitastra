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
- Kanada Eğitim Danışmanlığı → `/assets/kanada-egitim-rehberi.pdf`
- Kanada Lise Danışmanlığı → `/assets/kanada-lise-egitim-rehberi.pdf`
- VitaMinds® Değerlendirmesi → `/assets/vitaminds-lise-degerlendirme-paketi.pdf`

### Kanada'da Eğitim
- Kanada'da Lise → `/assets/kanada-lise-egitim-rehberi.pdf`
- College / Lisans / Yüksek Lisans → `/assets/kanada-egitim-rehberi.pdf`

Eski bağlantılar da boşa düşmez. `/hizmetler/vitaminds`, `/hizmetler/kanada-egitim-danismanligi` ve `/hizmetler/kanada-lise-danismanligi` için Next.js yönlendirme sayfaları eklenmiştir ve ilgili PDF'e aktarılır.

## Assets

PDF'ler hazırdır:

```text
public/assets/kanada-egitim-rehberi.pdf
public/assets/kanada-lise-egitim-rehberi.pdf
public/assets/vitaminds-lise-degerlendirme-paketi.pdf
```

Orijinal sitedeki görseller sizde mevcutsa `public/assets/` içine ekleyin:

```text
vitastra-logo-dark.png
vitastra-logo-light.png
miray-ziylan.png
miray-ziylan-imza.png
Next.js framework redeploy
