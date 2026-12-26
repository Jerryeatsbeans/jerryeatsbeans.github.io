import { cp, copyFile } from 'node:fs/promises'

await cp('public', 'dist/public', { recursive: true })
await cp('dist/site-assets', 'site-assets', { recursive: true })

for (const page of ['index.html', 'portfolio.html']) {
  await copyFile(`dist/pages/${page}`, `dist/${page}`)
  await copyFile(`dist/pages/${page}`, page)
}
