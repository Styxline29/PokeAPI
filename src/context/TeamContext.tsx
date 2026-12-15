import { createContext, useContext, useReducer, useEffect } from 'react'
import type { ReactNode, Dispatch } from 'react'
import { teamReducer, initialState } from '../reducers/teamReducer'
import type { TeamState, TeamAction } from '../reducers/teamReducer'

type TeamContextType = {
    team: TeamState
    dispatch: Dispatch<TeamAction>
}

const TeamContext = createContext<TeamContextType | undefined>(undefined)

export const TeamProvider = ({ children }: { children: ReactNode }) => {
    const [team, dispatch] = useReducer(teamReducer, initialState, () => {
        const savedTeam = localStorage.getItem('pokemonTeam')
        return savedTeam ? JSON.parse(savedTeam) : initialState
    })

    useEffect(() => {
        localStorage.setItem('pokemonTeam', JSON.stringify(team))
    }, [team])

    return (
        <TeamContext.Provider value={{ team, dispatch }}>
            {children}
        </TeamContext.Provider>
    )
}

export const useTeam = () => {
    const context = useContext(TeamContext)
    if (!context) {
        throw new Error('useTeam doit être utilisé dans un TeamProvider')
    }
    return context
}