import { cp, mkdir, readFile, rm, writeFile } from 'node:fs/promises'
import { execFileSync } from 'node:child_process'

const sourceIndex = await readFile('index.src.html', 'utf8')
await writeFile('index.html', sourceIndex)

try {
  execFileSync(process.execPath, ['node_modules/vite/bin/vite.js', 'build'], { stdio: 'inherit' })
} finally {
  await writeFile('index.html', await readFile('dist/index.html', 'utf8'))
  await rm('assets', { recursive: true, force: true })
  await mkdir('assets', { recursive: true })
  await cp('dist/assets', 'assets', { recursive: true })
}
