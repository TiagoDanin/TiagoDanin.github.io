import localFont from 'next/font/local';

/**
 * The typefaces of the app landing pages, the same files each app ships, cut to
 * the Latin range. Every one is under the OFL or Apache 2.0.
 */
export const inter = localFont({
  src: [
    { path: './inter-500.woff2', weight: '500' },
    { path: './inter-800.woff2', weight: '800' },
  ],
  variable: '--font-inter',
  preload: false,
});

export const dancingScript = localFont({
  src: './dancing-script-700.woff2',
  weight: '700',
  variable: '--font-dancing',
  preload: false,
});

export const poppins = localFont({
  src: [
    { path: './poppins-500.woff2', weight: '500' },
    { path: './poppins-600.woff2', weight: '600' },
    { path: './poppins-800.woff2', weight: '800' },
  ],
  variable: '--font-poppins',
  preload: false,
});

export const archivo = localFont({
  src: './archivo.woff2',
  weight: '100 900',
  declarations: [{ prop: 'font-stretch', value: '62% 125%' }],
  variable: '--font-archivo',
  preload: false,
});

export const roboto = localFont({
  src: './roboto.woff2',
  weight: '100 900',
  variable: '--font-roboto',
  preload: false,
});
