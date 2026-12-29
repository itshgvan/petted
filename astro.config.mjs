import { defineConfig } from 'astro/config';
// GitHub Actions tự truyền SITE và BASE; chạy local dùng "/"
export default defineConfig({ site: process.env.SITE, base: process.env.BASE || '/' });
