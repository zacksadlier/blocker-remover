import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { crx } from '@crxjs/vite-plugin'
import manifest from './src/manifest.json'

// The CRXJS plugin reads src/manifest.json, bundles every file it references
// (popup html, content script, service worker), rewrites the paths, and writes
// a load-ready extension to dist/. Load dist/ as the unpacked extension.
//
// root: 'src' makes Vite (and CRXJS asset resolution) treat src/ as the project
// root, so manifest paths like "logo.png" and "popup/index.html" resolve to the
// files next to the manifest. outDir then points back up to repo-level dist/.
export default defineConfig({
    root: 'src',
    plugins: [react(), crx({ manifest })],
    build: {
        outDir: '../dist',
        emptyOutDir: true,
    },
})
