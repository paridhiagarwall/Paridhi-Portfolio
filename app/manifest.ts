import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Paridhi Agarwal',
    short_name: 'Paridhi',
    start_url: '/',
    display: 'browser',
    background_color: '#e9e4e0',
    theme_color: '#24405c',
    icons: [
      { src: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { src: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
  };
}
