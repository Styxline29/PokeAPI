import { useState, useEffect } from 'react'

export const usePokemon = (name: string) => {
    const [pokemon, setPokemon] = useState<Pokemon | null>(null)
    const [loading, setLoading] = useState(false)
    const [error, setError] = useState('')

    useEffect(() => {
        setLoading(true)
        setError('')
        setPokemon(null)

        fetch(`https://pokeapi.co/api/v2/pokemon/${name}`)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Pokémon introuvable')
                }
                return response.json()
            })
            .then(data => setPokemon(data))
            .catch(() => setError('Impossible de récupérer le Pokémon'))
            .finally(() => setLoading(false))
    }, [name])

    return { pokemon, loading, error }
}

export interface Pokemon {
    id: number
    name: string
    height: number
    weight: number
    sprites: {
        front_default: string | null
    }
    types: {
        type: {
            name: string
        }
    }[]
}