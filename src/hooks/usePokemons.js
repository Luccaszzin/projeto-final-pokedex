import { useCallback, useEffect, useState } from 'react'
import { carregarPagina } from '../services/api'

const ESTADO_INICIAL = {
  status: 'carregando',
  pokemons: [],
  total: 0,
  erro: null,
}

/**
 * Orquestra o carregamento de uma página da Pokédex.
 * Cada mudança de `pagina`, `busca` ou `tipo` cancela a requisição anterior
 * com AbortController — sem isso, uma resposta lenta pode sobrescrever
 * o resultado de uma busca mais recente (race condition clássica).
 */
export default function usePokemons({ pagina = 1, busca = '', tipo = '' } = {}) {
  const [estado, setEstado] = useState(ESTADO_INICIAL)
  const [tentativa, setTentativa] = useState(0)

  useEffect(() => {
    const controlador = new AbortController()
    let ativo = true

    setEstado((anterior) => ({ ...anterior, status: 'carregando', erro: null }))

    carregarPagina({ pagina, busca, tipo, signal: controlador.signal })
      .then(({ pokemons, total }) => {
        if (!ativo) return
        setEstado({ status: 'pronto', pokemons, total, erro: null })
      })
      .catch((erro) => {
        if (!ativo || erro?.name === 'AbortError') return
        setEstado({ status: 'erro', pokemons: [], total: 0, erro })
      })

    return () => {
      ativo = false
      controlador.abort()
    }
  }, [pagina, busca, tipo, tentativa])

  const tentarNovamente = useCallback(() => setTentativa((valor) => valor + 1), [])

  return { ...estado, tentarNovamente }
}
