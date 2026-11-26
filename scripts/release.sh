#!/bin/sh
# Bumps the version (patch unless told otherwise), then commits and tags it
# as v<version>. Deploying is a separate step: npm run deploy.
set -eu

bump="${1:-patch}"

case "$bump" in
  patch | minor | major) ;;
  *)
    echo "Usage: npm run release [-- minor|major]" >&2
    exit 1
    ;;
esac

npm version "$bump" -m "Release v%s"
echo "Deploy it with: npm run deploy"
