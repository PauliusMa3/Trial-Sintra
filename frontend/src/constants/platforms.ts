export const PLATFORM_ICONS = {
  twitter: "𝕏",
  instagram: "📷",
  linkedin: "💼",
} as const;

export const PLATFORM_LABELS = {
  twitter: "Twitter/X",
  instagram: "Instagram",
  linkedin: "LinkedIn",
} as const;

export type Platform = keyof typeof PLATFORM_ICONS;

export const PLATFORMS: Platform[] = ["twitter", "instagram", "linkedin"];
