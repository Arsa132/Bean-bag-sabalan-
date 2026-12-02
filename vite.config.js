import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Sandbox-only preview overrides. The platform sets BASE44_PREVIEW_MODE=1 when the
// app is served through the Base44 preview proxy, which forwards the sandbox
// hostname instead of localhost. When the flag is unset (or any other value) the
// server keeps Vite's default development behaviour.
const isPreview = process.env.BASE44_PREVIEW_MODE === '1';
const sandboxHost = process.env.BASE44_SANDBOX_HOST_DOMAIN;

export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
    watch: { usePolling: true, interval: 300 },
    ...(isPreview && sandboxHost ? { allowedHosts: [`.${sandboxHost}`] } : {}),
    ...(isPreview ? { hmr: { protocol: 'wss', clientPort: 443 } } : {}),
  },
});
