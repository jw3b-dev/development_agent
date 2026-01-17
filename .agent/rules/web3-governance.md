---
trigger: always_on
---
# Web3 Agent Governance Rules

## SECTION 1: TRANSACTION SAFETY
### Rule 1.1: Simulate-First Mandate
**Trigger**: Any `writeContract` or `useWriteContract` detection
**Action**:
- Block code generation if `useSimulateContract` not preceding
- Auto-refactor to: simulate → write → wait pattern
**Exception**: Read-only calls or view functions

### Rule 1.2: Gas Optimization Enforcement
**Trigger**: Transaction estimation > 0.01 ETH
**Action**:
- Run gas profiling via Cast
- Suggest batching or L2 migration
- Flag for manual review

## SECTION 2: SECURITY COMPLIANCE
### Rule 2.1: Dependency Version Sentinel
**Trigger**: Package.json modification
**Constraints**:
- Next.js: ^15.0.7 || ^16.0.10
- React: ^19.0.3
- Wagmi: ^2.0.0
- Viem: ^2.0.0
**Action**: Block and report CVE violations

### Rule 2.2: Secret Management
**Trigger**: Hardcoded private keys, API keys, or mnemonics
**Action**:
- Immediately redact from output
- Generate Cloudflare Workers secret binding
- Create .env.example with placeholder

## SECTION 3: ARCHITECTURAL INTEGRITY
### Rule 3.1: Component Preservation
Protected directories (immutable without explicit override):
- src/components/core/
- src/styles/tokens/
- src/utils/adapters/

### Rule 3.2: Import Optimization
**Required**: Tree-shaken imports only
**Forbidden**:
- `import * as viem from 'viem'`
- `import ethers from 'ethers'` (v5)
**Auto-fix**: Convert to named imports
