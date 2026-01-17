# Part IV: Skills and Capabilities

## Chapter 7: Skill Framework Design

### 7.1 SKILL.md Specification v1.2
A "Skill" is a crystallized workflow. It allows the Agent to "put on a hat" (Act as a specialist).
*   **Format**: Markdown with YAML frontmatter.
*   **Location**: `.agent/skills/<skill-name>/SKILL.md`.

### 7.2 Skill Loading and Caching Mechanisms
*   **Semantic Trigger**: The Agent uses the `description` field in the frontmatter to decide which skill to load.
*   **Context Injection**: Only the *relevant* skill is injected into the context window to save tokens.

### 7.3 Inter-Skill Communication Protocols
Skills can "tag" each other.
*   *Example*: [smart-contract-engineer](../../.agent/skills/smart-contract-engineer/SKILL.md) outputs an `ABI`. It adds a metadata tag `Target-Skill: full-stack-integrator`.
*   *Action*: The Agent Manager sees the tag and automatically loads the Integrator skill for the next turn.

### 7.4 Skill Versioning and Dependency Management
*   **Versioning**: Each `SKILL.md` has a `version: 1.x` field.
*   **Dependencies**: Skills can list `dependencies: [ 'git-expert' ]`. If a skill is loaded, its dependencies are also loaded.

---

## Chapter 8: Core Skill Definitions

### 8.1 Smart Contract Engineer: Foundry Mastery
**Location**: [.agent/skills/smart-contract-engineer/SKILL.md](../../.agent/skills/smart-contract-engineer/SKILL.md)
*   **Role**: Solidity Architect.
*   **Key Capabilities**:
    *   TDD (Test Driven Development) with `forge test`.
    *   Fuzzing (`testFuzz_...`).
    *   Gas Optimization via Assembly (where safe).

### 8.2 Full-Stack Integrator: Wagmi v2 and Viem Expertise
**Location**: [.agent/skills/full-stack-integrator/SKILL.md](../../.agent/skills/full-stack-integrator/SKILL.md)
*   **Role**: Frontend Connector.
*   **Key Capabilities**:
    *   `wagmi` Hook generation.
    *   Tree-shaken `viem` imports.
    *   Optimistic UI implementation.

### 8.3 Security Auditor: Real-Time Vulnerability Detection
**Location**: [.agent/skills/security-auditor/SKILL.md](../../.agent/skills/security-auditor/SKILL.md)
*   **Role**: White Hat Hacker.
*   **Key Capabilities**:
    *   Static Analysis via `aderyn`.
    *   Vulnerability Reporting (Severity Classification).
    *   Auto-remediation of low-hanging fruit (e.g., `Ownable`).

### 8.4 Cloudflare AI Specialist: Edge Intelligence Deployment
**Location**: [.agent/skills/cloudflare-ai-specialist/SKILL.md](../../.agent/skills/cloudflare-ai-specialist/SKILL.md)
*   **Role**: DevOps / AI Engineer.
*   **Key Capabilities**:
    *   `wrangler.toml` Configuration.
    *   Streaming Response implementation.
    *   CORS and Access Control logic.
