import { defineConfig } from 'astro/config';

const runtime = globalThis as typeof globalThis & { process?: { env?: Record<string, string | undefined> } };
const githubPages = runtime.process?.env?.DEPLOY_TARGET === 'github-pages';

export default defineConfig({
    // GitHub Pages configuration
    site: 'https://babaflex31.github.io',
    base: githubPages ? '/Site/' : '/',

    // SSG output — zero runtime server
    output: 'static',

    // Build optimizations
    build: {
        inlineStylesheets: 'auto',
    },

    vite: {
        build: {
            // Target modern browsers only
            target: 'es2022',
            // Minimal chunk splitting for a single-page site
            cssMinify: 'lightningcss',
        },
    },
});
