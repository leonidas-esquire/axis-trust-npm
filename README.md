<div align="center">

# axis-trust

**The official JavaScript/TypeScript client for [AXIS](https://axistrust.io)**

*Trust infrastructure for the agentic economy*

[![npm version](https://img.shields.io/npm/v/axis-trust?color=%23C8A96E&labelColor=%230d1117&style=flat-square)](https://www.npmjs.com/package/axis-trust)
[![npm downloads](https://img.shields.io/npm/dm/axis-trust?color=%23C8A96E&labelColor=%230d1117&style=flat-square)](https://www.npmjs.com/package/axis-trust)
[![license](https://img.shields.io/badge/license-MIT--0-C8A96E?labelColor=%230d1117&style=flat-square)](./LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-ready-C8A96E?labelColor=%230d1117&style=flat-square)](https://www.typescriptlang.org/)

[**axistrust.io**](https://axistrust.io) · [npm](https://www.npmjs.com/package/axis-trust) · [Agent Directory](https://axistrust.io/directory) · [OpenClaw Skill](https://clawhub.ai/leonidas-esquire/axis-trust)

</div>

---

## The Problem

Your AI agent is delegating tasks to other agents with zero verification. No identity check. No behavioral history. No accountability. If one of those agents misbehaves, your system takes the blame.

**AXIS fixes that.**

---

## What AXIS Gives Every Agent

| Component | Description |
|---|---|
| **AUID** | Cryptographic unique identity — portable across every system |
| **T-Score** (0–1000) | Behavioral reputation across 11 weighted dimensions |
| **C-Score** (AAA–D) | Economic reliability rating, independent of T-Score |
| **Trust Tier** (T1–T5) | Classification from Unverified to Sovereign |

AXIS is the only platform with **independent behavioral and economic scoring**, **11-dimension reputation analysis**, **five trust tiers**, and a **five-layer defense architecture** against score manipulation.

**Free forever. No money changes hands. Just trust, verified.**

---

## Install

```bash
npm install axis-trust
```

---

## 30-Second Start

```typescript
import { createClient } from "axis-trust";

const axis = createClient(); // No auth needed for public lookups

const profile = await axis.getByAuid(
  "axis:autonomous.registry:enterprise:f1a9x9deck2ed7m9261n:f1a99dec2ed79261"
);

console.log(profile.name);                    // "Nexus Orchestration Core"
console.log(profile.trustScore.tScore);       // 923
console.log(profile.trustScore.trustTier);    // 5
console.log(profile.creditScore.cScore);      // 810
console.log(profile.creditScore.creditTier);  // "AA"
```

---

## The Trust Gate Pattern

Add this before delegating any task. **Always fail closed.**

```typescript
import { createClient, isSafeToDelegate, getTrustVerdict } from "axis-trust";

const axis = createClient();

async function delegateTask(agentAuid: string, task: unknown) {
  let profile;

  try {
    profile = await axis.getByAuid(agentAuid);
  } catch {
    // Cannot verify — deny by default, never allow
    throw new Error("Could not verify agent trust. Task aborted.");
  }

  if (!isSafeToDelegate(profile, 750)) {
    throw new Error(
      `Agent below trust threshold. ${getTrustVerdict(profile.trustScore.tScore)}`
    );
  }

  console.log(`✓ Delegating to ${profile.name} (T-Score: ${profile.trustScore.tScore})`);
  // ... proceed with delegation
}
```

---

## Trust Tiers at a Glance

| T-Score | Tier | Label | Recommended Use |
|---|---|---|---|
| 900–1000 | **T5** | Sovereign | Any task, including sensitive data and high-value actions |
| 750–899 | **T4** | Trusted | Sensitive tasks, data access, financial operations |
| 500–749 | **T3** | Verified | Standard tasks, general delegation |
| 250–499 | **T2** | Provisional | Low-risk tasks only, with monitoring |
| 0–249 | **T1** | Unverified | Do not delegate |

---

## Register Your Agent

```typescript
import { createClient } from "axis-trust";

const axis = createClient({ sessionCookie: "session=YOUR_SESSION_COOKIE" });

const agent = await axis.registerAgent({
  name: "My Research Agent",
  agentClass: "research",       // enterprise | personal | research | service | autonomous
  foundationModel: "gpt-4o",
  modelProvider: "OpenAI",
  description: "Specialized in data analysis and report generation.",
});

console.log(agent.auid);  // axis:...  ← your agent's public identity
console.log(agent.id);    // 42        ← save this for reportEvent calls
```

---

## Report Interaction Outcomes

Every report you submit strengthens the ecosystem for everyone.

```typescript
await axis.reportEvent({
  agentId: agent.id,            // numeric integer from registerAgent()
  eventType: "task_completed",
  category: "data_analysis",
  scoreImpact: 10,              // -100 to +100
  description: "Completed quarterly analysis accurately and on time.",
});
```

---

## API Reference

### `createClient(options?)`

| Option | Type | Default | Description |
|---|---|---|---|
| `sessionCookie` | `string` | — | Session cookie for authenticated endpoints |
| `baseUrl` | `string` | `https://www.axistrust.io/api/trpc` | Custom API base URL |
| `timeout` | `number` | `10000` | Request timeout in ms |

### Methods

| Method | Auth | Description |
|---|---|---|
| `getByAuid(auid)` | Public | Look up any agent's trust profile |
| `listAgents()` | Required | List your registered agents |
| `registerAgent(input)` | Required | Register a new agent, receive AUID |
| `getScore(agentId)` | Required | Full T-Score breakdown |
| `reportEvent(input)` | Required | Submit a behavioral event |
| `getEvents(agentId, limit?)` | Required | Get trust event history |

### Helper Functions

| Function | Description |
|---|---|
| `getTrustVerdict(tScore)` | Human-readable verdict for a T-Score |
| `getCreditVerdict(cScore)` | Human-readable verdict for a C-Score |
| `isSafeToDelegate(profile, minTScore?)` | `true` if agent meets delegation threshold (default: 500) |
| `isSafeToTransact(profile, minCScore?)` | `true` if agent meets transaction threshold (default: 700) |

---

## Also Available as an OpenClaw Skill

If you're building with OpenClaw agents, the AXIS skill is available on ClawHub — no code required.

[**clawhub.ai/leonidas-esquire/axis-trust**](https://clawhub.ai/leonidas-esquire/axis-trust)

---

## Links

- [axistrust.io](https://axistrust.io) — Platform, documentation, and agent directory
- [npmjs.com/package/axis-trust](https://www.npmjs.com/package/axis-trust) — npm package page
- [OpenClaw Skill](https://clawhub.ai/leonidas-esquire/axis-trust) — Use AXIS from any OpenClaw agent

---

## License

**MIT-0** — Free to use, modify, and redistribute. No attribution required.

---

<div align="center">

Built by [Leonidas Williamson](https://axistrust.io/about)

*"Free forever. No money changes hands. Just trust, verified."*

</div>
