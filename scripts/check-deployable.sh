#!/bin/sh
# The gh-pages commit is labelled with the package.json version, so only a
# clean checkout of that version's tag may deploy; anything else would ship
# code under the wrong label.
set -eu

# npm version names its tags v<version>.
tag="v${npm_package_version:?run this via npm run deploy}"

if [ -n "$(git status --porcelain)" ]; then
  echo "Refusing to deploy: commit or stash your changes first." >&2
  exit 1
fi

if ! git tag --points-at HEAD | grep -qx "$tag"; then
  echo "Refusing to deploy: HEAD is not tagged $tag." >&2
  echo "Release first: npm run release [-- minor|major]" >&2
  exit 1
fi
