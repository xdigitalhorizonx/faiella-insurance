#!/usr/bin/env bash
#
# One-shot deploy for the Daniel Faiella site.
# Creates the GitHub repo, pushes this folder, and deploys to Vercel.
#
# Prereqs (one-time):
#   - GitHub CLI:  https://cli.github.com   then  `gh auth login`
#   - Vercel CLI:  `npm i -g vercel`        then  `vercel login`
#
# Run from inside this folder:  ./deploy.sh
#
set -euo pipefail

REPO="faiella-insurance"
VISIBILITY="--private"   # change to --public if you want free GitHub Pages too

# --- 1. GitHub ---------------------------------------------------------------
if ! git rev-parse --git-dir >/dev/null 2>&1; then
  git init -q && git add -A && git commit -q -m "Initial commit: Daniel Faiella site"
fi

if command -v gh >/dev/null 2>&1; then
  gh repo create "$REPO" $VISIBILITY --source=. --remote=origin --push
  echo "✅ GitHub: $(gh repo view --json url -q .url)"
else
  echo "ℹ️  GitHub CLI not found. Create an empty repo named '$REPO' at https://github.com/new,"
  echo "    then run:"
  echo "      git remote add origin https://github.com/<you>/$REPO.git"
  echo "      git push -u origin main"
fi

# --- 2. Vercel ---------------------------------------------------------------
if command -v vercel >/dev/null 2>&1; then
  echo "🚀 Deploying to Vercel..."
  vercel --prod --yes
else
  echo "ℹ️  Vercel CLI not found. Either:"
  echo "    • npm i -g vercel && vercel --prod"
  echo "    • or import the repo at https://vercel.com/new (auto-detects a static site)"
fi
