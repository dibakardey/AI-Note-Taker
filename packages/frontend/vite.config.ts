import { defineConfig } from 'vite';

// Dynamically import the ESM-only plugin to avoid require() loading errors when
// the environment tries to load the config using CommonJS. Export an async
// config so we can await the dynamic import.
export default defineConfig(async () => {
  const reactPlugin = (await import('@vitejs/plugin-react')).default;
  return {
    plugins: [reactPlugin()],
    server: {
      port: 5173,
      proxy: {
        '/api': 'http://localhost:4000'
      }
    }
  };
});
