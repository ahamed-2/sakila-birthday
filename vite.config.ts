import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// The site is published at https://ahamed-2.github.io/sakila-birthday/.
// Using the repository name as the base keeps every JS, CSS and image URL
// correct on GitHub Pages and in local preview.
export default defineConfig({
  base: '/sakila-birthday/',
  plugins: [react()],
});
