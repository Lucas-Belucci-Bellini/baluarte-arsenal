# Inventário de migração — baluarte-arsenal

> Gerado em 2026-08-01 a partir de `Lucas-Belucci-Bellini/Projeto-Baluarte`.
> **97 arquivos** em 45 grupos.

Esta lista não é um chute: cada padrão abaixo foi expandido contra a árvore real do
monólito por `gerar-nexus.py` (em `baluarte-docs`), que aborta se um padrão não casar
com nada. Se um arquivo sumiu do monólito, a próxima geração falha em vez de mentir.

O que a lista **não** garante: que o recorte por domínio esteja perfeito. Alguns
arquivos servem a dois domínios e a fronteira final só aparece quando a extração
acontecer de verdade. Divergiu? Corrija na tabela do gerador, não à mão aqui.

## Ordem de trabalho

1. Extrair os arquivos abaixo do monólito preservando o histórico (`git filter-repo`
   ou `git subtree`), não copiar e colar.
2. Ajustar os imports que atravessam a fronteira do domínio — cada um deles é uma
   dependência que precisa aparecer no `contrato.json`.
3. Fazer o domínio rodar isolado.
4. Registrar no orquestrador e validar no navegador.
5. Só então remover a cópia antiga do monólito.

## Arquivos mapeados

### `src/pages/militar.js`

- `src/pages/militar.js`

### `src/pages/arsenal.js`

- `src/pages/arsenal.js`

### `src/pages/arsenal-expandido.js`

- `src/pages/arsenal-expandido.js`

### `src/pages/armas-por-pais.js`

- `src/pages/armas-por-pais.js`

### `src/pages/enciclopedia-militar.js`

- `src/pages/enciclopedia-militar.js`

### `src/pages/tecnologia-militar.js`

- `src/pages/tecnologia-militar.js`

### `src/pages/poder-militar.js`

- `src/pages/poder-militar.js`

### `src/pages/orcamentos-militares.js`

- `src/pages/orcamentos-militares.js`

### `src/pages/organizacao-militar.js`

- `src/pages/organizacao-militar.js`

### `src/pages/forcas-armadas.js`

- `src/pages/forcas-armadas.js`

### `src/pages/historia-militar.js`

- `src/pages/historia-militar.js`

### `src/pages/batalhas-historicas.js`

- `src/pages/batalhas-historicas.js`

### `src/pages/guerras-conflitos.js`

- `src/pages/guerras-conflitos.js`

### `src/pages/taticas-estrategias.js`

- `src/pages/taticas-estrategias.js`

### `src/pages/wiki-arma3.js`

- `src/pages/wiki-arma3.js`

### `src/pages/arma3-tutorial.js`

- `src/pages/arma3-tutorial.js`

### `src/pages/modpack.js`

- `src/pages/modpack.js`

### `src/pages/zomboid.js`

- `src/pages/zomboid.js`

### `src/pages/zomboid-admin.js`

- `src/pages/zomboid-admin.js`

### `src/data/arma3-*.js`

- `src/data/arma3-acessorios.js`
- `src/data/arma3-armas.js`
- `src/data/arma3-campanhas.js`
- `src/data/arma3-classes.js`
- `src/data/arma3-colecao.js`
- `src/data/arma3-comandos.js`
- `src/data/arma3-config.js`
- `src/data/arma3-deps.js`
- `src/data/arma3-drive.js`
- `src/data/arma3-equipamento.js`
- `src/data/arma3-extracao.js`
- `src/data/arma3-instalacao.js`
- `src/data/arma3-municao.js`
- `src/data/arma3-presets.js`
- `src/data/arma3-soldados.js`
- `src/data/arma3-terrenos.js`
- `src/data/arma3-tutoriais.js`
- `src/data/arma3-vanilla.js`
- `src/data/arma3-veiculos.js`

### `src/data/arsenal.js`

- `src/data/arsenal.js`

### `src/data/arsenal-expandido.json`

- `src/data/arsenal-expandido.json`

### `src/data/militar-db.js`

