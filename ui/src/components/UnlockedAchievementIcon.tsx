import Link from "./Link"
import AchievementIcon from "./AchievementIcon"
import { AchievementImageSize } from "./AchievementIcon/utils"

const UnlockedAchievementIcon = ({
    player,
    unlockedAchievement,
    size = "sm",
}: {
    player: string
    unlockedAchievement: PlayerUnlockedAchievement
    size?: AchievementImageSize
}) => {
    return (
        <Link to={`/Player/${player}/Game/${unlockedAchievement.game.id}`}>
            <AchievementIcon
                game={unlockedAchievement.game.id}
                achievement={unlockedAchievement.achievement}
                unlocked={true}
                size={size}
            />
        </Link>
    )
}

export default UnlockedAchievementIcon
