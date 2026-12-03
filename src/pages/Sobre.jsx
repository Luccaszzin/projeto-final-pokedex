import { Link } from 'react-router-dom'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

const tecnologias = [
  { nome: 'React 18.3.1', papel: 'Componentes, hooks e Context API' },
  { nome: 'React Router 6.30.6', papel: 'Rotas, Layout com Outlet e NavLink ativo' },
  { nome: 'Vite 5.4.21', papel: 'Dev server e build de produção' },
  { nome: 'Tailwind CSS 3.4.19', papel: 'Design system e dark mode por classe' },
]

const aprendizados = [
  {
    titulo: 'Contexto não é estado global de tudo',
    texto:
      'Tema e favoritos são valores que MUITAS telas leem e poucas escrevem — o caso ideal para Context. Já o estado de um formulário fica no componente, porque ninguém mais precisa dele.',
  },
  {
    titulo: 'Requisição cancelada é bug evitado',
    texto:
      'Cada troca de página ou de termo de busca cancela a requisição anterior com AbortController. Sem isso, uma resposta lenta sobrescreve o resultado de uma busca mais nova.',
  },
  {
    titulo: 'O primeiro paint do tema escuro',
    texto:
      'Se a classe `dark` só é aplicada depois do React montar, a tela pisca branca. A solução foi um script minúsculo no index.html que aplica o tema antes de qualquer CSS pintar.',
  },
  {
    titulo: 'Deploy de SPA também é código',
    texto:
      'Abrir /pokemon/25 direto no servidor estático devolve 404 se não existir fallback. Por isso o repositório tem `public/_redirects` (Netlify) e `vercel.json` (Vercel).',
  },
]

export default function Sobre() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <header>
        <Badge cor="violet">Entregáveis 7 e 8</Badge>
        <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
          Sobre o projeto
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
          A <strong>PokéDex Trilha</strong> é o projeto final da trilha React do curso de
          Desenvolvimento de Interfaces Dinâmicas e Reativas. Ela reúne, num app só, tudo o que foi
          construído nos entregáveis anteriores: componentes reutilizáveis, estado, efeitos, rotas e
          consumo de API.
        </p>
      </header>

      <Card className="mt-8 p-6 sm:p-8">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">O que o app faz</h2>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <li className="flex gap-3">
            <span aria-hidden="true" className="mt-1 text-indigo-600 dark:text-indigo-400">
              ▸
            </span>
            Lista 24 Pokémon por página direto da PokeAPI, com busca por nome ou número e filtro por
            tipo.
          </li>
          <li className="flex gap-3">
            <span aria-hidden="true" className="mt-1 text-indigo-600 dark:text-indigo-400">
              ▸
            </span>
            Página de detalhes com arte oficial, tipos, altura, peso, habilidades e as seis
            estatísticas base em barras animadas.
          </li>
          <li className="flex gap-3">
            <span aria-hidden="true" className="mt-1 text-indigo-600 dark:text-indigo-400">
              ▸
            </span>
            Favoritos persistidos no <code>localStorage</code> e tema claro/escuro que respeita a
            preferência do sistema na primeira visita.
          </li>
          <li className="flex gap-3">
            <span aria-hidden="true" className="mt-1 text-indigo-600 dark:text-indigo-400">
              ▸
            </span>
            Layout responsivo com menu hamburguer, skeletons durante o carregamento e fallback de SPA
            para o deploy.
          </li>
        </ul>
      </Card>

      <section className="mt-10">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Tecnologias</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          {tecnologias.map((item) => (
            <Card key={item.nome} className="p-4">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.nome}</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{item.papel}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Aprendizados</h2>
        <div className="mt-4 space-y-4">
          {aprendizados.map((item) => (
            <Card key={item.titulo} className="p-5">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-white">{item.titulo}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                {item.texto}
              </p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-10">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Reflexões</h2>
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          <p>
            Separar <code>pages</code>, <code>components</code> e <code>services</code> parece
            burocracia enquanto o projeto tem três telas. Com seis rotas, isso vira a diferença entre
            achar um problema em minutos ou em uma tarde: quando a PokeAPI mudou o formato de um
            campo, só um arquivo precisou mudar.
          </p>
          <p>
            Documentar e publicar é o que transforma o projeto em prova. Um link que abre e funciona
            vale mais do que qualquer descrição — e o README é onde essa prova começa. As duas
            reflexões completas estão no{' '}
            <a
              className="font-semibold text-indigo-600 underline underline-offset-4 hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
              href="https://github.com/Luccaszzin/projeto-final-pokedex#readme"
              target="_blank"
              rel="noreferrer"
            >
              README do repositório
            </a>
            .
          </p>
        </div>
      </section>

      <div className="mt-10 flex flex-wrap gap-3">
        <Button as={Link} to="/pokedex">
          Abrir a Pokédex
        </Button>
        <Button
          as="a"
          href="https://github.com/Luccaszzin/projeto-final-pokedex"
          target="_blank"
          rel="noreferrer"
          variante="secundario"
        >
          Ver o repositório
        </Button>
      </div>
    </div>
  )
}
