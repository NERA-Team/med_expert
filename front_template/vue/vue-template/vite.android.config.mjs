import { mergeConfig, defineConfig } from 'vite';
import rendererConfig from './vite.renderer.config.mjs';

export default mergeConfig(
  rendererConfig,
  defineConfig({
    base: './',
    build: {
      outDir: 'AndroidApp',
      emptyOutDir: true
    }
  })
);