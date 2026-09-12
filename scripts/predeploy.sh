#!/usr/bin/env bash
set -euo pipefail

# ANSI color codes
GREEN='\033[0;32m'
RED='\033[0;31m'
BOLD='\033[1m'
RESET='\033[0m'

ok() {
  echo -e "${GREEN}${BOLD}  [ok]${RESET} $1"
}

fail() {
  echo -e "${RED}${BOLD}  [fail]${RESET} $1" >&2
}

echo ""
echo -e "${BOLD}Running pre-deploy checks...${RESET}"
echo ""

# --- Dependency security ---
echo "1/4  Auditing dependencies and registry signatures..."
if pnpm audit && pnpm audit signatures; then
  ok "Dependency security checks passed."
else
  fail "Dependency security checks failed. Review the report before deploying."
  exit 1
fi
echo ""

# --- Lint ---
echo "2/4  Linting..."
if pnpm lint; then
  ok "Lint passed."
else
  fail "Lint failed. Fix the errors above and try again."
  exit 1
fi
echo ""

# --- Type check ---
echo "3/4  Type checking..."
if pnpm exec tsc --noEmit; then
  ok "Type check passed."
else
  fail "Type check failed. Fix the errors above and try again."
  exit 1
fi
echo ""

# --- Build ---
echo "4/4  Building static export..."
if pnpm build; then
  ok "Build passed."
else
  fail "Build failed. Fix the errors above and try again."
  exit 1
fi
echo ""

echo -e "${GREEN}${BOLD}All checks passed! Push to main to trigger deployment.${RESET}"
echo ""
