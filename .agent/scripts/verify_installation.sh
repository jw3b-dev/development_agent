#!/bin/bash
# verify_installation.sh (Adapted for Relocated Platform Tools)

echo "🔍 Verifying Web3 Agent Platform execution..."

ERRORS=0
WARNINGS=0

check_command() {
    if command -v $1 &> /dev/null; then
        echo "  ✅ $1: $(which $1)"
    else
        echo "  ❌ $1: Not found"
        ((ERRORS++))
    fi
}

check_directory() {
    if [ -d "$1" ]; then
        echo "  ✅ $1: Exists"
    else
        echo "  ❌ $1: Missing"
        ((ERRORS++))
    fi
}

echo "1. Checking required commands..."
check_command node
check_command npm
check_command python3
check_command forge
check_command cast
check_command anvil

echo ""
echo "2. Checking Platform Structure..."
check_directory .agent/rules
check_directory .agent/skills
check_directory mcp-servers/foundry-enhanced
check_directory mcp-servers/web3-security

echo ""
echo "3. Checking Python Venvs..."
if [ -d "mcp-servers/foundry-enhanced/venv" ]; then
    echo "  ✅ Foundry MCP venv: Active"
else
    echo "  ⚠️  Foundry MCP venv: Missing"
    ((WARNINGS++))
fi

echo ""
echo "📊 Summary:"
echo "  Errors: $ERRORS"
echo "  Warnings: $WARNINGS"

if [ $ERRORS -eq 0 ]; then
    echo "🎉 Platform Verification Passed (Relocated Mode)"
    exit 0
else
    echo "❌ Verification Failed"
    exit 1
fi
