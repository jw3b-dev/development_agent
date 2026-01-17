---
description: Run the full security pipeline (Static Analysis + Fuzzing).
---
# Security Scan Pipeline

Trigger this workflow with `/security-scan`.

## Step 1: Static Analysis
// turbo
1.  Run `aderyn --scoping src/contracts`.

## Step 2: Dynamic Analysis
// turbo
1.  Run `forge test --fuzz-seed 12345`.

## Step 3: Reporting
1.  Create or update `security_report.md`.
2.  Categorize findings into Critical, High, Medium, Low.

## Step 4: Release Gating
1.  Check for any "High" or "Critical" issues.
2.  If found, output a visible WARNING block blocking deployment.
