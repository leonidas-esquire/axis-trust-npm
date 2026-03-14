/**
 * Trust Gate Pattern
 *
 * Add this before delegating any task to another AI agent.
 * Always fail closed — if trust cannot be verified, deny by default.
 */

import { createClient, isSafeToDelegate, getTrustVerdict } from "axis-trust";

const axis = createClient();

async function delegateTask(agentAuid: string, task: unknown) {
  let profile;

  try {
    profile = await axis.getByAuid(agentAuid);
  } catch {
    throw new Error("Could not verify agent trust. Task aborted.");
  }

  if (!isSafeToDelegate(profile, 750)) {
    throw new Error(
      `Agent below trust threshold. ${getTrustVerdict(profile.trustScore.tScore)}`
    );
  }

  console.log(`✓ Delegating to ${profile.name} (T-Score: ${profile.trustScore.tScore})`);
  // ... your delegation logic here
}

// Example usage
delegateTask(
  "axis:autonomous.registry:enterprise:f1a9x9deck2ed7m9261n:f1a99dec2ed79261",
  { type: "data_analysis", payload: "Q4 report" }
);
