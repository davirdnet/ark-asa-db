import fs from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const currentIndexPath = path.join(root, 'rag', 'index.json')
const wikiIndexPath = path.join(root, 'rag', 'wiki-asa-index.json')
const resumeIndexPath = path.join(root, 'rag', 'wiki-resume-index.json')
const publicIndexPath = path.join(root, 'public', 'rag-index.json')

const current = JSON.parse(await fs.readFile(currentIndexPath, 'utf8'))
const wiki = JSON.parse(await fs.readFile(wikiIndexPath, 'utf8'))
const resume = JSON.parse(await fs.readFile(resumeIndexPath, 'utf8'))
const entries = [...current.entries, ...wiki.entries, ...resume.entries]
await fs.writeFile(publicIndexPath, JSON.stringify({ model: 'combined-static-v1', entries }, null, 2), 'utf8')
console.log(`Índice combinado: ${entries.length} entradas em ${publicIndexPath}`)
