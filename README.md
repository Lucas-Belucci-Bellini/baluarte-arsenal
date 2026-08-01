# baluarte-arsenal

Domínio do [Projeto Nexus Baluarte](https://github.com/Lucas-Belucci-Bellini/Projeto-Baluarte).

**Responsabilidade:** Centro Militar inteiro: arsenal, as 13 frentes militares, enciclopédia e a wiki de Arma 3 (armas, veículos, terrenos, equipamento).

**Estado:** `vazio` — nada foi extraído ainda. Enquanto este domínio não
estiver `estavel`, **a versão que vale é a do Projeto-Baluarte**.

---

## Rotas planejadas

Ainda não publicadas — `baluarte.module.js` declara `rotas: []` porque nada
foi extraído. Cada uma entra junto com a página, uma por vez.

| Rota | Página | Origem no monólito | Peso |
|---|---|---|---|
| `/arsenal` | Arsenal | `src/pages/arsenal.js` | pesado |
| `/militar` | Centro Militar | `src/pages/militar.js` | leve |
| `/arsenal-expandido` | Arsenal expandido | `src/pages/arsenal-expandido.js` | leve |
| `/enciclopedia-militar` | Enciclopédia militar | `src/pages/enciclopedia-militar.js` | leve |
| `/armas-por-pais` | Armas por país | `src/pages/armas-por-pais.js` | leve |
| `/forcas-armadas` | Forças armadas | `src/pages/forcas-armadas.js` | leve |
| `/forcas-especiais` | Forças especiais | `src/pages/forcas-especiais.js` | leve |
| `/orcamentos-militares` | Orçamentos militares | `src/pages/orcamentos-militares.js` | leve |
| `/poder-militar` | Poder militar | `src/pages/poder-militar.js` | leve |
| `/organizacao-militar` | Organização militar | `src/pages/organizacao-militar.js` | leve |
| `/tecnologia-militar` | Tecnologia militar | `src/pages/tecnologia-militar.js` | leve |
| `/taticas-estrategias` | Táticas e estratégias | `src/pages/taticas-estrategias.js` | leve |
| `/historia-militar` | História militar | `src/pages/historia-militar.js` | leve |
| `/guerras-conflitos` | Guerras e conflitos | `src/pages/guerras-conflitos.js` | leve |
| `/batalhas-historicas` | Batalhas históricas | `src/pages/batalhas-historicas.js` | leve |
| `/wiki-arma3` | Wiki de Arma 3 | `src/pages/wiki-arma3.js` | leve |
| `/arma3-tutorial` | Bíblia do Arma 3 | `src/pages/arma3-tutorial.js` | leve |
| `/modpack` | Modpacks | `src/pages/modpack.js` | leve |

> `peso: pesado` = só carrega no app desktop (`window.baluarte.native`);
> na web vira teaser "abre no app". Regra do mega-plano #238.

## O que vem do monólito

Arquivos que este domínio herda na extração:

- `src/pages/arsenal.js`
- `src/pages/militar.js`
- `src/pages/arsenal-expandido.js`
- `src/pages/enciclopedia-militar.js`
- `src/pages/armas-por-pais.js`
- `src/pages/forcas-armadas.js`
- `src/pages/forcas-especiais.js`
- `src/pages/orcamentos-militares.js`
- `src/pages/poder-militar.js`
- `src/pages/organizacao-militar.js`
- `src/pages/tecnologia-militar.js`
- `src/pages/taticas-estrategias.js`
- `src/pages/historia-militar.js`
- `src/pages/guerras-conflitos.js`
- `src/pages/batalhas-historicas.js`
- `src/pages/wiki-arma3.js`
- `src/pages/arma3-tutorial.js`
- `src/pages/modpack.js`
- `src/utils/mil-curation.js`
- `src/utils/wikipedia.js`
- `src/utils/arma3-balistica.js`
- `src/utils/arma3-grade.js`

## Contrato

Implementa o **contrato v1.0.0**
([`docs/NEXUS-CONTRATO.md`](https://github.com/Lucas-Belucci-Bellini/Projeto-Baluarte/blob/main/docs/NEXUS-CONTRATO.md)).
Entrada única: [`baluarte.module.js`](baluarte.module.js) — o orquestrador não
lê mais nada daqui.

- **Precisa:** `baluarte-core`, `baluarte-shell`, `baluarte-data`
- **Não importa outro domínio direto.** Só o `core` e o contrato.

`npm run verificar` valida o manifesto contra o contrato — e roda no CI.

## Rodar

```bash
npm install
npm run verificar    # o manifesto bate com o contrato?
```

## Armadilhas já pagas (não repita)

- **As bases `arma3-*` são GERADAS** por `scripts/arma3/*.py`, que escrevem em
  dois repositórios (Baluarte e Project-Vanguard). Editar à mão é perder a
  edição no próximo dump e fazer as duas bases divergirem em silêncio.
- **A grade do Arma 3 está INVERTIDA em relação ao MGRS.** Em 30 dos 31 mundos
  o `passoY` é negativo; o `ChernobylZone` conta pra cima. Assumir convenção
  espelha o eixo N-S — em Altis, até 30 km de erro. Há teste cobrindo os dois.
- **`armor` negativo não é blindagem menor** — é convenção do engine (relativo
  ao casco). Um `min()` sobre absolutos e relativos juntos anunciava
  "ponto fraco: −100".
- **Ampliação de óptica NÃO sai de `0,75 / FOV`.** Em 159 de 215 ópticas a conta
  discorda do que a Bohemia escreve. Só publicar quando o jogo declara em texto.
- **Número sem fonte não entra.** O que não foi medido aparece ausente, nunca zero.

## Regras herdadas

- **JS puro (ES2022)**, sem TypeScript e sem framework. Vite só empacota.
- **Tokens primeiro:** nada de hex ou px solto — sempre `variables.css`.
- **Por feature:** branch própria → commit → PR draft → merge com CI verde.
- **Validar no navegador**, não só no build.
- **Número sem fonte não entra.** O que não foi medido aparece como ausente,
  nunca como zero.
