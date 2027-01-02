import { useEffect, useState } from 'react'
import { resourceMaps, type Language, type ResourceKind, type ResourcePoint } from './resource-map'

const container = 'mx-auto w-full max-w-[1328px] px-5 sm:px-8 lg:px-12'
const text = {
  pt: {
    title: 'Mapa de recursos', subtitle: 'Pontos confirmados sobre o mapa-base oficial. Ative ou desative cada tipo de informação.',
    map: 'Mapa', language: 'Idioma', filters: 'Filtros', selected: 'Ponto selecionado', coordinate: 'Coordenada', confidence: 'Confiança',
    missing: 'Sem coordenada exata confirmada', source: 'Mapa-base oficial', sourceFooter: 'Fonte do mapa-base',
    all: 'Todos', none: 'Nenhum', close: 'Fechar detalhe', confirmed: 'Confirmado', wiki: 'Wiki oficial ASA', test: 'Verificado em teste',
  },
  en: {
    title: 'Resource map', subtitle: 'Confirmed points over the official map base. Toggle each information type.',
    map: 'Map', language: 'Language', filters: 'Filters', selected: 'Selected point', coordinate: 'Coordinate', confidence: 'Confidence',
    missing: 'Exact coordinate not confirmed', source: 'Official map base', sourceFooter: 'Map base source',
    all: 'All', none: 'None', close: 'Close detail', confirmed: 'Confirmed', wiki: 'Official ASA wiki', test: 'Test verified',
  },
} as const

function confidenceLabel(confidence: ResourcePoint['confidence'], language: Language) {
  if (!confidence) return language === 'pt' ? 'Confirmado' : 'Confirmed'
  if (confidence === 'wiki_oficial_ASA') return language === 'pt' ? 'Wiki oficial ASA' : 'Official ASA wiki'
  if (confidence === 'verificado_em_teste') return language === 'pt' ? 'Verificado em teste' : 'Test verified'
  if (confidence === 'comunitario') return language === 'pt' ? 'Fonte comunitária' : 'Community source'
  return language === 'pt' ? 'Confirmado' : 'Confirmed'
}

