import { Font } from '@react-pdf/renderer';
import { fileURLToPath } from 'node:url';

export const fontFamily = 'TeX Gyre Pagella';

Font.register({
  family: fontFamily,
  fonts: [
    { face: 'regular', fontWeight: 400 },
    { face: 'bold', fontWeight: 700 },
    { face: 'italic', fontStyle: 'italic' as const },
  ].map(({ face, ...style }) => ({
    src: fileURLToPath(new URL(`../../assets/fonts/texgyrepagella-${face}.otf`, import.meta.url)),
    ...style,
  })),
});

Font.registerHyphenationCallback((word) => [word]);
