/// <reference types="vitest" />
import { defineConfig } from 'vite';

// Define test config without the React plugin for now (we don't need it for tests)
export default defineConfig({
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test.setup.ts']
  }
});