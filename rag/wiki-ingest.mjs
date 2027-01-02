import fs from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const api = 'https://ark.wiki.gg/api.php'
const license = 'CC BY-NC-SA 4.0'
const sourceName = 'ARK Official Community Wiki / wiki.gg'
const args = process.argv.slice(2)
const limitArg = args.find(arg => arg.startsWith('--limit='))
const outputArg = args.find(arg => arg.startsWith('--output='))
const titlesArg = args.find(arg => arg.startsWith('--titles='))
const limit = limitArg ? Number(limitArg.split('=')[1]) : 0
const outputPath = outputArg
  ? path.resolve(root, outputArg.split('=')[1])
  : path.join(root, 'rag', 'wiki-asa-index.json')
const pendingPath = path.join(root, 'rag', 'wiki-pending.md')

const headers = { 'User-Agent': 'ARK-ASA-DB-RAG/1.0 (non-commercial; ASA-only)' }
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

async function apiGet(params) {
  const url = new URL(api)
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value))
  const response = await fetch(url, { headers })
  if (!response.ok) throw new Error(`Wiki API ${response.status}: ${url}`)
  return response.json()
}

async function enumeratePages() {
  const pages = []
  let continueToken = ''
  do {
    const params = {
      action: 'query',
      list: 'allpages',
      apnamespace: '0',
      aplimit: '500',
      apfilterredir: 'nonredirects',
      format: 'json',
      formatversion: '2',
      origin: '*',
    }
    if (continueToken) params.apcontinue = continueToken
    const data = await apiGet(params)
    pages.push(...(data.query?.allpages ?? []))
    continueToken = data.continue?.apcontinue ?? ''
    if (limit > 0 && pages.length >= limit) return pages.slice(0, limit)
    await sleep(100)
  } while (continueToken)
  return pages
}

async function fetchPageBatch(titles) {
  const params = {
    action: 'query',
    prop: 'categories|revisions',
    titles: titles.join('|'),
    cllimit: 'max',
    rvprop: 'content',
    rvslots: 'main',
    rvlimit: '1',
    format: 'json',
    formatversion: '2',
    origin: '*',
  }
  const data = await apiGet(params)
  return data.query?.pages ?? []
}

function normalize(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
}

function hasASA(text, categories) {
  const normalized = normalize(text)
  const categoryText = normalize(categories.join(' '))
  return normalized.includes('ark: survival ascended') || /\basa\b/.test(normalized) ||
    categoryText.includes('survival ascended') || /\basa\b/.test(categoryText)
}

function hasASE(text, categories) {
  const normalized = normalize(text)
  const categoryText = normalize(categories.join(' '))
  return normalized.includes('ark: survival evolved') || /\base\b/.test(normalized) ||
    categoryText.includes('survival evolved') || categoryText.includes('ase')
}

function filterASE(wikitext) {
  const lines = wikitext.split(/\r?\n/)
  const filtered = []
  let skipLevel = 0
  for (const line of lines) {
    const headingMatch = line.match(/^(={2,6})\s*(.+?)\s*=+$/)
    if (headingMatch) {
      const level = headingMatch[1].length
      const heading = headingMatch[2]
      const normalizedHeading = normalize(heading)
      if (skipLevel && level <= skipLevel) skipLevel = 0
      const aseHeading = normalizedHeading.includes('survival evolved') || /\base\b/.test(normalizedHeading) || normalizedHeading.includes('evolved')
      if (aseHeading) skipLevel = level
      if (!skipLevel) filtered.push(line)
      continue
    }
    if (skipLevel) continue
    if (/ark:\s*survival evolved/i.test(line) || /\bASE\b/.test(line) || /survival evolved/i.test(line)) continue
    filtered.push(line)
  }
  return filtered.join('\n')
}

