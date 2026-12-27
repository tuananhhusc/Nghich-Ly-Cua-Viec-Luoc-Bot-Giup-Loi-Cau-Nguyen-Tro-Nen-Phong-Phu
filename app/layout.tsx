import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { cormorant, lora, beVietnam } from '@/lib/fonts';
import { loadMonograph } from '@/lib/content/load-monograph';
import { ThemeProvider } from '@/components/providers/ThemeProvider';
import './globals.css';

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FAF8F4' },
    { media: '(prefers-color-scheme: dark)', color: '#141210' },
  ],
};

export async function generateMetadata(): Promise<Metadata> {
  const m = await loadMonograph();
  const fullTitle = m.subtitle ? `${m.title}: ${m.subtitle}` : m.title;

  return {
    title: `${fullTitle} | Chuyên khảo Linh đạo Inhã`,
    description: m.description,
    keywords: [
      'Magis',
      'Linh đạo Inhã',
      'Linh Thao',
      'Thánh Inhã thành Loyola',
      'discreta caritas',
      'tantum quantum',
      'Ad Majorem Dei Gloriam',
      'AMDG',
      'phân định thần loại',
      'Dòng Tên',
    ],
    authors: [{ name: 'Chuyên khảo Linh đạo Inhã' }],
    openGraph: {
      type: 'article',
      locale: 'vi_VN',
      title: fullTitle,
      description: m.description,
      siteName: 'Chuyên khảo Linh đạo Inhã · A.M.D.G.',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: m.description,
    },
  };
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="vi"
      suppressHydrationWarning
      className={`${cormorant.variable} ${lora.variable} ${beVietnam.variable}`}
    >
      <body id="top" className="min-h-screen bg-page text-ink antialiased">
        <a
          href="#main-content"
          className="font-ui sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[70] focus:rounded focus:border focus:border-crimson focus:bg-card focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-crimson focus:shadow-lg"
        >
          Bỏ qua đến nội dung bài nghiên cứu
        </a>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
