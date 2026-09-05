import "./globals.css";

export const metadata = {
  title: "Vitastra — Kanada Eğitim ve Kariyer Danışmanlığı | Yola Stratejiyle Çık",
  description: "Kanada'da lise, college, lisans ve yüksek lisans için stratejik eğitim ve kariyer danışmanlığı. Akademik geçmişinizi, kariyer hedeflerinizi ve Kanada planınızı birlikte değerlendiriyoruz.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>{children}</body>
    </html>
  );
}