function cleanWikitext(wikitext) {
  let text = wikitext
  text = text.replace(/<ref[^>]*>.*?<\/ref>/gis, ' ')
  text = text.replace(/<ref[^>]*\/?>/gi, ' ')
  text = text.replace(/<[^>]+>/g, ' ')
  text = text.replace(/\[\[(?:File|Image):[^\]]+\]\]/gi, ' ')
  text = text.replace(/\[\[(?:[^|\]]+)\|([^\]]+)\]\]/g, '$1')
  text = text.replace(/\[\[([^\]]+)\]\]/g, '$1')
  text = text.replace(/\[https?:[^\s]+\s+([^\]]+)\]/g, '$1')
  text = text.replace(/https?:\/\/\S+/g, ' ')
  for (let index = 0; index < 8; index += 1) text = text.replace(/\{\{[^{}]*\}\}/g, ' ')
  text = text.replace(/\{\|[^]*?\|\}/g, ' ')
  text = text.replace(/'{2,}/g, '')
  text = text.replace(/^={2,6}\s*(.+?)\s*=+$/gm, '$1')
  text = text.replace(/\[\s*\]/g, ' ')
  text = text.replace(/\n{3,}/g, '\n\n')
  text = text.replace(/[ \t]+/g, ' ')
  return text.trim()
}

function chunkText(text, title, sourceUrl, status, sharedFilter) {
  const chunks = []
  const sections = text.split(/(?=^.{1,120}\n)/m)
  const rawChunks = sections.length > 1 ? sections : [text]
  for (const section of rawChunks) {
    const trimmed = section.trim()
    if (!trimmed) continue
    for (let offset = 0; offset < trimmed.length; offset += 2800) {
      const body = trimmed.slice(offset, offset + 2800).trim()
      if (!body) continue
      chunks.push({
        title,
        text: body,
        source: sourceUrl,
        sourceName,
        license,
        status,
        sharedFilter,
        ingestedAt: new Date().toISOString(),
      })
    }
  }
  return chunks
}

function sourceUrl(title) {
  return `https://ark.wiki.gg/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`
}

const allPages = titlesArg
  ? titlesArg.split('=')[1].split('|').map(title => ({ title }))
  : await enumeratePages()
const pending = []
const entries = []
const stats = { total: allPages.length, asa: 0, shared: 0, ase: 0, pending: 0, failed: 0 }

for (let offset = 0; offset < allPages.length; offset += 50) {
  const batch = allPages.slice(offset, offset + 50)
  try {
    const pages = await fetchPageBatch(batch.map(page => page.title))
    for (const page of pages) {
      const categories = (page.categories ?? []).map(category => category.title ?? '')
      const content = page.revisions?.[0]?.slots?.main?.content ?? ''
      const asa = hasASA(content, categories)
      const ase = hasASE(content, categories)
      const shared = asa && ase
      const asaSpecific = asa && !ase
      const aseOnly = ase && !asa
      const url = sourceUrl(page.title)

      if (aseOnly) {
        stats.ase += 1
        continue
      }
      if (!asa && !ase) {
        stats.pending += 1
        pending.push(`- ${page.title} — sem marcador ASA/ASE confirmado\n  fonte: ${url}`)
        continue
      }
      if (shared) stats.shared += 1
      else if (asaSpecific) stats.asa += 1

      const filtered = shared ? filterASE(content) : content
      const cleaned = cleanWikitext(filtered)
      if (!cleaned) continue
      const status = shared ? 'ASA compartilhada, seções ASE removidas' : 'ASA específica'
      entries.push(...chunkText(cleaned, page.title, url, status, shared ? 'ASE explicitamente removido' : 'nenhum'))
    }
  } catch (error) {
    stats.failed += 1
    console.error(`Falha no lote ${offset}: ${error.message}`)
  }
  await sleep(120)
}

const index = { model: 'wiki-asa-lexical-v1', entries }
await fs.writeFile(outputPath, JSON.stringify(index, null, 2), 'utf8')
const pendingText = `# Wiki ASA — páginas pendentes\n\n> Não entram no índice até confirmação ASA explícita.\n\n${pending.join('\n\n')}\n`
await fs.writeFile(pendingPath, pendingText, 'utf8')
console.log(JSON.stringify({ ...stats, entries: entries.length, output: outputPath, pending: pendingPath }, null, 2))
