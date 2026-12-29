#!/bin/sh
set -e
cd "$(dirname "$0")"
if [ ! -f .env ]; then
  cp .env.example .env
  echo "Fichier .env cree : colle ta cle Gemini gratuite apres GEMINI_API_KEY= puis relance."
  echo "Cle gratuite : https://aistudio.google.com/apikey"
  exit 1
fi
[ -d .venv ] || python3 -m venv .venv
.venv/bin/python -m pip install -q -r requirements.txt
command -v ffmpeg >/dev/null || echo "ATTENTION : installe ffmpeg, sinon l'IA ne pourra pas t'ecouter."
echo "Serveur IA : http://127.0.0.1:8765"
exec .venv/bin/python server.py
