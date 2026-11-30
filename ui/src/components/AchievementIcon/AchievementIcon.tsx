import { Typography, Tooltip } from "@mui/material"
import dayjs from "dayjs"
import { formatDate, getRelativeTime } from "@/dayjsUtilities"
import { type AchievementImageSize, normalizeAchievementIconUrl } from "./utils"
import BorderedImage from "../BorderedImage"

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
        <BorderedImage
            src={normalizeAchievementIconUrl(
                game.id,
                unlocked ? achievement.iconUrl : achievement.iconGrayUrl
            )}
            style={{ display: "block", width: sizePx, height: sizePx }}
        />
    )
}

const AchievementTitle = ({
    game,
    achievement,
    unlockedDatetime,
}: {
    game: Pick<Game, "id" | "name">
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
            <Typography>
                {game.name} - {achievement.displayName}
            </Typography>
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
                    game={game}
                    achievement={achievement}
                    unlockedDatetime={
                        typeof unlocked === "string" ? unlocked : undefined
                    }
                />
            }
            arrow
        >
            <span>
                <AchievementImage
                    game={game}
                    achievement={achievement}
                    unlocked={!!unlocked}
                    size={size}
                />
            </span>
        </Tooltip>
    )
}

export default AchievementIcon
