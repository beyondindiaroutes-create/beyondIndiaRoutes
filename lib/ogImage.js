import { ImageResponse } from 'next/og';
import { BUSINESS } from './data';

// Social-share card (1200x630) generated at build time - no image file needed.
export function makeOg() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80,
        background: 'linear-gradient(135deg,#123a34 0%,#0f2f2b 60%,#1f5b4b 100%)', color: '#F7F4ED' }}>
        <div style={{ fontSize: 30, letterSpacing: 8, color: '#C7A66A', textTransform: 'uppercase' }}>Bodh Gaya · Rajgir · Nalanda</div>
        <div style={{ fontSize: 84, marginTop: 24, lineHeight: 1.1 }}>{BUSINESS.name}</div>
        <div style={{ fontSize: 36, marginTop: 28, opacity: 0.85 }}>Pickup · Sacred sites · Stay · Departure</div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}
