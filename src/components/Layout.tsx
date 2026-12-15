import { NavLink, Outlet } from 'react-router'
import { useTeam } from '../context/TeamContext'

export const Layout = () => {
    const { team } = useTeam()

    return (
        <div>
            <header className="header">
                <h1>Pokémon</h1>
                <nav className="navigation">
                    <NavLink to="/" end>Rechercher</NavLink>
                    <NavLink to="/equipe">Mon équipe ({team.length}/6)</NavLink>
                </nav>
            </header>
            <main>
                <Outlet />
            </main>
        </div>
    )
}