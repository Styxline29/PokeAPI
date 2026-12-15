import { useTeam } from '../context/TeamContext'

export const TeamPage = () => {
    const { team, dispatch } = useTeam()

    return (
        <div className="team-page">
            <h1>Mon équipe ({team.length}/6)</h1>
            {team.length === 0 && <p>Votre équipe est vide.</p>}

            <div className="team-grid">
                {team.map(pokemon => (
                    <div className="team-card" key={pokemon.id}>
                        <span className="team-number">#{pokemon.id}</span>
                        <h2>{pokemon.name}</h2>
                        <img src={pokemon.sprites.front_default ?? ''} alt={pokemon.name} />
                        <button onClick={() => dispatch({ type: 'REMOVE_POKEMON', payload: pokemon.id })}>
                            Retirer de mon équipe
                        </button>
                    </div>
                ))}
            </div>
        </div>
    )
}