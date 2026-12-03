import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-3xl flex-col items-center px-4 py-20 text-center sm:px-6 lg:px-8">
      <p className="font-mono text-7xl font-extrabold tracking-tight text-indigo-600 sm:text-8xl dark:text-indigo-400">
        404
      </p>
      <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
        Essa rota não existe na Pokédex
      </h1>
      <p className="mt-3 max-w-md text-sm leading-relaxed text-slate-500 sm:text-base dark:text-slate-400">
        O endereço que você tentou abrir não corresponde a nenhuma página do app. Pode ser um link
        antigo, um erro de digitação ou um Pokémon que fugiu.
      </p>

      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button as={Link} to="/">
          Voltar para a home
        </Button>
        <Button as={Link} to="/pokedex" variante="secundario">
          Ir para a Pokédex
        </Button>
      </div>

      <p className="mt-10 text-xs text-slate-400 dark:text-slate-500">
        Dica: os detalhes de um Pokémon ficam em <code>/pokemon/25</code>, por exemplo.
      </p>
    </div>
  )
}
