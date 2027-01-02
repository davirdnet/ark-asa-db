export type Language = 'pt' | 'en'
export type ResourceKind = string
export type Bilingual = { pt: string; en: string }
export type MapBounds = { t: number; r: number; b: number; l: number }
export type Confidence = 'verificado_em_teste' | 'wiki_oficial_ASA' | 'confirmado' | 'comunitario'

export type ResourcePoint = {
  kind: ResourceKind
  label: Bilingual
  lat: number
  lon: number
  detail?: Bilingual
  confidence?: Confidence
}

export type ResourceMapData = {
  id: 'astraeos' | 'scorched-earth'
  title: Bilingual
  image: string
  source: string
  sourceLabel: string
  bounds: MapBounds
  filters: Array<{ id: ResourceKind; label: Bilingual; color: string }>
  points: ResourcePoint[]
  missingCoordinates: Array<{ kind: ResourceKind; label: Bilingual; detail: Bilingual }>
}

export type GpsListItem = string | number[] | {
  gps?: string
  lat?: number
  lon?: number
  label?: string | Bilingual
  detail?: string | Bilingual
  confidence?: Confidence
}

export const fullImageBounds: MapBounds = { t: 0, r: 100, b: 100, l: 0 }

export const resourceCatalog: Record<string, { label: Bilingual; color: string }> = {
  metal: { label: { pt: 'Metal', en: 'Metal' }, color: '#72edc6' },
  obsidian: { label: { pt: 'Obsidiana', en: 'Obsidian' }, color: '#a89cff' },
  crystal: { label: { pt: 'Cristal', en: 'Crystal' }, color: '#67d7ff' },
  sulfur: { label: { pt: 'Enxofre', en: 'Sulfur' }, color: '#ffd166' },
  oil: { label: { pt: 'Petróleo', en: 'Oil' }, color: '#ff8c69' },
  'cactus-sap': { label: { pt: 'Seiva de cacto', en: 'Cactus sap' }, color: '#9be564' },
  'organic-polymer': { label: { pt: 'Polímero orgânico', en: 'Organic polymer' }, color: '#f3a6d8' },
  'black-pearl': { label: { pt: 'Pérola negra', en: 'Black pearl' }, color: '#20243a' },
  sand: { label: { pt: 'Areia', en: 'Sand' }, color: '#c4a574' },
  'silica-pearl': { label: { pt: 'Pérola de sílica', en: 'Silica pearl' }, color: '#b8f1ff' },
  salt: { label: { pt: 'Sal', en: 'Salt' }, color: '#e8e0d0' },
  silk: { label: { pt: 'Seda', en: 'Silk' }, color: '#edd9a3' },
  water: { label: { pt: 'Veia de água', en: 'Water vein' }, color: '#3d8fd1' },
  obelisk: { label: { pt: 'Obeliscos', en: 'Obelisks' }, color: '#eef4f2' },
  combined: { label: { pt: 'Recursos combinados', en: 'Combined resources' }, color: '#72edc6' },
  region: { label: { pt: 'Regiões / locais', en: 'Regions / locations' }, color: '#f0a6ff' },
  teleport: { label: { pt: 'Teleporte / spawn', en: 'Teleport / spawn' }, color: '#55e6c1' },
  cave: { label: { pt: 'Cavernas', en: 'Caves' }, color: '#c8d6d5' },
}

export function gpsToPercent(lat: number, lon: number, bounds: MapBounds) {
  return {
    left: ((lon - bounds.l) / (bounds.r - bounds.l)) * 100,
    top: ((lat - bounds.t) / (bounds.b - bounds.t)) * 100,
  }
}

export function percentToGps(left: number, top: number, bounds: MapBounds) {
  return {
    lon: bounds.l + (left / 100) * (bounds.r - bounds.l),
    lat: bounds.t + (top / 100) * (bounds.b - bounds.t),
  }
}

export function kindMeta(kind: ResourceKind) {
  return resourceCatalog[kind] ?? { label: { pt: kind, en: kind }, color: '#72edc6' }
}

const coordPair = /(-?\d+(?:\.\d+)?)\s*[/,]\s*(-?\d+(?:\.\d+)?)/
const latLonPair = /(?:lat(?:itude)?[:\s]+)(-?\d+(?:\.\d+)?)[,\s]+(?:lon(?:gitude)?[:\s]+)(-?\d+(?:\.\d+)?)/i

function bilingual(value?: string | Bilingual): Bilingual | undefined {
  if (!value) return
  if (typeof value !== 'string') return value
  const [ptText, enText] = value.split('|').map(part => part.trim())
  return { pt: ptText, en: enText || ptText }
}

function splitFragments(line: string) {
  return line.split(/\s*;\s*|\s+·\s+(?=-?\d)/).map(part => part.trim()).filter(Boolean)
}

function parseFragment(raw: string) {
  const match = raw.match(latLonPair) ?? raw.match(coordPair)
  if (!match || match.index == null) return
  const lat = Number(match[1])
  const lon = Number(match[2])
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return
  const before = raw.slice(0, match.index).trim()
  const after = raw.slice(match.index + match[0].length).trim().replace(/^[·,–-]\s*/, '')
  return { lat, lon, label: bilingual(before), detail: bilingual(after) }
}

