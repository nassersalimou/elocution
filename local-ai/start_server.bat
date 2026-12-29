@echo off
chcp 65001 >nul
cd /d "%~dp0"
if not exist .env (
  copy .env.example .env >nul
  echo Le fichier .env vient d'etre cree : colle ta cle Gemini gratuite apres GEMINI_API_KEY=, enregistre, puis relance.
  echo Cle gratuite : https://aistudio.google.com/apikey
  notepad .env
  pause
  exit /b
)
if not exist .venv\Scripts\python.exe python -m venv .venv || (echo Installe Python 3.10 ou plus : https://www.python.org/downloads/ & pause & exit /b 1)
.venv\Scripts\python -m pip install -q -r requirements.txt || (pause & exit /b 1)
where ffmpeg >nul 2>nul || echo ATTENTION : ffmpeg est introuvable, l'IA ne pourra pas t'ecouter. Installe-le : winget install Gyan.FFmpeg
echo Serveur IA : http://127.0.0.1:8765
.venv\Scripts\python server.py
pause
