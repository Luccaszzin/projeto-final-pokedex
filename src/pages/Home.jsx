import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import PokemonGrid from '../components/pokemon/PokemonGrid'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import { fetchPokemon } from '../services/api'

// Seis Pokémon icônicos para o carrossel de destaques da home.
const IDS_DESTAQUES = [1, 4, 7, 25, 39, 133]

const recursos = [
  {
    titulo: 'Busca com debounce',
    descricao:
      'Digite um nome ou o número da Pokédex: a consulta só dispara 400 ms depois da última tecla, evitando uma requisição por caractere.',
    icone: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm9 16-3.6-3.6',
  },
  {
    titulo: 'Tema claro e escuro',
    descricao:
      'O tema escolhido fica salvo no localStorage e é aplicado antes do primeiro paint, sem aquele flash branco ao recarregar.',
    icone: 'M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z',
  },
  {
    titulo: 'Favoritos persistentes',
    descricao:
      'Toque no coração para montar sua coleção. Os ids ficam no localStorage e continuam lá quando você volta ao site.',
    icone:
      'M12 20.5s-7.5-4.6-7.5-9.6A4.4 4.4 0 0 1 12 7.6a4.4 4.4 0 0 1 7.5 3.3c0 5-7.5 9.6-7.5 9.6Z',
  },
  {
    titulo: 'Rotas de verdade',
    descricao:
      'React Router com links compartilháveis em /pokemon/25, fallback de SPA no deploy e uma página 404 para endereços inválidos.',
    icone: 'M4 7h16M4 12h10M4 17h7',
  },
]

export default function Home() {
  const [consulta, setConsulta] = useState('')
  const [destaques, setDestaques] = useState([])
  const [carregando, setCarregando] = useState(true)
  const navegar = useNavigate()

  useEffect(() => {
    const controlador = new AbortController()

    Promise.allSettled(
      IDS_DESTAQUES.map((id) => fetchPokemon(id, { signal: controlador.signal })),
    ).then((resultados) => {
      if (controlador.signal.aborted) return
      setDestaques(
        resultados.filter((item) => item.status === 'fulfilled').map((item) => item.value),
      )
      setCarregando(false)
    })

    return () => controlador.abort()
  }, [])

  function aoBuscar(evento) {
    evento.preventDefault()
    const termo = consulta.trim()
    navegar(termo ? `/pokedex?busca=${encodeURIComponent(termo)}` : '/pokedex')
  }

  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-indigo-600 to-violet-600 dark:from-indigo-700 dark:via-indigo-800 dark:to-violet-800">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-violet-400/20 blur-3xl"
        />

        <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pb-20 sm:pt-20 lg:px-8">
          <Badge cor="violet" className="!bg-white/15 !text-white !ring-white/25">
            Entregáveis 7 e 8 · Semanas 14 a 16
          </Badge>

          <h1 className="mt-5 max-w-2xl text-4xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl">
            Sua Pokédex completa,
            <span className="block bg-gradient-to-r from-amber-200 to-white bg-clip-text text-transparent">
              feita em React.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-indigo-50/90 sm:text-lg">
            Rotas, Context API, tema persistido, favoritos e dados reais da PokeAPI. O projeto final
            da trilha React, do primeiro <code className="rounded bg-white/15 px-1.5 py-0.5">fetch</code>{' '}
            ao deploy.
          </p>

          <form onSubmit={aoBuscar} className="mt-8 flex max-w-xl flex-col gap-3 sm:flex-row">
            <label htmlFor="busca-rapida" className="sr-only">
              Buscar Pokémon por nome ou número
            </label>
            <Input
              id="busca-rapida"
              type="search"
              value={consulta}
              onChange={(evento) => setConsulta(evento.target.value)}
              placeholder="pikachu, 25, charmander…"
              autoComplete="off"
              className="h-12 border-white/20 bg-white/95 text-slate-800 placeholder:text-slate-400 focus:border-white focus:ring-white/40 dark:border-white/20 dark:bg-white/95 dark:text-slate-800"
            />
            <Button type="submit" tamanho="md" className="h-12 shrink-0 bg-white !text-indigo-700 hover:!bg-indigo-50">
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="7" />
                <path d="m20 20-3.6-3.6" />
              </svg>
              Buscar
            </Button>
          </form>

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-indigo-100">
            <span className="inline-flex items-center gap-2">
              <strong className="text-lg font-bold text-white">1.300+</strong> Pokémon
            </span>
            <span className="inline-flex items-center gap-2">
              <strong className="text-lg font-bold text-white">18</strong> tipos
            </span>
            <span className="inline-flex items-center gap-2">
              <strong className="text-lg font-bold text-white">6</strong> rotas
            </span>
            <Link
              to="/sobre"
              className="ml-auto inline-flex items-center gap-1 font-semibold text-white underline-offset-4 hover:underline"
            >
              Como foi feito
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
              Destaques da Pokédex
            </h2>
            <p className="mt-2 max-w-xl text-sm text-slate-500 dark:text-slate-400">
              Seis clássicos para começar. Cada card carrega da PokeAPI e já pode ser favoritado.
            </p>
          </div>
          <Button as={Link} to="/pokedex" variante="secundario" tamanho="sm">
            Ver todos
            <span aria-hidden="true">→</span>
          </Button>
        </div>

        <PokemonGrid
          pokemons={destaques}
          carregando={carregando}
          quantidadeEsqueleto={6}
          className="mt-8"
        />
      </section>

      <section className="border-y border-slate-200 bg-white py-14 sm:py-16 dark:border-slate-800 dark:bg-slate-900/40">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            O que tem debaixo do capô
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
            Cada decisão técnica deste projeto existe para resolver um problema real de interface.
          </p>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {recursos.map((recurso) => (
              <div
                key={recurso.titulo}
                className="rounded-2xl border border-slate-200 bg-slate-50/60 p-5 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-sm dark:border-slate-800 dark:bg-slate-900 dark:hover:border-indigo-500/40"
              >
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-100 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300">
                  <svg
                    className="h-5 w-5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d={recurso.icone} />
                  </svg>
                </span>
                <h3 className="mt-4 text-base font-semibold text-slate-900 dark:text-white">
                  {recurso.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {recurso.descricao}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-indigo-900 px-6 py-12 text-center sm:px-12 dark:from-slate-900 dark:to-indigo-950">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-indigo-500/20 blur-3xl"
          />
          <h2 className="relative text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Monte sua coleção agora
          </h2>
          <p className="relative mx-auto mt-3 max-w-xl text-sm text-indigo-100 sm:text-base">
            Explore a listagem completa, filtre por tipo e salve os seus favoritos — tudo funciona
            no tema claro e no escuro, no celular e no desktop.
          </p>
          <div className="relative mt-7 flex flex-wrap justify-center gap-3">
            <Button as={Link} to="/pokedex" className="!bg-white !text-indigo-800 hover:!bg-indigo-50">
              Abrir a Pokédex
            </Button>
            <Button
              as={Link}
              to="/favoritos"
              variante="fantasma"
              className="!text-white ring-1 ring-inset ring-white/30 hover:!bg-white/10"
            >
              Meus favoritos
            </Button>
          </div>
        </div>
      </section>
    </>
  )
}