export function parseGpsList(input: string | GpsListItem[]) {
  const items = Array.isArray(input)
    ? input.flatMap(item => typeof item === 'string' ? splitFragments(item) : [item])
    : input.split(/\n+/).flatMap(line => splitFragments(line.trim())).filter(Boolean)

  return items.flatMap(item => {
    if (Array.isArray(item) && item.length >= 2) {
      const lat = Number(item[0])
      const lon = Number(item[1])
      if (!Number.isFinite(lat) || !Number.isFinite(lon)) return []
      return [{ lat, lon, detail: bilingual(typeof item[2] === 'string' ? item[2] : undefined) }]
    }
    if (item && typeof item === 'object' && !Array.isArray(item)) {
      const parsed = item.gps ? parseFragment(item.gps) : item.lat != null && item.lon != null
        ? { lat: item.lat, lon: item.lon, label: undefined, detail: undefined }
        : undefined
      if (!parsed) return []
      return [{
        lat: parsed.lat,
        lon: parsed.lon,
        label: bilingual(item.label) ?? parsed.label,
        detail: bilingual(item.detail) ?? parsed.detail,
        confidence: item.confidence,
      }]
    }
    if (typeof item === 'string') {
      const parsed = parseFragment(item)
      return parsed ? [parsed] : []
    }
    return []
  })
}

export function spots(kind: ResourceKind, list: string | GpsListItem[], options?: {
  label?: string | Bilingual
  detail?: string | Bilingual
  confidence?: Confidence
}): ResourcePoint[] {
  const kindLabel = bilingual(options?.label) ?? kindMeta(kind).label
  const defaultDetail = bilingual(options?.detail)
  const seen = new Set<string>()
  return parseGpsList(list).flatMap(spot => {
    const key = `${spot.lat.toFixed(4)},${spot.lon.toFixed(4)}`
    if (seen.has(key)) return []
    seen.add(key)
    return [{
      kind,
      label: spot.label ?? kindLabel,
      lat: spot.lat,
      lon: spot.lon,
      ...(spot.detail || defaultDetail ? { detail: spot.detail ?? defaultDetail } : {}),
      confidence: spot.confidence ?? options?.confidence ?? 'confirmado',
    }]
  })
}

function mapData(input: Omit<ResourceMapData, 'filters' | 'points'> & { layers: ResourcePoint[][] }): ResourceMapData {
  const points = input.layers.flat()
  const present = new Set([...points.map(point => point.kind), ...input.missingCoordinates.map(item => item.kind)])
  const extra = [...present].filter(kind => !(kind in resourceCatalog))
  const filters = [...Object.keys(resourceCatalog).filter(kind => present.has(kind)), ...extra].map(kind => ({
    id: kind,
    ...kindMeta(kind),
  }))
  return { ...input, filters, points }
}

