@echo off
cd /d "%~dp0"
echo FORME preview: http://localhost:4173
echo Keep this window open while browsing. Press Ctrl+C to stop.
node server.mjs
pause
