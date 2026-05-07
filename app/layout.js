import { Geist } from 'next/font/google';
import './globals.css';

const geist = Geist({ subsets: ['latin'], variable: '--font-sans' });

export const metadata = {
  title: {
    default: 'SKL System — SMP NU Assalafie',
    template: '%s | SKL SMP NU Assalafie',
  },
  description: 'Sistem resmi pengecekan kelulusan dan pengunduhan Surat Keterangan Lulus (SKL) siswa kelas IX SMP NU Assalafie Tahun Pelajaran 2025/2026.',
  keywords: ['SKL', 'SMP NU Assalafie', 'kelulusan', 'surat keterangan lulus', 'NISN'],
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Outfit:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={`${geist.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
