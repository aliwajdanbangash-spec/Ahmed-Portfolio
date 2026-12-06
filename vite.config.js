import { defineConfig } from 'vite';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Copies dynamically referenced assets (e.g. certificate images in script.js)
 * into dist/assets/images so production builds and `vite preview` serve them.
 */
function copyDynamicAssetsPlugin() {
  return {
    name: 'copy-dynamic-assets',
    writeBundle(options) {
      const outDir = options.dir || path.resolve('dist');
      const srcDir = path.resolve('assets/images');
      const destDir = path.join(outDir, 'assets/images');

      if (!fs.existsSync(srcDir)) return;
      fs.mkdirSync(destDir, { recursive: true });

      for (const file of fs.readdirSync(srcDir)) {
        const srcFile = path.join(srcDir, file);
        const destFile = path.join(destDir, file);
        if (fs.statSync(srcFile).isFile()) {
          fs.copyFileSync(srcFile, destFile);
        }
      }
    },
  };
}

export default defineConfig({
  // Relative base so the production build works on any host or subpath
  // (e.g. GitHub Pages project sites).
  base: './',
  plugins: [copyDynamicAssetsPlugin()],
  server: {
    host: true,
    port: 5173,
    strictPort: true,
  },
  preview: {
    host: true,
    port: 4173,
    strictPort: true,
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
  },
});