import { defineConfig } from 'vite';
import { qrcode } from 'vite-plugin-qrcode';

export default defineConfig({
    plugins: [
        qrcode(),
    ],
    server: {
        port: 3000,
    },
    envPrefix: "PUBLIC_",
})