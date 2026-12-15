import { createBrowserRouter } from 'react-router'
import type { RouteObject } from 'react-router'
import { Layout } from './components/Layout'
import { NotFoundPage } from './pages/NotFoundPage'
import { PokemonPage } from './pages/PokemonPage'
import { SearchPage } from './pages/SearchPage'
import { TeamPage } from './pages/TeamPage'

export const routes: RouteObject[] = [
    {
        element: <Layout />,
        children: [
            { index: true, element: <SearchPage /> },
            { path: 'pokemon/:name', element: <PokemonPage /> },
            { path: 'equipe', element: <TeamPage /> },
            { path: '*', element: <NotFoundPage /> }
        ]
    }
]

export const router = createBrowserRouter(routes)