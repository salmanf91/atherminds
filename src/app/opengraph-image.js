import fs from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';
import { COMPANY } from '@/data/company';

export const alt = `${COMPANY.name} — Custom Software, ERPNext & Web Engineering`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  const logoPath = path.join(process.cwd(), 'public', 'logo-on-dark.png');
  const logoBase64 = `data:image/png;base64,${fs.readFileSync(logoPath).toString('base64')}`;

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
        {/* Top brand bar using supplied dark-surface logo */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            width: '100%',
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoBase64}
            alt="Atherminds"
            width={280}
            height={59}
            style={{ objectFit: 'contain' }}
          />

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
              fontSize: 58,
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              color: '#F7F9FB',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <span>Software built around</span>
            <span style={{ color: '#7DB0FF' }}>how your business works.</span>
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
              maxWidth: 880,
            }}
          >
            Custom software, ERPNext, Tally sync, web &amp; mobile apps, cloud, and API
            automation—owned by you.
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
          <span>100% Source Code Owned · Weekly Demos</span>
          <span style={{ color: '#8CE0AE', fontWeight: 600 }}>atherminds.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
