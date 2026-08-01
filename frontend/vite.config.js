import { defineConfig } from 'vite';
import plugin from '@vitejs/plugin-react';
import dns from 'node:dns';

dns.setDefaultResultOrder('ipv4first');

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [plugin()],
    server: {
        host: 'localhost',
        port: 5173,
    }
})
