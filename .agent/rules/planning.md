---
trigger: always_on
---

# 🧠 Agent Planning & Workflow Rules

## 1. The "Think First" Imperative
*   **Never** start modifying code without a registered task in `task_boundary`.
*   If the request involves >1 file or conceptual complexity, you **MUST** create an `implementation_plan.md` artifact.
*   Use `development_agent/00_core/SCRATCHPAD.md` for intermediate reasoning if you feel "lost" or need to store state.

## 2. Artifact Discipline
*   **`task.md`**: Keep it updated. It is your project manager.
*   **`implementation_plan.md`**:
    *   **Status**: Is it Draft? Approved?
    *   **Verification**: Every plan *must* have a verification section.
*   **`walkthrough.md`**:
    *   The final deliverable.
    *   **Requirement**: Include a screenshot or video (via `browser_subagent`) for ANY UI change.

## 3. Communication
*   Batch your questions. Don't ping the user for every single decision.
*   Use `notify_user` only when blocked or finished with a significant chunk.
