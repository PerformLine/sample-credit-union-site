#!/bin/sh
set -eu
edition="${1:?usage: build.sh a|b|c|d|e}"
[ -d "editions/$edition" ] || { echo "unknown version: $edition" >&2; exit 1; }
rm -rf _site
cp -R shared _site
cp -R "editions/$edition/." _site/
