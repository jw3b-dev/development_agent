---
description: Start the feature development lifecycle
---

# Feature Development Workflow

This workflow guides the agent through a rigorous development process to ensure quality and alignment.

## Step 1: Initialization & Planning
1.  **Context Gathering**: Ask the user for the specific feature description or requirement if not already provided.
2.  **Task Boundary**: Call `task_boundary` with `Mode: PLANNING` and a descriptive `TaskName`.
3.  **Draft Plan**: Create an `implementation_plan.md` artifact containing:
    *   **Goal**: The objective.
    *   **Proposed Changes**: Specific files to edit.
    *   **Verification Strategy**: How to test.
4.  **Review Request**: notifying the user to review the plan.

## Step 2: Execution (Iterative)
*Once the plan is approved (or if auto-proceed is on):*
1.  **Set Mode**: Update `task_boundary` to `Mode: EXECUTION`.
2.  **Implementation**: Execute the changes defined in the plan using `Task Groups` to organize logical steps.
    *   *Constraint*: Respect `.gitignore`.
    *   *Constraint*: Use `feature-dev` skill best practices (read files before editing).

## Step 3: Verification
1.  **Set Mode**: Update `task_boundary` to `Mode: VERIFICATION`.
2.  **Automated Checks**: Run `npm run lint` or `npm run build` to catch errors.
3.  **Visual Verification**:
    *   Launch `browser_subagent`.
    *   Navigate to the local implementation.
    *   Capture a screenshot or recording of the feature.

## Step 4: Completion
1.  **Documentation**: Create `walkthrough.md` embedding the browser recording/screenshot.
2.  **Handover**: Call `notify_user` with the final status and links to the artifacts.
3.  **Cleanup**: Ask the user if they want to merge or deploy (if applicable).
