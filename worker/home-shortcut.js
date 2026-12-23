import {pawBrandAsset} from './paw-brand-assets.js';

const shortcutManifest = {
  id: '/',
  name: 'PAW Team Hub Pro',
  short_name: 'PAW Hub',
  start_url: '/',
  scope: '/',
  display: 'standalone',
  theme_color: '#142642',
  background_color: '#f1f5f9',
  icons: [
    ...[192, 512].map(size => ({
      src: '/paw-app-icon-' + size + '.png',
      sizes: size + 'x' + size,
      type: 'image/png',
      purpose: 'any',
    })),
    {
      src: '/paw-app-icon-maskable-512.png',
      sizes: '512x512',
      type: 'image/png',
      purpose: 'maskable',
    },
  ],
};

export function homeShortcutAsset(path) {
  if (path === '/paw.webmanifest') {
    return new Response(JSON.stringify(shortcutManifest), {headers: {
      'Content-Type': 'application/manifest+json',
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
    }});
  }
  const oldIcon = /^\/paw-(?:brand-)?icon-(180|192|512)\.png$/.exec(path);
  if (oldIcon) return pawBrandAsset('/paw-app-icon-' + oldIcon[1] + '.png');
  if (path === '/favicon.ico') return pawBrandAsset('/paw-desktop-icon.ico');
  if (path === '/paw-registration-qr.png') return pawBrandAsset('/paw-30-registration-qr.png');
  return pawBrandAsset(path);
}
