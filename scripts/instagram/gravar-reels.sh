#!/bin/bash
# gravar-reels.sh <AAAA-MM-DD>: no robô do GitHub, grava o Reels das 17h40 do dia se ele ainda não existe
D=$1
[ -f ".ig/$D/dia.json" ] || exit 0
p=$(ls -d docs/marca/instagram/curiosidades/"$D"-* 2>/dev/null | head -1)
[ -n "$p" ] && [ ! -f "$p/reel.mp4" ] && ! ls "$p"/[0-9]*.jpg >/dev/null 2>&1 && [ ! -f ".ig/$D/reel-curiosidade.mp4" ] || exit 0
(
  set -e
  [ -d node_modules/playwright ] || { npm ci; npm i --no-save playwright@1; }
  npx playwright install --with-deps chromium
  command -v ffmpeg >/dev/null || { sudo apt-get update -qq && sudo apt-get install -y -qq ffmpeg; }
  if [ ! -x /tmp/voz/bin/python ]; then
    python3 -m venv /tmp/voz
    /tmp/voz/bin/pip install --quiet piper-tts==1.8.0 edge-tts==7.3.1
  fi
  mkdir -p ~/.cache/piper
  for e in onnx onnx.json; do
    [ -s ~/.cache/piper/pt_BR-faber-medium.$e ] || curl -sfL -o ~/.cache/piper/pt_BR-faber-medium.$e "https://huggingface.co/rhasspy/piper-voices/resolve/main/pt/pt_BR/faber/medium/pt_BR-faber-medium.$e"
  done
  /tmp/voz/bin/python scripts/instagram/reels-do-dia.py "$D" ".ig/$D"
) || { echo "::warning::O Reels das 17h40 não foi gravado agora."; rm -rf ".ig/$D/.reels"; exit 0; }
if [ -n "$(git -C .ig status --porcelain)" ]; then
  git -C .ig add -A
  git -C .ig commit -qm "Instagram: Reels das 17h40 de $D"
  git -C .ig push origin HEAD:refs/heads/instagram
fi
