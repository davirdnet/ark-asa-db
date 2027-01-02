import { pipeline } from '@huggingface/transformers'
import fs from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const sourcePath = path.join(root, 'rag', 'game-facts.md')
const indexPath = path.join(root, 'rag', 'index.json')
const publicIndexPath = path.join(root, 'public', 'rag-index.json')

const markdown = await fs.readFile(sourcePath, 'utf8')
const chunks = markdown
  .split(/(?=^## )/m)
  .map(section => section.trim())
  .filter(section => section && !section.startsWith('# Fatos confirmados'))
  .map(section => {
    const title = section.match(/^## (.+)$/m)?.[1] ?? 'Sem título'
    return { title, text: section }
  })

const extractor = await pipeline('feature-extraction', 'Xenova/all-MiniLM-L6-v2', { dtype: 'fp32' })
const entries = []

for (const chunk of chunks) {
  const output = await extractor(chunk.text, { pooling: 'mean', normalize: true })
  entries.push({ ...chunk, embedding: Array.from(output.data) })
}

const index = JSON.stringify({ model: 'Xenova/all-MiniLM-L6-v2', entries }, null, 2)
await fs.writeFile(indexPath, index, 'utf8')
await fs.writeFile(publicIndexPath, index, 'utf8')
console.log(`Índice criado: ${entries.length} chunks em ${indexPath}`)
console.log(`Índice do site atualizado em ${publicIndexPath}`)
