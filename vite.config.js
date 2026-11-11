import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// base './' keeps asset paths relative, so it works under /pritul-portfolio/ on GitHub Pages.
export default defineConfig({ plugins: [react()], base: './' });
