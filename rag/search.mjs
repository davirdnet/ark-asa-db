import { pipeline } from '@huggingface/transformers'
import fs from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const indexPath = path.join(root, 'rag', 'index.json')
const query = process.argv.slice(2).join(' ')

if (!query) {
  console.error('Uso: npm run rag:search -- "termo de busca"')
  process.exit(1)
}

const index = JSON.parse(await fs.readFile(indexPath, 'utf8'))
const extractor = await pipeline('feature-extraction', index.model, { dtype: 'fp32' })
const output = await extractor(query, { pooling: 'mean', normalize: true })
const queryEmbedding = Array.from(output.data)

const cosine = (a, b) => a.reduce((sum, value, index) => sum + value * b[index], 0)
const normalize = text => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
const queryTerms = normalize(query).split(/[^a-z0-9]+/).filter(term => term.length > 2)
const results = index.entries
  .map(entry => {
    const text = normalize(entry.text)
    const exactBoost = queryTerms.reduce((boost, term) => boost + (text.includes(term) ? 0.15 : 0), 0)
    return { title: entry.title, text: entry.text, score: cosine(queryEmbedding, entry.embedding) + exactBoost }
  })
  .sort((a, b) => b.score - a.score)
  .slice(0, 5)

for (const [position, result] of results.entries()) {
  console.log(`\n[${position + 1}] ${result.title} — score ${result.score.toFixed(4)}`)
  console.log(result.text)
}
