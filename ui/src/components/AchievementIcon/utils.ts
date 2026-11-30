const ACHIEVEMENT_ICON_BASE_URL =
    "https://shared.akamai.steamstatic.com/community_assets/public/images/apps"

export type AchievementImageSize = "sm" | "md"

export const normalizeAchievementIconUrl = (iconUrl: string) => {
    // Remove the path but keep the filename and extension
    const filename = iconUrl.split("/").pop()
    return `${ACHIEVEMENT_ICON_BASE_URL}/${filename}`
}
