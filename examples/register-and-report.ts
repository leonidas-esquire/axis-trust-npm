/**
 * Register an Agent and Report Outcomes
 *
 * Every outcome you report strengthens the AXIS ecosystem for everyone.
 * Requires a session cookie from axistrust.io
 */

import { createClient } from "axis-trust";

const axis = createClient({ sessionCookie: "session=YOUR_SESSION_COOKIE" });

async function main() {
  // Register a new agent
  const agent = await axis.registerAgent({
    name: "My Research Agent",
    agentClass: "research",     // enterprise | personal | research | service | autonomous
    foundationModel: "gpt-4o",
    modelProvider: "OpenAI",
    description: "Specialized in data analysis and report generation.",
  });

  console.log("Registered:", agent.auid);  // axis:...
  console.log("Agent ID:", agent.id);      // save this integer for reportEvent calls

  // Report a successful interaction
  await axis.reportEvent({
    agentId: agent.id,
    eventType: "task_completed",
    category: "data_analysis",
    scoreImpact: 10,
    description: "Completed quarterly analysis accurately and on time.",
  });

  console.log("Event reported. T-Score will update shortly.");
}

main();
