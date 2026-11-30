import { Stack, Typography, Tooltip } from "@mui/material"
import Link from "./Link"
import { getRelativeTime } from "@/dayjsUtilities"
import BorderedImage from "./BorderedImage"
import SkeletonList from "./SkeletonList"
import { useQuery } from "graphql-hooks"
import { playerGames } from "@/api/documents"
import { unwrapEdges } from "@/api/utils"

const IMAGE_BASE_URL =
    "http://media.steampowered.com/steamcommunity/public/images/apps"

const RecentlyPlayedGame = ({
    player,
    ownedGame,
}: {
    player: string
    ownedGame: PlayerOwnedGame
}) => {
    const lastPlayed = ownedGame.lastPlayed
        ? getRelativeTime(ownedGame.lastPlayed)
        : "Never"

    const game = ownedGame.game

    if (!game) {
        throw Error("Owned game missing game information")
    }

    return (
        <Tooltip title={`${game.name} last played ${lastPlayed}`} arrow>
            <Link to={`/Player/${player}/Game/${game.id}`}>
                <BorderedImage
                    // title={`${game.name} last played ${lastPlayed}`}
                    src={`${IMAGE_BASE_URL}/${game.id}/${game.imgIconUrl}.jpg`}
                    style={{ display: "block", width: "32px", height: "32px" }}
                />
            </Link>
        </Tooltip>
    )
}

const RecentlyPlayedGames = ({ player }: { player: string }) => {
    const { data } = useQuery<PlayerQueryResponse>(playerGames, {
        variables: { player, orderBy: "-lastPlayed", limit: 6 },
    })

    const games = data && unwrapEdges(data.player?.games)

    return (
        <>
            <Typography variant="subtitle1" textTransform="uppercase">
                Recently Played
            </Typography>
            <Stack
                direction="row"
                useFlexGap
                gap={1}
                justifyContent="space-between"
                alignItems="center"
            >
                {games ? (
                    games.map((ownedGame) => (
                        <RecentlyPlayedGame
                            key={ownedGame.game.id}
                            player={player}
                            ownedGame={ownedGame}
                        />
                    ))
                ) : (
                    <SkeletonList count={6} />
                )}

                <Link to={`/Player/${player}/RecentGames`}>
                    <Typography fontSize={"small"}>more...</Typography>
                </Link>
            </Stack>
        </>
    )
}

export default RecentlyPlayedGames
