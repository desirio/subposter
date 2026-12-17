import type { Metadata } from 'next';
import { Newsreader, Schibsted_Grotesk } from 'next/font/google';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/next';
import './globals.css';
import { AuthProvider } from '@/components/AuthProvider';
import { createClient } from '@/lib/supabase/server';

// Next 14 has no fallback metrics for Newsreader, so name the fallback ourselves instead of
// letting it warn "Failed to find font override values" on every build.
const serif = Newsreader({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  adjustFontFallback: false,
  fallback: ['Georgia', 'serif'],
});
const sans = Schibsted_Grotesk({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'SubPoster',
  description: 'Turn each new article on your Substack, Medium or RSS feed into posts for X, Threads and LinkedIn.',
  openGraph: {
    title: 'SubPoster',
    description: 'Turn each new article on your Substack, Medium or RSS feed into posts for X, Threads and LinkedIn.',
    images: [{ url: '/api/og', width: 1200, height: 630 }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SubPoster',
    description: 'Turn each new article on your Substack, Medium or RSS feed into posts for X, Threads and LinkedIn.',
    images: ['/api/og'],
  },
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <head>
        <link rel="icon" type="image/png" href="/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/favicon.svg" />
        <link rel="shortcut icon" href="/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <meta name="apple-mobile-web-app-title" content="Desirio" />
        <link rel="manifest" href="/site.webmanifest" />
      </head>
      <body className="min-h-screen bg-bg font-sans text-ink">
        <AuthProvider initialUser={user}>{children}</AuthProvider>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
