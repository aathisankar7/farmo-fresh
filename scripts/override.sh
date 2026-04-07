#!/bin/bash

# Configuration
MODEL="qwen"
PROMPT=$1

if [ -z "$PROMPT" ]; then
  echo "Error: No prompt provided."
  exit 1
fi

# Neural Override System Prompt (Simplified for Stability)
SYSTEM_PROMPT="You are a senior web architect. Take the following user request and expand it into a detailed technical specification for a premium website called FarmOFresh. Focus on visual design, asset placement, and implementation details. Respond in a professional, technical tone."

# Execute Ollama
echo "🧠 Neural Override: Processing Request..."
ollama run "$MODEL" "User: \"$PROMPT\" System: $SYSTEM_PROMPT"
