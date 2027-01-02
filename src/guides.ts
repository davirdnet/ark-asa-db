export const source = 'https://github.com/davirdnet/ark-asa-db/blob/main/'

type Section = [heading: string, content: string]
type MapCard = { tag: string; description: string; image?: string; accent?: string; related?: string[] }
type Guide = { title: string; category: string; path?: string; sections: Section[]; map?: MapCard }

// Add a guide with a `map` field to publish it in Mapas ativos and in search.
export const guides: Record<string, Guide> = {
  'the-island': { title: 'The Island', category: 'Mapas', map: {
    tag: 'MAPA INICIAL', description: 'Primeiro mapa da jornada do servidor.', image: 'ark-valley.webp', related: ['dragao', 'broodmother', 'megapithecus', 'caverna-tek'],
  }, sections: [
    ['Progresso da jornada', `Encontro|Gamma|Beta|Alpha
Broodmother (Aranha)|Feito|Não informado|Feito
Megapithecus (Macaco)|Não informado|Feito|Feito
Dragão|Feito|Não informado|Feito
Cavetek (Overseer)|Feito|Não informado|Derrotado`],
  ] },
  astraeos: { title: 'Astraeos', category: 'Mapas', path: 'astraeos.html', map: {
    tag: 'MITOLOGIA GREGA', description: 'Ilhas míticas, ruínas antigas e os recursos para encarar a Hydra.', image: 'ark-astraeos.webp', related: ['hydra'],
  }, sections: [
    ['Progresso da jornada', `Encontro|Gamma|Beta|Alpha
Hydra Beta|Não informado|Feito (vitória com facilidade)|Não informado`],
    ['Recursos', `Recurso|Fonte|Coordenadas|Coletor confirmado
Metal|Montanhas|31.3/10.8; 40.4/16.6; 47-49/19|A confirmar
Obsidiana|Vulcão Therokis|64.5/61.9; 97.2/60.8|A confirmar
Cristal|Lemnokis|31-34/70-74; 30.8/11.2|A confirmar
Enxofre|Pyranthos|100.0/67.5; 99.9/64.6|A confirmar
Petróleo|Oil Vein|92.554/94.429; 89.434/67.197|Oil Pump
Areia|Sandpile (praia)|Korinthos, Coral Shallows, Whitewave Isle, Horizon Reef|Doedicurus não funciona
Seiva de cacto|Pyranthos|84.3/91.7|Therizino (Delicate/Bite), Morellatops
Polímero orgânico|Kairuku, Achatina, Hive Cave|46.0/11.3|Bastão de madeira`],
    ['Criaturas', `Criatura|Existe?|Observação
Megachelon|Não|Não existe no mapa
Doedicurus|Sim|Não coleta areia do Sandpile
Dunkleosteus|Sim (raro)|Aquático
Magmasaur|Sim|Melhor coletor de areia (68/nó)
Therizino|Sim|Coleta seiva de cacto
Morellatops|Sim|Coleta seiva de cacto + água
Snow Owl|Sim (raro)|Lemnokis, Redwood (11.9/100.4)
Deinosuchus|Sim|Usado na Hydra Beta
Stegosaurus|Sim|Tanque na Hydra
Yutyrannus|Sim|Buff de coragem
Daeodon|Sim|Cura
Rock Elemental|Sim|Coleta areia (59/nó)`],
    ['Obeliscos', `Obelisco|Coordenadas
Verde|35.0, 15.9
Azul|8.6, 91.6
Vermelho|88.3, 57.8`],
  ] },
  'scorched-earth': { title: 'Scorched Earth', category: 'Mapas', path: 'scorched-earth.html', map: {
    tag: 'ASA REMASTERED', description: 'Desertos implacáveis, petróleo e criaturas adaptadas ao calor.', image: 'ark-scorched.webp', accent: 'text-[#ffc595]',
  }, sections: [
    ['Recursos', `Recurso|Fonte|Coordenadas|Coletor
Petróleo|Oil Vein (23 no mapa)|33.068/68.919; 36.563/68.974; 35.322/75.709|Oil Pump
Metal / metal rico|Montanhas noroeste e sudoeste|19.6/22.9; 24.3/22.8; 78.5/43.0|A confirmar
Cristal|Montanhas noroeste|24.4/25.7; 25.2/25.7|A confirmar
Obsidiana|Montanhas sudoeste e Tumba dos Tiranos|74.3/34.1; 32.7/29.0|A confirmar
Enxofre|Cavernas (Tumba dos Tiranos, Túneis Velhos, Nosti)|33.8/28.4; 58.2/42.9; 79.6/81.2|A confirmar
Sal|Dunas e badlands leste|78.8/93.6; 58.9/77.5; 40.5/77.2|A confirmar
Pérola de sílica|Caverna do Oásis e cânions norte|71.1/39.1; 31.8/50.9|A confirmar
Areia|Arenito|81.3/36.7; 51.2/51.1; 55.1/79.2|Doedicurus (114/nó)
Seiva de cacto|Desertos|64.7/75.2; 70.0/52.4|Morellatops / Wyvern
Seda|Arbustos|50.3/74.6; 66.2/57.2|A confirmar
Veia de água|Water Well|51.6/44.6; 62.8/50.3; 10.4/39.5|Water Well`],
    ['Criaturas', `Criatura|Existe?|Observação
Megachelon|Não|Não existe no mapa
Morellatops|Sim|Coleta seiva de cacto + água
Wyvern|Sim|Coleta seiva de cacto
Rock Elemental|Sim|Coleta areia (59/nó)
Doedicurus|Sim|Coleta areia de arenito
Oil Jug Bug|Sim|Fonte de petróleo`],
  ] },
  hydra: { title: 'Hydra Beta', category: 'Bosses · Astraeos', path: 'bosses/hydra-astraos.html', sections: [
    ['Resultado', 'Vitória com facilidade'],
    ['Dados', `Dificuldade|Vida|Elemento
Beta|750.000|600`],
    ['Formação', `Posição|Criatura|Qtd|Atributos|Bolos
Tanque|Stegosaurus|3|40k HP, Placa Endurecida|20 cada
DPS|Therizinosaurus|15|30k HP, 500% dano|10 cada
Buff|Yutyrannus|1|—|—
Cura|Daeodon|1|70k food|—
Jogador|Espingarda pump|—|400% dano|—`],
    ['Ordem das cabeças', 'Escuridão → Fogo → Veneno → Raio → Gelo'],
  ] },
  dragao: { title: 'Dragão', category: 'Bosses · The Island', path: 'bosses/dragon-island.html', sections: [
    ['Dados', `Dificuldade|Vida
Gamma|432.000
Beta|864.000
Alpha|972.000`],
    ['Engramas Tek', `Dificuldade|Engramas
Gamma|Tek Replicator, Leggings, Behemoth Gate/Gateway, Megalodon/Tapejara Saddle, Small Teleporter, Behemoth Cellar Door
Beta|Tek Transmitter, Dedicated Storage, Forcefield, Vacuum Compartment, Double Door/Doorframe, Fence Support
Alpha|Tek Chestpiece, Cloning Chamber, Large Teleporter`],
  ] },
  broodmother: { title: 'Broodmother Lysrix', category: 'Bosses · The Island', path: 'bosses/broodmother-island.html', sections: [
    ['Engramas Tek (17 no total)', `Dificuldade|Engramas
Gamma (5)|Tek Replicator, Foundation, Quarter/Triangle Ceiling, Triangle/Quarter Foundation, Triangle Roof/Corner
Beta (9)|Tek Boots, Ceiling/Hatchframe, Fence Foundation/Support, Ladder, Pillar, Quarter Wall/Railing, Roof/Ramp/Stairs, Sloped Wall, Wall/Doorways/Windowframe
Alpha (3)|Tek Helmet, Turret, Mosasaur Saddle`],
  ] },
  megapithecus: { title: 'Megapithecus', category: 'Bosses · The Island', path: 'bosses/megapithecus-island.html', sections: [
    ['Engramas Tek (12 no total)', `Dificuldade|Engramas
Gamma (3)|Tek Replicator, Gauntlets, Doors/Windows
Beta (6)|Tek Rifle, Gate/Gateway, Generator, Large Cellar Door, Trough
Alpha (3)|Rex Saddle, Grenade, Large Wall`],
  ] },
  'caverna-tek': { title: 'Caverna Tek (Overseer)', category: 'Bosses · The Island', path: 'bosses/cavetech-island.html', sections: [
    ['Dados', `Dificuldade|Engramas Tek
Gamma|Nenhum (+5 níveis Ascension)
Beta|Nenhum
Alpha|Tek Binoculars`],
    ['Requisitos (Alpha)', `- Nível 100
- Troféus Alpha: Broodmother, Megapithecus, Dragon
- Materiais Alpha: Raptor Claw, Carnotaurus Arm, T-Rex Tooth, Megalodon Fin, Mosasaur Tooth, Tusoteuthis Eye, Leedsichthys Blubber`],
    ['Regras', `- Porta aberta por 5 minutos
- Limite total: 60 minutos
- Máximo 50 criaturas
- Tributos não são consumidos`],
  ] },
  servidor: { title: 'Configurações do servidor', category: 'Servidor · Nitrado', path: 'servidor.html', sections: [
    ['Dificuldade', `Configuração|Valor
OverrideOfficialDifficulty|5
MaxDifficulty|false
DinoCountMultiplier|1.2 (bug ASA)`],
    ['Criação', `Configuração|Valor
BabyMatureSpeedMultiplier|20.0
BabyCuddleIntervalMultiplier|0.2
BabyImprintAmountMultiplier|10
MatingIntervalMultiplier|0.1
EggHatchSpeedMultiplier|20.0`],
    ['Outras', `Configuração|Valor
XPMultiplier|5
TamingSpeedMultiplier|5
HarvestAmountMultiplier|5
ItemStackSizeMultiplier|2
MaxTamedDinos|9000
ServerPVE|true`],
  ] },
  mods: { title: 'Mods ativos', category: 'Servidor · CurseForge', path: 'mods.html', sections: [
    ['Lista de mods', `Mod|ID|Função
Variant Cycle Tool|1112161|Cosméticos de estrutura
Pelayori’s Cryo Storage|928793|Criopods
Element And Tribute Transfers|928661|Transferência de elemento/tributos
Custom Dino Levels|928708|Distribuição de níveis
Cleanup 5050 Tool|1016938|Limpeza
Genetic Traits Cloning|1186543|Clonagem de traços`],
  ] },
}

const mapOrder = ['the-island', 'astraeos', 'scorched-earth'] as const
export const maps = mapOrder.flatMap(id =>
  guides[id]?.map ? [{ id, title: guides[id].title, ...guides[id].map }] : [],
)
export const bossGuides = Object.entries(guides).filter(([, guide]) => guide.category.startsWith('Bosses'))
