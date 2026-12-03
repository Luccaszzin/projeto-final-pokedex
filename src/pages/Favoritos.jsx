import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import PokemonGrid from '../components/pokemon/PokemonGrid'
import Alert from '../components/ui/Alert'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
import useFavoritos from '../hooks/useFavoritos'
import { fetchPokemon } from '../services/api'

export default function Favoritos() {
  const { favoritos, total, limparFavoritos } = useFavoritos()
  const [pokemons, setPokemons] = useState([])
  const [carregando, setCarregando] = useState(false)
  const [erro, setErro] = useState(null)

  // Só temos os ids salvos: os detalhes são buscados de novo na PokeAPI.
  useEffect(() => {
    if (favoritos.length === 0) {
      setPokemons([])
      setCarregando(false)
      setErro(null)
      return
    }

    const controlador = new AbortController()
    let ativo = true

    setCarregando(true)
    setErro(null)

    Promise.allSettled(
      favoritos.map((id) => fetchPokemon(id, { signal: controlador.signal })),
    ).then((resultados) => {
      if (!ativo || controlador.signal.aborted) return

      const encontrados = resultados
        .filter((item) => item.status === 'fulfilled')
        .map((item) => item.value)

      setPokemons(encontrados)
      setCarregando(false)

      if (encontrados.length === 0) {
        setErro(new Error('Não foi possível carregar os detalhes dos seus favoritos agora.'))
      }
    })

    return () => {
      ativo = false
      controlador.abort()
    }
  }, [favoritos])

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <header className="flex flex-wrap items-end justify-between gap-4">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
            Sua coleção
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Favoritos
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-slate-500 sm:text-base dark:text-slate-400">
            {total === 0
              ? 'Os Pokémon que você favoritar ficam guardados neste navegador, mesmo depois de fechar a aba.'
              : `Você tem ${total} ${total === 1 ? 'Pokémon salvo' : 'Pokémon salvos'}. Toque no coração de um card para remover.`}
          </p>
        </div>

        {total > 0 ? (
          <Button variante="secundario" tamanho="sm" onClick={limparFavoritos}>
            <svg
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 7h16M9 7V5h6v2M6 7l1 13h10l1-13" />
            </svg>
            Limpar favoritos
          </Button>
        ) : null}
      </header>

      <div className="mt-8">
        {erro && pokemons.length === 0 ? (
          <Alert
            tipo="aviso"
            titulo="Favoritos indisponíveis"
            mensagem={erro.message}
            acao={
              <Button as={Link} to="/pokedex" tamanho="sm">
                Explorar a Pokédex
              </Button>
            }
          />
        ) : total === 0 ? (
          <EmptyState
            titulo="Nenhum favorito por aqui ainda"
            descricao="Abra a Pokédex, encontre seus Pokémon preferidos e toque no coração. Eles aparecem aqui na ordem em que foram salvos."
            acao={
              <>
                <Button as={Link} to="/pokedex">
                  Explorar a Pokédex
                </Button>
                <Button as={Link} to="/" variante="secundario">
                  Voltar para a home
                </Button>
              </>
            }
          />
        ) : (
          <PokemonGrid
            pokemons={pokemons}
            carregando={carregando || (pokemons.length === 0 && Boolean(total))}
            quantidadeEsqueleto={Math.min(Math.max(total, 1), 8)}
          />
        )}
      </div>
    </div>
  )
}
