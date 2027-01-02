import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';

const PROD_CSP = [
  "default-src 'self'",
  "script-src 'self' https://apis.google.com https://accounts.google.com https://*.firebaseapp.com",
  "style-src 'self'",
  "img-src 'self' data: https://*.googleusercontent.com",
  "font-src 'self'",
  "connect-src 'self' https://*.googleapis.com https://*.firebaseio.com https://*.firebaseapp.com https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com wss://*.firebaseio.com",
  "frame-src https://*.firebaseapp.com https://accounts.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

const DEV_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://apis.google.com https://accounts.google.com https://*.firebaseapp.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https://*.googleusercontent.com",
  "font-src 'self'",
  "connect-src 'self' ws: wss: http://localhost:* http://127.0.0.1:* https://*.googleapis.com https://*.firebaseio.com https://*.firebaseapp.com https://firestore.googleapis.com https://identitytoolkit.googleapis.com https://securetoken.googleapis.com",
  "frame-src https://*.firebaseapp.com https://accounts.google.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
].join('; ');

function cspPlugin(): Plugin {
  let isServe = false;
  return {
    name: 'fft-strict-csp',
    configResolved(config) {
      isServe = config.command === 'serve';
    },
    transformIndexHtml(html) {
      return html.replace('__CSP__', isServe ? DEV_CSP : PROD_CSP);
    },
  };
}

export default defineConfig({
  base: '/FFT-Guide/',
  plugins: [react(), cspPlugin()],
  build: {
    assetsInlineLimit: 0,
    modulePreload: {
      resolveDependencies: (_filename, deps) =>
        deps.filter(
          (dep) =>
            !dep.includes('firebase') &&
            !dep.includes('encyclopedia-bestiary') &&
            !dep.includes('encyclopedia-items') &&
            !dep.includes('encyclopedia-reference') &&
            !dep.includes('walkthrough-details') &&
            !dep.includes('treasure-routes') &&
            !dep.includes('battle-mechanics-deep'),
        ),
    },
    rollupOptions: {
      output: {
        onlyExplicitManualChunks: true,
        manualChunks(id) {
          const norm = id.replace(/\\/g, '/');
          if (norm.includes('node_modules/firebase') || norm.includes('node_modules/@firebase')) {
            return 'firebase';
          }
          if (norm.endsWith('/src/data/bestiaryEncyclopedia.ts')) {
            return 'encyclopedia-bestiary';
          }
          if (norm.endsWith('/src/data/itemsAndPoachingEncyclopedia.ts')) {
            return 'encyclopedia-items';
          }
          if (norm.endsWith('/src/data/battleMechanicsDeep.ts')) {
            return 'battle-mechanics-deep';
          }
          if (
            norm.endsWith('/src/data/jobsAndMechanics.ts') ||
            norm.endsWith('/src/data/midlightAndSecrets.ts') ||
            norm.endsWith('/src/data/errandsAndZodiac.ts')
          ) {
            return 'encyclopedia-reference';
          }
          if (norm.endsWith('/src/data/walkthrough.ts')) {
            return 'walkthrough-details';
          }
          if (norm.endsWith('/src/data/treasureRoutes.ts')) {
            return 'treasure-routes';
          }
          if (norm.includes('node_modules/react') || norm.includes('node_modules/react-dom')) {
            return 'vendor';
          }
          return undefined;
        },
      },
    },
  },
});
