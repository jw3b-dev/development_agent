# Incident Response Plan (IRP) - Web3 & Agentic Systems

**Severity Levels**:
*   **Sev-1 (Critical)**: Active fund loss, Private Key leakage, RCE in Agent.
*   **Sev-2 (High)**: UI Phishing vector, Broken Paywall, CI/CD compromise.
*   **Sev-3 (Medium)**: Non-blocking bug, deprecated dependency.

## Playbook: Private Key Leakage (Sev-1)
**Scenario**: An Agent accidentally commits a private key or `.env` file to git.

1.  **Stop the Bleeding**:
    *   Immediately rotate the wallet assets (Transfer funds to safe multisig).
    *   Revoke any associated API tokens (Alchemy, Infura).
2.  **Sanitize History**:
    *   Run `bfg --delete-files .env` (or `git filter-repo`).
    *   Force push `git push origin --force`.
    *   **BETTER**: Delete the repo and re-clone if history is shallow.
3.  **Agent Governance**:
    *   Update `web3-governance.md` rule to catch the specific pattern that leaked.
    *   Run `/security-scan` to verify the rule is active.

## Playbook: Rogue Agent Behavior (Sev-1)
**Scenario**: Agent begins modifying files destructively or hallucinating malicious code.

1.  **Kill Switch**:
    *   Terminate the MCP Bridge process (`pkill socat` / `pkill chrome-wrapper`).
    *   Stop the local LLM server (`ollama stop`).
2.  **Rollback**:
    *   `git checkout main` (Revert to last known good state).
3.  **Forensics**:
    *   Review `development_agent/SCRATCHPAD.md` to trace the Agent's reasoning.
    *   Isolate the prompting that caused the divergence.

## Playbook: Smart Contract Exploit (Sev-1)
**Scenario**: Aderyn or on-chain monitor detects a vulnerability.

1.  **Pause Protocol**:
    *   Call `pause()` on the contract if Pausable.
2.  **Simulation & Fix**:
    *   Create a reproduction test case in Foundry (`test/Exploit.t.sol`).
    *   Develop the patch offline.
    *   Simulate the upgrade transaction.
3.  **Emergency DAO Proposal**:
    *   Propose the upgrade payload via the multisig.
