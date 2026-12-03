import { idDeUrl, imagemOficial, imagemSprite, ORDEM_TIPOS } from '../utils/pokemon'

const URL_BASE = 'https://pokeapi.co/api/v2'

/** Tempo máximo de espera por requisição (ms) antes de abortar por timeout. */
const TEMPO_LIMITE_MS = 12000

/** Itens por página na listagem da Pokédex. */
export const LIMITE_POR_PAGINA = 24

/** Erro para 404: o recurso pedido não existe na PokeAPI (ex.: /pokemon/99999). */
export class NotFoundError extends Error {
  constructor(recurso) {
    super(`Não encontramos nenhum Pokémon para "${recurso}".`)
    this.name = 'NotFoundError'
    this.recurso = recurso
    this.status = 404
  }
}

/** Erro para respostas HTTP que não são 2xx nem 404. */
export class HttpError extends Error {
  constructor(status, mensagem) {
    super(mensagem ?? `A PokeAPI respondeu com o status ${status}.`)
    this.name = 'HttpError'
    this.status = status
  }
}

/** Erro quando a requisição passa do tempo limite (AbortController). */
export class TimeoutError extends Error {
  constructor(milissegundos = TEMPO_LIMITE_MS) {
    super(
      `A PokeAPI demorou mais de ${Math.round(milissegundos / 1000)}s para responder. Tente novamente.`,
    )
    this.name = 'TimeoutError'
  }
}

/**
 * Camada única de acesso à rede.
 * - `response.ok` é sempre conferido antes de ler o JSON;
 * - 404 vira `NotFoundError` (a página de detalhes trata esse caso à parte);
 * - `AbortController` cobre duas coisas: o timeout interno e o cancelamento
 *   vindo da tela (quando o usuário troca de página antes da resposta chegar).
 */
async function requisitar(caminho, { signal } = {}) {
  const controlador = new AbortController()
  let tempoEsgotado = false

  const temporizador = setTimeout(() => {
    tempoEsgotado = true
    controlador.abort()
  }, TEMPO_LIMITE_MS)

  const repassarAborto = () => controlador.abort()

  if (signal) {
    if (signal.aborted) controlador.abort()
    else signal.addEventListener('abort', repassarAborto, { once: true })
  }

  try {
    const resposta = await fetch(`${URL_BASE}${caminho}`, {
      signal: controlador.signal,
      headers: { Accept: 'application/json' },
    })

    if (resposta.status === 404) {
      throw new NotFoundError(caminho.split('/').filter(Boolean).pop() ?? caminho)
    }

    if (!resposta.ok) {
      throw new HttpError(resposta.status)
    }

    return await resposta.json()
  } catch (erro) {
    if (erro?.name === 'AbortError') {
      // Aborto causado pelo timeout tem mensagem própria; o aborto externo é repassado.
      if (tempoEsgotado) throw new TimeoutError()
      throw erro
    }

    if (erro instanceof NotFoundError || erro instanceof HttpError) throw erro

    throw new Error('Não foi possível falar com a PokeAPI. Verifique sua conexão e tente de novo.')
  } finally {
    clearTimeout(temporizador)
    if (signal) signal.removeEventListener('abort', repassarAborto)
  }
}

/** Normaliza o payload gigante da PokeAPI no formato que a interface usa. */
function normalizarPokemon(dados) {
  const sprites = dados.sprites ?? {}
  const oficial = sprites.other?.['official-artwork'] ?? {}
  const id = dados.id ?? idDeUrl(dados.url)

  return {
    id,
    nome: dados.name ?? '',
    tipos: (dados.types ?? []).map((item) => item.type?.name).filter(Boolean),
    imagem: oficial.front_default ?? sprites.front_default ?? imagemOficial(id),
    imagemPequena: sprites.front_default ?? imagemSprite(id),
    altura: dados.height ?? 0,
    peso: dados.weight ?? 0,
    habilidades: (dados.abilities ?? []).map((item) => ({
      nome: item.ability?.name ?? '',
      oculta: Boolean(item.is_hidden),
    })),
    stats: (dados.stats ?? []).map((item) => ({
      nome: item.stat?.name ?? '',
      valor: item.base_stat ?? 0,
    })),
  }
}

/** Objeto mínimo para um item cujo detalhe falhou (a grade continua utilizável). */
function pokemonMinimo(id, nome) {
  return {
    id,
    nome,
    tipos: [],
    imagem: imagemOficial(id),
    imagemPequena: imagemSprite(id),
    altura: 0,
    peso: 0,
    habilidades: [],
    stats: [],
  }
}

/**
 * Busca os detalhes de vários Pokémon em paralelo.
 * `allSettled` evita que UM erro derrube a página inteira: quem falhar
 * entra como `pokemonMinimo` e o card ainda renderiza.
 */
async function buscarDetalhes(lista, { signal } = {}) {
  if (!lista.length) return []

  const resultados = await Promise.allSettled(
    lista.map((item) => fetchPokemon(item.id ?? idDeUrl(item.url), { signal })),
  )

  if (signal?.aborted) {
    const erro = new Error('Requisição cancelada.')
    erro.name = 'AbortError'
    throw erro
  }

  return resultados.map((resultado, indice) => {
    const item = lista[indice]
    if (resultado.status === 'fulfilled') return resultado.value
    return pokemonMinimo(item.id ?? idDeUrl(item.url), item.nome ?? item.name ?? '')
  })
}

