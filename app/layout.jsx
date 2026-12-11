import './globals.css';
import { DEFAULT_SITE } from '@/lib/defaults';
import { readOne } from '@/lib/store';

export const dynamic = 'force-dynamic';

export async function generateMetadata() {
  const site = { ...DEFAULT_SITE, ...((await readOne('site')) || {}) };
  return {
    title: site.name + ' | Portofolio',
    description: String(site.heroLine || '').slice(0, 160)
  };
}

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Shippori+Mincho:wght@800&family=Sora:wght@600;700&display=swap"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
