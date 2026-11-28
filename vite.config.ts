import { defineConfig } from 'vitest/config';
import { topicsPlugin } from './plugins/topics.ts';

export default defineConfig({
  // Relative asset paths, so `dist/` works from any folder or sub-path (e.g. GitHub Pages).
  base: './',
  plugins: [topicsPlugin({ dir: 'content' })],
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node',
  },
});
