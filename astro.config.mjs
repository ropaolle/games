// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://ropaolle.github.io',
  base: '/games',
  integrations: [react()],
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'DSEG7Classic',
      cssVariable: '--font-dseg-7-family',
      options: {
        variants: [
          {
            weight: 600,
            style: 'normal',
            src: ['./src/assets/fonts/DSEG7Classic-Bold.woff2'],
          },
          {
            weight: 600,
            style: 'italic',
            src: ['./src/assets/fonts/DSEG7Classic-BoldItalic.woff2'],
          },

          {
            weight: 400,
            style: 'italic',
            src: ['./src/assets/fonts/DSEG7Classic-Italic.woff2'],
          },
          {
            weight: 200,
            style: 'normal',
            src: ['./src/assets/fonts/DSEG7Classic-Light.woff2'],
          },
          {
            weight: 200,
            style: 'italic',
            src: ['./src/assets/fonts/DSEG7Classic-LightItalic.woff2'],
          },
          {
            weight: 400,
            style: 'normal',
            src: ['./src/assets/fonts/DSEG7Classic-Regular.woff2'],
          },
        ],
      },
    },
  ],

  vite: {
    plugins: [tailwindcss()],
  },
});