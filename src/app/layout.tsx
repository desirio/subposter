import type { Metadata } from 'next';
import { Newsreader, Schibsted_Grotesk } from 'next/font/google';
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
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const supabase = createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-screen bg-bg font-sans text-ink">
        <AuthProvider initialUser={user}>{children}</AuthProvider>
      </body>
    </html>
  );
}
