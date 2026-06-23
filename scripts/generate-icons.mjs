// Renders assets/icon.svg into the PNG sizes Chrome needs for the toolbar
// action and the extensions page. Run with: npm run icons
import { readFile, mkdir } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { dirname, resolve } from 'node:path'
import sharp from 'sharp'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const svg = await readFile(resolve(root, 'assets/icon.svg'))
const outDir = resolve(root, 'src/icons')
await mkdir(outDir, { recursive: true })

const sizes = [16, 32, 48, 128]
await Promise.all(
    sizes.map((size) =>
        sharp(svg, { density: 384 })
            .resize(size, size)
            .png()
            .toFile(resolve(outDir, `icon-${size}.png`)),
    ),
)

console.log(`Generated ${sizes.length} icons in src/icons/`)
