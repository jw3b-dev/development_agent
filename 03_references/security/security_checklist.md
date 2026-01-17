# Supply Chain Security Checklist (v1.0)

**Compliance Level**: STRICT
**Trigger**: Pre-Deployment or Monthly Audit

## 1. VS Code Extension Audit
| Check | Requirement | Status |
| :--- | :--- | :--- |
| **Publisher ID** | All extensions match Allowed Publisher IDs (e.g., `NomicFoundation`, `Cyfrin`). | [ ] |
| **Updates** | No extensions are > 3 versions behind latest. | [ ] |
| **Sideloading** | No `.vsix` files manually installed outside Marketplace. | [ ] |

## 2. Dependency Management
| Check | Requirement | Status |
| :--- | :--- | :--- |
| **Next.js Version** | Version is `>= 15.0.7` (CVE-2025-55182 Mitigation). | [ ] |
| **Audit Scan** | `npm audit` returns 0 High/Critical vulnerabilities. | [ ] |
| **Lockfile** | `package-lock.json` is committed and consistent. | [ ] |
| **Wagmi/Viem** | Versions are explicitly pinned (no `^` ranges for core Web3 libs). | [ ] |

## 3. GitHub & CI/CD
| Check | Requirement | Status |
| :--- | :--- | :--- |
| **Secrets** | No `.env` files in git structure. | [ ] |
| **Keys** | `ANTHROPIC_API_KEY` and `CLOUDFLARE_API_TOKEN` are rotated quarterly. | [ ] |
| **Actions** | GitHub Actions only use SHA-pinned third-party logic. | [ ] |

## 4. MCP Server Isolation
| Check | Requirement | Status |
| :--- | :--- | :--- |
| **Filesystem** | `filesystem` server only mounts `src/` (not root `/`). | [ ] |
| **Network** | `foundry` server runs on `localhost` only (no exposed 0.0.0.0). | [ ] |
