type Flag = {
  name: string;
  enabled: boolean;
  rolloutPercent?: number;
};

const flags: Record<string, Flag> = {
  usageBasedPricing: { name: "usageBasedPricing", enabled: true, rolloutPercent: 100 },
  newDashboard: { name: "newDashboard", enabled: true, rolloutPercent: 20 },
  aiSuggestions: { name: "aiSuggestions", enabled: false },
};

export function isEnabled(flagName: string, userId?: string): boolean {
  const flag = flags[flagName];
  if (!flag || !flag.enabled) return false;
  if (!flag.rolloutPercent || flag.rolloutPercent === 100) return true;
  if (!userId) return false;
  const hash = userId.split("").reduce((acc, c) => acc + c.charCodeAt(0), 0);
  return (hash % 100) < flag.rolloutPercent;
}
