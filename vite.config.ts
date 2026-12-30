import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Relative addresses, so that the built app works wherever it is published.
  base: './',
  test: {
    environment: 'jsdom',
  },
});
