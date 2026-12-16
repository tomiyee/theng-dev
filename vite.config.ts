import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react-swc';

// https://vitejs.dev/config/
export default defineConfig({
  base: '/',
  // This changes the out put dir from dist to build
  // comment this out if that isn't relevant for your project
  build: {
    outDir: 'build',
  },
  plugins: [react()],
  // Bundle dependencies into the prerender (SSR) build so CJS/ESM interop
  // matches the client bundle. React and Emotion stay external so the
  // server renderer and style extraction share a single instance.
  ssr: {
    noExternal: /^(?!react$|react-dom|react\/|@emotion\/)/,
  },
});
