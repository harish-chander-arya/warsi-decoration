import { defineConfig } from 'vite';
import { resolve } from 'node:path';
export default defineConfig({
  build: {
    rollupOptions: { input: {home:resolve('index.html'),about:resolve('about/index.html'),services:resolve('services/index.html'),gallery:resolve('gallery/index.html'),contact:resolve('contact/index.html')} }
  }
});
