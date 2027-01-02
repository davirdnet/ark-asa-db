import { useEffect, useRef, useState } from 'react'
import { bossGuides, guides, maps, source } from './guides'
import ResourceMapPage from './ResourceMapPage'

const icons = {
  map: 'm3 6 6-3 6 3 6-3v15l-6 3-6-3-6 3z M9 3v15m6-12v15',
  swords: 'm3 3 5 1 12 12-4 4L4 8z m0 0 5 5m6 11 5-5m0 5 2 2M14 7l3-3 4-1-1 4-3 3M7 14l-3 3 3 3 3-3m-6 3-1 1',
  server: 'M4 4h16v7H4z M4 13h16v7H4z M7 7.5h.01m0 9h.01m4-9h6m-6 9h6',
  box: 'm12 2 9 5v10l-9 5-9-5V7z M3 7l9 5 9-5m-9 5v10M7.5 4.5l9 5',
  search: 'M20 20l-4-4m2-5a7 7 0 1 1-14 0 7 7 0 0 1 14 0Z',
  database: 'M12 3c5 0 8 1.5 8 3.5S17 10 12 10 4 8.5 4 6.5 7 3 12 3Zm8 3.5v5c0 2-3 3.5-8 3.5S4 13.5 4 11.5v-5m0 5v5c0 2 3 3.5 8 3.5s8-1.5 8-3.5v-5',
  arrow: 'M4 12h15m-6-6 6 6-6 6',
  external: 'M7 17 17 7M7 7h10v10',
  close: 'm6 6 12 12M18 6 6 18',
  menu: 'M4 6h16M4 12h16M4 18h16',
  back: 'M20 12H5m6 6-6-6 6-6',
  pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z M14.5 10a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',
  chevron: 'm6 9 6 6 6-6',
}

function Icon({ name, className = 'size-5' }: { name: keyof typeof icons; className?: string }) {
  return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={icons[name]} /></svg>
}

function Brand() {
  return <a href="#inicio" className="flex min-h-11 w-fit items-center gap-3">
    <svg aria-hidden="true" className="size-9 shrink-0" viewBox="0 0 40 40" fill="none">
      <path d="M20 3 37 33H3L20 3Z" stroke="#72edc6" strokeWidth="1.5" />
      <path d="m20 10 6 11h-4l-2-4-6 11H9L20 10Zm4 13h4l3 5H17l2-4h6l-1-1Z" fill="#72edc6"/>
      <path d="M20 3v7m17 23-6-5M3 33l6-5" stroke="#72edc6" strokeWidth="1.3"/>
    </svg>
    <span className="flex flex-col">
      <span className="font-display text-[25px] leading-[.92] font-bold tracking-[.04em]">ARK <span className="text-mint">ASA</span> DB</span>
      <span className="mt-1.5 font-mono text-xs leading-none tracking-[.11em] text-fog">ARK MONTANHA</span>
    </span>
  </a>
}

