# Part II: The Agentic Infrastructure

## Chapter 3: Google Antigravity Deep Dive

### 3.1 Architecture Overview: Trust, Autonomy, Feedback, Self-Improvement
Google Antigravity provides the "Cognitive Operating System" for jw3b.dev.
1.  **Trust**: The Agent operates in "Glass Box" mode. Every thought, plan, and file edit is recorded in the `SCRATCHPAD.md` and `task.md`.
2.  **Autonomy**: The Agent is capable of "Task Chaining." It does not stop after one error; it reads the stderr, hypothesizes a fix, and retries up to 3 times (the "Retry Budget").
3.  **Feedback**: Inputs came from linter output, compiler errors, and user review. The Agent treats `stderr` as a high-priority signal.
4.  **Self-Improvement**: Usage of [Skill Definitions](../../.agent/skills/) allows the agent to cache successful workflows.

### 3.2 Agent Manager: Orchestrating Multi-Agent Workflows
The system uses a **Primary-Replica** agent model:
*   **Primary (Architect)**: Holds the `task.md` and `implementation_plan.md`. Decisions are high-level.
*   **Replica (Browser Sub-Agent)**: A headless agent that can independently navigate `localhost:3000`, click buttons, and verify UI states.
*   **Replica (Security Sub-Agent)**: An instance running `aderyn` audits in the background.

### 3.3 Artifacts System: Bridging Intent and Implementation
Artifacts are the "Long-Term Memory" of the project.
*   **`implementation_plan.md`**: The contract between User and Agent. No code is written until this is signed off.
*   **`walkthrough.md`**: The "Proof of Work." Contains screenshots and step-by-step verification logs.
*   **`task.md`**: The "State Machine." Tracks the granular progress of every workflow.

### 3.4 Progressive Disclosure: Preventing Context Saturation
To build a 100-page architecture without overflowing the 1-2M token context:
1.  **Semantic Indexing**: Files like `SKILL.md` are indexed by embedding.
2.  **Lazy Loading**: The text of `smart-contract-engineer/SKILL.md` is NOT loaded until the user asks about "Solidity" or "Foundry."
3.  **Episodic Memory**: Past conversations are summarized into `development_agent/SCRATCHPAD.md` and then discarded from the active window, keeping the Agent agile.

---

## Chapter 4: Model Context Protocol (MCP) Configuration

### 4.1 MCP Protocol Specifications v2.0
We utilize the JSON-RPC 2.0 based Model Context Protocol to bridge the customized Google model with local binaries.
*   **Config File**: [antigravity_mcp_config.json](../01_config/antigravity_mcp_config.json)

### 4.2 Server Architecture: Tools, Resources, and Prompts
Our setup involves 5 distinct MCP Servers:
1.  **Foundry Server**: Compiles and tests contracts.
    *   *Tools*: `forge_test`, `cast_send`, `anvil_node`
2.  **Aderyn Server**: Audits Rust/Solidity code.
    *   *Tools*: `scan_project`, `explain_finding`
3.  **Cloudflare Server**: Manages edge deployments.
    *   *Tools*: `wrangler_deploy`, `kv_put`
4.  **Filesystem Server**: Controlled I/O access.
5.  **Ollama Bridge**: Local LLM access for private key logic.

### 4.3 Transport Layer: stdio vs. SSE Implementation
We enforce **stdio** for all localhost tools.
*   **Reason**: Security and Speed. `stdio` pipes are owned by the parent process and cannot be snooped by external network sniffers.
*   **Exception**: If we ever connect to a remote Hosted Agent, we would switch to SSE (Server-Sent Events).

### 4.4 Security Model: Isolation and Permission Boundaries
*   **Root Jail**: The filesystem server is mounted at `${PROJECT_ROOT}`. It cannot read `/etc/passwd` or `~/.ssh`.
*   **Env Var Injection**: Sensitive keys (API Tokens) are injected into the *process environment of the MCP server*, not the Agent's context. The Agent says "Deploy," and the Server uses the key. The Agent never *sees* the key.
*   **Human-in-the-Loop**: "High Risk" tools (like `cli_deploy_mainnet`) are configured with `require_user_confirmation: true`.
