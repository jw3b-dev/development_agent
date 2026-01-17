---
trigger: always_on
---
# Style Guide (Glassmorphism)

This rule enforces the visual identity of jw3b.dev.

## 1. CSS Token Usage

**No Magic Colors**:
- **Trigger**: Writing CSS or Tailwind classes.
- **Constraint**: Do NOT use arbitrary hex codes (e.g., `#00f`, `#333`) for backgrounds or borders.
- **Requirement**: Use the project's CSS variables:
    - Backgrounds: `var(--glass-bg)`, `var(--glass-border)`.
    - Accents: `var(--neon-cyan)`, `var(--neon-purple)`.

## 2. Component Aesthetics

**Tailwind Utility Patterns**:
- Use `backdrop-blur-md` or `backdrop-blur-lg` for all containers floating above the background.
- Use `border-white/10` (or similar opacity) for subtle definitions.
