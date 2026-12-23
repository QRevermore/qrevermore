import { CONTENT_TYPES, type QrContentType } from '@qrevermore/qr';
import { ImageResponse } from 'next/og';

import { isTool, TOOL_SLUGS, toolPage } from '@/content/tools/index.ts';
import { typePage } from '@/content/types/index.ts';
import { BRAND, LOGO_SVG } from '@/lib/brand.ts';

export const dynamic = 'force-static';
export const dynamicParams = false;

/** `/og/wifi.png`, `/og/vcard.png`…: one Open Graph image per type or tool page, made at build time. */
export function generateStaticParams() {
  return [...CONTENT_TYPES, ...TOOL_SLUGS].map((type) => ({ file: `${type}.png` }));
}

const LOGO = `data:image/svg+xml;base64,${Buffer.from(LOGO_SVG).toString('base64')}`;

export async function GET(_request: Request, { params }: RouteContext<'/og/[file]'>) {
  const slug = (await params).file.replace(/\.png$/, '');
  const page = isTool(slug) ? toolPage('en', slug) : typePage('en', slug as QrContentType);
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 36,
        padding: 96,
        background: 'linear-gradient(135deg, #ffffff 0%, #ecfdf5 100%)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
        {/* eslint-disable-next-line @next/next/no-img-element -- rendered by next/og, not a page */}
        <img src={LOGO} width={88} height={88} alt="" />
        <div style={{ display: 'flex', fontSize: 48, fontWeight: 700, color: '#18181b' }}>
          {BRAND.name}
        </div>
      </div>
      <div style={{ display: 'flex', fontSize: 84, fontWeight: 700, color: '#064e3b' }}>
        {page.h1}
      </div>
      <div style={{ display: 'flex', fontSize: 36, color: '#3f3f46', maxWidth: 1000 }}>
        Free · No sign-up · Works forever · Made on your device
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
