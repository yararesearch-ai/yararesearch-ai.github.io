import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwind from '@astrojs/tailwind';
import mdx from '@astrojs/mdx';
import { rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const excludeDevInstallScript = {
  name: 'exclude-dev-install-script',
  hooks: {
    'astro:build:done'({ dir }) {
      rmSync(fileURLToPath(new URL('./install.sh', dir)), { force: true });
    },
  },
};

export default defineConfig({
  site: 'https://yararesearch.com',
  integrations: [
    react(),
    tailwind({ applyBaseStyles: false }),
    mdx(),
    excludeDevInstallScript,
  ],
  output: 'static',
  build: {
    assets: '_assets',
  },
});
