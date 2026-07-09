#!/usr/bin/env bash
# Lazarus Project Ministries — project cleanup
#
# Principles applied:
#   • Josh Comeau (Joy of React / CSS for JS Devs) — lint, build, DRY components
#   • Clean Code / Pragmatic Programmer — small modules, no secrets in repo
#   • Steve Gibson (GRC) — dependency audit, security header checks, API hygiene
#
# Usage:
#   npm run cleanup
#   bash scripts/cleanup.sh

set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
NC='\033[0m'

pass() { echo -e "${GREEN}✓${NC} $1"; }
warn() { echo -e "${YELLOW}!${NC} $1"; }
fail() { echo -e "${RED}✗${NC} $1"; exit 1; }
step() { echo -e "\n${BLUE}→${NC} $1"; }

echo "══════════════════════════════════════════════"
echo "  Lazarus Project — Cleanup"
echo "══════════════════════════════════════════════"

# ── 1. Dependencies present ────────────────────────────────────────────────
step "Checking node_modules"
if [[ ! -d node_modules ]]; then
  warn "node_modules missing — running npm install"
  npm install
fi
pass "Dependencies ready"

# ── 2. ESLint (Comeau: catch React/CSS issues early) ───────────────────────
step "Running ESLint"
npm run lint
pass "Lint passed"

# ── 3. Production build + TypeScript ───────────────────────────────────────
step "Running production build"
npm run build
pass "Build passed"

# ── 4. Gibson: no secrets tracked in git ───────────────────────────────────
step "Scanning for committed secrets"
SECRET_HITS=0

if git rev-parse --is-inside-work-tree >/dev/null 2>&1; then
  if git ls-files --error-unmatch .env .env.local 2>/dev/null; then
    fail ".env or .env.local is tracked by git — remove immediately"
  fi
  pass "No .env files tracked"

  step "Pattern scan for hardcoded secrets in src/"
  if rg -n --hidden -g '!.git' \
    -e 'sk_live_' -e 'sk_test_' -e 'STRIPE_SECRET_KEY\s*=\s*["\x27][^"\x27]+' \
    -e 'api_key\s*=\s*["\x27]' \
    src/ 2>/dev/null; then
    SECRET_HITS=1
    warn "Possible hardcoded secret found — review above matches"
  else
    pass "No obvious hardcoded secrets in src/"
  fi
else
  warn "Not a git repo — skipping secret scan"
fi

# ── 5. Gibson: security headers present ────────────────────────────────────
step "Verifying security headers in next.config.ts"
for header in "Content-Security-Policy" "Strict-Transport-Security" "X-Frame-Options" "X-Content-Type-Options"; do
  if ! grep -q "$header" next.config.ts; then
    fail "Missing security header: $header"
  fi
done
pass "Core security headers configured"

# ── 6. API route hygiene ───────────────────────────────────────────────────
step "Verifying API input validation"
for route in src/app/api/checkout/route.ts src/app/api/donate/route.ts; do
  if ! grep -q "readJsonBody\|safeParse" "$route"; then
    fail "$route missing input validation"
  fi
done
pass "API routes validate JSON input"

# ── 7. npm audit (non-blocking for moderate) ───────────────────────────────
step "Running npm audit (high severity+)"
if npm audit --audit-level=high 2>/dev/null; then
  pass "No high/critical dependency vulnerabilities"
else
  warn "npm audit reported issues — run: npm audit"
fi

# ── 8. Debug noise check ───────────────────────────────────────────────────
step "Checking for stray console.log in src/"
LOG_HITS=$(rg "console\.log" src/ -g '!error.tsx' 2>/dev/null || true)
if [[ -n "$LOG_HITS" ]]; then
  warn "console.log found (review):"
  echo "$LOG_HITS"
else
  pass "No stray console.log (error boundary excluded)"
fi

# ── Done ───────────────────────────────────────────────────────────────────
echo ""
echo "══════════════════════════════════════════════"
if [[ "$SECRET_HITS" -eq 1 ]]; then
  warn "Cleanup finished with warnings — review secret scan"
  exit 1
fi
echo -e "${GREEN}Cleanup complete — project is healthy.${NC}"
echo ""
echo "Guidance references:"
echo "  • Joy of React / CSS for JS Devs — https://courses.joshwcomeau.com/joy-of-react"
echo "  • Security headers — Steve Gibson / GRC best practices"
echo ""
