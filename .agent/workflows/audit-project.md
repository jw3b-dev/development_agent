---
description: Perform a comprehensive audit of the project architecture and dependencies.
---
# Project Audit Methodology

Trigger this workflow with `/audit-project`.

## Step 1: Dependency Scan
1.  Read `package.json`.
2.  Verify `wagmi` and `viem` versions are compatible.
3.  Check `next` version for CVE-2025-55182 compliance.

## Step 2: Legacy Code Detection
1.  Grep for legacy libraries: `grep -r "ethers" .` and `grep -r "web3" .`
2.  If found, flag for migration in the report.

## Step 3: Security Baseline
1.  Run `aderyn` on `src/contracts`.
2.  Summarize findings.

## Step 4: Artifact Generation
1.  Create `.agent/artifacts/architecture_v1.md`.
2.  Include Mermaid diagrams of the current flow.
