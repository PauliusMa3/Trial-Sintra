import type { Tone } from "../api";

export const TONE_OPTIONS: { value: Tone; label: string; description: string }[] = [
  { value: "professional", label: "Professional", description: "Polished and business-like" },
  { value: "friendly", label: "Friendly", description: "Warm and conversational" },
  { value: "enthusiastic", label: "Enthusiastic", description: "Energetic and passionate" },
  { value: "informative", label: "Informative", description: "Educational and value-focused" },
  { value: "casual", label: "Casual", description: "Relaxed and down-to-earth" },
  { value: "urgent", label: "Urgent", description: "Action-driven for sales & promos" },
];