/**
 * Lista paginada de Pokémon, já com detalhes (tipos, imagem, stats).
 * @param {{ limit?: number, offset?: number, signal?: AbortSignal }} opcoes
 */
export async function fetchPokemons({ limit = LIMITE_POR_PAGINA, offset = 0, signal } = {}) {
  const dados = await requisitar(`/pokemon?limit=${limit}&offset=${offset}`, { signal })
  const lista = (dados.results ?? []).map((item) => ({
    id: idDeUrl(item.url),
    nome: item.name,
  }))

  return {
    total: dados.count ?? 0,
    pokemons: await buscarDetalhes(lista, { signal }),
  }
}

/**
 * Detalhe de um Pokémon por nome ("pikachu") ou id (25).
 * Lança `NotFoundError` quando o termo não existe.
 */
export async function fetchPokemon(nomeOuId, { signal } = {}) {
  const termo = String(nomeOuId ?? '')
    .trim()
    .toLowerCase()

  if (!termo) throw new NotFoundError(nomeOuId)

  const dados = await requisitar(`/pokemon/${encodeURIComponent(termo)}`, { signal })
  return normalizarPokemon(dados)
}

/**
 * Lista os tipos disponíveis na ordem clássica da Pokédex.
 * Ficam de fora os tipos "especiais" que a API também expõe mas que não têm
 * Pokémon próprios na listagem: unknown, shadow e stellar (Tera tipo).
 */
export async function fetchTipos({ signal } = {}) {
  const dados = await requisitar('/type', { signal })
  const ignorados = new Set(['unknown', 'shadow', 'stellar'])

  return (dados.results ?? [])
    .map((item) => item.name)
    .filter((nome) => !ignorados.has(nome))
    .sort((a, b) => {
      const posicaoA = ORDEM_TIPOS.indexOf(a)
      const posicaoB = ORDEM_TIPOS.indexOf(b)
      if (posicaoA === -1 && posicaoB === -1) return a.localeCompare(b)
      if (posicaoA === -1) return 1
      if (posicaoB === -1) return -1
      return posicaoA - posicaoB
    })
}

// O índice completo de nomes é pequeno (~1300 itens) e só é baixado uma vez.
let cacheIndice = null

/** Índice completo { id, nome } de todos os Pokémon (usado pela busca). */
export async function fetchIndiceNomes({ signal } = {}) {
  if (cacheIndice) return cacheIndice

  const dados = await requisitar('/pokemon?limit=100000&offset=0', { signal })
  const indice = (dados.results ?? []).map((item) => ({
    id: idDeUrl(item.url),
    nome: item.name,
  }))

  cacheIndice = indice
  return indice
}

const cacheTipos = new Map()

/** Todos os Pokémon de um tipo (a PokeAPI filtra por tipo em /type/{nome}). */
export async function fetchPokemonsPorTipo(tipo, { signal } = {}) {
  if (!tipo) return []

  if (cacheTipos.has(tipo)) return cacheTipos.get(tipo)

  const dados = await requisitar(`/type/${encodeURIComponent(tipo)}`, { signal })
  const lista = (dados.pokemon ?? []).map((item) => ({
    id: idDeUrl(item.pokemon?.url),
    nome: item.pokemon?.name ?? '',
  }))

  cacheTipos.set(tipo, lista)
  return lista
}

/** A busca aceita nome, número da Pokédex ("25") e número com cerquilha ("#025"). */
function correspondeBusca(item, termo) {
  if (!termo) return true

  const somenteDigitos = termo.replace(/^#/, '')

  if (/^\d+$/.test(somenteDigitos)) {
    return String(item.id).includes(somenteDigitos)
  }

  const nome = item.nome.toLowerCase()
  return nome.includes(termo) || nome.replace(/-/g, ' ').includes(termo)
}

/** Ordena por relevância: nome exato, depois prefixo, depois "contém". */
function ordenarPorRelevancia(lista, termo) {
  if (!termo) return lista

  const peso = (item) => {
    const nome = item.nome.toLowerCase()
    if (nome === termo) return 0
    if (nome.startsWith(termo)) return 1
    if (nome.includes(termo)) return 2
    return 3
  }

  return [...lista].sort((a, b) => peso(a) - peso(b) || a.id - b.id)
}

/**
 * Resolve uma "página" da Pokédex considerando busca e filtro de tipo.
 * É essa função que o hook `usePokemons` chama — a página não sabe de rede.
 */
export async function carregarPagina({ pagina = 1, busca = '', tipo = '', signal } = {}) {
  const termo = String(busca ?? '').trim().toLowerCase()
  const limite = LIMITE_POR_PAGINA
  const offset = (Math.max(1, pagina) - 1) * limite

  // Caminho rápido: sem filtros, a própria API pagina.
  if (!termo && !tipo) {
    return fetchPokemons({ limit: limite, offset, signal })
  }

  const base = tipo ? await fetchPokemonsPorTipo(tipo, { signal }) : await fetchIndiceNomes({ signal })
  const filtrados = ordenarPorRelevancia(
    base.filter((item) => correspondeBusca(item, termo)),
    termo,
  )

  const fatia = filtrados.slice(offset, offset + limite)

  return {
    total: filtrados.length,
    pokemons: await buscarDetalhes(fatia, { signal }),
  }
}
