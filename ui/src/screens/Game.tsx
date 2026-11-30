import GameHeader from "@/components/GameHeader"
import { useLoaderData } from "react-router-dom"
import GameAchievements from "@/components/GameAchievements"

const GameScreen = () => {
    const game = useLoaderData<Game | undefined>()

    if (!game) {
        throw new Error("Failed to load game")
    }

    document.title = `${game.name} · Achievement Chaser`

    return (
        <>
            <GameHeader game={game} />
            <GameAchievements
                game={game}
                achievements={game.achievements ?? []}
            />
        </>
    )
}

export default GameScreen
