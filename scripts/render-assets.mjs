import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

mkdirSync('resources', { recursive: true })

async function render(svgPath, outPath, size) {
  await sharp(svgPath, { density: 384 })
    .resize(size.w, size.h)
    .png()
    .toFile(outPath)
  console.log(`wrote ${outPath}`)
}

await render('resources/icon.svg', 'resources/icon.png', { w: 1024, h: 1024 })
await render('resources/icon.svg', 'resources/icon-512.png', { w: 512, h: 512 })
await render('resources/splash.svg', 'resources/splash.png', { w: 2732, h: 2732 })
await render('resources/feature-graphic.svg', 'resources/feature-graphic.png', { w: 1024, h: 500 })
