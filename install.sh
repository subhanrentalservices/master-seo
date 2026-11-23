#!/usr/bin/env bash
# Master SEO installer for macOS and Linux.
# Copies the skills to ~/.claude/skills (Claude Code) and ~/.agents/skills (Codex, ChatGPT desktop, Cursor,
# Gemini CLI, GitHub Copilot and other Agent Skills tools), and the agents to ~/.claude/agents.
# Older copies of these skills are replaced; nothing else is touched.
set -euo pipefail
REPO="subhanrentalservices/master-seo"
REF="${MASTER_SEO_REF:-main}"
tmp="$(mktemp -d)"
trap 'rm -rf "$tmp"' EXIT

echo "Downloading Master SEO ($REF)..."
curl -fsSL "https://codeload.github.com/$REPO/tar.gz/refs/heads/$REF" | tar -xz -C "$tmp"
src="$(find "$tmp" -mindepth 1 -maxdepth 1 -type d | head -n 1)"

for target in "$HOME/.claude/skills" "$HOME/.agents/skills"; do
  mkdir -p "$target"
  for dir in "$src"/skills/*/; do
    name="$(basename "$dir")"
    rm -rf "${target:?}/$name"
    cp -R "$dir" "$target/$name"
  done
  echo "  15 skills  -> $target"
done

mkdir -p "$HOME/.claude/agents"
cp "$src"/agents/*.md "$HOME/.claude/agents/"
echo "  7 agents   -> $HOME/.claude/agents"
echo "Done. Restart your AI tool, then ask: \"Run an SEO audit of https://example.com\""
