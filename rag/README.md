# RAG — ARK ASA

O campo Perguntar usa somente `game-facts.md`.

## Fontes

- `game-facts.md`: dados do jogo ASA confirmados/verificados.
- `journey-progress.md`: progresso da squad; não entra no índice do campo Perguntar.
- `pending-facts.md`: dados pendentes; não entra no índice.
- `confirmed-facts.md`: arquivo legado; não é usado pelo indexador.

## Escopo do campo Perguntar

- Somente dados do jogo ASA confirmados/verificados
- mapas: Astraeos, Scorched Earth e The Island para dados de boss
- Nunca usar ASE
- Nunca responder sobre progresso da squad ou derrotas
- Pendências, wiki oficial não confirmada e suposições ficam fora
- Fonte oficial copiada: wiki ASA, com URL e data de verificação
- Fonte Nitrado: somente após conteúdo dinâmico ser copiado/verificado

## Uso

```powershell
npm run rag:index
npm run rag:search -- "Hydra Beta"
npm run rag:search -- "petróleo Astraeos"
```

`npm run rag:index` cria `rag/index.json` e atualiza `public/rag-index.json` automaticamente.

O índice usa embeddings locais com `Xenova/all-MiniLM-L6-v2`. Na primeira execução, o modelo pode ser baixado. A busca retorna os chunks mais relevantes; o Copilot usa esses chunks como contexto para responder.

A geração de resposta não usa API externa neste RAG local.
