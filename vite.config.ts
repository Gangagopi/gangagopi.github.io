import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

function normalizeBasePath(rawBase?: string): string {
  if (!rawBase || rawBase.trim() === '' || rawBase.trim() === '/') {
    return '/';
  }
  const trimmed = rawBase.trim().replace(/^\/+|\/+$/g, '');
  return `/${trimmed}/`;
}

export default defineConfig({
  base: normalizeBasePath(process.env.VITE_BASE_PATH),
  plugins: [react()],
  ssr: {
    noExternal: ['react-icons'],
  },
});