export const resourceMaps: ResourceMapData[] = [
  mapData({
    id: 'astraeos', title: { pt: 'Astraeos', en: 'Astraeos' }, image: 'astraeos-map-asa.jpg',
    source: 'https://ark.wiki.gg/wiki/File:Astraeos_Map_ASA.jpg', sourceLabel: 'ARK Official Community Wiki / wiki.gg',
    bounds: { t: -2.68, r: 102.68, b: 102.68, l: -2.68 },
    layers: [
      spots('metal', `
        31.3/10.8
        40.4/16.6
        48/19 Faixa 47-49/19 | Range 47-49/19
        10.8/16.4 Phokintos / Starbloom Cavern
      `, { confidence: 'confirmado' }),
      spots('metal', `
        46/11.8 Korinthos · GamesOMG
        9.3/18.2 Phokintos underground · GamesOMG
        34.2/71.6 Lemnokis underground · GamesOMG
        93.2/18.2 Astraeos Sea underground · GamesOMG
        63.4/62.5 Therokis · GamesOMG
        4.4/74.1 Snow Forests · GamesOMG
        48.3/19 Central Ridge · GamesOMG
        66.5/7.8 Open sea underwater · GamesOMG
      `, { confidence: 'comunitario' }),
      spots('metal', `
        Metal rico | Rich metal 30/11.5 Nó denso · arquivos ASA | Dense node · ASA files
        Metal rico | Rich metal 24/23.9 Nó denso · arquivos ASA | Dense node · ASA files
        Metal rico | Rich metal 21.1/1.4 Nó denso · arquivos ASA | Dense node · ASA files
        84.3/24.4 Nó denso · arquivos ASA | Dense node · ASA files
      `, { confidence: 'wiki_oficial_ASA' }),
      spots('obsidian', `
        64.5/61.9 Therokis
        40.4/16.5
        30.9/10.7
        97.2/60.8 Pyranthos
      `, { confidence: 'confirmado' }),
      spots('obsidian', `
        94/89 Pyranthos · GamesOMG
        82.3/90.7 Pyranthos · GamesOMG
      `, { confidence: 'comunitario' }),
      spots('crystal', `
        32.5/72 Faixa 31-34/70-74 · Lemnokis | Range 31-34/70-74 · Lemnokis
        30.8/11.2
        52/22.4
        2.4/97.6 Icicle Caverns
      `, { confidence: 'confirmado' }),
      spots('crystal', `
        33.3/71.3 Lemnokis underground · GamesOMG
        2.1/98.6 Snow Forests underground · GamesOMG
        17/3 Phokintos · GamesOMG
        26.8/44.1 Land of the Giants · GamesOMG
        28.8/19.1 Mount Giant · GamesOMG
        76.7/7.5 Horizon Reef underground · GamesOMG
      `, { confidence: 'comunitario' }),
      spots('crystal', '17.5/27.2 Nó denso · arquivos ASA | Dense node · ASA files', { confidence: 'wiki_oficial_ASA' }),
      spots('sulfur', `
        100/67.5 Pyranthos
        99.9/64.6 Pyranthos
        98.4/64.8 Pyranthos
        98.5/66.9 Pyranthos
      `, { confidence: 'confirmado' }),
      spots('sulfur', `
        100/69.9 Pyranthos · GamesOMG
        97.8/65.6 Lowshore Delta · GamesOMG
        98.3/63.8 Sharptooth Trench · GamesOMG
      `, { confidence: 'comunitario' }),
      spots('oil', `
        92.554/94.429
        89.434/67.197
        97.492/44.809
        81.441/90.748
      `, { label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, detail: 'Oil Pump', confidence: 'confirmado' }),
      spots('oil', `
        8.7/2.7
        11.4/7.6
        16.2/8.8
        16.1/10
        15.2/19.1
        15.6/23.1
      `, { label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, detail: { pt: 'Guia comunitário japonês', en: 'Japanese community guide' }, confidence: 'comunitario' }),
      spots('oil', `
        97.5/50.3
        1.9/93.3
      `, { label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, detail: 'ARK Status / Wikily', confidence: 'comunitario' }),
      spots('cactus-sap', '84.3/91.7 Pyranthos', { confidence: 'wiki_oficial_ASA' }),
      spots('cactus-sap', `
        81/86.8 Pyranthos · nó denso | Pyranthos · dense node
        95.2/91.3 Pyranthos · nó denso | Pyranthos · dense node
      `, { confidence: 'wiki_oficial_ASA' }),
      spots('organic-polymer', '46/11.3 Hive Cave', { confidence: 'wiki_oficial_ASA' }),
      spots('organic-polymer', '0.9/0.7 Kairuku · lago na neve noroeste · guia comunitário japonês | Kairuku · northwest snow lake · Japanese community guide', { confidence: 'comunitario' }),
      spots('organic-polymer', '81.9/95.3 Nó denso · arquivos ASA | Dense node · ASA files', { confidence: 'wiki_oficial_ASA' }),
      spots('black-pearl', '65.2/57.7 Lado da lava em Therokis · guia comunitário japonês | Lava side in Therokis · Japanese community guide', { confidence: 'comunitario' }),
      spots('black-pearl', `
        31.5/71.1 Nó denso · arquivos ASA | Dense node · ASA files
        74.3/6 Nó denso · arquivos ASA | Dense node · ASA files
      `, { confidence: 'wiki_oficial_ASA' }),
      spots('sand', `
        80.8/88.9 Pyranthos · nó denso | Pyranthos · dense node
        89.3/76.3 Pyranthos · nó denso | Pyranthos · dense node
        97.9/76.5 Pyranthos · nó denso | Pyranthos · dense node
      `, { confidence: 'wiki_oficial_ASA' }),
      spots('silica-pearl', `
        49.1/28.9
        45.3/15
        43.8/88.1
      `, { confidence: 'wiki_oficial_ASA' }),
      spots('salt', `
        7.4/29.5
        85.7/4.9
        89.5/58.3 Pyranthos
      `, { confidence: 'wiki_oficial_ASA' }),
      spots('cave', [
        { gps: '30.1/9.8', label: { pt: 'Templo Esquecido', en: 'Forgotten Temple' }, detail: { pt: 'Entrada · Artefato do Caçador', en: 'Entrance · Artifact of the Hunter' } },
        { gps: '28.9/12.2', label: { pt: 'Artefato do Caçador', en: 'Artifact of the Hunter' }, detail: { pt: 'Dentro do Templo Esquecido', en: 'Inside Forgotten Temple' } },
        { gps: '24.5/23.9', label: { pt: 'Tumba Antiga', en: 'Old Tomb' }, detail: { pt: 'Entrada · Artefato do Esperto', en: 'Entrance · Artifact of the Clever' } },
        { gps: '26.4/25.7', label: { pt: 'Artefato do Esperto', en: 'Artifact of the Clever' }, detail: { pt: 'Dentro da Tumba Antiga', en: 'Inside Old Tomb' } },
        { gps: '37.4/22.5', label: { pt: 'Caverna do Imenso', en: 'Big Game Cave' }, detail: { pt: 'Entrada · Artefato do Imenso', en: 'Entrance · Artifact of the Massive' } },
        { gps: '36.6/21.4', label: { pt: 'Artefato do Imenso', en: 'Artifact of the Massive' }, detail: { pt: 'Dentro da Caverna do Imenso', en: 'Inside Big Game Cave' } },
        { gps: '67.3/62.8', label: { pt: 'Caverna da Matilha', en: 'Crowd Cave' }, detail: { pt: 'Entrada · Artefato da Matilha', en: 'Entrance · Artifact of the Pack' } },
        { gps: '61.4/61.3', label: { pt: 'Artefato da Matilha', en: 'Artifact of the Pack' }, detail: { pt: 'Dentro da Caverna da Matilha', en: 'Inside Crowd Cave' } },
        { gps: '21.8/43.3', label: { pt: 'Caverna do Devorador', en: 'Gluttonous Cave' }, detail: { pt: 'Entrada · Artefato do Devorador', en: 'Entrance · Artifact of the Devourer' } },
        { gps: '22.9/42.4', label: { pt: 'Artefato do Devorador', en: 'Artifact of the Devourer' }, detail: { pt: 'Dentro da Caverna do Devorador', en: 'Inside Gluttonous Cave' } },
        { gps: '48.6/49.9', label: { pt: 'Caverna da Fera', en: 'Beast Cave' }, detail: { pt: 'Entrada · Artefato da Fera · submarina', en: 'Entrance · Artifact of the Beast · underwater' } },
        { gps: '2.4/97.7', label: { pt: 'Caverna do Senhor dos Céus', en: 'Skylord Cave' }, detail: { pt: 'Entrada · Artefato do Senhor dos Céus', en: 'Entrance · Artifact of the Skylord' } },
        { gps: '1.9/98.4', label: { pt: 'Artefato do Senhor dos Céus', en: 'Artifact of the Skylord' }, detail: { pt: 'Dentro da caverna / Icicle Caverns', en: 'Inside the cave / Icicle Caverns' } },
        { gps: '30.6/85.7', label: { pt: 'Caverna do Imune', en: 'Immune Cave' }, detail: { pt: 'Entrada · Artefato do Imune', en: 'Entrance · Artifact of the Immune' } },
        { gps: '29.3/84', label: { pt: 'Artefato do Imune', en: 'Artifact of the Immune' }, detail: { pt: 'Dentro da Caverna do Imune', en: 'Inside Immune Cave' } },
        { gps: '80.9/72', label: { pt: 'Caverna da Astúcia', en: 'Cunning Cave' }, detail: { pt: 'Entrada · Artefato da Astúcia · submarina', en: 'Entrance · Artifact of the Cunning · underwater' } },
        { gps: '82.4/69.7', label: { pt: 'Artefato da Astúcia', en: 'Artifact of the Cunning' }, detail: { pt: 'Dentro da Caverna da Astúcia', en: 'Inside Cunning Cave' } },
        { gps: '91.1/74', label: { pt: 'Caverna do Forte', en: 'Strong Cave' }, detail: { pt: 'Entrada · Artefato do Forte · Hydra Beta', en: 'Entrance · Artifact of the Strong · Hydra Beta' } },
        { gps: '94/79.1', label: { pt: 'Caverna do Penhasco e do Guardião', en: 'Crag & Gatekeeper Cave' }, detail: { pt: 'Entrada · Artefatos do Penhasco e do Guardião', en: 'Entrance · Artifacts of the Crag and Gatekeeper' } },
        { gps: '91.5/75.2', label: { pt: 'Artefato do Penhasco', en: 'Artifact of the Crag' }, detail: { pt: 'Dentro da caverna do Penhasco / Guardião', en: 'Inside Crag & Gatekeeper Cave' } },
        { gps: '90.6/76.3', label: { pt: 'Artefato do Guardião', en: 'Artifact of the Gatekeeper' }, detail: { pt: 'Dentro da caverna do Penhasco / Guardião', en: 'Inside Crag & Gatekeeper Cave' } },
        { gps: '94.3/96', label: { pt: 'Caverna do Destruidor', en: 'Destroyer Cave' }, detail: { pt: 'Entrada · Artefato do Destruidor', en: 'Entrance · Artifact of the Destroyer' } },
        { gps: '93.8/92.8', label: { pt: 'Artefato do Destruidor', en: 'Artifact of the Destroyer' }, detail: { pt: 'Dentro da Caverna do Destruidor', en: 'Inside Destroyer Cave' } },
        { gps: '44.1/56', label: { pt: 'Artefato do Bruto', en: 'Artifact of the Brute' }, detail: { pt: 'Ponto do artefato · entrada da caverna não estava nesta lista', en: 'Artifact crate · cave entrance was not in this list' } },
        { gps: '46/11.3', label: 'Hive Cave', detail: { pt: 'Polímero orgânico · mel · abelha rainha', en: 'Organic polymer · honey · queen bee' } },
        { gps: '25/15.5', label: { pt: 'Caverna das Pérolas', en: 'Pearl Cave' }, detail: { pt: 'Entrada atrás da cachoeira · pérola de sílica', en: 'Entrance behind waterfall · silica pearls' } },
        { gps: '10.8/16.4', label: 'Starbloom Cavern', detail: { pt: 'Metal', en: 'Metal' }, confidence: 'confirmado' },
        { gps: '2.4/97.6', label: 'Icicle Caverns', detail: { pt: 'Cristal · mesma entrada do Senhor dos Céus', en: 'Crystal · same entrance as Skylord' }, confidence: 'confirmado' },
        { gps: '8.956/71.676', label: 'Snow Forests Cave' },
        { gps: '1.819/75.041', label: 'Tundra Lands Cave' },
        { gps: '1.326/89.784', label: 'Snow Forests Cave 2' },
        { gps: '4.695/98.817', label: 'Snow Forests Cave 3' },
        { gps: '9.816/99.16', label: 'Snow Forests Cave 4' },
        { gps: '12.171/73.659', label: { pt: 'Snow Forests Cave 5 / Tundra Lands Cave 2', en: 'Snow Forests Cave 5 / Tundra Lands Cave 2' }, detail: { pt: 'Entrada atrás da cachoeira', en: 'Entrance behind waterfall' } },
        { gps: '14.752/78.588', label: 'Lemnokis Giant Cavern' },
        { gps: '20.297/69.683', label: 'Lemnokis Cave' },
        { gps: '28.195/77.371', label: 'Lemnokis Cave 2' },
        { gps: '18.516/93.05', label: 'Lemnokis Cave 3' },
        { gps: '20.598/80.37', label: 'Bonfire Ridge Cave' },
        { gps: '19.942/84.2', label: 'Bonfire Ridge Ruins Cave' },
        { gps: '39.634/78.194', label: 'Maelstrom Cave' },
        { gps: '90.266/92.86', label: 'Sandspire Range Cave' },
        { gps: '84.986/80.506', label: 'Pyranthos Cavern' },
        { gps: '85.651/81.992', label: 'Suncrest Fields Cave' },
        { gps: '92.032/84.666', label: { pt: 'Suncrest Fields Cave 2 / Embercrest', en: 'Suncrest Fields Cave 2 / Embercrest' } },
        { gps: '90.26/81.601', label: 'Pyranthos Cave' },
        { gps: '92.622/81.782', label: 'Pyranthos Cave 2' },
        { gps: '85.48/58.885', label: 'Pyranthos Cavern 2' },
        { gps: '83.313/49.266', label: 'Pyranthos Cavern 3' },
        { gps: '78.992/70.908', label: { pt: 'Caverna submarina 2', en: 'Underwater Cave 2' } },
        { gps: '22.8/98.9', label: { pt: 'Aberration Upper Cave', en: 'Aberration Upper Cave' } },
        { gps: '6.6/15.5', label: { pt: 'Aberration Lower Cave', en: 'Aberration Lower Cave' } },
        { gps: '13.9/16.8', label: { pt: 'Aberration Middle Cave', en: 'Aberration Middle Cave' } },
      ], { confidence: 'wiki_oficial_ASA' }),
      spots('obelisk', [
        { gps: '35/15.9', label: { pt: 'Obelisco Verde', en: 'Green Obelisk' }, detail: 'Korinthos' },
        { gps: '8.6/91.6', label: { pt: 'Obelisco Azul', en: 'Blue Obelisk' }, detail: 'Lemnokis' },
        { gps: '88.3/57.8', label: { pt: 'Obelisco Vermelho', en: 'Red Obelisk' }, detail: 'Pyranthos' },
      ], { confidence: 'confirmado' }),
      spots('teleport', [
        { gps: '69/29', label: { pt: 'Korinthos Sudeste', en: 'Korinthos South East' } },
        { gps: '72/20', label: { pt: 'Korinthos Sudoeste', en: 'Korinthos South West' } },
        { gps: '33/3', label: { pt: 'Korinthos Oeste', en: 'Korinthos West' } },
        { gps: '24/7', label: { pt: 'Korinthos Noroeste', en: 'Korinthos North West' } },
        { gps: '43/34', label: { pt: 'Korinthos Leste', en: 'Korinthos East' } },
        { gps: '32/39', label: { pt: 'Phokintos Sul', en: 'Phokintos South' } },
        { gps: '30/45', label: { pt: 'Phokintos Leste', en: 'Phokintos East' } },
        { gps: '6/23', label: { pt: 'Phokintos Norte', en: 'Phokintos North' } },
        { gps: '17/3', label: { pt: 'Phokintos Sudoeste', en: 'Phokintos South West' } },
        { gps: '54/62', label: { pt: 'Therokis Norte', en: 'Therokis North' } },
        { gps: '59/70', label: { pt: 'Therokis Leste', en: 'Therokis East' } },
        { gps: '61/51', label: { pt: 'Therokis Oeste', en: 'Therokis West' } },
        { gps: '11/82', label: { pt: 'Lemnokis Leste', en: 'Lemnokis East' } },
        { gps: '26/71', label: { pt: 'Lemnokis Sudeste', en: 'Lemnokis South East' } },
        { gps: '32/91', label: { pt: 'Lemnokis Sul', en: 'Lemnokis South' } },
        { gps: '93/42', label: { pt: 'Pyranthos Oeste', en: 'Pyranthos West' } },
        { gps: '83/51', label: { pt: 'Pyranthos Noroeste', en: 'Pyranthos North West' } },
        { gps: '84/71', label: { pt: 'Pyranthos Norte', en: 'Pyranthos North' } },
        { gps: '79/90', label: { pt: 'Pyranthos Nordeste', en: 'Pyranthos North East' } },
      ], { detail: { pt: 'Spawn nativo · segurar R', en: 'Native spawn · hold R' }, confidence: 'comunitario' }),
    ],
    missingCoordinates: [
      { kind: 'sand', label: { pt: 'Areia · Sandpile', en: 'Sand · Sandpile' }, detail: { pt: 'Korinthos, The Coral Shallows, Whitewave Isle, Horizon Reef. Coordenada exata do Sandpile não confirmada; nós densos de areia em Pyranthos estão no mapa.', en: 'Korinthos, The Coral Shallows, Whitewave Isle, Horizon Reef. Exact Sandpile coordinate not confirmed; dense sand nodes on Pyranthos are on the map.' } },
      { kind: 'organic-polymer', label: { pt: 'Polímero orgânico', en: 'Organic polymer' }, detail: { pt: 'Kairuku e Achatina confirmados; coordenada exata de spawn não confirmada.', en: 'Kairuku and Achatina confirmed; exact spawn coordinate not confirmed.' } },
      { kind: 'region', label: { pt: 'Shallocis', en: 'Shallocis' }, detail: { pt: 'Ilha fora da arte nativa, GPS publicado 52.9/116.3 (longitude > 100). Não cabe neste recorte 0–100.', en: 'Island outside the native artwork, published GPS 52.9/116.3 (longitude > 100). It does not fit this 0–100 crop.' } },
      { kind: 'cave', label: { pt: 'Aberration Upper Cave', en: 'Aberration Upper Cave' }, detail: { pt: 'GPS publicado 29.3/100.2 (longitude > 100). Não cabe neste recorte 0–100. A outra entrada 22.8/98.9 está no mapa.', en: 'Published GPS 29.3/100.2 (longitude > 100). It does not fit this 0–100 crop. The other entrance 22.8/98.9 is on the map.' } },
      { kind: 'cave', label: { pt: 'Cavernas wiki sem longitude', en: 'Wiki caves missing longitude' }, detail: { pt: 'Pyranthos Cave 4 (91.762), Pyranthos Cave 5 (76.653), Underwater Cave 1 (74.326) e Underwater Cave 3 (71.067) vieram sem lon.', en: 'Pyranthos Cave 4 (91.762), Pyranthos Cave 5 (76.653), Underwater Cave 1 (74.326) and Underwater Cave 3 (71.067) arrived without lon.' } },
    ],
  }),
  mapData({
    id: 'scorched-earth', title: { pt: 'Scorched Earth', en: 'Scorched Earth' }, image: 'scorched-earth-map-asa.jpg',
    source: 'https://ark.wiki.gg/wiki/File:Scorched_Earth_map_ASA.jpg', sourceLabel: 'ARK Official Community Wiki / wiki.gg',
    bounds: fullImageBounds,
    layers: [
      spots('oil', `
        33.068/68.919
        36.563/68.974
        35.322/75.709
        41.805/71.627
        49.411/62.489
        51.019/67.098
        53.842/63.021
        50.985/84.402
        55.371/82.746
        49.337/79.134
        59.542/76.960
        38.095/66.716
        36.744/69.862
        40.790/77.322
        41.533/71.080
        47.421/72.156
        40.918/90.009
        49.299/62.682
        44.206/64.165
        55.237/82.367
        54.925/79.298
        49.184/79.487
        59.450/77.248
      `, { label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, detail: 'Oil Pump', confidence: 'confirmado' }),
      spots('metal', `
        19.6/22.9 Montanhas noroeste · patch denso | Northern West Mountains · dense patch
        Metal rico | Rich metal 24.3/22.8 Montanhas noroeste · patch denso | Northern West Mountains · dense patch
        Metal rico | Rich metal 20.9/23 Nó denso · arquivos ASA | Dense node · ASA files
        78.2/37.6 Montanhas sudoeste · patch denso | Southern West Mountains · dense patch
        79.3/41.9 Montanhas sul · patch denso | Southern Mountains · dense patch
        78.5/43 Nó denso · arquivos ASA | Dense node · ASA files
        76.9/51.6 Nó denso · arquivos ASA | Dense node · ASA files
        77.3/53.7 Deserto alto sul · patch denso | Southern High Desert · dense patch
        63.2/33.9 Nó denso · arquivos ASA | Dense node · ASA files
        65.2/17.6 World Scar · subterrâneo | The World Scar · underground
        35.9/71.7 Badlands nordeste · patch denso | Northern East Badlands · dense patch
        Metal rico | Rich metal 35.8/69.8 Nó denso · arquivos ASA | Dense node · ASA files
        Metal rico | Rich metal 33.9/71.6 Badlands nordeste · patch denso | Northern East Badlands · dense patch
        58.5/80.5 Badlands leste · patch denso | Eastern Badlands · dense patch
        24.4/56.9 Montanhas norte · patch denso | Northern Mountains · dense patch
        Metal rico | Rich metal 77.8/33 Montanhas sudoeste · patch denso | Southern West Mountains · dense patch
        Metal rico | Rich metal 76.3/46.8 Montanhas sul · patch denso | Southern Mountains · dense patch
        Metal rico | Rich metal 46.5/63 Badlands leste · patch denso | Eastern Badlands · dense patch
        Metal rico | Rich metal 30.7/44.3 Montanhas norte · patch denso | Northern Mountains · dense patch
        Metal rico | Rich metal 31.3/31.1 Nó denso · arquivos ASA | Dense node · ASA files
        Metal rico | Rich metal 30.6/14.2 World Scar · subterrâneo | The World Scar · underground
        Metal rico | Rich metal 53.4/15.5 Dunas oeste · subterrâneo | Western Dunes · underground
      `, { confidence: 'wiki_oficial_ASA' }),
      spots('crystal', `
        24.4/25.7 Montanhas noroeste · patch denso | Northern West Mountains · dense patch
        25.2/25.7 Nó denso · arquivos ASA | Dense node · ASA files
        65.6/29.7 Montanhas sudoeste · patch denso | Southern West Mountains · dense patch
        52/79.2 Badlands leste · patch denso | Eastern Badlands · dense patch
        67.2/17 World Scar · subterrâneo | The World Scar · underground
        68.9/66 Badlands sudeste · patch denso | Southern East Badlands · dense patch
        31.4/43.8 Montanhas norte · patch denso | Northern Mountains · dense patch
        31.6/13.9 Nó denso · arquivos ASA | Dense node · ASA files
        56.1/15.3 Dunas oeste · subterrâneo | Western Dunes · underground
        73.1/50.6 Montanhas sul · patch denso | Southern Mountains · dense patch
      `, { confidence: 'wiki_oficial_ASA' }),
      spots('obsidian', `
        74.3/34.1 Montanhas sudoeste · patch denso | Southern West Mountains · dense patch
        75.9/34.6 Nó denso · arquivos ASA | Dense node · ASA files
        32.7/29 Tumba dos Tiranos · subterrâneo | Grave of the Tyrants · underground
        32.1/29.3 Nó denso · arquivos ASA | Dense node · ASA files
        80/44.4 Montanhas sul · patch denso | Southern Mountains · dense patch
        72.3/22 World Scar · subterrâneo | The World Scar · underground
        71.2/21.1 Nó denso · arquivos ASA | Dense node · ASA files
        53.3/79.8 Badlands leste · patch denso | Eastern Badlands · dense patch
        41/13.3 Dunas noroeste · subterrâneo | Northern West Dunes · underground
        31.4/43.9 Montanhas norte · patch denso | Northern Mountains · dense patch
        51.3/16.6 Dunas oeste · subterrâneo | Western Dunes · underground
      `, { confidence: 'wiki_oficial_ASA' }),
      spots('sulfur', `
        33.8/28.4 Tumba dos Tiranos · subterrâneo | Grave of the Tyrants · underground
        33.9/28.9 Nó denso · arquivos ASA | Dense node · ASA files
        32.8/13.7 World Scar · subterrâneo | The World Scar · underground
        57/17.2 Nó denso · arquivos ASA | Dense node · ASA files
        58.2/42.9 Túneis Velhos · subterrâneo | The Old Tunnels · underground
        57.9/43.9 Nó denso · arquivos ASA | Dense node · ASA files
        57.6/46.6 Montanhas centrais · subterrâneo | Central Mountains · underground
        58.5/44.2 Deserto alto sul · subterrâneo | Southern High Desert · underground
        79.6/81.2 Ruínas de Nosti · subterrâneo | Ruins of Nosti · underground
        33.7/56.3 Montanhas norte · patch denso | Northern Mountains · dense patch
        75.5/33.3 Montanhas sudoeste · patch denso | Southern West Mountains · dense patch
      `, { confidence: 'wiki_oficial_ASA' }),
      spots('salt', `
        78.8/93.6 Dunas sudeste · patch denso | South East Dunes · dense patch
        58.9/77.5 Badlands leste · patch denso | Eastern Badlands · dense patch
        59.1/77.6 Nó denso · arquivos ASA | Dense node · ASA files
        40.5/77.2 Badlands nordeste · patch denso | Northern East Badlands · dense patch
        40.5/75.4 Nó denso · arquivos ASA | Dense node · ASA files
        29.2/28.9 Tumba dos Tiranos · subterrâneo | Grave of the Tyrants · underground
        12.6/10.8 Dunas noroeste · patch denso | Northern West Dunes · dense patch
        12/73.5 Dunas nordeste · patch denso | Northern East Dunes · dense patch
        60.5/7.3 Dunas sudoeste · patch denso | Southern West Dunes · dense patch
        14.3/44.3 Deserto alto norte · patch denso | Northern High Desert · dense patch
      `, { confidence: 'wiki_oficial_ASA' }),
      spots('silica-pearl', `
        31.8/50.9 Cânions norte · patch denso | Northern Canyons · dense patch
        37.8/50.3 Nó denso · arquivos ASA | Dense node · ASA files
        71.1/39.1 Caverna do Oásis · patch denso | Oasis Cave · dense patch
        70.5/39.2 Nó denso · arquivos ASA | Dense node · ASA files
        17.3/29.7 Montanhas noroeste · patch denso | Northern West Mountains · dense patch
        16.3/33.8 Oásis noroeste · submerso | Northern West Oasis · underwater
        17.4/34 Nó denso · arquivos ASA | Dense node · ASA files
        48.4/48.5 Cânions centrais · patch denso | Central Canyons · dense patch
        69.6/39.6 Deserto alto sudoeste · patch denso | Southern West High Desert · dense patch
        70.7/38.8 Oásis sudoeste · patch denso | Southern West Oasis · dense patch
        50.1/75.4 Oásis leste · patch denso | Eastern Oasis · dense patch
      `, { confidence: 'wiki_oficial_ASA' }),
      spots('cactus-sap', `
        64.7/75.2 Deserto baixo sudeste · patch denso | Southern East Low Desert · dense patch
        70/52.4 Deserto alto sul · patch denso | Southern High Desert · dense patch
        60.4/46.8 Montanhas sul · patch denso | Southern Mountains · dense patch
        27.2/43.5 Nó denso · arquivos ASA | Dense node · ASA files
        40.5/41.3 Deserto alto noroeste · patch denso | Northern West High Desert · dense patch
        81.2/36.1 Montanhas sudoeste · patch denso | Southern West Mountains · dense patch
        73.8/38 Deserto alto sudoeste · patch denso | Southern West High Desert · dense patch
        34.7/48.8 Cânions norte · patch denso | Northern Canyons · dense patch
        67.7/60.8 Cânions sudeste · patch denso | Southern East Canyons · dense patch
      `, { confidence: 'wiki_oficial_ASA' }),
      spots('sand', `
        81.3/36.7
        51.2/51.1
        55.1/79.2
      `, { label: { pt: 'Areia · Arenito', en: 'Sand · Sandstone' }, detail: { pt: 'Nó denso · arquivos ASA', en: 'Dense node · ASA files' }, confidence: 'wiki_oficial_ASA' }),
      spots('silk', `
        50.3/74.6
        66.2/57.2
        79.3/54.3
      `, { detail: { pt: 'Nó denso · arquivos ASA', en: 'Dense node · ASA files' }, confidence: 'wiki_oficial_ASA' }),
      spots('water', `
        22.6/46.4 Deserto alto norte | Northern High Desert
        21.2/46.6 Deserto alto norte | Northern High Desert
        32.3/48.2 Deserto alto norte | Northern High Desert
        25.5/43.6 Deserto alto norte | Northern High Desert
        40.3/42 Deserto alto norte | Northern High Desert
        84.8/72.3 Dunas sudeste | South East Dunes
        70/88.4 Dunas sudeste | South East Dunes
        72.3/78.6 Dunas sudeste | South East Dunes
        77.9/82.6 Ruínas de Nosti | Ruins of Nosti
        72.2/82.1 Dunas sudeste | South East Dunes
        53.9/30.9 Deserto alto oeste | Western High Desert
        54.8/38.6 Deserto alto oeste | Western High Desert
        44.1/39.9 Deserto alto oeste | Western High Desert
        57/40.1 Deserto alto oeste | Western High Desert
        70.2/61.3 Dunas centrais | Central Dunes
        70.2/59.3 Dunas centrais | Central Dunes
        71.3/57.1 Dunas centrais | Central Dunes
        51.6/44.6 Deserto alto central | Central High Desert
        52.8/44.3 Deserto alto central | Central High Desert
        53.7/46.7 Deserto alto central | Central High Desert
        55.2/64.5 Deserto baixo leste | Eastern Low Desert
        47.2/68.9 Deserto baixo leste | Eastern Low Desert
        57.3/70.4 Deserto baixo leste | Eastern Low Desert
        10.6/84.7 Dunas do oásis | Oasis Dunes
        55/12.4 Dunas do oásis | Oasis Dunes
        86.8/51.3 Dunas do oásis | Oasis Dunes
        74.8/55.4 Deserto alto sul | Southern High Desert
        77.7/58 Deserto alto sul | Southern High Desert
        66.8/56.6 Deserto alto sul | Southern High Desert
        63.9/46.9 Montanhas sul | Southern Mountains
        65.7/43.8 Montanhas sul | Southern Mountains
        65/51.4 Montanhas sul | Southern Mountains
        11.4/46.4 Dunas norte | Northern Dunes
        10.3/48.8 Dunas norte | Northern Dunes
        35.5/83.4 Dunas nordeste | Northern East Dunes
        33.1/80.6 Dunas nordeste | Northern East Dunes
        10.4/39.5 Dunas noroeste | Northern West Dunes
        12.6/10.7 Dunas noroeste | Northern West Dunes
        62.8/50.3 Deserto baixo sul | Southern Low Desert
        61.7/51.6 Deserto baixo sul | Southern Low Desert
        24.1/38.5 Montanhas noroeste | Northern West Mountains
        67.3/60.9 Cânions sudeste | Southern East Canyons
        85/37 Dunas sudoeste | Southern West Dunes
        62.9/33.1 Montanhas sudoeste | Southern West Mountains
      `, { label: { pt: 'Veia de água', en: 'Water Vein' }, confidence: 'wiki_oficial_ASA' }),
      spots('cave', [
        { gps: '28.2/29.1', label: { pt: 'Tumba dos Tiranos', en: 'Grave of the Tyrants' }, detail: { pt: 'Entrada · Artefato do Penhasco', en: 'Entrance · Artifact of the Crag' } },
        { gps: '35.2/28.1', label: { pt: 'Artefato do Penhasco', en: 'Artifact of the Crag' }, detail: { pt: 'Dentro da Tumba dos Tiranos', en: 'Inside Grave of the Tyrants' } },
        { gps: '58.8/47.7', label: { pt: 'Túneis Velhos', en: 'The Old Tunnels' }, detail: { pt: 'Entrada · Artefato do Guardião', en: 'Entrance · Artifact of the Gatekeeper' } },
        { gps: '58.2/43.4', label: { pt: 'Artefato do Guardião', en: 'Artifact of the Gatekeeper' }, detail: { pt: 'Dentro dos Túneis Velhos', en: 'Inside The Old Tunnels' } },
        { gps: '78.9/76.1', label: { pt: 'Ruínas de Nosti', en: 'Ruins of Nosti' }, detail: { pt: 'Entrada · Artefato do Destruidor', en: 'Entrance · Artifact of the Destroyer' } },
        { gps: '79.8/81.3', label: { pt: 'Artefato do Destruidor', en: 'Artifact of the Destroyer' }, detail: { pt: 'Dentro das Ruínas de Nosti', en: 'Inside Ruins of Nosti' } },
        { gps: '73.6/40.2', label: { pt: 'Caverna do Oásis', en: 'Oasis Cave' }, detail: { pt: 'Pérola de sílica · sudoeste, junto ao obelisco vermelho', en: 'Silica pearls · southwest, by the red obelisk' } },
        { gps: '59.1/16.2', label: { pt: 'Caverna da Trincheira', en: 'Trench Cave' }, detail: { pt: 'World Scar', en: 'The World Scar' } },
      ], { confidence: 'wiki_oficial_ASA' }),
      spots('obelisk', [
        { gps: '17.3/33.9', label: { pt: 'Obelisco Azul', en: 'Blue Obelisk' } },
        { gps: '50/74.4', label: { pt: 'Obelisco Verde', en: 'Green Obelisk' } },
        { gps: '71.1/39.2', label: { pt: 'Obelisco Vermelho', en: 'Red Obelisk' } },
      ], { confidence: 'wiki_oficial_ASA' }),
      spots('teleport', [
        { gps: '64.5/51.1', label: { pt: 'South 1 (fácil)', en: 'South 1 (Easy)' } },
        { gps: '64.8/75.1', label: { pt: 'South 2 (médio)', en: 'South 2 (Medium)' } },
        { gps: '72.2/61.7', label: { pt: 'South 3 (fácil)', en: 'South 3 (Easy)' } },
        { gps: '74.7/65.4', label: { pt: 'South 4 (médio)', en: 'South 4 (Medium)' } },
        { gps: '47.3/38.4', label: { pt: 'Midlands 1 (difícil)', en: 'Midlands 1 (Hard)' } },
        { gps: '44.1/60.4', label: { pt: 'Midlands 2 (médio)', en: 'Midlands 2 (Medium)' } },
        { gps: '56.9/40.8', label: { pt: 'Midlands 3 (fácil)', en: 'Midlands 3 (Easy)' } },
        { gps: '54/67', label: { pt: 'Midlands 4 (fácil)', en: 'Midlands 4 (Easy)' } },
        { gps: '21.2/44.9', label: { pt: 'North 1 (difícil)', en: 'North 1 (Hard)' } },
        { gps: '23.6/53.1', label: { pt: 'North 2 (difícil)', en: 'North 2 (Hard)' } },
        { gps: '35.4/41.5', label: { pt: 'North 3 (difícil)', en: 'North 3 (Hard)' } },
        { gps: '36.1/57.9', label: { pt: 'North 4 (difícil)', en: 'North 4 (Hard)' } },
      ], { detail: { pt: 'Spawn nativo', en: 'Native spawn' }, confidence: 'wiki_oficial_ASA' }),
    ],
    missingCoordinates: [],
  }),
]
