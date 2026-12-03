import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import StatBar from '../components/pokemon/StatBar'
import TypeBadge from '../components/pokemon/TypeBadge'
import Alert from '../components/ui/Alert'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import EmptyState from '../components/ui/EmptyState'
import Skeleton from '../components/ui/Skeleton'
import Spinner from '../components/ui/Spinner'
import useFavoritos from '../hooks/useFavoritos'
import { fetchPokemon, NotFoundError } from '../services/api'
import { cn } from '../utils/cn'
import {
  capitalizar,
  coresPorTipo,
  formatarAltura,
  formatarNumeroPokedex,
  formatarPeso,
} from '../utils/pokemon'

const PRIMEIRO_ID = 1
const ULTIMO_ID = 1025

export default function PokemonDetalhe() {
  const { id } = useParams()
  const numero = Number(id)

  const [pokemon, setPokemon] = useState(null)
  const [status, setStatus] = useState('carregando')
  const [erro, setErro] = useState(null)
  const [tentativa, setTentativa] = useState(0)

  const { ehFavorito, alternarFavorito } = useFavoritos()

  useEffect(() => {
    const controlador = new AbortController()
    let ativo = true

    setStatus('carregando')
    setErro(null)
    setPokemon(null)

    fetchPokemon(numero, { signal: controlador.signal })
      .then((dados) => {
        if (!ativo) return
        setPokemon(dados)
        setStatus('pronto')
      })
      .catch((falha) => {
        if (!ativo || falha?.name === 'AbortError') return
        setErro(falha)
        setStatus(falha instanceof NotFoundError ? 'nao-encontrado' : 'erro')
      })

    return () => {
      ativo = false
      controlador.abort()
    }
  }, [numero, tentativa])

  if (status === 'carregando') {
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Spinner rotulo="Carregando Pokémon…" className="mb-6" />
        <div className="grid gap-5 sm:grid-cols-2">
          <Skeleton className="h-72" />
          <div className="space-y-3">
            <Skeleton className="h-6 w-32" />
            <Skeleton className="h-10 w-56" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      </div>
    )
  }

  if (status === 'nao-encontrado') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <EmptyState
          titulo={`Pokémon #${id} não encontrado`}
          descricao="Esse número não existe na Pokédex nacional (ou a PokeAPI não conhece esse Pokémon)."
          acao={
            <>
              <Button as={Link} to="/pokedex">
                Voltar para a Pokédex
              </Button>
              <Button as={Link} to="/" variante="secundario">
                Ir para a home
              </Button>
            </>
          }
        />
      </div>
    )
  }

  if (status === 'erro') {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <Alert
          tipo="erro"
          titulo="Não foi possível carregar este Pokémon"
          mensagem={erro?.message ?? 'Tente novamente em alguns instantes.'}
          acao={
            <div className="flex flex-wrap gap-2">
              <Button tamanho="sm" onClick={() => setTentativa((valor) => valor + 1)}>
                Tentar novamente
              </Button>
              <Button as={Link} to="/pokedex" variante="secundario" tamanho="sm">
                Voltar para a Pokédex
              </Button>
            </div>
          }
        />
      </div>
    )
  }

  const nome = capitalizar(pokemon.nome)
  const tipoPrincipal = pokemon.tipos[0] ?? 'desconhecido'
  const cor = coresPorTipo[tipoPrincipal] ?? coresPorTipo.desconhecido
  const favorito = ehFavorito(pokemon.id)
  const anterior = numero > PRIMEIRO_ID ? numero - 1 : null
  const proximo = numero < ULTIMO_ID ? numero + 1 : null

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button as={Link} to="/pokedex" variante="fantasma" tamanho="sm">
          <span aria-hidden="true">←</span> Voltar para a Pokédex
        </Button>
        <p className="font-mono text-sm font-semibold text-slate-400 dark:text-slate-500">
          {formatarNumeroPokedex(pokemon.id)}
        </p>
      </div>

      <Card className="mt-5 overflow-hidden">
        <div className="relative">
          <div
            aria-hidden="true"
            className={cn('absolute inset-0 bg-gradient-to-br opacity-90', cor.gradiente)}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_70%_20%,rgba(255,255,255,0.35),transparent_55%)]"
          />
          <div className="relative grid gap-6 p-6 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] sm:items-center sm:p-8">
            <div className="flex items-center justify-center">
              <img
                src={pokemon.imagem}
                alt={`Ilustração oficial de ${nome}`}
                width="260"
                height="260"
                loading="lazy"
                decoding="async"
                className="h-48 w-48 animate-aparecer object-contain drop-shadow-2xl sm:h-60 sm:w-60"
              />
            </div>

            <div className="text-white">
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl">{nome}</h1>
              <div className="mt-3 flex flex-wrap gap-2">
                {pokemon.tipos.map((tipo) => (
                  <TypeBadge
                    key={tipo}
                    tipo={tipo}
                    className="!bg-white/20 !text-white !ring-white/30 backdrop-blur"
                  />
                ))}
              </div>

              <dl className="mt-6 grid grid-cols-2 gap-4 text-sm">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-widest text-white/70">
                    Altura
                  </dt>
                  <dd className="mt-1 text-lg font-bold">{formatarAltura(pokemon.altura)}</dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-widest text-white/70">
                    Peso
                  </dt>
                  <dd className="mt-1 text-lg font-bold">{formatarPeso(pokemon.peso)}</dd>
                </div>
              </dl>

              <button
                type="button"
                onClick={() => alternarFavorito(pokemon.id)}
                aria-pressed={favorito}
                className={cn(
                  'mt-6 inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-transparent',
                  favorito
                    ? 'bg-white text-rose-600 hover:bg-rose-50'
                    : 'bg-white/15 text-white ring-1 ring-inset ring-white/40 backdrop-blur hover:bg-white/25',
                )}
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill={favorito ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 20.5s-7.5-4.6-7.5-9.6A4.4 4.4 0 0 1 12 7.6a4.4 4.4 0 0 1 7.5 3.3c0 5-7.5 9.6-7.5 9.6Z" />
                </svg>
                {favorito ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
              </button>
            </div>
          </div>
        </div>
      </Card>

      <div className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]">
        <Card className="p-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Habilidades</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {pokemon.habilidades.length > 0 ? (
              pokemon.habilidades.map((habilidade) => (
                <li
                  key={habilidade.nome}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                >
                  {capitalizar(habilidade.nome)}
                  {habilidade.oculta ? (
                    <span className="rounded-full bg-violet-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-violet-700 dark:bg-violet-500/20 dark:text-violet-200">
                      oculta
                    </span>
                  ) : null}
                </li>
              ))
            ) : (
              <li className="text-sm text-slate-400">Nenhuma habilidade listada.</li>
            )}
          </ul>

          <h2 className="mt-8 text-base font-bold text-slate-900 dark:text-white">Resumo</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
            {nome} é um Pokémon do tipo {pokemon.tipos.map((tipo) => tipo).join(' / ') || '—'}. Os
            dados vêm da PokeAPI e são exibidos aqui sem cópia local: se a API atualiza, a página
            atualiza junto.
          </p>
        </Card>

        <Card className="p-6">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">Estatísticas base</h2>
          <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">
            Valores brutos da API, de 0 a 255.
          </p>
          <div className="mt-5 space-y-4">
            {pokemon.stats.map((stat) => (
              <StatBar key={stat.nome} nome={stat.nome} valor={stat.valor} />
            ))}
          </div>
        </Card>
      </div>

      <nav
        aria-label="Navegação entre Pokémon"
        className="mt-8 flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900"
      >
        {anterior ? (
          <Button as={Link} to={`/pokemon/${anterior}`} variante="secundario" tamanho="sm">
            <span aria-hidden="true">←</span> #{anterior}
          </Button>
        ) : (
          <Button variante="secundario" tamanho="sm" disabled>
            <span aria-hidden="true">←</span> Anterior
          </Button>
        )}

        <span className="text-xs font-semibold uppercase tracking-widest text-slate-400">
          {formatarNumeroPokedex(pokemon.id)}
        </span>

        {proximo ? (
          <Button as={Link} to={`/pokemon/${proximo}`} variante="secundario" tamanho="sm">
            #{proximo} <span aria-hidden="true">→</span>
          </Button>
        ) : (
          <Button variante="secundario" tamanho="sm" disabled>
            Próximo <span aria-hidden="true">→</span>
          </Button>
        )}
      </nav>
    </div>
  )
}
