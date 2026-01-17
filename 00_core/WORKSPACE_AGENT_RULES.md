# Workspace Agent Rules

These are high-level operational rules for the Agent in this workspace.

1.  **Architect-Builder Pattern**: Always plan before executing.
2.  **Context Management**: Use `task_boundary` to manage state.
3.  **Anti-Patterns**: Do not edit `package-lock.json` manually.

## 4. Canonical Directory Structure (STRICT)
All future generation MUST adhere to this layout:
*   **Runtime Config** (Rules, Skills, Workflows): `/.agent/`
*   **Documentation Brain** (`development_agent/`):
    *   `00_core/`: Analysis, Workspace Rules, Scratchpad.
    *   `01_config/`: Technical Configs (MCP).
    *   `02_blueprint_v1/`: Technical Specification Documents.
    *   `03_references/`: Code Scaffolding and Security Checklists.
