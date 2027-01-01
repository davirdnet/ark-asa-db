# corrigir_site.ps1
$base = "C:\projetos\ark-asa-db"
$workflowDir = "$base\.github\workflows"
New-Item -ItemType Directory -Force -Path $workflowDir | Out-Null

# 1. Cria o mkdocs.yml
@"
site_name: Ark Montanha — Base de Conhecimento
site_url: https://davirndet.github.io/ark-asa-db/
theme:
  name: material
  language: pt
  features:
    - navigation.sections
    - navigation.top
    - search.suggest
    - search.highlight
    - content.code.copy
    - content.tabs.link
  palette:
    - scheme: default
      primary: blue
      toggle:
        icon: material/weather-night
        name: Modo escuro
    - scheme: slate
      primary: blue
      toggle:
        icon: material/weather-sunny
        name: Modo claro
nav:
  - Início: index.md
  - Astraeos: astraeos.md
  - Scorched Earth: scorched-earth.md
  - Bosses:
      - Hydra (Astraeos): bosses/hydra-astraos.md
      - Dragão (The Island): bosses/dragon-island.md
      - Broodmother (The Island): bosses/broodmother-island.md
      - Megapithecus (The Island): bosses/megapithecus-island.md
      - Caverna Tek (The Island): bosses/cavetech-island.md
  - Servidor: servidor.md
  - Mods: mods.md
markdown_extensions:
  - tables
  - toc:
      permalink: true
"@ | Set-Content -Path "$base\mkdocs.yml" -Encoding UTF8

# 2. Cria o deploy.yml
@"
name: Deploy MkDocs
on:
  push:
    branches: [main]
permissions:
  contents: read
  pages: write
  id-token: write
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-python@v5
        with:
          python-version: '3.x'
      - run: pip install mkdocs-material
      - run: mkdocs gh-deploy --force
"@ | Set-Content -Path "$workflowDir\deploy.yml" -Encoding UTF8

Write-Host "Arquivos criados! Agora suba o mkdocs.yml e a pasta .github para o GitHub."