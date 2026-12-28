import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { execSync } from 'node:child_process';
import process from 'node:process';
import { fileURLToPath, URL } from 'node:url';

// Tags every analytics event with the build it came from.
function gitVersion() {
  try {
    return execSync('git rev-parse --short HEAD').toString().trim();
  } catch {
    return 'dev';
  }
}

// First 8 characters of the commit this build came from, shown in the footer.
// Hosts that build without git history (e.g. Amplify) pass the hash in an env var.
function commitHash8() {
  const fromEnv = process.env.AWS_COMMIT_ID || process.env.GITHUB_SHA;
  if (fromEnv) return fromEnv.slice(0, 8);
  try {
    return execSync('git rev-parse HEAD').toString().trim().slice(0, 8);
  } catch {
    return 'dev';
  }
}

// https://vite.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react()],
  define: {
    'import.meta.env.VITE_APP_VERSION': JSON.stringify(gitVersion()),
    'import.meta.env.VITE_COMMIT_HASH': JSON.stringify(commitHash8()),
  },
  resolve: {
    alias: {
      // The build-time render must not count itself as a visitor.
      ...(isSsrBuild && { '@/utils/analytics': fileURLToPath(new URL('./src/seo/analyticsOff.js', import.meta.url)) }),
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    port: 5173,
    // Phone testing through one ngrok link: run with VITE_API_BASE_URL=/api.
    allowedHosts: ['.ngrok-free.app', '.ngrok-free.dev', '.ngrok.app'],
    proxy: {
      '/api': {
        target: 'http://localhost:8001',
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
}));
