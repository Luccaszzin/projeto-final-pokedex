// Utilitários de domínio: tudo que é "regra de Pokémon" mora aqui,
// para as páginas e os componentes ficarem só com apresentação.

const URL_SPRITES = 'https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon'

/**
 * Cores e estilos por tipo. As classes são escritas por extenso de propósito:
 * o Tailwind só gera o CSS de classes que aparecem literalmente no código.
 */
export const coresPorTipo = {
  normal: {
    rotulo: 'Normal',
    badge:
      'bg-stone-100 text-stone-700 ring-stone-200 dark:bg-stone-500/15 dark:text-stone-200 dark:ring-stone-400/30',
    gradiente: 'from-stone-400 to-stone-600',
  },
  fire: {
    rotulo: 'Fogo',
    badge:
      'bg-orange-100 text-orange-700 ring-orange-200 dark:bg-orange-500/15 dark:text-orange-200 dark:ring-orange-400/30',
    gradiente: 'from-orange-400 to-red-600',
  },
  water: {
    rotulo: 'Água',
    badge:
      'bg-sky-100 text-sky-700 ring-sky-200 dark:bg-sky-500/15 dark:text-sky-200 dark:ring-sky-400/30',
    gradiente: 'from-sky-400 to-blue-600',
  },
  electric: {
    rotulo: 'Elétrico',
    badge:
      'bg-amber-100 text-amber-800 ring-amber-200 dark:bg-amber-400/15 dark:text-amber-200 dark:ring-amber-300/30',
    gradiente: 'from-amber-300 to-yellow-500',
  },
  grass: {
    rotulo: 'Planta',
    badge:
      'bg-emerald-100 text-emerald-700 ring-emerald-200 dark:bg-emerald-500/15 dark:text-emerald-200 dark:ring-emerald-400/30',
    gradiente: 'from-emerald-400 to-green-600',
  },
  ice: {
    rotulo: 'Gelo',
    badge:
      'bg-cyan-100 text-cyan-700 ring-cyan-200 dark:bg-cyan-500/15 dark:text-cyan-200 dark:ring-cyan-400/30',
    gradiente: 'from-cyan-300 to-teal-400',
  },
  fighting: {
    rotulo: 'Lutador',
    badge:
      'bg-red-100 text-red-700 ring-red-200 dark:bg-red-500/15 dark:text-red-200 dark:ring-red-400/30',
    gradiente: 'from-red-500 to-rose-700',
  },
  poison: {
    rotulo: 'Venenoso',
    badge:
      'bg-purple-100 text-purple-700 ring-purple-200 dark:bg-purple-500/15 dark:text-purple-200 dark:ring-purple-400/30',
    gradiente: 'from-purple-400 to-fuchsia-600',
  },
  ground: {
    rotulo: 'Terra',
    badge:
      'bg-yellow-100 text-yellow-800 ring-yellow-200 dark:bg-yellow-600/15 dark:text-yellow-200 dark:ring-yellow-500/30',
    gradiente: 'from-yellow-500 to-amber-700',
  },
  flying: {
    rotulo: 'Voador',
    badge:
      'bg-indigo-100 text-indigo-700 ring-indigo-200 dark:bg-indigo-500/15 dark:text-indigo-200 dark:ring-indigo-400/30',
    gradiente: 'from-indigo-300 to-sky-500',
  },
  psychic: {
    rotulo: 'Psíquico',
    badge:
      'bg-pink-100 text-pink-700 ring-pink-200 dark:bg-pink-500/15 dark:text-pink-200 dark:ring-pink-400/30',
    gradiente: 'from-pink-400 to-rose-500',
  },
  bug: {
    rotulo: 'Inseto',
    badge:
      'bg-lime-100 text-lime-800 ring-lime-200 dark:bg-lime-500/15 dark:text-lime-200 dark:ring-lime-400/30',
    gradiente: 'from-lime-400 to-green-600',
  },
  rock: {
    rotulo: 'Pedra',
    badge:
      'bg-amber-100 text-amber-800 ring-amber-200 dark:bg-amber-700/20 dark:text-amber-200 dark:ring-amber-500/30',
    gradiente: 'from-stone-500 to-amber-700',
  },
  ghost: {
    rotulo: 'Fantasma',
    badge:
      'bg-violet-100 text-violet-700 ring-violet-200 dark:bg-violet-500/15 dark:text-violet-200 dark:ring-violet-400/30',
    gradiente: 'from-violet-500 to-indigo-700',
  },
  dragon: {
    rotulo: 'Dragão',
    badge:
      'bg-blue-100 text-blue-700 ring-blue-200 dark:bg-blue-500/15 dark:text-blue-200 dark:ring-blue-400/30',
    gradiente: 'from-blue-500 to-indigo-700',
  },
  dark: {
    rotulo: 'Sombrio',
    badge:
      'bg-slate-200 text-slate-800 ring-slate-300 dark:bg-slate-700/40 dark:text-slate-100 dark:ring-slate-500/40',
    gradiente: 'from-slate-700 to-slate-900',
  },
  steel: {
    rotulo: 'Aço',
    badge:
      'bg-zinc-100 text-zinc-700 ring-zinc-200 dark:bg-zinc-500/15 dark:text-zinc-200 dark:ring-zinc-400/30',
    gradiente: 'from-zinc-400 to-slate-600',
  },
  fairy: {
    rotulo: 'Fada',
    badge:
      'bg-rose-100 text-rose-700 ring-rose-200 dark:bg-rose-500/15 dark:text-rose-200 dark:ring-rose-400/30',
    gradiente: 'from-rose-300 to-pink-500',
  },
  desconhecido: {
    rotulo: 'Desconhecido',
    badge:
      'bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700',
    gradiente: 'from-slate-400 to-slate-600',
  },
}

