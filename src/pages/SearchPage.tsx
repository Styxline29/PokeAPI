import { useState } from 'react'
import { useNavigate } from 'react-router'

export const SearchPage = () => {
    const [name, setName] = useState('')
    const navigate = useNavigate()

    return (
        <div className="search-card">
            <h1>Rechercher un Pokémon</h1>
            <p className="search-description">Trouvez votre Pokémon et composez votre équipe !</p>

            <form className="search-form" onSubmit={e => {
                e.preventDefault()
                if (name.trim()) {
                    navigate(`/pokemon/${name.trim().toLowerCase()}`)
                }
            }}>
                <input value={name} onChange={e => setName(e.target.value)}
                    placeholder="Ex : Pikachu, Mewtwo..." aria-label="Nom du Pokémon" />

                <button type="submit" disabled={!name.trim()}>
                    Rechercher
                </button>
            </form>
        </div>
    )
}