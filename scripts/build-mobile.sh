#!/usr/bin/env bash
#
# Build the static web bundle that ships inside the iOS app.
#
# The App Router API routes under src/app/api are server-only and cannot be
# statically exported, so this builds in a throwaway copy of the tree with
# those routes removed. The working tree and the normal `npm run build`
# production path are never touched.
#
# The exported UI calls the ISN proxy routes on the hosted origin over HTTPS,
# so ISN credentials stay on the server and never ship in the app bundle.
#
# Usage:
#   NEXT_PUBLIC_API_BASE_URL=https://greenworks.genesisflowlabs.com \
#   NEXT_PUBLIC_GOOGLE_MAPS_KEY=... \
#     ./scripts/build-mobile.sh

set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
# Staged inside the repo (gitignored) so node_modules can be hard-linked in.
# Turbopack refuses a node_modules symlink that escapes the project root.
BUILD_DIR="$ROOT/.mobile-build"

if [[ -z "${NEXT_PUBLIC_API_BASE_URL:-}" ]]; then
  echo "error: NEXT_PUBLIC_API_BASE_URL must be set to the hosted origin" >&2
  echo "       (e.g. https://greenworks.genesisflowlabs.com)" >&2
  echo "       Without it the app would try to call its own bundle and fail." >&2
  exit 1
fi

if [[ "$NEXT_PUBLIC_API_BASE_URL" != https://* ]]; then
  echo "error: NEXT_PUBLIC_API_BASE_URL must be https:// — iOS App Transport" >&2
  echo "       Security blocks cleartext requests from the app." >&2
  exit 1
fi

echo "==> Staging build tree at $BUILD_DIR"
rm -rf "$BUILD_DIR"
mkdir -p "$BUILD_DIR"

# Copy the source tree, excluding build output and dependencies.
tar -C "$ROOT" \
  --exclude=./node_modules \
  --exclude=./.git \
  --exclude=./.next \
  --exclude=./out \
  --exclude=./.mobile-build \
  --exclude=./ios \
  -cf - . | tar -C "$BUILD_DIR" -xf -

# Reuse the installed dependencies. Hard links keep this near-instant and
# cost no extra disk, and unlike a symlink Turbopack will follow it.
cp -al "$ROOT/node_modules" "$BUILD_DIR/node_modules"

echo "==> Removing server-only routes from the static build"
rm -rf "$BUILD_DIR/src/app/api"
# Dynamic OG image generation is a server feature and is not used by the app.
rm -f "$BUILD_DIR/src/app/opengraph-image.tsx"

echo "==> Switching Next.js to static export"
cat > "$BUILD_DIR/next.config.ts" <<'CONFIG'
import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // Pin the workspace root; the repo lockfile one level up would otherwise
  // make Turbopack warn about multiple lockfiles.
  turbopack: { root: path.resolve(".") },
};

export default nextConfig;
CONFIG

echo "==> Building (API base: $NEXT_PUBLIC_API_BASE_URL)"
( cd "$BUILD_DIR" && npm run build )

echo "==> Copying static export to $ROOT/out"
rm -rf "$ROOT/out"
cp -R "$BUILD_DIR/out" "$ROOT/out"

echo "==> Verifying no ISN secrets leaked into the bundle"
LEAKS=$(grep -rlE "ISN_(ACCESS|SECRET|COMPANY)_KEY|MELISSA_API_KEY|RESEND_API_KEY|INTERNAL_API_SECRET" "$ROOT/out" 2>/dev/null || true)
if [[ -n "$LEAKS" ]]; then
  echo "error: server secret names found in the static bundle:" >&2
  echo "$LEAKS" >&2
  exit 1
fi

rm -rf "$BUILD_DIR"
echo "==> Done. Static bundle ready at out/"
echo "    Next: npx cap sync ios && npx cap open ios"
