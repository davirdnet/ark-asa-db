# preencher_site.ps1
$base = "C:\projetos\ark-asa-db"

$files = @{
"index.md" = @"
# ARK: Survival Ascended — Base de Conhecimento

Banco de dados verificado para o servidor **Ark Montanha** (Nitrado).
Mapas ativos: **Astraeos** e **Scorched Earth (ASA Remastered)**.

> **Regra de ouro:** todo dado é vinculado ao mapa e marcado com o nível de confiança.
> Nunca misturamos ASE (Survival Evolved) com ASA (Survival Ascended).

## Navegação

- [Astraeos — Recursos, Criaturas, Obeliscos](astraeos.md)
- [Scorched Earth — Recursos e Criaturas](scorched-earth.md)
- [Estratégias de Boss](bosses/)
  - [Hydra Beta (Astraeos)](bosses/hydra-astraos.md)
  - [Dragão (The Island)](bosses/dragon-island.md)
  - [Broodmother (The Island)](bosses/broodmother-island.md)
  - [Megapithecus (The Island)](bosses/megapithecus-island.md)
  - [Caverna Tek (The Island)](bosses/cavetech-island.md)
- [Configurações do Servidor](servidor.md)
- [Mods Ativos](mods.md)

## Fontes

- ark.wiki.gg (oficial)
- Dados extraídos do jogo (Wikily / ARK Status)
- Testes verificados no servidor
"@

"astraeos.md" = @"
# Astraeos (ASA)

## Recursos — Coordenadas (fonte: ark.wiki.gg / Wikily / ARK Status)

### Metal
| Coordenadas | Região | Fonte |
|---|---|---|
| 31.3, 10.8 | Korinthos (montanha) | ARK Status |
| 40.4, 16.6 | Korinthos | ARK Status |
| 47-49, 19 | Korinthos (crista central) | ARK Status |
| 10.8, 16.4 | Phokintos (Starbloom Cavern) | ARK Status |

### Obsidiana
| Coordenadas | Região | Fonte |
|---|---|---|
| 64.5, 61.9 | Therokis (vulcão) | ARK Status |
| 40.4, 16.5 | Korinthos | ARK Status |
| 30.9, 10.7 | Korinthos | ARK Status |
| 97.2, 60.8 | Pyranthos | ARK Status |

### Cristal
| Coordenadas | Região | Fonte |
|---|---|---|
| 31-34, 70-74 | Lemnokis | ARK Status |
| 30.8, 11.2 | Korinthos | ARK Status |
| 52.0, 22.4 | Korinthos | ARK Status |
| 2.4, 97.6 | Icicle Caverns | ARK Status |

### Enxofre
| Coordenadas | Região | Fonte |
|---|---|---|
| 100.0, 67.5 | Pyranthos (campo principal) | ARK Status |
| 99.9, 64.6 | Pyranthos | ARK Status |
| 98.4, 64.8 | Pyranthos | ARK Status |
| 98.5, 66.9 | Pyranthos | ARK Status |

### Petróleo (Oil Vein — requer Oil Pump)
| Coordenadas | Fonte |
|---|---|
| 92.554, 94.429 | ark.wiki.gg Data:Maps |
| 89.434, 67.197 | ark.wiki.gg Data:Maps |
| 97.492, 44.809 | ark.wiki.gg Data:Maps |
| 81.441, 90.748 | ark.wiki.gg Data:Maps |

### Areia (Sandpile)
| Recurso | Fonte | Coletor confirmado | Confiança |
|---|---|---|---|
| Areia | Sandpile (praia) | **Doedicurus NÃO funciona**; machado/picareta NÃO funciona | verificado_em_teste |
| Areia | Sandpile (praia) | Regiões: Korinthos, The Coral Shallows, Whitewave Isle, Horizon Reef | wiki_oficial_ASA |

### Seiva de cacto
| Recurso | Fonte | Coletor confirmado | Confiança |
|---|---|---|---|
| Seiva de cacto | Pyranthos (84.3/91.7) | Therizino (Delicate/Bite), Morellatops, Foice de metal, Serra elétrica | wiki_oficial_ASA |

### Polímero orgânico
| Recurso | Fonte | Coletor confirmado | Confiança |
|---|---|---|---|
| Polímero orgânico | Kairuku (pinguim), Achatina, Hive Cave (46.0/11.3) | Bastão de madeira / machado | wiki_oficial_ASA |

## Criaturas (confirmadas no Astraeos)
| Criatura | Existe? | Observação | Fonte |
|---|---|---|---|
| Megachelon | **NÃO** | Não existe no mapa | verificado |
| Doedicurus | Sim | **Não coleta areia do Sandpile** | verificado_em_teste |
| Dunkleosteus | Sim (raro) | Aquático; areia está na praia | wiki_oficial_ASA |
| Magmasaur | Sim | Melhor coletor de areia entre criaturas (68/nó) | wiki_oficial_ASA |
| Therizino | Sim | Coleta seiva de cacto (Delicate/Bite) | wiki_oficial_ASA |
| Morellatops | Sim | Coleta seiva de cacto + água | wiki_oficial_ASA |
| Snow Owl | Sim (raro) | Lemnokis, Redwood (11.9/100.4) | wiki_oficial_ASA |
| Deinosuchus | Sim | Usado na Hydra Beta | verificado_em_teste |
| Stegosaurus | Sim | Tanque na Hydra | verificado_em_teste |
| Yutyrannus | Sim | Buff de coragem | verificado_em_teste |
| Daeodon | Sim | Cura | verificado_em_teste |
| Rock Elemental | Sim | Coleta areia (59/nó) | wiki_oficial_ASA |

## Obeliscos
| Obelisco | Coordenadas | Região |
|---|---|---|
| Verde | 35.0, 15.9 | Korinthos |
| Azul | 8.6, 91.6 | Lemnokis |
| Vermelho | 88.3, 57.8 | Pyranthos |

## Teletransporte nativo
- PC: segure **R** para abrir menu radial
- Cobre 19 áreas de spawn
- Não vai para terminais/obeliscos
"@

"scorched-earth.md" = @"
# Scorched Earth (ASA Remastered)

## Recursos — Coordenadas (fonte: ark.wiki.gg Data:Maps)

### Petróleo (Oil Vein — requer Oil Pump)
| Coordenadas | Fonte |
|---|---|
| 33.068, 68.919 | ark.wiki.gg Data:Maps |
| 36.563, 68.974 | ark.wiki.gg Data:Maps |
| 35.322, 75.709 | ark.wiki.gg Data:Maps |
| 41.805, 71.627 | ark.wiki.gg Data:Maps |
| 49.411, 62.489 | ark.wiki.gg Data:Maps |
| 51.019, 67.098 | ark.wiki.gg Data:Maps |
| 53.842, 63.021 | ark.wiki.gg Data:Maps |

### Metal / Cristal / Obsidiana
| Recurso | Coordenadas | Fonte |
|---|---|---|
| Metal/Cristal/Obsidiana | 24, 24 (noroeste) | ARK Status |

### Areia
| Recurso | Fonte | Coletor confirmado | Confiança |
|---|---|---|---|
| Areia | Arenito (Sandstone) | Doedicurus (114/nó) | wiki_oficial_ASA |
| Areia | Arenito (Sandstone) | Rock Elemental (59/nó) | wiki_oficial_ASA |

## Criaturas (confirmadas no Scorched Earth)
| Criatura | Existe? | Observação | Fonte |
|---|---|---|---|
| Megachelon | **NÃO** | Não existe no mapa | verificado |
| Morellatops | Sim | Coleta seiva de cacto + água | wiki_oficial_ASA |
| Wyvern | Sim | Coleta seiva de cacto | wiki_oficial_ASA |
| Rock Elemental | Sim | Coleta areia (59/nó) | wiki_oficial_ASA |
| Doedicurus | Sim | Coleta areia de arenito (funciona aqui) | wiki_oficial_ASA |
| Oil Jug Bug | Sim | Fonte de petróleo (red Jug Bug) | wiki_oficial_ASA |

## Mecânicas únicas
- Água evapora
- Geradores elétricos desgastam
- Tempestades de areia
- Superaquecimento
- **Não há Oil Rocks** — petróleo só de Oil Vein (Oil Pump)
"@

"servidor.md" = @"
# Configurações do Servidor (Nitrado)

## Dificuldade
| Config | Valor |
|---|---|
| OverrideOfficialDifficulty | 5 |
| MaxDifficulty | false (desativado no painel) |
| DinoCountMultiplier | 1.2 (ignorado pelo ASA — bug conhecido) |

## Criação
| Config | Valor |
|---|---|
| BabyMatureSpeedMultiplier | 20.0 |
| BabyCuddleIntervalMultiplier | 0.2 |
| BabyImprintAmountMultiplier | 10 |
| MatingIntervalMultiplier | 0.1 (painel) |
| EggHatchSpeedMultiplier | 20.0 (painel) |

## Outras
| Config | Valor |
|---|---|
| XPMultiplier | 5 |
| TamingSpeedMultiplier | 5 |
| HarvestAmountMultiplier | 5 |
| ItemStackSizeMultiplier | 2 |
| MaxTamedDinos | 9000 |
| ServerPVE | true |
"@

"mods.md" = @"
# Mods Ativos (ASA — CurseForge)

| Mod | ID | Função |
|---|---|---|
| Variant Cycle Tool: Structure Custom Cosmetics | 1112161 | Cosméticos de estrutura |
| Pelayori's Cryo Storage (Crossplay!) | 928793 | Criopods |
| Element And Tribute Transfers [Open Source] | 928661 | Transferência de elemento/tributos |
| Custom Dino Levels | 928708 | Distribuição de níveis |
| Cleanup 5050 Tool | 1016938 | Limpeza |
| Genetic Traits Cloning | 1186543 | Clonagem de traços |
"@

"bosses/hydra-astraos.md" = @"
# Hydraskos (Hydra) — Beta — Astraeos

## Resultado
✅ **Vitória com facilidade** (teste verificado no servidor)

## Dados do boss
| Dificuldade | Vida | Elemento |
|---|---|---|
| Beta | 750.000 | 600 |

## Formação usada
| Posição | Criatura | Qtd | Atributos | Bolos |
|---|---|---|---|---|
| Tanque | Stegosaurus | 3 | 40k HP, modo Placa Endurecida | 20 cada |
| DPS corpo a corpo | Therizinosaurus | 15 | 30k HP, 500% dano | 10 cada |
| Buff | Yutyrannus | 1 | — | — |
| Cura | Daeodon | 1 | 70k food | — |
| Jogador | Espingarda pump | — | 400% dano | — |

## Estratégia
1. Stegos na frente, no modo **Placa Endurecida** (ícone laranja), puxando o ódio.
2. Therizinos atacando pela retaguarda/cauda.
3. Yutyrannus mantendo o buff de coragem, sem puxar ódio.
4. Daeodon atrás, com cura ativa contínua (70k food foi suficiente).
5. Jogador com espingarda pump 400% focando nas cabeças.

## Ordem de destruição das cabeças
**Escuridão → Fogo → Veneno → Raio → Gelo**

Destruir todas as 5 cabeças mata a Hydra instantaneamente, independentemente da vida total.

## Requisitos de invocação (Beta)
- Nível do jogador: 75+ (algumas fontes indicam 90)
- Artefatos: Cunning, Immune, Skylord, Strong (1 de cada)
- Tributos: Allosaurus Brain ×5, Basilosaurus Blubber ×5, Giganotosaurus Heart ×1, Tusoteuthis Tentacle ×5, Tyrannosaurus Arm ×5, Yutyrannus Lungs ×5

## Observações
- Megachelon **não existe** no Astraeos.
- Doedicurus **não coleta areia** no Astraeos.
- Deinosuchus pode ser usado, mas carnívoros sofrem mais dano.
"@

"bosses/dragon-island.md" = @"
# Dragão — The Island (ASA)

## Dados do boss
| Dificuldade | Vida |
|---|---|
| Gamma | 432.000 |
| Beta | 864.000 |
| Alpha | 972.000 |

## Engramas Tek desbloqueados
**Gamma (8):** Tek Replicator, Tek Leggings, Tek Behemoth Gate, Tek Behemoth Gateway, Megalodon Tek Saddle, Tapejara Tek Saddle, Small Tek Teleporter, Tek Behemoth Cellar Door.

**Beta (7 novos):** Tek Transmitter, Tek Dedicated Storage, Tek Forcefield, Vacuum Compartment, Tek Double Door, Tek Double Doorframe, Tek Fence Support.

**Alpha (exclusivos):** Tek Chestpiece, Cloning Chamber, Large Tek Teleporter.

## Requisitos de invocação (Beta)
- Nível do jogador: 55+ (Gamma), 75+ (Beta)
- Artefatos: Cunning, Immune, Strong (1 de cada)
- Tributos: Allosaurus Brain ×5, Basilosaurus Blubber ×5, Giganotosaurus Heart ×1, Tusoteuthis Tentacle ×5, Tyrannosaurus Arm ×5, Yutyrannus Lungs ×5

## Observações
- O sopro de fogo do Dragão causa 20% da vida máxima do alvo (não é afetado por armadura).
- Para o Transmissor Tek, é necessário derrotar o Dragão no Beta ou Alpha.
"@

"bosses/broodmother-island.md" = @"
# Broodmother Lysrix — The Island (ASA)

## Engramas Tek desbloqueados (Alpha)
| Dificuldade | Engramas |
|---|---|
| Gamma (5) | Tek Replicator, Tek Foundation, Tek Quarter & Triangle Ceiling, Tek Triangle & Quarter Foundation, Tek Triangle Roof & Corner |
| Beta (9) | Tek Boots, Tek Ceiling & Hatchframe, Tek Fence Foundation & Support, Tek Ladder, Tek Pillar, Tek Quarter Wall & Railing, Tek Roof/Ramp & Stairs, Tek Sloped Wall, Tek Wall/Doorways & Windowframe |
| Alpha (3) | Tek Helmet, Tek Turret, Mosasaur Tek Saddle |

## Total no Alpha: 17 engramas Tek
"@

"bosses/megapithecus-island.md" = @"
# Megapithecus — The Island (ASA)

## Engramas Tek desbloqueados (Alpha)
| Dificuldade | Engramas |
|---|---|
| Gamma (3) | Tek Replicator, Tek Gauntlets, Tek Doors & Windows |
| Beta (6) | Tek Rifle, Tek Gate, Tek Gateway, Tek Generator, Tek Large Cellar Door, Tek Trough |
| Alpha (3) | Rex Tek Saddle, Tek Grenade, Tek Large Wall |

## Total no Alpha: 12 engramas Tek
"@

"bosses/cavetech-island.md" = @"
# Caverna Tek (Overseer) — The Island (ASA)

## Dados do boss final
| Dificuldade | Engramas Tek concedidos | Recompensa |
|---|---|---|
| Gamma (verde) | Nenhum | +5 níveis máximos (Ascension) |
| Beta (azul) | Nenhum | (a confirmar) |
| Alpha (vermelho) | **Tek Binoculars** | (a confirmar) |

## Requisitos para entrar (Alpha)
- Nível do jogador: **100**
- Troféus Alpha dos 3 chefes:
  - Alpha Broodmother Trophy ×1
  - Alpha Megapithecus Trophy ×1
  - Alpha Dragon Trophy ×1
- Materiais de criaturas Alpha (1 de cada):
  - Alpha Raptor Claw ×1
  - Alpha Carnotaurus Arm ×1
  - Alpha Tyrannosaur Tooth ×1
  - Alpha Megalodon Fin ×1
  - Alpha Mosasaur Tooth ×1
  - Alpha Tusoteuthis Eye ×1
  - Alpha Leedsichthys Blubber ×1

## Regras da caverna
- A porta fica aberta por apenas **5 minutos** após ser ativada.
- Limite de tempo total (incluindo o boss): **60 minutos**.
- Máximo de **50 criaturas** podem entrar.
- Os itens de tributo **não são consumidos** ao abrir a porta.

## Observações
- Na dificuldade Gamma, não há engramas Tek — apenas a Ascension (+5 níveis).
- O único engrama Tek da Caverna Tek é o **Tek Binoculars**, exclusivo do Alpha.
"@
}

foreach ($file in $files.Keys) {
    $path = Join-Path $base $file
    $dir = Split-Path $path -Parent
    if (!(Test-Path $dir)) { New-Item -ItemType Directory -Force -Path $dir | Out-Null }
    Set-Content -Path $path -Value $files[$file] -Encoding UTF8
}

Write-Host "Arquivos preenchidos em: $base"