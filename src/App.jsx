import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './components/layout/Layout'
import { FavoritosProvider } from './contexts/FavoritosContext'
import { ThemeProvider } from './contexts/ThemeContext'
import Favoritos from './pages/Favoritos'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Pokedex from './pages/Pokedex'
import PokemonDetalhe from './pages/PokemonDetalhe'
import Sobre from './pages/Sobre'

// Em produção no GitHub Pages o app vive em /projeto-final-pokedex/,
// então o basename vem do `base` do Vite (VITE_BASE_PATH).
const base = (import.meta.env.BASE_URL || '/').replace(/\/$/, '')

/**
 * Providers por fora das rotas: tema e favoritos sobrevivem à navegação.
 * Todas as páginas são filhas de <Layout />, que renderiza o <Outlet />.
 */
export default function App() {
  return (
    <ThemeProvider>
      <FavoritosProvider>
        <BrowserRouter basename={base || '/'}>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/pokedex" element={<Pokedex />} />
              <Route path="/pokemon/:id" element={<PokemonDetalhe />} />
              <Route path="/favoritos" element={<Favoritos />} />
              <Route path="/sobre" element={<Sobre />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </FavoritosProvider>
    </ThemeProvider>
  )
}
