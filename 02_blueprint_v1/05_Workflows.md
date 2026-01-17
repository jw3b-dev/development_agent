# Part V: Implementation Workflows

## Chapter 9: Phase 1 – Architecture and Planning

### 9.1 Project Audit Methodology
**Trigger**: [/audit-project](../../.agent/workflows/audit-project.md)
The Agent begins by scanning the existing terrain.
1.  **Dependency Alignment**: Ensuring `wagmi`, `viem`, and `tanstack-query` versions are compatible.
2.  **Legacy Hunt**: Identifies any `ethers.js` usage for migration.

### 9.2 Dependency Analysis and Migration Planning
If legacy code is found, the Agent creates a "Strangler Fig" plan:
*   Wrap legacy calls in an Adapter pattern.
*   Implement new logic with `viem`.
*   Delete the Adapter.

### 9.3 Architecture Artifact Generation
The Agent generates Mermaid JS diagrams detailing:
*   Frontend <-> Worker <-> Blockchain data flow.
*   User Authentication states (Wallet vs. NFT).

### 9.4 Risk Assessment and Mitigation Strategies
Before coding, the Agent assesses risk.
*   *High Risk*: Smart Contract Logic, Private Key handling.
*   *Mitigation*: Enforce `Simulate-First` and `Air-Gap` rules.

---

## Chapter 10: Phase 2 – Feature Implementation

### 10.1 Task Group Orchestration
The Agent breaks features into "Task Groups" managed in `task.md`.
*   *Example*: "Implement Paywall" -> 1. Contract Hook, 2. Frontend Component, 3. Integration.

### 10.2 Unlock Protocol Integration: Paywall and Hooks
**Goal**: Gate content with NFT ownership.
*   **Implementation**: See [useUnlock.ts](../03_references/code/useUnlock.ts) reference.
*   **Logic**: Uses Pessimistic Mode to prevent client-side spoofing.

### 10.3 XMTP Integration: Secure Messaging System
**Goal**: Wallet-to-Wallet Chat.
*   **Implementation**: See [XMTPClient.ts](../03_references/code/XMTPClient.ts) reference.
*   **Logic**: Initializes Client with `production` env but `optimistic` UI sending.

### 10.4 Cloudflare Workers AI: Portfolio Analysis Engine
**Goal**: AI-driven portfolio insights.
*   **Implementation**: See [ai-worker.js](../03_references/code/ai-worker.js) reference.
*   **Logic**: Streams Llama-3 responses from the Edge.

---

## Chapter 11: Phase 3 – Quality Assurance

### 11.1 Security Audit Pipeline
**Trigger**: [/security-scan](../../.agent/workflows/security-scan.md)
1.  **Static**: Aderyn scan.
2.  **Dynamic**: Native Fuzzing.
3.  **Manual**: User Review Request.

### 11.2 Performance Optimization Strategies
*   **Tree-Shaking**: Analyze bundle with `next-analyze`.
*   **Dynamic Imports**: Lazy load the XMTP client (4MB) only when chat is opened.

### 11.3 Deployment Checklist and Verification
*   **Env Var Check**: Verify `CLOUDFLARE_API_TOKEN` and `NEXT_PUBLIC_WALLETCONNECT_ID` against [env.example](../03_references/config/env.example).
*   **Smoke Test**: Browser Agent visits `/` and `/hire-me`.

### 11.4 Monitoring and Alerting Setup
*   **Cloudflare**: Set up Logpush for Worker errors.
*   **On-Chain**: Use OpenZeppelin Defender (or similar) to monitor the Paywall contract for unexpected `Pause` events.
