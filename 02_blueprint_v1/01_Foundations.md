# Part I: Foundations

## Executive Summary

The **jw3b.dev Agentic Web3 Platform** represents a fundamental shift in software engineering: the transition from "human-centric" coding to "agent-orchestrated" development. This blueprint details the architecture for a self-improving, autonomous coding environment where the Antigravity Agent acts as the Lead Engineer, Security Auditor, and DevOps Specialist—simultaneously.

This document serves as the **v1.0 Specification** for the platform, defining every rule, tool, and workflow necessary to build a secure, high-performance Web3 portfolio.

---

## Chapter 1: The Web3 Development Paradigm Shift

### 1.1 Historical Context: From Truffle to Agentic Workflows
In the early days (2017-2020), Web3 development was fragmented. Tools like Truffle and Web3.js were manual, brittle, and disconnected from the frontend ecosystem. The "Hardhat Era" (2020-2024) introduced TypeScript and console.log debugging, but still relied heavily on manual configuration.

**2026 marks the Agentic Era.** We no longer just write code; we curate the context in which AI writes code. The tooling has shifted from JavaScript-based compilers (slow) to Rust-based binaries (Foundry) that agents can execute safely and rapidly.

### 1.2 The Rust Hegemony: Why Foundry Dominates
For this platform, we fundamentally reject Hardhat in favor of **Foundry**.
*   **Speed**: Tests run 20x faster, enabling the Agent to run the full suite on every iteration without hallucinating due to timeout.
*   **Fuzzing**: Foundry's built-in fuzzer allows the Agent to "brute force" verify its own logic.
*   **Traces**: The verbosity of Foundry stack traces (Level 4) is readable by LLMs, allowing for autonomous self-repair.

### 1.3 The MCP Revolution: Standardizing AI-Tool Integration
The **Model Context Protocol (MCP)** is the backbone of this architecture. It replaces brittle "function calling" JSON schemas with a standardized protocol for local tool discovery.
*   **Foundry Server**: Exposes `cast` and `forge` as native AI tools.
*   **Filesystem Server**: Provides read/write access to the codebase with strict permission boundaries.
*   **Aderyn Server**: Provides real-time AST analysis for security auditing.

### 1.4 Security Evolution: From Manual Audits to Real-Time Analysis
Security is no longer a "post-launch" phase. It is a continuous loop.
*   **Old Way**: Finish code -> Hire Audit Firm -> Wait 4 weeks -> Fix bugs.
*   **Agentic Way**: Agent writes code -> Agent runs Aderyn -> Agent fixes re-entrancy -> Agent commits.
*   **Reference Protocol**: See [Incident Response Plan](../03_references/security/incident_response.md) for detailed severity handling.

---

## Chapter 2: jw3b.dev Architectural Vision

### 2.1 Platform Overview: Web3 Portfolio as a Service
The goal is not just a static website, but a **Living Portfolio**. Users don't just "read" about the skills; they "transact" with them.
*   **The Paywall**: A demonstration of Unlock Protocol.
*   **The Chat**: A live implementation of XMTP.
*   **The AI**: An edge-deployed Llama-3 inference engine on Cloudflare Workers.

### 2.2 Core Technology Stack Analysis
*   **Frontend**: React (Vite) + Tailwind CSS (Glassmorphism).
*   **Blockchain Integration**: Wagmi v2 + Viem (Tree-shaken).
*   **Smart Contracts**: Solidity v0.8.25 (Foundry).
*   **Edge Compute**: Cloudflare Workers + R2 (Storage).

### 2.3 Integration Challenges and Solutions Matrix
| Challenge | Solution | Component |
| :--- | :--- | :--- |
| **State Sync** | Optimistic UI updates with rollback | Wagmi Hooks |
| **PVKey Leaks** | Pre-commit regex filtering + MCP Rules | [Web3 Governance](../../.agent/rules/web3-governance.md) |
| **Dependency Rot** | Automated `npm audit` gating | [Security Checklist](../03_references/security/security_checklist.md) |
| **Gas Costs** | "Simulate-First" pattern enforcement | Agent Rule Set |

### 2.4 Performance and Security Requirements
**Performance Metrics**:
*   **TTFB (Time to First Byte)**: < 50ms (via Cloudflare Edge).
*   **LCP (Largest Contentful Paint)**: < 1.2s.
*   **Wallet Connection**: < 200ms handshake using wagmi connectors.

**Security Constraints**:
*   **Zero-Trust**: The Agent treats every user input as malicious.
*   **Supply Chain**: No dependency with < 1000 weekly downloads allowed without manual override.
*   **Air-Gap**: Private keys are *never* loaded into the Agent's context window. They exist only as `${WARP_KEY}` environment variables passed directly to the Foundry binary.