export default function ResourceMapPage() {
  const [language, setLanguage] = useState<Language>('pt')
  const [mapId, setMapId] = useState<'astraeos' | 'scorched-earth'>('astraeos')
  const map = resourceMaps.find(item => item.id === mapId) ?? resourceMaps[0]
  const [activeFilters, setActiveFilters] = useState<Set<ResourceKind>>(new Set(map.filters.map(filter => filter.id)))
  const [selectedPoint, setSelectedPoint] = useState<ResourcePoint | null>(null)
  const t = text[language]

  useEffect(() => {
    setActiveFilters(new Set(map.filters.map(filter => filter.id)))
    setSelectedPoint(null)
  }, [mapId])

  const toggleFilter = (kind: ResourceKind) => {
    setActiveFilters(current => {
      const next = new Set(current)
      if (next.has(kind)) next.delete(kind)
      else next.add(kind)
      return next
    })
  }

  const visiblePoints = map.points.filter(point => activeFilters.has(point.kind))
  const missing = map.missingCoordinates.filter(item => activeFilters.has(item.kind))
  const mapTitle = map.title[language]

  return <main className="min-h-screen bg-ink text-paper">
    <section className="border-b border-line bg-[#0e1619]">
      <div className={`${container} py-10 sm:py-12`}>
        <p className="font-mono text-xs tracking-[.12em] text-mint uppercase">ARK ASA DB / {language === 'pt' ? 'RECURSOS' : 'RESOURCES'}</p>
        <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
          <div><h1 className="font-display text-[clamp(3rem,7vw,6rem)] leading-[.9] font-extrabold uppercase">{t.title}</h1><p className="mt-3 max-w-2xl text-sm leading-6 text-fog">{t.subtitle}</p></div>
          <div className="flex rounded-sm border border-line bg-panel p-1" aria-label={t.language}>{(['pt', 'en'] as const).map(code => <button key={code} type="button" onClick={() => setLanguage(code)} className={`min-h-10 px-3 text-xs font-semibold ${language === code ? 'bg-mint text-ink' : 'text-fog hover:text-paper'}`}>{code === 'pt' ? 'PT-BR' : 'EN'}</button>)}</div>
        </div>
      </div>
    </section>

    <div className={`${container} py-8`}>
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex rounded-sm border border-line bg-panel p-1" aria-label={t.map}>{resourceMaps.map(item => <button key={item.id} type="button" onClick={() => setMapId(item.id)} className={`min-h-11 px-4 text-sm font-semibold ${mapId === item.id ? 'bg-mint text-ink' : 'text-fog hover:text-paper'}`}>{item.title[language]}</button>)}</div>
        <div className="flex gap-2"><button type="button" onClick={() => setActiveFilters(new Set(map.filters.map(filter => filter.id)))} className="min-h-10 rounded-sm border border-line px-3 text-xs text-fog hover:border-mint hover:text-mint">{t.all}</button><button type="button" onClick={() => setActiveFilters(new Set())} className="min-h-10 rounded-sm border border-line px-3 text-xs text-fog hover:border-mint hover:text-mint">{t.none}</button></div>
      </div>

      <div className="grid gap-5 lg:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="rounded-sm border border-line bg-panel p-4">
          <h2 className="font-display text-2xl font-bold uppercase">{t.filters}</h2>
          <div className="mt-4 space-y-2">{map.filters.map(filter => <label key={filter.id} className="flex min-h-11 cursor-pointer items-center gap-3 rounded-sm border border-line px-3 hover:border-mint"><input type="checkbox" checked={activeFilters.has(filter.id)} onChange={() => toggleFilter(filter.id)} className="size-4 accent-[#72edc6]" /><span className="size-2.5 rounded-full" style={{ background: filter.color }} /><span className="text-sm text-paper">{filter.label[language]}</span></label>)}</div>
          {missing.length > 0 && <section className="mt-5 border-t border-line pt-4"><h3 className="text-xs font-semibold tracking-wider text-mint uppercase">{t.missing}</h3><div className="mt-3 space-y-3">{missing.map(item => <div key={item.label.pt}><p className="text-sm font-semibold text-paper">{item.label[language]}</p><p className="mt-1 text-xs leading-5 text-fog">{item.detail[language]}</p></div>)}</div></section>}
        </aside>

        <section className="min-w-0">
          <div className="relative isolate overflow-hidden rounded-sm border border-line bg-[#0b1114]">
            <div className="absolute inset-0 -z-10 bg-[linear-gradient(rgba(114,237,198,.08)_1px,transparent_1px),linear-gradient(90deg,rgba(114,237,198,.08)_1px,transparent_1px)] bg-[size:10%_10%]" />
            <img src={`${import.meta.env.BASE_URL}${map.image}`} alt={`${mapTitle} - ${t.source}`} className="block aspect-square size-full object-contain" />
            {visiblePoints.map((point, index) => {
              const filter = map.filters.find(item => item.id === point.kind)
              const color = filter?.color ?? '#72edc6'
              return <button key={`${point.kind}-${point.lat}-${point.lon}-${index}`} type="button" onClick={() => setSelectedPoint(point)} aria-label={`${point.label[language]} ${point.lat}/${point.lon}`} className="absolute grid size-7 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-ink shadow-[0_0_0_2px_rgba(114,237,198,.35)] hover:z-10 hover:scale-125" style={{ left: `${point.lon}%`, top: `${point.lat}%`, background: color }}><span className="size-1.5 rounded-full bg-ink" /></button>
            })}
          </div>
          {selectedPoint && <div className="mt-4 rounded-sm border border-mint/40 bg-panel p-4"><div className="flex items-start justify-between gap-3"><div><p className="text-xs tracking-wider text-mint uppercase">{t.selected}</p><h2 className="mt-1 font-display text-2xl font-bold uppercase">{selectedPoint.label[language]}</h2></div><button type="button" onClick={() => setSelectedPoint(null)} className="min-h-10 rounded-sm border border-line px-3 text-xs text-fog hover:border-mint hover:text-mint">{t.close}</button></div><div className="mt-3 grid gap-2 text-sm sm:grid-cols-3"><p className="text-fog"><span className="text-paper">{t.coordinate}:</span> {selectedPoint.lat}/{selectedPoint.lon}</p><p className="text-fog"><span className="text-paper">{t.confidence}:</span> {confidenceLabel(selectedPoint.confidence, language)}</p>{selectedPoint.detail && <p className="text-fog"><span className="text-paper">{language === 'pt' ? 'Detalhe' : 'Detail'}:</span> {selectedPoint.detail[language]}</p>}</div></div>}
        </section>
      </div>
    </div>

    <footer className="border-t border-line bg-[#0e1619]">
      <div className={`${container} flex flex-wrap items-center justify-between gap-3 py-5 text-xs text-fog`}><span>{t.sourceFooter}: <a href={map.source} target="_blank" rel="noreferrer" className="hover:text-mint">{map.sourceLabel}</a></span><span>CC BY-NC-SA 4.0 · {language === 'pt' ? 'Conteúdo adaptado' : 'Adapted content'}</span></div>
    </footer>
  </main>
}
