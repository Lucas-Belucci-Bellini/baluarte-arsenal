# baluarte-arsenal — contexto pro agente

Domínio **Arsenal militar** do [Projeto Nexus Baluarte](https://github.com/Lucas-Belucci-Bellini/Projeto-Baluarte/blob/main/docs/PROJETO-NEXUS-BALUARTE.md).
Dados e experiência do arsenal militar, wiki de Arma 3 e o hub /militar.

## Antes de mexer

Este repositório está **vazio de propósito** — a migração do monólito ainda não
aconteceu. Leia, nesta ordem:

1. [`README.md`](README.md) — o que é este domínio e o que ele deve entregar
2. [`MIGRACAO.md`](MIGRACAO.md) — os 97 arquivos que vêm do monólito
3. [`contrato.json`](contrato.json) — o contrato de integração
4. [plano mestre](https://github.com/Lucas-Belucci-Bellini/Projeto-Baluarte/blob/main/docs/PROJETO-NEXUS-BALUARTE.md) — as fases e a ordem da migração

O código de origem vive em
[`Lucas-Belucci-Bellini/Projeto-Baluarte`](https://github.com/Lucas-Belucci-Bellini/Projeto-Baluarte),
que **continua no ar** durante toda a migração.

## Fronteira deste domínio

- **Depende de:** `baluarte-core`, `baluarte-shell`, `baluarte-data`
- **É dependência de:** `baluarte-elites`
- **Emite:** —
- **Consome:** `route:change`

Import que atravessa essa fronteira é dívida: ou vira dependência declarada no
`contrato.json`, ou o código está no repo errado.

## Regras

- **JS puro (ES2022)**. Sem TypeScript, sem framework — Vite só empacota.
- **Tokens primeiro**: nada de hex ou px solto; tudo vem de `variables.css`.
- **Por feature**: branch própria → commit → PR (draft) → merge com CI verde.
- **Dado nunca é inventado**: publica-se o que foi medido, com a fonte do lado.
- **Não quebrar o monólito**: ele segue sendo o sistema em produção.
- `src/data/arma3-terrenos.js` é **GERADO** por `scripts/arma3/` — editar à mão é perder a edição no próximo dump. E a grade do Arma 3 conta o northing **invertido** em 30 dos 31 mundos: `verificar-grade.mjs` tem que migrar junto, senão o eixo N-S espelha sem ninguém perceber.

## Ao terminar uma fatia

Atualize `contrato.json` (`versao`, `maturidade`) e marque o que saiu no
`README.md`. O contrato é a única fonte de verdade sobre o estado deste domínio —
o orquestrador vai ler dali, não do texto.
