#!/usr/bin/env sh
# Runs the full website check in Docker. Usage: tools/check.sh [--release]
#   --release  also runs the release gate (needs SITE_URL set to the real domain).
set -eu
cd "$(dirname "$0")/.."
RELEASE=0
[ "${1:-}" = "--release" ] && RELEASE=1
mkdir -p reports
docker build -f Dockerfile.check -t hauseware-site-check .
docker run --rm --init --ipc=host \
  -e RELEASE="$RELEASE" -e SITE_URL="${SITE_URL:-}" -e ALLOW_DRAFT_LEGAL="${ALLOW_DRAFT_LEGAL:-}" -e CHECK_EXTERNAL="${CHECK_EXTERNAL:-}" \
  -v "$(pwd)/reports:/site/reports" \
  hauseware-site-check
echo "Website check passed. Lighthouse reports: reports/lighthouse/"
