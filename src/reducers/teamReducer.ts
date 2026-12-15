import type { Pokemon } from '../hooks/usePokemon'

export type TeamState = Pokemon[]

export const initialState: TeamState = []

export type TeamAction =
    | { type: 'ADD_POKEMON'; payload: Pokemon }
    | { type: 'REMOVE_POKEMON'; payload: number }

export const teamReducer = (state: TeamState, action: TeamAction): TeamState => {
    switch (action.type) {
        case 'ADD_POKEMON':
            if (state.length >= 6) {
                return state
            }
            if (state.some(pokemon => pokemon.id === action.payload.id)) {
                return state
            }
            return [...state, action.payload]
        case 'REMOVE_POKEMON':
            return state.filter(pokemon => pokemon.id !== action.payload)
        default:
            return state
    }
}