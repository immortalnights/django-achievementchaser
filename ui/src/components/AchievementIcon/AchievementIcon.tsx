import { Typography, Tooltip } from "@mui/material"
import dayjs from "dayjs"
import { formatDate, getRelativeTime } from "@/dayjsUtilities"
import { type AchievementImageSize, normalizeAchievementIconUrl } from "./utils"

export const AchievementImage = ({
    game,
    achievement,
    unlocked,
    size = "sm",
}: {
    game: Pick<Game, "id" | "name">
    achievement: Achievement
    unlocked: boolean
    size?: AchievementImageSize
}) => {
    let sizePx = 32
    if (size === "sm") {
        sizePx = 32
    } else {
        sizePx = 64
    }

    return (
        <img
            src={normalizeAchievementIconUrl(
                game.id,
                unlocked ? achievement.iconUrl : achievement.iconGrayUrl
            )}
            style={{ display: "block", width: sizePx, height: sizePx }}
        />
    )
}

const AchievementTitle = ({
    achievement,
    unlockedDatetime,
}: {
    achievement: Achievement
    unlockedDatetime?: string
}) => {
    let subTitle: string | undefined
    if (unlockedDatetime) {
        const unlockedDate = dayjs(unlockedDatetime)
        subTitle = `Unlocked: ${formatDate(unlockedDate)} (${getRelativeTime(
            unlockedDate
        )})`
    } else if (achievement.globalPercentage) {
        subTitle = `Difficulty: ${achievement.globalPercentage.toFixed(2)}%`
    }

    return (
        <>
            <Typography>{achievement.displayName}</Typography>
            {subTitle && <Typography fontSize="small">{subTitle}</Typography>}
        </>
    )
}

const AchievementIcon = ({
    game,
    achievement,
    unlocked = false,
    size = "sm",
}: {
    game: Pick<Game, "id" | "name">
    achievement: Achievement
    unlocked?: boolean | string
    size?: AchievementImageSize
}) => {
    return (
        <Tooltip
            title={
                <AchievementTitle
                    achievement={achievement}
                    unlockedDatetime={
                        typeof unlocked === "string" ? unlocked : undefined
                    }
                />
            }
            arrow
        >
            <AchievementImage
                game={game}
                achievement={achievement}
                unlocked={!!unlocked}
                size={size}
            />
        </Tooltip>
    )
}

export default AchievementIcon
