import gas from 'rollup-plugin-google-apps-script'
import { defineConfig } from 'vite'

export default defineConfig({
  build: {
    rollupOptions: {
      input: 'src/index.ts',
      output: {
        dir: 'dist',
        entryFileNames: '[name].js',
        format: 'esm',
      },
      plugins: [gas()],
    },
    outDir: 'dist',
    emptyOutDir: true,
    assetsDir: '.',
    minify: false,
  },
})
