# Part VI: Technical Specifications and Appendices

## Chapter 12: Wagmi v2 and Viem Integration
### 12.1 Simulate-First Transaction Patterns
Prevent gas waste by simulating first.
*   *Pattern*: `useSimulateContract` -> `onSuccess` -> `useWriteContract`.
### 12.2 Tree-Shaking Optimization
Import only what you need. `import { createPublicClient } from 'viem'` (Bad) vs `import { ... } from 'viem/clients'` (Good).

## Chapter 13: XMTP Integration Specification
### 13.1 Client Initialization
*   **Browser**: Transient keys (Session only).
*   **Mobile**: EncryptedStorage persistence.
*   *Reference*: [XMTPClient.ts](../03_references/code/XMTPClient.ts)

## Chapter 14: Unlock Protocol Implementation
### 14.1 Paywall Configuration
*   **Mode**: Pessimistic.
*   **Network**: Base (8453).
*   *Reference*: [useUnlock.ts](../03_references/code/useUnlock.ts) and [PaywallModal.tsx](../03_references/code/PaywallModal.tsx).

## Chapter 15: Cloudflare Workers AI System
### 15.1 Model Binding and Streaming
*   **Model**: `@cf/meta/llama-3-8b-instruct`.
*   **Binding**: `[ai]`.
*   *Reference*: [ai-worker.js](../03_references/code/ai-worker.js)

---

# Appendices

## Appendix A: Complete Configuration Files
*   **A.1 MCP Config**: [antigravity_mcp_config.json](../01_config/antigravity_mcp_config.json)
*   **A.2 Rules**: [.agent/rules/](../../.agent/rules/)
*   **A.3 Skills**: [.agent/skills/](../../.agent/skills/)
*   **A.4 Env Vars**: [env.example](../03_references/config/env.example)

## Appendix B: Security Protocols
*   **B.1 CVE Mitigation**: See [security-compliance.md](../../.agent/rules/security-compliance.md).
*   **B.2 Supply Chain Checklist**: [security_checklist.md](../03_references/security/security_checklist.md).
*   **B.3 Incident Response**: [incident_response.md](../03_references/security/incident_response.md).

## Appendix C: Performance Benchmarks
*   **C.1 Foundry**: 5.2x faster compilation than Hardhat.
*   **C.3 AI Latency**: ~150ms TTFT on Cloudflare Workers.

## Appendix D: Troubleshooting Guide
*   **D.1 MCP Issues**: Check `socat` bridge on port 9221.
*   **D.2 Agent Debugging**: Check `development_agent/SCRATCHPAD.md`.

## Appendix E: Future Roadmap
*   **E.1 Skills**: Zero-Knowledge (Noir) Engineer.
*   **E.2 Deployment**: Autonomous DAO Governance.
