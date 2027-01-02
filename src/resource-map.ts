export type Language = 'pt' | 'en'
export type ResourceKind = 'metal' | 'obsidian' | 'crystal' | 'sulfur' | 'oil' | 'cactus-sap' | 'organic-polymer' | 'black-pearl' | 'sand' | 'obelisk' | 'combined' | 'region' | 'teleport' | 'cave'
export type Bilingual = { pt: string; en: string }

export type ResourcePoint = {
  kind: ResourceKind
  label: Bilingual
  lat: number
  lon: number
  detail?: Bilingual
  confidence?: 'verificado_em_teste' | 'wiki_oficial_ASA' | 'confirmado' | 'comunitario'
}

export type ResourceMapData = {
  id: 'astraeos' | 'scorched-earth'
  title: Bilingual
  image: string
  source: string
  sourceLabel: string
  filters: Array<{ id: ResourceKind; label: Bilingual; color: string }>
  points: ResourcePoint[]
  missingCoordinates: Array<{ kind: ResourceKind; label: Bilingual; detail: Bilingual }>
}

const pt = (text: string): Bilingual => ({ pt: text, en: text })

export const resourceMaps: ResourceMapData[] = [
  {
    id: 'astraeos', title: { pt: 'Astraeos', en: 'Astraeos' }, image: 'astraeos-map-asa.jpg',
    source: 'https://ark.wiki.gg/wiki/File:Astraeos_Map_ASA.jpg', sourceLabel: 'ARK Official Community Wiki / wiki.gg',
    filters: [
      { id: 'metal', label: { pt: 'Metal', en: 'Metal' }, color: '#72edc6' },
      { id: 'obsidian', label: { pt: 'Obsidiana', en: 'Obsidian' }, color: '#a89cff' },
      { id: 'crystal', label: { pt: 'Cristal', en: 'Crystal' }, color: '#67d7ff' },
      { id: 'sulfur', label: { pt: 'Enxofre', en: 'Sulfur' }, color: '#ffd166' },
      { id: 'oil', label: { pt: 'Petróleo', en: 'Oil' }, color: '#ff8c69' },
      { id: 'cactus-sap', label: { pt: 'Seiva de cacto', en: 'Cactus sap' }, color: '#9be564' },
      { id: 'organic-polymer', label: { pt: 'Polímero orgânico', en: 'Organic polymer' }, color: '#f3a6d8' },
      { id: 'black-pearl', label: { pt: 'Pérola negra', en: 'Black pearl' }, color: '#20243a' },
      { id: 'sand', label: { pt: 'Areia', en: 'Sand' }, color: '#ffd166' },
      { id: 'region', label: { pt: 'Regiões / locais', en: 'Regions / locations' }, color: '#f0a6ff' },
      { id: 'teleport', label: { pt: 'Teleporte nativo', en: 'Native teleport' }, color: '#55e6c1' },
      { id: 'cave', label: { pt: 'Cavernas', en: 'Caves' }, color: '#c8d6d5' },
      { id: 'obelisk', label: { pt: 'Obeliscos', en: 'Obelisks' }, color: '#eef4f2' },
    ],
    points: [
      { kind: 'metal', label: pt('Metal'), lat: 31.3, lon: 10.8, confidence: 'confirmado' },
      { kind: 'metal', label: pt('Metal'), lat: 40.4, lon: 16.6, confidence: 'confirmado' },
      { kind: 'metal', label: pt('Metal'), lat: 46, lon: 11.8, detail: { pt: 'Korinthos · GamesOMG', en: 'Korinthos · GamesOMG' }, confidence: 'comunitario' },
      { kind: 'metal', label: pt('Metal'), lat: 9.3, lon: 18.2, detail: { pt: 'Phokintos underground · GamesOMG', en: 'Phokintos underground · GamesOMG' }, confidence: 'comunitario' },
      { kind: 'metal', label: pt('Metal'), lat: 34.2, lon: 71.6, detail: { pt: 'Lemnokis underground · GamesOMG', en: 'Lemnokis underground · GamesOMG' }, confidence: 'comunitario' },
      { kind: 'metal', label: pt('Metal'), lat: 93.2, lon: 18.2, detail: { pt: 'Astraeos Sea underground · GamesOMG', en: 'Astraeos Sea underground · GamesOMG' }, confidence: 'comunitario' },
      { kind: 'metal', label: pt('Metal'), lat: 63.4, lon: 62.5, detail: { pt: 'Therokis · GamesOMG', en: 'Therokis · GamesOMG' }, confidence: 'comunitario' },
      { kind: 'metal', label: pt('Metal'), lat: 4.4, lon: 74.1, detail: { pt: 'Snow Forests · GamesOMG', en: 'Snow Forests · GamesOMG' }, confidence: 'comunitario' },
      { kind: 'metal', label: pt('Metal'), lat: 48.3, lon: 19, detail: { pt: 'Central Ridge · GamesOMG', en: 'Central Ridge · GamesOMG' }, confidence: 'comunitario' },
      { kind: 'metal', label: pt('Metal'), lat: 66.5, lon: 7.8, detail: { pt: 'Open sea underwater · GamesOMG', en: 'Open sea underwater · GamesOMG' }, confidence: 'comunitario' },
      { kind: 'metal', label: pt('Metal'), lat: 48, lon: 19, detail: { pt: 'Faixa 47-49/19', en: 'Range 47-49/19' }, confidence: 'confirmado' },
      { kind: 'metal', label: pt('Metal'), lat: 10.8, lon: 16.4, detail: { pt: 'Phokintos / Starbloom Cavern', en: 'Phokintos / Starbloom Cavern' }, confidence: 'confirmado' },
      { kind: 'obsidian', label: { pt: 'Obsidiana', en: 'Obsidian' }, lat: 64.5, lon: 61.9, detail: { pt: 'Therokis', en: 'Therokis' }, confidence: 'confirmado' },
      { kind: 'obsidian', label: { pt: 'Obsidiana', en: 'Obsidian' }, lat: 40.4, lon: 16.5, confidence: 'confirmado' },
      { kind: 'obsidian', label: { pt: 'Obsidiana', en: 'Obsidian' }, lat: 30.9, lon: 10.7, confidence: 'confirmado' },
      { kind: 'obsidian', label: { pt: 'Obsidiana', en: 'Obsidian' }, lat: 97.2, lon: 60.8, detail: { pt: 'Pyranthos', en: 'Pyranthos' }, confidence: 'confirmado' },
      { kind: 'obsidian', label: { pt: 'Obsidiana', en: 'Obsidian' }, lat: 94, lon: 89, detail: { pt: 'Pyranthos · GamesOMG', en: 'Pyranthos · GamesOMG' }, confidence: 'comunitario' },
      { kind: 'obsidian', label: { pt: 'Obsidiana', en: 'Obsidian' }, lat: 82.3, lon: 90.7, detail: { pt: 'Pyranthos · GamesOMG', en: 'Pyranthos · GamesOMG' }, confidence: 'comunitario' },
      { kind: 'crystal', label: { pt: 'Cristal', en: 'Crystal' }, lat: 32.5, lon: 72, detail: { pt: 'Faixa 31-34/70-74 · Lemnokis', en: 'Range 31-34/70-74 · Lemnokis' }, confidence: 'confirmado' },
      { kind: 'crystal', label: { pt: 'Cristal', en: 'Crystal' }, lat: 33.3, lon: 71.3, detail: { pt: 'Lemnokis underground · GamesOMG', en: 'Lemnokis underground · GamesOMG' }, confidence: 'comunitario' },
      { kind: 'crystal', label: { pt: 'Cristal', en: 'Crystal' }, lat: 2.1, lon: 98.6, detail: { pt: 'Snow Forests underground · GamesOMG', en: 'Snow Forests underground · GamesOMG' }, confidence: 'comunitario' },
      { kind: 'crystal', label: { pt: 'Cristal', en: 'Crystal' }, lat: 17, lon: 3, detail: { pt: 'Phokintos · GamesOMG', en: 'Phokintos · GamesOMG' }, confidence: 'comunitario' },
      { kind: 'crystal', label: { pt: 'Cristal', en: 'Crystal' }, lat: 26.8, lon: 44.1, detail: { pt: 'Land of the Giants · GamesOMG', en: 'Land of the Giants · GamesOMG' }, confidence: 'comunitario' },
      { kind: 'crystal', label: { pt: 'Cristal', en: 'Crystal' }, lat: 28.8, lon: 19.1, detail: { pt: 'Mount Giant · GamesOMG', en: 'Mount Giant · GamesOMG' }, confidence: 'comunitario' },
      { kind: 'crystal', label: { pt: 'Cristal', en: 'Crystal' }, lat: 76.7, lon: 7.5, detail: { pt: 'Horizon Reef underground · GamesOMG', en: 'Horizon Reef underground · GamesOMG' }, confidence: 'comunitario' },
      { kind: 'crystal', label: { pt: 'Cristal', en: 'Crystal' }, lat: 30.8, lon: 11.2, confidence: 'confirmado' },
      { kind: 'crystal', label: { pt: 'Cristal', en: 'Crystal' }, lat: 52, lon: 22.4, confidence: 'confirmado' },
      { kind: 'crystal', label: { pt: 'Cristal', en: 'Crystal' }, lat: 2.4, lon: 97.6, detail: { pt: 'Icicle Caverns', en: 'Icicle Caverns' }, confidence: 'confirmado' },
      { kind: 'sulfur', label: { pt: 'Enxofre', en: 'Sulfur' }, lat: 100, lon: 67.5, detail: { pt: 'Pyranthos', en: 'Pyranthos' }, confidence: 'confirmado' },
      { kind: 'sulfur', label: { pt: 'Enxofre', en: 'Sulfur' }, lat: 99.9, lon: 64.6, detail: { pt: 'Pyranthos', en: 'Pyranthos' }, confidence: 'confirmado' },
      { kind: 'sulfur', label: { pt: 'Enxofre', en: 'Sulfur' }, lat: 98.4, lon: 64.8, detail: { pt: 'Pyranthos', en: 'Pyranthos' }, confidence: 'confirmado' },
      { kind: 'sulfur', label: { pt: 'Enxofre', en: 'Sulfur' }, lat: 98.5, lon: 66.9, detail: { pt: 'Pyranthos', en: 'Pyranthos' }, confidence: 'confirmado' },
      { kind: 'sulfur', label: { pt: 'Enxofre', en: 'Sulfur' }, lat: 13.8, lon: 46.5, detail: { pt: 'Boglands · GamesOMG', en: 'Boglands · GamesOMG' }, confidence: 'comunitario' },
      { kind: 'sulfur', label: { pt: 'Enxofre', en: 'Sulfur' }, lat: 100, lon: 69.9, detail: { pt: 'Pyranthos · GamesOMG', en: 'Pyranthos · GamesOMG' }, confidence: 'comunitario' },
      { kind: 'sulfur', label: { pt: 'Enxofre', en: 'Sulfur' }, lat: 97.8, lon: 65.6, detail: { pt: 'Lowshore Delta · GamesOMG', en: 'Lowshore Delta · GamesOMG' }, confidence: 'comunitario' },
      { kind: 'sulfur', label: { pt: 'Enxofre', en: 'Sulfur' }, lat: 98.3, lon: 63.8, detail: { pt: 'Sharptooth Trench · GamesOMG', en: 'Sharptooth Trench · GamesOMG' }, confidence: 'comunitario' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 92.554, lon: 94.429, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 8.7, lon: 2.7, detail: { pt: 'Guia comunitário japonês', en: 'Japanese community guide' }, confidence: 'comunitario' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 11.4, lon: 7.6, detail: { pt: 'Guia comunitário japonês', en: 'Japanese community guide' }, confidence: 'comunitario' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 16.2, lon: 8.8, detail: { pt: 'Guia comunitário japonês', en: 'Japanese community guide' }, confidence: 'comunitario' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 16.1, lon: 10, detail: { pt: 'Guia comunitário japonês', en: 'Japanese community guide' }, confidence: 'comunitario' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 15.2, lon: 19.1, detail: { pt: 'Guia comunitário japonês', en: 'Japanese community guide' }, confidence: 'comunitario' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 15.6, lon: 23.1, detail: { pt: 'Guia comunitário japonês', en: 'Japanese community guide' }, confidence: 'comunitario' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 97.5, lon: 50.3, detail: { pt: 'ARK Status / Wikily', en: 'ARK Status / Wikily' }, confidence: 'comunitario' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 1.9, lon: 93.3, detail: { pt: 'ARK Status / Wikily', en: 'ARK Status / Wikily' }, confidence: 'comunitario' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 89.434, lon: 67.197, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 97.492, lon: 44.809, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 81.441, lon: 90.748, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'cactus-sap', label: { pt: 'Seiva de cacto', en: 'Cactus sap' }, lat: 84.3, lon: 91.7, detail: { pt: 'Pyranthos', en: 'Pyranthos' }, confidence: 'wiki_oficial_ASA' },
      { kind: 'organic-polymer', label: { pt: 'Polímero orgânico', en: 'Organic polymer' }, lat: 46, lon: 11.3, detail: { pt: 'Hive Cave', en: 'Hive Cave' }, confidence: 'wiki_oficial_ASA' },
      { kind: 'organic-polymer', label: { pt: 'Polímero orgânico', en: 'Organic polymer' }, lat: 0.9, lon: 0.7, detail: { pt: 'Kairuku · lago na neve noroeste · guia comunitário japonês', en: 'Kairuku · northwest snow lake · Japanese community guide' }, confidence: 'comunitario' },
      { kind: 'black-pearl', label: { pt: 'Pérola negra', en: 'Black pearl' }, lat: 65.2, lon: 57.7, detail: { pt: 'Lado da lava em Therokis · guia comunitário japonês', en: 'Lava side in Therokis · Japanese community guide' }, confidence: 'comunitario' },
      { kind: 'cave', label: { pt: 'Hive Cave', en: 'Hive Cave' }, lat: 46, lon: 11.3, detail: { pt: 'Polímero orgânico', en: 'Organic polymer' }, confidence: 'wiki_oficial_ASA' },
      { kind: 'cave', label: { pt: 'Starbloom Cavern', en: 'Starbloom Cavern' }, lat: 10.8, lon: 16.4, detail: { pt: 'Metal', en: 'Metal' }, confidence: 'confirmado' },
      { kind: 'cave', label: { pt: 'Icicle Caverns', en: 'Icicle Caverns' }, lat: 2.4, lon: 97.6, detail: { pt: 'Cristal', en: 'Crystal' }, confidence: 'confirmado' },
      { kind: 'obelisk', label: { pt: 'Obelisco Verde', en: 'Green Obelisk' }, lat: 35, lon: 15.9, detail: { pt: 'Korinthos', en: 'Korinthos' }, confidence: 'confirmado' },
      { kind: 'obelisk', label: { pt: 'Obelisco Azul', en: 'Blue Obelisk' }, lat: 8.6, lon: 91.6, detail: { pt: 'Lemnokis', en: 'Lemnokis' }, confidence: 'confirmado' },
      { kind: 'obelisk', label: { pt: 'Obelisco Vermelho', en: 'Red Obelisk' }, lat: 88.3, lon: 57.8, detail: { pt: 'Pyranthos', en: 'Pyranthos' }, confidence: 'confirmado' },
    ],
    missingCoordinates: [
      { kind: 'sand', label: { pt: 'Areia · Sandpile', en: 'Sand · Sandpile' }, detail: { pt: 'Korinthos, The Coral Shallows, Whitewave Isle, Horizon Reef. Coordenada exata não confirmada.', en: 'Korinthos, The Coral Shallows, Whitewave Isle, Horizon Reef. Exact coordinate not confirmed.' } },
      { kind: 'organic-polymer', label: { pt: 'Polímero orgânico', en: 'Organic polymer' }, detail: { pt: 'Kairuku e Achatina confirmados; coordenada exata não confirmada.', en: 'Kairuku and Achatina confirmed; exact coordinate not confirmed.' } },
      { kind: 'region', label: { pt: 'Regiões / locais', en: 'Regions / locations' }, detail: { pt: 'Korinthos, Lemnokis, Pyranthos, Phokintos, Therokis, Kairuku, The Coral Shallows, Whitewave Isle, Horizon Reef. Coordenadas de região não confirmadas.', en: 'Korinthos, Lemnokis, Pyranthos, Phokintos, Therokis, Kairuku, The Coral Shallows, Whitewave Isle, Horizon Reef. Region coordinates not confirmed.' } },
      { kind: 'teleport', label: { pt: 'Teleporte nativo', en: 'Native teleport' }, detail: { pt: 'Segurar R (PC) abre o menu radial. 19 áreas de spawn; não vai para terminais/obeliscos. Coordenadas dos 19 pontos não confirmadas.', en: 'Hold R (PC) for the radial menu. 19 spawn areas; does not go to terminals/obelisk. Coordinates of the 19 points not confirmed.' } },
      { kind: 'cave', label: { pt: 'Cavernas adicionais', en: 'Additional caves' }, detail: { pt: 'Cavernas adicionais confirmadas no mapa; coordenadas exatas não confirmadas.', en: 'Additional caves confirmed on the map; exact coordinates not confirmed.' } },
    ],
  },
  {
    id: 'scorched-earth', title: { pt: 'Scorched Earth', en: 'Scorched Earth' }, image: 'scorched-earth-map-asa.jpg',
    source: 'https://ark.wiki.gg/wiki/File:Scorched_Earth_map_ASA.jpg', sourceLabel: 'ARK Official Community Wiki / wiki.gg',
    filters: [
      { id: 'oil', label: { pt: 'Petróleo', en: 'Oil' }, color: '#ff8c69' },
      { id: 'combined', label: { pt: 'Metal / Cristal / Obsidiana', en: 'Metal / Crystal / Obsidian' }, color: '#72edc6' },
      { id: 'sand', label: { pt: 'Areia', en: 'Sand' }, color: '#ffd166' },
      { id: 'cave', label: { pt: 'Cavernas', en: 'Caves' }, color: '#c8d6d5' },
    ],
    points: [
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 33.068, lon: 68.919, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 36.563, lon: 68.974, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 35.322, lon: 75.709, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 41.805, lon: 71.627, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 49.411, lon: 62.489, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 51.019, lon: 67.098, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 53.842, lon: 63.021, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 50.985, lon: 84.402, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 55.371, lon: 82.746, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 49.337, lon: 79.134, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 59.542, lon: 76.960, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 38.095, lon: 66.716, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 36.744, lon: 69.862, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 40.790, lon: 77.322, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 41.533, lon: 71.080, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 47.421, lon: 72.156, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 40.918, lon: 90.009, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 49.299, lon: 62.682, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 44.206, lon: 64.165, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 55.237, lon: 82.367, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 54.925, lon: 79.298, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 49.184, lon: 79.487, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'oil', label: { pt: 'Petróleo · Oil Vein', en: 'Oil · Oil Vein' }, lat: 59.450, lon: 77.248, detail: { pt: 'Oil Pump', en: 'Oil Pump' }, confidence: 'confirmado' },
      { kind: 'combined', label: { pt: 'Metal / Cristal / Obsidiana', en: 'Metal / Crystal / Obsidian' }, lat: 24, lon: 24, detail: { pt: 'Noroeste', en: 'Northwest' }, confidence: 'confirmado' },
    ],
    missingCoordinates: [
      { kind: 'sand', label: { pt: 'Areia · Arenito', en: 'Sand · Sandstone' }, detail: { pt: 'Arenito confirmado; coordenada exata não confirmada.', en: 'Sandstone confirmed; exact coordinate not confirmed.' } },
      { kind: 'cave', label: { pt: 'Cavernas', en: 'Caves' }, detail: { pt: 'Não tenho dado ASA confirmado para cavernas com coordenada no Scorched Earth.', en: 'I do not have confirmed ASA data for caves with coordinates on Scorched Earth.' } },
      { kind: 'combined', label: { pt: 'Referência ASE pendente', en: 'Pending ASE reference' }, detail: { pt: 'Salt, Sulfur, Crystal, Obsidian, Silica, Metal e Rich Metal da tabela são referência ASE e não foram confirmados no ASA. Não aparecem no mapa ASA.', en: 'Salt, Sulfur, Crystal, Obsidian, Silica, Metal and Rich Metal from the table are ASE references and are not confirmed in ASA. They do not appear on the ASA map.' } },
    ],
  },
]
