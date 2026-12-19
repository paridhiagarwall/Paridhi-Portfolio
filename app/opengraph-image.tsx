import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#e9e4e0',
          backgroundImage: 'radial-gradient(circle at 75% 30%, rgba(239,176,140,0.6), transparent 60%)',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, color: '#57524e' }}>
          Product Strategy / AI / Innovation
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 92, fontWeight: 700, color: '#1a1817' }}>Paridhi Agarwal</div>
          <div style={{ display: 'flex', fontSize: 40, color: '#57524e', marginTop: 12 }}>
            Beyond the obvious. Into what&rsquo;s possible.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
