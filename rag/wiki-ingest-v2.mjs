import fs from 'node:fs/promises'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const api = 'https://ark.wiki.gg/api.php'
const headers = { 'User-Agent': 'ARK-ASA-DB-RAG/1.0 (non-commercial; ASA-only)' }
const args = process.argv.slice(2)
const titlesArg = args.find(arg => arg.startsWith('--titles='))
const limitArg = args.find(arg => arg.startsWith('--limit='))
const outputArg = args.find(arg => arg.startsWith('--output='))
const fromArg = args.find(arg => arg.startsWith('--from='))
const limit = limitArg ? Number(limitArg.split('=')[1]) : 0
const outputPath = outputArg ? path.resolve(root, outputArg.split('=')[1]) : path.join(root, 'rag', 'wiki-asa-index.json')
const pendingPath = path.join(root, 'rag', 'wiki-pending.md')
const license = 'CC BY-NC-SA 4.0'
const sourceName = 'ARK Official Community Wiki / wiki.gg'
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

async function apiGet(params) {
  const url = new URL(api)
  Object.entries(params).forEach(([key, value]) => url.searchParams.set(key, value))
  const response = await fetch(url, { headers })
  if (!response.ok) throw new Error(`Wiki API ${response.status}: ${url}`)
  return response.json()
}

async function fetchSingle(title) {
  const data = await apiGet({
    action: 'query', prop: 'categories|revisions', titles: title,
    cllimit: 'max', rvprop: 'content', rvslots: 'main', rvlimit: '1',
    format: 'json', formatversion: '2', origin: '*',
  })
  return data.query?.pages?.[0]
}

async function fetchGenerator(continueToken) {
  const params = {
    action: 'query', generator: 'allpages', gapnamespace: '0', gaplimit: '50',
    prop: 'categories|revisions', cllimit: 'max', rvprop: 'content',
    rvslots: 'main', format: 'json', formatversion: '2', origin: '*',
  }
  if (continueToken) params.gapcontinue = continueToken
  else params.gapfrom = fromArg ? fromArg.split('=')[1] : '"'
  const data = await apiGet(params)
  return { pages: data.query?.pages ?? [], continueToken: data.continue?.gapcontinue ?? '' }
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
    categoryText.includes('survival evolved') || /\base\b/.test(categoryText)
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
  text = text.replace(/\n{3,}/g, '\n\n')
  text = text.replace(/[ \t]+/g, ' ')
  return text.trim()
}

function sourceUrl(title) {
  return `https://ark.wiki.gg/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`
}

function chunkText(text, title, url, status, sharedFilter) {
  const chunks = []
  const normalized = text.trim()
  for (let offset = 0; offset < normalized.length; offset += 2800) {
    const body = normalized.slice(offset, offset + 2800).trim()
    if (!body) continue
    chunks.push({
      title,
      text: body,
      source: url,
      sourceName,
      license,
      status,
      sharedFilter,
      ingestedAt: new Date().toISOString(),
    })
  }
  return chunks
}

async function processPage(page, entries, pending, stats) {
  const title = page.title
  const categories = (page.categories ?? []).map(category => category.title ?? '')
  const content = page.revisions?.[0]?.slots?.main?.content ?? ''
  const asa = hasASA(content, categories)
  const ase = hasASE(content, categories)
  const shared = asa && ase
  const asaSpecific = asa && !ase
  const aseOnly = ase && !asa
  const url = sourceUrl(title)

  if (aseOnly) {
    stats.ase += 1
    return
  }
  if (!asa && !ase) {
    stats.pending += 1
    pending.push(`- ${title} — sem marcador ASA/ASE confirmado\n  fonte: ${url}`)
    return
  }
  if (shared) stats.shared += 1
  else if (asaSpecific) stats.asa += 1

  const filtered = shared ? filterASE(content) : content
  const cleaned = cleanWikitext(filtered)
  if (!cleaned) return
  const status = shared ? 'ASA compartilhada, seções ASE removidas' : 'ASA específica'
  entries.push(...chunkText(cleaned, title, url, status, shared ? 'ASE explicitamente removido' : 'nenhum'))
}

const entries = []
const pending = []
const stats = { total: 0, asa: 0, shared: 0, ase: 0, pending: 0, failed: 0 }

if (titlesArg) {
  const titles = titlesArg.split('=')[1].split('|')
  stats.total = titles.length
  for (const title of titles) {
    try {
      const page = await fetchSingle(title)
      if (page) await processPage(page, entries, pending, stats)
      else stats.failed += 1
    } catch (error) {
      stats.failed += 1
      console.error(`Falha ${title}: ${error.message}`)
    }
  }
} else {
  let continueToken = ''
  do {
    try {
      const batch = await fetchGenerator(continueToken)
      stats.total += batch.pages.length
      for (const page of batch.pages) await processPage(page, entries, pending, stats)
      continueToken = batch.continueToken
      if (limit > 0 && stats.total >= limit) break
      await sleep(120)
    } catch (error) {
      stats.failed += 1
      console.error(`Falha no lote: ${error.message}`)
      break
    }
  } while (continueToken)
}

const index = { model: 'wiki-asa-lexical-v1', entries }
await fs.writeFile(outputPath, JSON.stringify(index, null, 2), 'utf8')
await fs.writeFile(pendingPath, `# Wiki ASA — páginas pendentes\n\n> Não entram no índice até confirmação ASA explícita.\n\n${pending.join('\n\n')}\n`, 'utf8')
console.log(JSON.stringify({ ...stats, entries: entries.length, output: outputPath, pending: pendingPath }, null, 2))
