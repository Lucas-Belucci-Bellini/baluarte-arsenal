/**
 * Entrada única do domínio — contrato v1.0.0.
 *
 * O orquestrador do Nexus não lê mais nada deste repositório além deste
 * arquivo. Tudo que o domínio publica (rotas, eventos, dependências) passa
 * por aqui — é o que impede a unificação de virar dependência invisível.
 *
 * Especificação: docs/NEXUS-CONTRATO.md no Projeto-Baluarte.
 */

export default {
  nome: 'arsenal',
  versao: '0.1.0',
  contrato: '1.1.0',
  natureza: 'paginas',

  /* Vazio de propósito: nada foi extraído ainda. Declarar rota cujo load
   * aponta pra arquivo inexistente seria o orquestrador prometendo tela
   * que quebra ao abrir. Cada entrada chega junto com a página dela. */
  rotas: [],

  /* O que VAI ser publicado. Existe pra que o mapa do Nexus e este
   * repositório não contem histórias diferentes enquanto o domínio
   * está vazio. */
  planejado: [
    { path: '/arsenal', titulo: 'Arsenal', peso: 'pesado', origem: 'src/pages/arsenal.js' },
    { path: '/militar', titulo: 'Centro Militar', peso: 'leve', origem: 'src/pages/militar.js' },
    { path: '/arsenal-expandido', titulo: 'Arsenal expandido', peso: 'leve', origem: 'src/pages/arsenal-expandido.js' },
    { path: '/enciclopedia-militar', titulo: 'Enciclopédia militar', peso: 'leve', origem: 'src/pages/enciclopedia-militar.js' },
    { path: '/armas-por-pais', titulo: 'Armas por país', peso: 'leve', origem: 'src/pages/armas-por-pais.js' },
    { path: '/forcas-armadas', titulo: 'Forças armadas', peso: 'leve', origem: 'src/pages/forcas-armadas.js' },
    { path: '/forcas-especiais', titulo: 'Forças especiais', peso: 'leve', origem: 'src/pages/forcas-especiais.js' },
    { path: '/orcamentos-militares', titulo: 'Orçamentos militares', peso: 'leve', origem: 'src/pages/orcamentos-militares.js' },
    { path: '/poder-militar', titulo: 'Poder militar', peso: 'leve', origem: 'src/pages/poder-militar.js' },
    { path: '/organizacao-militar', titulo: 'Organização militar', peso: 'leve', origem: 'src/pages/organizacao-militar.js' },
    { path: '/tecnologia-militar', titulo: 'Tecnologia militar', peso: 'leve', origem: 'src/pages/tecnologia-militar.js' },
    { path: '/taticas-estrategias', titulo: 'Táticas e estratégias', peso: 'leve', origem: 'src/pages/taticas-estrategias.js' },
    { path: '/historia-militar', titulo: 'História militar', peso: 'leve', origem: 'src/pages/historia-militar.js' },
    { path: '/guerras-conflitos', titulo: 'Guerras e conflitos', peso: 'leve', origem: 'src/pages/guerras-conflitos.js' },
    { path: '/batalhas-historicas', titulo: 'Batalhas históricas', peso: 'leve', origem: 'src/pages/batalhas-historicas.js' },
    { path: '/wiki-arma3', titulo: 'Wiki de Arma 3', peso: 'leve', origem: 'src/pages/wiki-arma3.js' },
    { path: '/arma3-tutorial', titulo: 'Bíblia do Arma 3', peso: 'leve', origem: 'src/pages/arma3-tutorial.js' },
    { path: '/modpack', titulo: 'Modpacks', peso: 'leve', origem: 'src/pages/modpack.js' },
  ],

  /* O que este domínio expõe na home (contrato §1.2, decisão D-003). A home
   * renderiza sem saber de onde veio: nada de ela importar dataset daqui.
   * `total` é número declarado — por isso vem com `fonte`, que é a regra do
   * projeto. `itens` é lazy, então a prateleira não pesa no boot da web. */
  destaques: [
    {
      rotulo: 'Arsenal',
      rota: '/arsenal',
      total: 251,
      fonte: 'src/data/arsenal.js — export TOTAL (== ARSENAL.length, medido em 2026-08-02)',
      itens: () => import('./src/destaques.js'),
    },
  ],

  /* Declarar é obrigatório: evento não declarado é acoplamento escondido. */
  eventos: {
    emite: [],
    escuta: [],
  },

  precisa: ['baluarte-core', 'baluarte-shell', 'baluarte-data'],

  /** Sobe quando o módulo entra. `ctx` traz router, bus, appState, storage. */
  async iniciar(_ctx) {},

  /** Desmonta: solte listener, timer e worker. O que sobra vaza entre rotas. */
  async parar() {},
};
