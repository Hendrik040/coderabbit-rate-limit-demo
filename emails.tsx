import * as React from "react";

type RateLimitEmailProps = {
  orgName: string;
  prCount: number;
  resetTime: string;
  upgradeUrl: string;
};

export const RateLimitEmail = ({
  orgName, prCount, resetTime, upgradeUrl
}: RateLimitEmailProps) => (
  <div style={{ fontFamily: "sans-serif", maxWidth: 600 }}>
    <h2>You've reached your PR review limit</h2>
    <p>
      <strong>{orgName}</strong> has used all {prCount} PR reviews included
      in your current plan. Reviews will resume at {resetTime}.
    </p>
    <p>
      To keep reviews flowing without waiting, enable{" "}
      <strong>usage-based pricing</strong> — you'll only be charged for
      reviews beyond your plan limit.
    </p>
    <a href={upgradeUrl} style={{ background: "#f97316", color: "#fff", padding: "12px 24px", borderRadius: 6, textDecoration: "none" }}>
      Enable pay-per-use
    </a>
  </div>
);
