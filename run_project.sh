#!/usr/bin/env bash

# Exit immediately if a command exits with a non-zero status
set -e

# Resolve the project root directory regardless of where the script is called from
PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$PROJECT_DIR"

# Verify Node.js and npm are installed
if ! command -v node >/dev/null 2>&1; then
  echo "❌ Error: Node.js is not installed or not in PATH."
  exit 1
fi

if ! command -v npm >/dev/null 2>&1; then
  echo "❌ Error: npm is not installed or not in PATH."
  exit 1
fi

# Check if node_modules exists, install dependencies if missing
if [ ! -d "node_modules" ]; then
  echo "📦 Installing project dependencies (npm install)..."
  npm install
fi

echo "🚀 Starting portfolio template development server..."
exec npm run dev -- "$@"