/** Ordem "de manual" dos 18 tipos clássicos, usada para ordenar o filtro. */
export const ORDEM_TIPOS = [
  'normal',
  'fire',
  'water',
  'electric',
  'grass',
  'ice',
  'fighting',
  'poison',
  'ground',
  'flying',
  'psychic',
  'bug',
  'rock',
  'ghost',
  'dragon',
  'dark',
  'steel',
  'fairy',
]

/** Nome do tipo em português quando existir, senão o próprio identificador. */
export function rotuloTipo(tipo) {
  return coresPorTipo[tipo]?.rotulo ?? capitalizar(String(tipo ?? 'desconhecido'))
}

/** Extrai o id numérico de uma URL da PokeAPI (`.../pokemon/25/` -> 25). */
export function idDeUrl(url) {
  if (!url) return 0
  const partes = String(url).split('/').filter(Boolean)
  return Number(partes[partes.length - 1]) || 0
}

/** "pikachu" -> "Pikachu"; "mr-mime" -> "Mr-Mime"; "ho-oh" -> "Ho-Oh". */
export function capitalizar(texto) {
  if (!texto) return ''
  return String(texto)
    .split('-')
    .map((parte) => parte.charAt(0).toUpperCase() + parte.slice(1))
    .join('-')
}

/** Altura vem em decímetros na PokeAPI: 7 -> "0,7 m". */
export function formatarAltura(decimetros) {
  if (typeof decimetros !== 'number') return '—'
  return `${(decimetros / 10).toFixed(1).replace('.', ',')} m`
}

/** Peso vem em hectogramas na PokeAPI: 69 -> "6,9 kg". */
export function formatarPeso(hectogramas) {
  if (typeof hectogramas !== 'number') return '—'
  return `${(hectogramas / 10).toFixed(1).replace('.', ',')} kg`
}

/** 25 -> "#025" (padrão de numeração da Pokédex). */
export function formatarNumeroPokedex(id) {
  const numero = Number(id)
  if (!Number.isFinite(numero) || numero <= 0) return '#---'
  return `#${String(numero).padStart(3, '0')}`
}

/** Arte oficial (a maior), com fallback para o sprite pequeno. */
export function imagemOficial(id) {
  return `${URL_SPRITES}/other/official-artwork/${id}.png`
}

/** Sprite pequeno, usado como fallback e em miniaturas. */
export function imagemSprite(id) {
  return `${URL_SPRITES}/${id}.png`
}

/** Nome canônico de cada stat da PokeAPI em português. */
export const rotulosStats = {
  hp: 'HP',
  attack: 'Ataque',
  defense: 'Defesa',
  'special-attack': 'Ataque Esp.',
  'special-defense': 'Defesa Esp.',
  speed: 'Velocidade',
}

/** Texto curto para um stat: usa o dicionário e cai num fallback legível. */
export function rotuloStat(nome) {
  return rotulosStats[nome] ?? capitalizar(String(nome ?? '').replace(/-/g, ' '))
}

/** Classificação qualitativa de um stat, usada nas cores da StatBar. */
export function nivelStat(valor) {
  if (valor >= 110) return 'excelente'
  if (valor >= 80) return 'bom'
  if (valor >= 50) return 'medio'
  return 'baixo'
}
