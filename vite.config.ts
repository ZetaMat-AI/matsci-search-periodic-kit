import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite-plus';

export default defineConfig({
  plugins: [react()],
  pack: {
    entry: {
      index: 'src/index.ts',
      searchbar: 'src/searchbar.ts',
      'periodic-table': 'src/periodic-table.ts',
      tooltip: 'src/tooltip.ts',
      composite: 'src/composite.ts',
    },
    format: ['esm'],
    dts: true,
    sourcemap: true,
    clean: true,
    outDir: 'dist',
    fixedExtension: false,
    platform: 'browser',
    target: 'es2022',
    deps: {
      neverBundle: ['react', 'react-dom', 'react/jsx-runtime', '@base-ui/react', 'clsx'],
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./vitest.setup.ts'],
  },
});
