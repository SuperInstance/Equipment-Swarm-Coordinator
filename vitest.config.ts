import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    // Only the TypeScript sources. Once `npm run build` emits dist/, vitest
    // also discovers dist/*.test.js -- CommonJS copies of the same tests --
    // which fail with "Vitest cannot be imported in a CommonJS module using
    // require()". dist/ is the published artifact, not the test input.
    include: ['src/**/*.test.ts'],
  },
});
