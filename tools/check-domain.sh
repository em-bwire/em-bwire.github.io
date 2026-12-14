#!/usr/bin/env bash
# ---------------------------------------------------------------
# fremwork.me — domain readiness check for Google Search Console
#
#   ./tools/check-domain.sh
#
# Tells you whether the DNS record Google gave you has propagated,
# and whether the site is otherwise set up to be verified
# (custom domain, HTTPS, apex pointing at GitHub Pages).
# ---------------------------------------------------------------
set -uo pipefail
cd "$(dirname "$0")/.."

DOMAIN="${DOMAIN:-fremwork.me}"

# --- pick a DNS tool -------------------------------------------------
if command -v dig >/dev/null 2>&1; then
  q() { dig +short "$2" "$1"; }
  TOOL="dig"
elif python3 -c "import dns.resolver" 2>/dev/null; then
  q() { python3 - "$1" "$2" <<'PY'
import sys, dns.resolver
name, rtype = sys.argv[1], sys.argv[2]
try:
    print("\n".join(r.to_text() for r in dns.resolver.resolve(name, rtype, lifetime=8)))
except Exception:
    pass
PY
  }
  TOOL="dnspython"
else
  echo "✗ need 'dig' or 'pip install dnspython' to run this check"
  exit 2
fi

echo "fremwork.me — domain readiness  (using $TOOL)"
echo "───────────────────────────────────────────────"

echo
echo "1. Apex A records (should be GitHub Pages: 185.199.108-111.153)"
q "$DOMAIN" A | sed 's/^/   /' || true
if q "$DOMAIN" A | grep -q "185.199.1"; then echo "   ✓ points at GitHub Pages"; else echo "   ✗ not pointing at GitHub Pages"; fi

echo
echo "2. Nameservers"
q "$DOMAIN" NS | sed 's/^/   /' || true

echo
echo "3. TXT records — looking for google-site-verification"
txt="$(q "$DOMAIN" TXT)"
echo "$txt" | sed 's/^/   /' || true
if echo "$txt" | grep -q "google-site-verification"; then
  echo "   ✓ verification record found"
  VERIFIED=0
else
  echo "   ✗ no google-site-verification record"
  echo "     Search Console → Add property → Domain → copy the TXT value"
  echo "     Namecheap: Domain List → Manage → Advanced DNS → Add New Record"
  echo "     Type TXT, Host @, Value google-site-verification=…, TTL Automatic"
  VERIFIED=1
fi

echo
echo "4. Mail (privacy@$DOMAIN must be able to receive)"
if q "$DOMAIN" MX | grep -qi "registrar-servers.com"; then
  echo "   ✓ Namecheap Email Forwarding is active — add privacy@ in the"
  echo "     Email Forwarding panel and it starts working within minutes"
elif [ -n "$(q "$DOMAIN" MX)" ]; then
  q "$DOMAIN" MX | sed 's/^/   /'
else
  echo "   ✗ no MX records — privacy@$DOMAIN cannot receive mail yet"
fi

echo
echo "5. Repo serving the domain"
if [ "$(cat CNAME 2>/dev/null)" = "$DOMAIN" ]; then echo "   ✓ CNAME file: $DOMAIN"; else echo "   ✗ CNAME file missing or different"; fi
gh api repos/em-bwire/em-bwire.github.io/pages --jq '"   ✓ Pages: \(.status), cname \(.cname), https_enforced \(.https_enforced), cert \(.https_certificate.state)"' 2>/dev/null \
  || echo "   (gh not available — skipping Pages check)"

echo
if [ "${VERIFIED:-1}" -eq 0 ]; then
  echo "→ DNS record present. Verify in Search Console, then wait 24h before retrying OAuth verification."
else
  echo "→ Still missing the verification record. Fastest alternative with no DNS access:"
  echo "  Search Console → URL prefix property → HTML tag → paste the token into index.html."
fi
echo
echo "Reminder: verify the APEX ($DOMAIN), not www.$DOMAIN — Google checks the"
echo "authorized domain, and a www-only property will not satisfy it."
