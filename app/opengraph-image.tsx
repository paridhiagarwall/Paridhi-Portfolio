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
          background: '#050505',
          backgroundImage: 'radial-gradient(circle at 75% 30%, rgba(198,164,119,0.18), transparent 60%)',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, letterSpacing: 6, color: '#c6a477', textTransform: 'uppercase' }}>
          Product Strategy / AI / Innovation
        </div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 92, fontWeight: 700, color: '#f3f0e9' }}>Paridhi Agarwal</div>
          <div style={{ display: 'flex', fontSize: 40, color: '#c8cdd2', fontStyle: 'italic', marginTop: 12 }}>
            Beyond the obvious. Into what&rsquo;s possible.
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}
