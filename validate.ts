import { z } from "zod";

export const OrgSettingsSchema = z.object({
  orgId: z.string().uuid(),
  usageBasedEnabled: z.boolean(),
  spendLimitCents: z.number().int().min(0).max(1_000_000).optional(),
  notifyAdminOnOverage: z.boolean().default(true),
  allowedRepos: z.array(z.string()).max(500).optional(),
});

export type OrgSettings = z.infer<typeof OrgSettingsSchema>;

export function parseOrgSettings(raw: unknown): OrgSettings {
  return OrgSettingsSchema.parse(raw);
}
