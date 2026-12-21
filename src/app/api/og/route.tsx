import { ImageResponse } from '@vercel/og';

export const runtime = 'edge';

export async function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'flex-start',
          width: '100%',
          height: '100%',
          padding: '80px',
          backgroundColor: '#141311',
        }}
      >
        {/* Logo + wordmark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px', marginBottom: '40px' }}>
          <svg width="52" height="52" viewBox="0 0 32 32" fill="none">
            <rect width="32" height="32" rx="8" fill="#F97316" />
            <path d="M8 22V10l8 6 8-6v12" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span style={{ fontSize: 42, fontWeight: 700, color: '#eeeae2' }}>Desirio</span>
        </div>

        {/* Tagline */}
        <div
          style={{
            fontSize: 56,
            fontWeight: 700,
            color: '#eeeae2',
            lineHeight: 1.2,
            marginBottom: '24px',
            maxWidth: '900px',
          }}
        >
          You write the articles. We get them read.
        </div>

        {/* Subtitle */}
        <div
          style={{
            fontSize: 26,
            color: '#a29b90',
            lineHeight: 1.5,
            maxWidth: '800px',
          }}
        >
          Turn each new article on your Substack, Medium or RSS feed into posts for X, Threads and LinkedIn.
        </div>

        {/* Accent bar */}
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: '100%',
            height: '6px',
            backgroundColor: '#fb923c',
          }}
        />
      </div>
    ),
    {
      width: 1200,
      height: 630,
    }
  );
}
