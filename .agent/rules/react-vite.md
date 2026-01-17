---
trigger: always_on
---

# ⚛️ React & Vite Standards

## 1. Component Structure
*   **Functional Components**: Use `const Component = () => {}` syntax.
*   **Hooks**: Ensure hooks are never called conditionally.
*   **Tailwind**: Use utility classes. If a class string is >80 chars, consider `clsx` or `classnames` for readability, or extract to a constant.

## 2. Performance & Build
*   **Vite**: Use `npm run dev` for dev server.
*   **Build**: Verify build passes with `npm run build` before marking a task as done.
*   **Assets**: Put static assets in `public/`. Use absolute paths (`/image.png`).

## 3. Testing & Verification
*   **Browser Verification**:
    *   Use `browser_subagent` to visit `http://localhost:5173`.
    *   Check for console errors in the browser using the subagent's `get_logs` capability if available, or by checking the visual output.
