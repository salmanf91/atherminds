import { ImageResponse } from 'next/og';
import { COMPANY } from '@/data/company';

export const alt = `${COMPANY.name} — Custom Software, ERPNext & Web Engineering`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          backgroundColor: '#0E1A33',
          backgroundImage:
            'radial-gradient(circle at 88% 18%, rgba(47, 107, 203, 0.24) 0%, transparent 45%), radial-gradient(circle at 12% 85%, rgba(78, 167, 117, 0.18) 0%, transparent 42%)',
          padding: '64px 72px',
          fontFamily: 'system-ui, -apple-system, sans-serif',
        }}
      >
        {/* Top brand bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none">
              <defs>
                <linearGradient id="ogSpark" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#2F6BCB" />
                  <stop offset="52%" stopColor="#4AA3BA" />
                  <stop offset="100%" stopColor="#4EA775" />
                </linearGradient>
              </defs>
              <path
                d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z"
                fill="url(#ogSpark)"
              />
            </svg>
            <span
              style={{
                fontSize: 34,
                fontWeight: 700,
                color: '#F7F9FB',
                letterSpacing: '-0.02em',
              }}
            >
              {COMPANY.name}
            </span>
          </div>

          <span
            style={{
              fontSize: 18,
              color: '#8CE0AE',
              letterSpacing: '0.14em',
              textTransform: 'uppercase',
              fontWeight: 600,
            }}
          >
            Engineering Studio
          </span>
        </div>

        {/* Center headline */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 22, maxWidth: 960 }}>
          <div
            style={{
              fontSize: 60,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: '#F7F9FB',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span>Custom Software &amp; ERP</span>
            <span style={{ color: '#7DB0FF' }}>Built Around Your Team.</span>
          </div>

          <div
            style={{
              width: 96,
              height: 4,
              borderRadius: 999,
              backgroundImage:
                'linear-gradient(135deg, #2F6BCB 0%, #4AA3BA 52%, #4EA775 100%)',
            }}
          />

          <span
            style={{
              fontSize: 24,
              color: '#CBD5E1',
              lineHeight: 1.45,
              maxWidth: 860,
            }}
          >
            ERPNext implementation, Tally sync, web &amp; mobile apps, and cloud automation—100%
            client-owned.
          </span>
        </div>

        {/* Bottom footer bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            borderTop: '1px solid rgba(247, 249, 251, 0.14)',
            paddingTop: 24,
            fontSize: 20,
            color: '#CBD5E1',
          }}
        >
          <span>{COMPANY.displayLocation}</span>
          <span style={{ color: '#8CE0AE', fontWeight: 600 }}>atherminds.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
