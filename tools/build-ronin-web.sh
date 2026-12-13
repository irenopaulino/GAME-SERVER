#!/usr/bin/env bash
set -euo pipefail
version=4.3-stable
base="https://github.com/godotengine/godot-builds/releases/download/$version"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT
curl -fL --retry 3 "$base/Godot_v4.3-stable_linux.x86_64.zip" -o "$work/godot.zip"
unzip -q "$work/godot.zip" -d "$work"
g="$work/Godot_v4.3-stable_linux.x86_64"
chmod +x "$g"
templates="$HOME/.local/share/godot/export_templates/4.3.stable"
if [ ! -s "$templates/web_nothreads_release.zip" ]; then
  curl -fL --retry 3 "$base/Godot_v4.3-stable_export_templates.tpz" -o "$work/templates.tpz"
  mkdir -p "$templates"
  unzip -jo "$work/templates.tpz" 'templates/web_nothreads_release.zip' -d "$templates"
fi
"$g" --headless --editor --path . --import 2>&1 | tee "$work/import.log"
if grep -Eq 'SCRIPT ERROR|Parse Error|Failed to load script' "$work/import.log"; then exit 1; fi
"$g" --headless --path . --quit-after 120 2>&1 | tee "$work/smoke.log"
if grep -Eq 'SCRIPT ERROR|Parse Error|Failed to load script' "$work/smoke.log"; then exit 1; fi
mkdir -p build/web
"$g" --headless --path . --export-release Web build/web/index.html 2>&1 | tee "$work/export.log"
if grep -Eq 'SCRIPT ERROR|Parse Error|Failed to load script|Export failed' "$work/export.log"; then exit 1; fi
test -s build/web/index.html
test -s build/web/index.pck
test -s build/web/index.wasm
commit="${VERCEL_GIT_COMMIT_SHA:-}"
if [ -z "$commit" ]; then commit="$(git rev-parse HEAD)"; fi
printf '%s\n' "$commit" > build/web/build-commit.txt
printf '<script>document.title="RONIN FURY | TESTE %s";</script>\n' "${commit:0:7}" >> build/web/index.html