const container = 'mx-auto w-full max-w-[1328px] px-5 sm:px-8 lg:px-12'
const nav = [
  ['Início', '#inicio'], ['Mapa de recursos', '#mapa-recursos'], ['Servidor', '#guia/servidor'], ['Mods', '#guia/mods'],
] as const
const progressNav = [
  ['Mapas', '#mapas'], ['Boss', '#bosses'],
] as const
const primary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-sm bg-mint px-5 text-sm font-bold text-ink transition-colors hover:bg-[#a4f8de]'
const secondary = 'inline-flex min-h-12 items-center justify-center gap-3 rounded-sm border border-[#5b7478] bg-ink/65 px-5 text-sm font-semibold text-paper transition-colors hover:border-mint hover:text-mint'

function Art({ image, className }: { image?: string; className: string }) {
  const [failed, setFailed] = useState(false)
  return failed || !image
    ? <div aria-hidden="true" className={`${className} bg-[repeating-linear-gradient(132deg,#2b4f48_0px,#16282b_1px,#16282b_22px)]`} />
    : <img alt="" className={className} src={`${import.meta.env.BASE_URL}${image}`} onError={() => setFailed(true)} />
}

function Kicker({ children }: { children: string }) {
  return <p className="flex items-center gap-2.5 font-mono text-sm font-medium tracking-[.12em] text-mint uppercase"><span aria-hidden="true" className="h-px w-5 bg-mint" />{children}</p>
}

function Home() {
  return <>
    <section className="relative isolate overflow-hidden border-b border-line bg-[#131f23]">
      <Art image="ark-valley.webp" className="absolute inset-0 -z-30 size-full object-cover object-[65%_42%] sm:object-[center_43%]" />
      <div aria-hidden="true" className="absolute inset-0 -z-20 bg-[linear-gradient(90deg,#0b1114_0%,#0b1114e8_23%,#0b111477_54%,#0b111415_100%)] max-sm:bg-[linear-gradient(90deg,#0b1114e8,#0b111478)]" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,#0b1114e8,transparent_36%)]" />
      <div className={`${container} relative pt-16 pb-10 sm:pt-[70px] sm:pb-12`}>
        <Kicker>Base de conhecimento</Kicker>
        <h1 className="mt-5 max-w-[800px] font-display text-[clamp(3.65rem,8vw,7.25rem)] leading-[.79] font-extrabold tracking-[-.016em] uppercase">
          ARK: Survival<br /><span className="text-mint">Ascended</span>
        </h1>
        <p className="mt-6 max-w-[425px] text-lg leading-6 text-[#d1dedc]">Seu guia de sobrevivência no <strong className="font-semibold text-paper">Ark Montanha</strong>. Explore mapas, encontre recursos e prepare-se para os chefes.</p>
        <h2 className="mt-7 font-display text-2xl leading-none font-bold tracking-wide uppercase">Nosso Progresso</h2>
        <div className="mt-3 flex flex-wrap gap-3">
          <a href="#mapas" className={primary}><Icon name="map" />Mapas<Icon name="arrow" className="size-4" /></a>
          <a href="#bosses" className={secondary}><Icon name="swords" />Boss</a>
        </div>
        <div className="mt-9 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-[#8ca8a545] pt-4 font-mono text-xs tracking-[.13em] text-[#c1d3d1] uppercase sm:w-fit">
          <span className="flex items-center gap-2"><span className="size-1.5 rounded-full bg-mint shadow-[0_0_10px_#72edc6]" />Servidor Ark Montanha</span>
          <span aria-hidden="true" className="text-mint">/</span><span>Nitrado · PvE</span>
        </div>
        <div aria-hidden="true" className="absolute right-12 bottom-12 hidden items-center gap-3 font-mono text-xs tracking-[.15em] text-[#c1d3d1] uppercase md:flex"><span className="h-px w-8 bg-[#91b7af]" /> Dossiê de sobrevivência <span className="text-mint">01</span></div>
      </div>
    </section>

    <section id="mapas" className={`${container} scroll-mt-24 pt-11 pb-12`}>
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
        <div>
          <Kicker>Territórios</Kicker>
          <h2 className="mt-1 font-display text-5xl leading-none font-bold tracking-wide uppercase">Mapas ativos</h2>
        </div>
        <span className="mb-0.5 inline-flex items-center gap-2 rounded-sm border border-line px-3 py-1.5 font-mono text-xs font-medium tracking-wider text-fog uppercase"><Icon name="pin" className="size-4 text-mint" />{String(maps.length).padStart(2, '0')} {maps.length === 1 ? 'mapa' : 'mapas'}</span>
      </div>
      <div className={`grid gap-5 md:grid-cols-2 ${maps.length > 2 ? 'xl:grid-cols-3' : ''}`}>
        {maps.map((map, index) => <a key={map.id} href={`#guia/${map.id}`} className="group relative isolate flex min-h-[258px] flex-col justify-between overflow-hidden rounded-sm border border-[#405355] bg-panel p-5 transition-colors hover:border-mint sm:p-6">
          <Art image={map.image} className="absolute inset-0 -z-30 size-full object-cover transition-transform duration-500 group-hover:scale-105" />
          <div className="absolute inset-0 -z-20 bg-[linear-gradient(0deg,#090f12_0%,#090f12d9_22%,#090f1220_77%),linear-gradient(90deg,#090f1255,transparent)]" />
          <div className="flex justify-between gap-2">
            <span className={`rounded-sm border border-current bg-ink/90 px-2.5 py-1 font-mono text-xs font-medium tracking-[.08em] ${map.accent ?? 'text-mint'}`}>{map.tag}</span>
            <span className="rounded-sm bg-ink/85 px-2 py-1 font-mono text-xs tracking-wider text-paper">{String(index + 1).padStart(2, '0')}</span>
          </div>
          <div className="mt-12 flex items-end justify-between gap-3">
            <div className="min-w-0"><h3 className="font-display text-[clamp(2.1rem,4vw,3rem)] leading-none font-bold uppercase [overflow-wrap:anywhere]">{map.title}</h3><p className="mt-2 text-sm leading-5 text-[#d4e0df]">{map.description}</p></div>
            <span className="flex size-11 shrink-0 items-center justify-center rounded-sm border border-[#65877f] bg-ink/70 text-mint transition-colors group-hover:bg-mint group-hover:text-ink"><Icon name="arrow" /></span>
          </div>
        </a>)}
      </div>
    </section>

    <section className="border-t border-line bg-[#0e1619]">
      <div className={`${container} py-10 sm:py-12`}>
        <Kicker>Central de informações</Kicker>
        <h2 className="mt-1 font-display text-5xl leading-none font-bold uppercase">Acesso rápido</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-3">
          {([
            ['swords', 'Estratégias de bosses', 'Confira as formações, requisitos e engramas de cada encontro.', '#bosses'],
            ['server', 'Configurações do servidor', 'Consulte as taxas, regras e ajustes do Ark Montanha.', '#guia/servidor'],
            ['box', 'Mods ativos', 'Veja os mods instalados e o que cada um faz.', '#guia/mods'],
          ] as const).map(([icon, title, description, href]) => <a key={title} href={href} className="group flex items-start gap-4 rounded-sm border border-line bg-panel p-5 hover:border-mint">
            <span className="grid size-10 shrink-0 place-items-center rounded-sm bg-mint/10 text-mint"><Icon name={icon} /></span>
            <span className="flex-1"><span className="block font-display text-2xl leading-none font-semibold">{title}</span><span className="mt-2 block text-sm leading-5 text-fog">{description}</span></span>
            <Icon name="arrow" className="mt-1 size-4 shrink-0 text-mint" />
          </a>)}
        </div>
      </div>
    </section>
  </>
}

function SectionContent({ content, title }: { content: string; title: string }) {
  const lines = content.split('\n')
  if (lines[0].startsWith('- ')) return <ul className="list-disc space-y-2 pl-5 text-fog">{lines.map(line => <li key={line}>{line.slice(2)}</li>)}</ul>
  if (!lines[0].includes('|')) return <p className="text-fog">{content}</p>
  const [head, ...rows] = lines.map(line => line.split('|'))
  return <div tabIndex={0} role="region" aria-label={title} className="overflow-x-auto rounded-sm border border-line focus-visible:outline-2 focus-visible:outline-mint">
    <table className="w-full text-left text-sm">
      <thead className="bg-[#16262a] text-mint"><tr>{head.map(cell => <th className="px-4 py-3 font-semibold" key={cell} scope="col">{cell}</th>)}</tr></thead>
      <tbody>{rows.map(row => <tr className="border-t border-line bg-panel" key={row[0]}>{row.map((cell, i) => <td className={`px-4 py-3 align-top [overflow-wrap:anywhere] ${i === 0 ? 'font-semibold text-paper' : 'text-fog'}`} key={i}>{cell}</td>)}</tr>)}</tbody>
    </table>
  </div>
}

function GuideLink({ id }: { id: string }) {
  const guide = guides[id]
  return <a href={`#guia/${id}`} className="flex min-h-14 items-center justify-between gap-3 rounded-sm border border-line bg-panel px-4 py-3 hover:border-mint">
    <span><span className="block font-semibold">{guide.title}</span><span className="text-sm text-fog">{guide.category}</span></span>
    <Icon name="arrow" className="size-4 shrink-0 text-mint" />
  </a>
}

function Pages({ page }: { page: string }) {
  const guide = page.startsWith('guia/') && Object.prototype.hasOwnProperty.call(guides, page.slice(5)) ? guides[page.slice(5)] : undefined
  const map = guide?.map
  const title = guide?.title ?? (page === 'bosses' ? 'Estratégias de bosses' : 'Página não encontrada')
  const back = guide?.category.startsWith('Bosses') ? '#bosses' : map ? '#mapas' : '#inicio'
  return <>
    <section className="relative isolate overflow-hidden border-b border-line bg-panel">
      {map && <><Art key={page} image={map.image} className="absolute inset-0 -z-20 size-full object-cover" /><div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,#0b1114fa,#0b11148a)]" /></>}
      <div className={`${container} pt-6 pb-10`}>
        <a className="mb-4 inline-flex min-h-11 items-center gap-2 text-sm text-fog hover:text-mint" href={back}><Icon name="back" className="size-4" />Voltar</a>
        <Kicker>{guide?.category ?? 'Base de conhecimento'}</Kicker>
        <h1 className="mt-2 font-display text-[clamp(3rem,7vw,6rem)] leading-[.9] font-extrabold uppercase">{title}</h1>
      </div>
    </section>
    <div className={`${container} min-h-[40vh] space-y-8 py-9`}>
      {guide ? <>
        {guide.sections.map(([heading, content]) => <section key={heading}><h2 className="mb-3 font-display text-3xl leading-none font-bold uppercase">{heading}</h2><SectionContent content={content} title={heading} /></section>)}
        {map?.related?.map(id => <GuideLink key={id} id={id} />)}
        {guide.path && <a href={source + guide.path.replace(/\.html$/, '.md')} className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-mint hover:underline">Consultar página original <Icon name="external" className="size-4" /></a>}
      </> : page === 'bosses' ? <>
        <p className="text-fog">Prepare sua equipe com os guias de Astraeos e The Island.</p>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{bossGuides.map(([id]) => <GuideLink key={id} id={id} />)}</div>
      </> : <a href="#inicio" className={primary}>Ir para o início</a>}
    </div>
  </>
}

const currentPage = () => window.location.hash.slice(1) || 'inicio'
const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()

type RagEntry = { title: string; text: string; source?: string; normalized: string }
type RagIndex = { entries: Array<{ title: string; text: string; source?: string }> }

const ragStopWords = new Set(['qual', 'quais', 'tem', 'têm', 'no', 'na', 'nos', 'nas', 'do', 'da', 'dos', 'das', 'de', 'para', 'como', 'onde', 'quando', 'por', 'que', 'uma', 'uns', 'umas', 'com', 'sem', 'the', 'and'])
const ragMapTerms = new Set(['astraeos', 'scorched', 'earth', 'island', 'lost', 'colony', 'colonia', 'perdida', 'mapa', 'mapas'])
const ragGenericTerms = new Set(['criatura', 'criaturas', 'creature', 'creatures', 'exclusivo', 'exclusivos', 'exclusiva', 'exclusivas', 'unique', 'dino', 'dinos', 'dados', 'confirmado', 'confirmada'])
const ragDifficultyTerms = new Set(['alpha', 'beta', 'gamma'])
const ragEntityTerms = new Set(['hydra', 'dragao', 'dragon', 'broodmother', 'megapithecus', 'cavetek', 'caverna tek', 'tek cave', 'overseer', 'doedicurus', 'therizino', 'morellatops', 'petroleo', 'oil', 'metal', 'obsidiana', 'cristal', 'enxofre', 'engramas', 'engrama'])
const ragSubjectTerms = new Set(['hydra', 'dragao', 'dragon', 'broodmother', 'megapithecus', 'cavetek', 'caverna tek', 'tek cave', 'overseer', 'doedicurus', 'therizino', 'morellatops'])
const ragAliases: Record<string, string[]> = {
  cavetek: ['cavetek', 'caverna tek', 'tek cave'],
  caverna: ['caverna', 'cavetek'],
  overseer: ['overseer', 'caverna tek'],
  dragao: ['dragao', 'dragon'],
  dragon: ['dragon', 'dragao'],
  petroleo: ['petroleo', 'oil'],
  oil: ['oil', 'petroleo'],
  areia: ['areia', 'sand', 'sandpile', 'arenito'],
  metal: ['metal'],
  hydra: ['hydra'],
  broodmother: ['broodmother'],
  megapithecus: ['megapithecus'],
  doedicurus: ['doedicurus'],
}

function isConfirmedEntry(entry: { title: string; text: string }) {
  const text = entry.text.trim()
  if (!text || text.startsWith('#REDIRECT')) return false
  if (entry.title === 'Sem título' || entry.title === 'Regras de ouro') return false
  return /(^|\n)\s*-?\s*jogo:\s*ASA\b/i.test(text) && /(^|\n)\s*-\s*mapa:/i.test(text)
}

function expandTerms(terms: string[]) {
  return [...new Set(terms.flatMap(term => ragAliases[term] ?? [term]))]
}

function queryTerms(query: string) {
  return expandTerms(normalize(query).split(/[^a-z0-9]+/).filter(term => term.length > 2 && !ragStopWords.has(term)))
}

function distinctiveTerms(terms: string[]) {
  return terms.filter(term => !ragMapTerms.has(term) && !ragGenericTerms.has(term))
}

function coreTerms(terms: string[]) {
  const distinctive = distinctiveTerms(terms)
  const specific = distinctive.filter(term => !ragDifficultyTerms.has(term))
  return specific.length ? specific : distinctive
}

function factLines(text: string) {
  return text.split(/\r?\n/).map(line => line.trim()).filter(line => line.startsWith('- '))
}

function isMetaFact(line: string) {
  return /^-\s*(fonte|verificado_em|jogo):/i.test(line)
}

function lineMatches(line: string, terms: string[]) {
  const normalizedLine = normalize(line)
  return terms.some(term => normalizedLine.includes(term))
}

function mentionedMaps(query: string) {
  const normalizedQuery = normalize(query)
  const maps: string[] = []
  if (normalizedQuery.includes('astraeos')) maps.push('astraeos')
  if (normalizedQuery.includes('scorched')) maps.push('scorched')
  if (normalizedQuery.includes('lost colony') || normalizedQuery.includes('colonia perdida')) maps.push('lost colony')
  if (normalizedQuery.includes('the island') || /(^|[^a-z])island([^a-z]|$)/.test(normalizedQuery)) maps.push('the island')
  return maps
}

function entryMatchesMaps(entry: RagEntry, maps: string[]) {
  if (!maps.length) return true
  return maps.some(map => entry.normalized.includes(map))
}

function retrieveConfirmed(query: string, entries: RagEntry[]) {
  const terms = queryTerms(query)
  const distinctive = distinctiveTerms(terms)
  const core = coreTerms(terms)
  const phrase = normalize(query).trim()
  const maps = mentionedMaps(query)
  const confirmed = entries.filter(entry => isConfirmedEntry(entry) && entryMatchesMaps(entry, maps))
  const hasLostColony = maps.includes('lost colony')
  if (hasLostColony && !confirmed.some(entry => entry.normalized.includes('lost colony'))) return []
  return confirmed
    .map(entry => {
      const text = entry.normalized
      const matchedTerms = terms.filter(term => text.includes(term))
      const distinctiveHits = distinctive.filter(term => text.includes(term))
      const coreHits = core.filter(term => text.includes(term))
      const titleHits = terms.filter(term => normalize(entry.title).includes(term)).length
      const phraseScore = phrase.length > 2 && text.includes(phrase) ? 6 : 0
      const confirmedBoost = 8
      const sufficient = core.length >= 2 ? coreHits.length >= 2 : core.length ? coreHits.length > 0 : matchedTerms.length > 0
      const score = sufficient ? matchedTerms.length * 2 + distinctiveHits.length * 4 + coreHits.length * 4 + titleHits * 3 + phraseScore + confirmedBoost : 0
      return { ...entry, score }
    })
    .filter(entry => entry.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
}

function relevantFacts(query: string, entry: RagEntry) {
  const terms = queryTerms(query)
  const entities = terms.filter(term => ragEntityTerms.has(term))
  const subjects = terms.filter(term => ragSubjectTerms.has(term))
  const distinctive = subjects.length ? subjects : entities.length ? entities : coreTerms(terms)
  const facts = factLines(entry.text).filter(line => !isMetaFact(line))
  const mapFact = facts.find(line => /^-\s*mapa:/i.test(line))
  const contentFacts = facts.filter(line => !/^-\s*mapa:/i.test(line))
  if (!distinctive.length) return [mapFact, ...contentFacts].filter((line): line is string => Boolean(line)).slice(0, 12)
  const matchedIndexes = contentFacts.flatMap((line, index) => lineMatches(line, distinctive) ? [index] : [])
  if (!matchedIndexes.length) return mapFact ? [mapFact] : []
  const selected = contentFacts.filter((_, index) => {
    if (matchedIndexes.includes(index)) return true
    const previous = [...matchedIndexes].reverse().find(match => match < index)
    const next = matchedIndexes.find(match => match > index)
    return previous != null && next != null && next - previous <= 2
  })
  return [mapFact, ...selected].filter((line): line is string => Boolean(line)).slice(0, 12)
}

function isJourneyQuestion(query: string) {
  return /(progresso|jornada|squad|equipe|derrotado|derrotada|derrota|feito|feita|concluido|concluida|completado|completada)/.test(normalize(query))
}

function AnswerSection({ title, facts }: { title: string; facts: string[] }) {
  const map = facts.find(fact => /^mapa:/i.test(fact))?.replace(/^mapa:\s*/i, '')
  const unique = facts.find(fact => /^(criaturas únicas|unique creatures):/i.test(fact))?.replace(/^[^:]+:\s*/, '')
  const newCreatures = facts.find(fact => /^(novas criaturas|new creatures):/i.test(fact))?.replace(/^[^:]+:\s*/, '')
  const rest = facts.filter(fact => !/^(mapa|criaturas únicas|unique creatures|novas criaturas|new creatures):/i.test(fact))
  const chips = (value?: string) => value?.split(',').map(item => item.trim()).filter(Boolean) ?? []
  return <section className="space-y-3">
    <h4 className="font-display text-2xl font-bold uppercase text-paper">{title}</h4>
    {map && <p className="inline-flex rounded-sm border border-mint/40 bg-mint/10 px-2.5 py-1 text-xs font-semibold tracking-wider text-mint uppercase">Mapa: {map}</p>}
    {unique && <section><h5 className="mb-2 text-xs font-semibold tracking-wider text-mint uppercase">Criaturas únicas</h5><div className="flex flex-wrap gap-2">{chips(unique).map(name => <span key={name} className="rounded-sm border border-line bg-ink px-2.5 py-1 text-sm text-paper">{name}</span>)}</div></section>}
    {newCreatures && <section><h5 className="mb-2 text-xs font-semibold tracking-wider text-mint uppercase">Novas criaturas</h5><div className="flex flex-wrap gap-2">{chips(newCreatures).map(name => <span key={name} className="rounded-sm border border-line bg-ink px-2.5 py-1 text-sm text-paper">{name}</span>)}</div></section>}
    {rest.length > 0 && <ul className="space-y-2">{rest.map(fact => <li key={fact} className="border-l-2 border-mint/40 pl-3 text-sm leading-6 text-fog">{fact}</li>)}</ul>}
  </section>
}

function AnswerView({ text }: { text: string }) {
  const sections = text.split(/\n(?=##\s)/).map(block => block.trim()).filter(Boolean).map(block => {
    const lines = block.split(/\r?\n/).map(line => line.trim()).filter(Boolean)
    const title = lines[0]?.replace(/^##\s*/, '') ?? 'Fato confirmado'
    const facts = lines.filter(line => line.startsWith('- ')).map(line => line.replace(/^-\s*/, ''))
    return { title, facts }
  })
  return <div className="space-y-5">{sections.map(section => <AnswerSection key={section.title} title={section.title} facts={section.facts} />)}</div>
}

function buildConfirmedAnswer(query: string, entries: RagEntry[]) {
  return entries.map(entry => {
    const facts = relevantFacts(query, entry)
    return facts.length ? `## ${entry.title}\n${facts.join('\n')}` : ''
  }).filter(Boolean).join('\n\n')
}

export default function App() {
  const [page, setPage] = useState(currentPage)
  const [menu, setMenu] = useState(false)
  const [progressOpen, setProgressOpen] = useState(false)
  const [query, setQuery] = useState('')
  const [ragQuery, setRagQuery] = useState('')
  const [ragSearchQuery, setRagSearchQuery] = useState('')
  const [ragEntries, setRagEntries] = useState<RagEntry[]>([])
  const [ragError, setRagError] = useState(false)
  const search = useRef<HTMLDialogElement>(null)
  const ragSearch = useRef<HTMLDialogElement>(null)
  const progressMenu = useRef<HTMLDivElement>(null)
  const main = useRef<HTMLElement>(null)
  const previousPage = useRef<string | null>(null)
  const home = page === 'inicio' || page === 'mapas'
  const progressActive = page === 'mapas' || page === 'bosses' || maps.some(map => page === `guia/${map.id}`) || bossGuides.some(([id]) => page === `guia/${id}`)

  useEffect(() => {
    const navigate = () => { setPage(currentPage()); setMenu(false); setProgressOpen(false) }
    window.addEventListener('hashchange', navigate)
    return () => window.removeEventListener('hashchange', navigate)
  }, [])

  useEffect(() => {
    if (!progressOpen) return
    const close = (event: MouseEvent) => { if (!progressMenu.current?.contains(event.target as Node)) setProgressOpen(false) }
    const onKey = (event: KeyboardEvent) => { if (event.key === 'Escape') setProgressOpen(false) }
    document.addEventListener('mousedown', close)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', close)
      document.removeEventListener('keydown', onKey)
    }
  }, [progressOpen])

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}rag-index.json`)
      .then(response => response.ok ? response.json() : Promise.reject())
      .then((index: RagIndex) => setRagEntries(index.entries.filter(isConfirmedEntry).map(entry => ({
        title: entry.title,
        text: entry.text,
        source: entry.source ?? entry.text.match(/^\s*-\s*fonte:\s*(https?:\/\/.+)$/m)?.[1],
        normalized: normalize(`${entry.title} ${entry.text}`),
      }))))
      .catch(() => setRagError(true))
  }, [])

  useEffect(() => {
    const timer = window.setTimeout(() => setRagSearchQuery(ragQuery), 180)
    return () => window.clearTimeout(timer)
  }, [ragQuery])

  useEffect(() => {
    document.title = `${page.startsWith('guia/') ? `${guides[page.slice(5)]?.title ?? 'Guia'} — ` : page === 'bosses' ? 'Bosses — ' : page === 'mapa-recursos' ? 'Mapa de recursos — ' : ''}ARK ASA DB`
    if (previousPage.current && previousPage.current !== page) main.current?.focus({ preventScroll: true })
    previousPage.current = page
    if (page === 'mapas') document.getElementById('mapas')?.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [page])

  const matches = Object.entries(guides).filter(([, guide]) => normalize(`${guide.title} ${guide.category} ${guide.map?.tag ?? ''} ${guide.map?.description ?? ''} ${guide.sections.flat().join(' ')}`).includes(normalize(query.trim())))
  const ragJourneyQuestion = ragSearchQuery.trim() ? isJourneyQuestion(ragSearchQuery) : false
  const ragMatches = ragSearchQuery.trim() && !ragJourneyQuestion ? retrieveConfirmed(ragSearchQuery, ragEntries) : []
  const ragAnswer = ragMatches.length ? buildConfirmedAnswer(ragSearchQuery, ragMatches) : ''
  const ragSource = ragMatches[0]?.source ?? ragMatches[0]?.text.match(/^\s*-\s*fonte:\s*(https?:\/\/.+)$/m)?.[1]

  const openSearch = () => { setQuery(''); search.current?.showModal() }
  const openRagSearch = () => { setRagQuery(''); setRagSearchQuery(''); ragSearch.current?.showModal() }

  return <>
    <header className="sticky top-0 z-20 border-b border-line bg-[#0c1316]">
      <div className={`${container} flex min-h-[72px] items-center justify-between gap-3`}>
        <Brand />
        <nav aria-label="Navegação principal" className={`${menu ? 'flex' : 'hidden'} absolute inset-x-0 top-full flex-col border-b border-line bg-[#0c1316] px-5 pb-3 md:static md:flex md:flex-row md:items-stretch md:gap-6 md:border-0 md:bg-transparent md:p-0 lg:gap-8`}>
          <a aria-current={page === 'inicio' ? 'page' : undefined} href="#inicio" onClick={() => { setMenu(false); setProgressOpen(false) }} className={`flex min-h-11 items-center border-b-2 text-sm font-semibold md:min-h-[71px] ${page === 'inicio' ? 'border-mint text-mint' : 'border-transparent text-fog hover:text-paper'}`}>Início</a>
          <div ref={progressMenu} className="relative flex flex-col md:justify-center">
            <button type="button" aria-expanded={progressOpen} aria-haspopup="menu" aria-controls="progresso-menu" onClick={() => setProgressOpen(open => !open)} className={`flex min-h-11 cursor-pointer items-center gap-1.5 border-b-2 text-sm font-semibold md:min-h-[71px] ${progressActive || progressOpen ? 'border-mint text-mint' : 'border-transparent text-fog hover:text-paper'}`}>
              Nosso Progresso
              <Icon name="chevron" className={`size-4 transition-transform ${progressOpen ? 'rotate-180' : ''}`} />
            </button>
            {progressOpen && <div id="progresso-menu" role="menu" aria-label="Nosso Progresso" className="mb-1 flex flex-col border-l border-line pl-3 md:absolute md:top-full md:left-0 md:z-30 md:mb-0 md:min-w-[168px] md:border md:border-line md:bg-[#0c1316] md:py-1 md:pl-0 md:shadow-lg">
              {progressNav.map(([label, href]) => {
                const active = page === href.slice(1) || (label === 'Mapas' && maps.some(map => page === `guia/${map.id}`)) || (label === 'Boss' && bossGuides.some(([id]) => page === `guia/${id}`))
                return <a key={label} role="menuitem" aria-current={active ? 'page' : undefined} href={href} onClick={() => { setMenu(false); setProgressOpen(false) }} className={`flex min-h-11 items-center px-0 text-sm font-semibold md:px-4 ${active ? 'text-mint' : 'text-fog hover:text-paper'}`}>{label}</a>
              })}
            </div>}
          </div>
          {nav.slice(1).map(([label, href]) => {
            const active = page === href.slice(1)
            return <a key={label} aria-current={active ? 'page' : undefined} href={href} onClick={() => { setMenu(false); setProgressOpen(false) }} className={`flex min-h-11 items-center border-b-2 text-sm font-semibold md:min-h-[71px] ${active ? 'border-mint text-mint' : 'border-transparent text-fog hover:text-paper'}`}>{label}</a>
          })}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" onClick={openRagSearch} className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-sm border border-mint/50 bg-panel px-2.5 text-sm font-semibold text-mint hover:border-mint hover:bg-mint/10" aria-label="Perguntar ao banco confirmado"><Icon name="database" className="size-4" /><span className="hidden lg:inline">Perguntar</span></button>
          <button type="button" onClick={openSearch} className="flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2 rounded-sm border border-line bg-panel px-2.5 text-sm font-semibold text-fog hover:border-mint hover:text-mint" aria-label="Buscar guias"><Icon name="search" className="size-4" /><span className="hidden lg:inline">Buscar</span></button>
          <button type="button" className="grid size-11 cursor-pointer place-items-center rounded-sm border border-line text-fog md:hidden" aria-label={menu ? 'Fechar menu' : 'Abrir menu'} aria-expanded={menu} onClick={() => { setMenu(!menu); setProgressOpen(false) }}><Icon name={menu ? 'close' : 'menu'} /></button>
        </div>
      </div>
    </header>
    <main ref={main} tabIndex={-1} className="outline-none">{page === 'mapa-recursos' ? <ResourceMapPage /> : home ? <Home /> : <Pages page={page} />}</main>
    <footer className="border-t border-line">
      <div className={`${container} flex flex-wrap items-center justify-between gap-x-6 gap-y-3 py-6`}>
        <Brand />
        <p className="text-sm text-fog">Base de conhecimento da comunidade Ark Montanha.</p>
        <a href="https://github.com/davirdnet/ark-asa-db" className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-mint hover:underline">Repositório no GitHub<Icon name="external" className="size-4" /></a>
      </div>
    </footer>
    <dialog ref={ragSearch} aria-labelledby="rag-title" className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-2xl overflow-y-auto rounded-sm border border-mint/50 bg-ink p-5 text-paper backdrop:bg-black/75 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3"><h2 id="rag-title" className="font-display text-3xl font-bold uppercase">Perguntar ao banco confirmado</h2><button className="grid size-11 cursor-pointer place-items-center rounded-sm border border-line hover:text-mint" type="button" onClick={() => ragSearch.current?.close()} aria-label="Fechar pergunta"><Icon name="close" /></button></div>
      <p className="mb-4 text-sm text-fog">Busca local e gratuita. Responde somente com fatos confirmados deste RAG; sem API externa.</p>
      <label className="flex min-h-12 items-center gap-3 rounded-sm border border-[#52726b] bg-panel px-3 focus-within:border-mint">
        <Icon name="database" className="size-5 shrink-0 text-mint" />
        <input autoFocus type="search" aria-label="Pergunta ao banco confirmado" className="h-12 min-w-0 flex-1 text-base text-paper placeholder:text-fog focus:outline-none" placeholder="Ex.: Hydra Beta, Cavetek Alpha, petróleo Astraeos..." value={ragQuery} onChange={e => setRagQuery(e.target.value)} />
      </label>
      {ragError && <p className="mt-4 text-sm text-[#ffc595]">Não foi possível carregar o índice confirmado.</p>}
      {!ragError && ragJourneyQuestion && <p className="mt-4 text-[#ffc595]">Essa pergunta é sobre progresso da squad. O campo Perguntar consulta apenas dados do jogo ASA.</p>}
      {!ragError && !ragJourneyQuestion && ragSearchQuery.trim() && !ragMatches.length && <p className="mt-4 text-fog">Não tenho dado ASA confirmado para essa pergunta.</p>}
      {ragAnswer && <section className="relative mt-5 min-h-48 rounded-sm border border-line bg-panel p-4 pb-10"><h3 className="font-display text-2xl font-bold uppercase text-mint">Resposta confirmada</h3><div className="mt-3"><AnswerView text={ragAnswer} /></div>{ragSource ? <a href={ragSource} target="_blank" rel="noreferrer" className="absolute bottom-3 left-4 max-w-[calc(100%-2rem)] break-all text-[10px] leading-4 text-fog hover:text-mint">Fonte: {ragSource}</a> : <p className="absolute bottom-3 left-4 text-[10px] leading-4 text-fog">Fonte: RAG confirmado · ASA</p>}</section>}
      {ragMatches.length > 0 && <section className="mt-5"><h3 className="mb-3 font-display text-2xl font-bold uppercase">Contexto recuperado</h3><div className="space-y-3">{ragMatches.map(match => <article key={match.title} className="rounded-sm border border-line bg-panel p-4"><h4 className="font-semibold text-mint">{match.title}</h4><ul className="mt-2 space-y-1.5">{relevantFacts(ragSearchQuery, match).map(fact => <li key={fact} className="text-sm leading-5 text-fog">{fact.replace(/^-\s*/, '')}</li>)}</ul></article>)}</div></section>}
    </dialog>
    <dialog ref={search} aria-labelledby="search-title" className="fixed inset-0 m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-sm border border-line bg-ink p-5 text-paper backdrop:bg-black/75 sm:p-6">
      <div className="mb-4 flex items-center justify-between gap-3"><h2 id="search-title" className="font-display text-3xl font-bold uppercase">Buscar guias</h2><button className="grid size-11 cursor-pointer place-items-center rounded-sm border border-line hover:text-mint" type="button" onClick={() => search.current?.close()} aria-label="Fechar busca"><Icon name="close" /></button></div>
      <label className="flex min-h-12 items-center gap-3 rounded-sm border border-[#52726b] bg-panel px-3 focus-within:border-mint">
        <Icon name="search" className="size-5 shrink-0 text-mint" />
        <input autoFocus type="search" aria-label="Termo de busca" className="h-12 min-w-0 flex-1 text-base text-paper placeholder:text-fog focus:outline-none" placeholder="Mapa, criatura, recurso..." value={query} onChange={e => setQuery(e.target.value)} />
      </label>
      <p className="my-3 text-sm text-fog" role="status">{matches.length === 1 ? '1 guia encontrado' : `${matches.length} guias encontrados`}</p>
      <ul className="space-y-2">{matches.map(([id]) => <li key={id} onClick={() => search.current?.close()}><GuideLink id={id} /></li>)}</ul>
      {!matches.length && <p className="pb-2 text-fog">Tente outro termo, como “Astraeos” ou “petróleo”.</p>}
    </dialog>
  </>
}
