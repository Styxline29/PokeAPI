import { useParams } from 'react-router'
import { usePokemon } from '../hooks/usePokemon'
import { useTeam } from '../context/TeamContext'

export const PokemonPage = () => {
    const { name } = useParams()
    const { pokemon, loading, error } = usePokemon(name ?? '')
    const { team, dispatch } = useTeam()

    if (loading) {
        return <p>Chargement...</p>
    }

    if (error) {
        return <p>{error}</p>
    }

    if (!pokemon) {
        return <p>Aucun Pokémon trouvé</p>
    }

    const isInTeam = team.some(p => p.id === pokemon.id)
    const isTeamFull = team.length >= 6


    return (
        <div className="pokemon-card">
            <span className="pokemon-number">
                #{pokemon.id}
            </span>

            <h1>{pokemon.name}</h1>

            <img
                className="pokemon-image"
                src={pokemon.sprites.front_default ?? ''}
                alt={pokemon.name}
            />

            <div className="pokemon-types">
                {pokemon.types.map(t => (
                    <span
                        key={t.type.name}
                        className={`pokemon-type ${t.type.name}`}
                    >
                        {t.type.name}
                    </span>
                ))}
            </div>

            <div className="pokemon-info">
                <div>
                    <p>Taille</p>
                    <strong>{pokemon.height / 10} m</strong>
                </div>

                <div>
                    <p>Poids</p>
                    <strong>{pokemon.weight / 10} kg</strong>
                </div>
            </div>

            <button
                onClick={() => dispatch({
                    type: 'ADD_POKEMON',
                    payload: pokemon
                })}
                disabled={isInTeam || isTeamFull}
            >
                {isInTeam
                    ? 'Déjà dans mon équipe'
                    : isTeamFull
                        ? 'Équipe complète'
                        : 'Ajouter à mon équipe'}
            </button>
        </div>
    )
}