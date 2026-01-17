# Architectural Patterns

## Core Design Principles
1.  **Simulate-Write-Wait**: The mandatory Web3 transaction flow.
2.  **Optimistic UI**: Use `onMutate` to update UI before confirmation, rollback on error.
3.  **Module Colocation**: Keep hooks, tests, and components for a feature together where possible (Feature Folder pattern).

## Pattern Implementation Guides
See `full-stack-integrator/SKILL.md` for `useSimulateWrite` implementation details.