- `src/data/militar-db.js`

### `src/data/wiki-arma3.js`

- `src/data/wiki-arma3.js`

### `src/data/modpack.js`

- `src/data/modpack.js`

### `src/data/zomboid-admin.js`

- `src/data/zomboid-admin.js`

### `src/data/zomboid-mods.js`

- `src/data/zomboid-mods.js`

### `src/utils/arma3-balistica.js`

- `src/utils/arma3-balistica.js`

### `src/utils/arma3-grade.js`

- `src/utils/arma3-grade.js`

### `src/utils/mil-curation.js`

- `src/utils/mil-curation.js`

### `src/utils/wikipedia.js`

- `src/utils/wikipedia.js`

### `scripts/arma3/*`

- `scripts/arma3/README.md`
- `scripts/arma3/coletar-turntable.py`
- `scripts/arma3/dump-acessorios.sqf`
- `scripts/arma3/dump-animacoes.sqf`
- `scripts/arma3/dump-config.sqf`
- `scripts/arma3/dump-itens.sqf`
- `scripts/arma3/dump-mapas.sqf`
- `scripts/arma3/dump-veiculos.sqf`
- `scripts/arma3/extrair-imagens.py`
- `scripts/arma3/extrair-modelos.py`
- `scripts/arma3/extrair-tudo.py`
- `scripts/arma3/gerar-base-acessorios.py`
- `scripts/arma3/gerar-base-armas.py`
- `scripts/arma3/gerar-base-equipamento.py`
- `scripts/arma3/gerar-base-extracao.py`
- `scripts/arma3/gerar-base-soldados.py`
- `scripts/arma3/gerar-base-terrenos.py`
- `scripts/arma3/gerar-base-veiculos.py`
- `scripts/arma3/gerar_base_armas_comum.py`
- `scripts/arma3/parse-acessorios.py`
- `scripts/arma3/parse-animacoes.py`
- `scripts/arma3/parse-dump.py`
- `scripts/arma3/parse-itens.py`
- `scripts/arma3/parse-mapas.py`
- `scripts/arma3/parse-veiculos.py`
- `scripts/arma3/pbo.py`
- `scripts/arma3/turntable.sqf`

### `scripts/arma3/out/*`

- `scripts/arma3/out/arma3-acessorios.json`
- `scripts/arma3/out/arma3-animacoes.json`
- `scripts/arma3/out/arma3-config.json`
- `scripts/arma3/out/arma3-itens.json`
- `scripts/arma3/out/arma3-mapas.json`
- `scripts/arma3/out/arma3-veiculos.json`
- `scripts/arma3/out/armas-imagens.json`
- `scripts/arma3/out/indice-pbo.json`
- `scripts/arma3/out/turntable.json`

### `scripts/gen-arsenal.mjs`

- `scripts/gen-arsenal.mjs`

### `supabase/migrations/20260628192255_mil_curation.sql`

- `supabase/migrations/20260628192255_mil_curation.sql`

### `scripts/verificar-grade.mjs`

- `scripts/verificar-grade.mjs`

### `scripts/verificar-wiki-arsenal.mjs`

- `scripts/verificar-wiki-arsenal.mjs`

### `src/styles/arsenal.css`

- `src/styles/arsenal.css`

### `src/styles/militar.css`

- `src/styles/militar.css`

### `src/styles/centro-militar.css`

- `src/styles/centro-militar.css`

### `src/styles/wiki-arma3.css`

- `src/styles/wiki-arma3.css`

### `src/styles/arma3-tutorial.css`

- `src/styles/arma3-tutorial.css`

### `src/styles/enciclopedia-militar.css`

- `src/styles/enciclopedia-militar.css`

### `src/styles/zomboid.css`

- `src/styles/zomboid.css`

### `src/styles/zomboid-admin.css`

- `src/styles/zomboid-admin.css`

## Dependências declaradas

- `baluarte-core`
- `baluarte-shell`
- `baluarte-data`

## Domínios que dependem deste

- `baluarte-elites`
