// @ts-check
import { defineConfig } from 'astro/config';

import react from '@astrojs/react';

// https://astro.build/config
export default defineConfig({
  build: {
    assets: 'static'
  },

  //Localhost
  //Deploy normal project
  base: '/project-1368/',
  site: 'https://20essentials.github.io/project-1368/',
  // site: 'http://localhost:4321/',

  integrations: [react()],
});