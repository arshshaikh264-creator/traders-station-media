#!/usr/bin/env bash
# Puts the video tools back in a fresh container. Commits are the ones read and tested on 26 Dec 2026.
set -uo pipefail
R=${VIDEO_REPOS:-$HOME/video-repos}; K=$HOME/.claude/skills; HERE=$(cd "$(dirname "$0")" && pwd); mkdir -p "$R" "$K"
export GIT_TERMINAL_PROMPT=0 HYPERFRAMES_NO_TELEMETRY=1
get(){ local d="$R/${1/\//__}"; [ -d "$d/.git" ] && return; git init -q "$d" && git -C "$d" remote add origin "https://github.com/$1" && { [ -z "${3:-}" ] || git -C "$d" sparse-checkout set $3; } && git -C "$d" fetch -q --depth 1 --filter=blob:limit=2m origin "$2" && git -C "$d" checkout -q FETCH_HEAD || echo "FAILED $1"; }
get kajisho5/ffmpeg-skill 0b92b99addd1a46c1a9d7ab7cc71daa73899cebc &
get ychoi-kr/claude-ffmpeg-skill b88cb5ce08337ab55c66c67674100b8de29cf232 &
get kurbaitaev/ghost-editor daff16f62155f4d21877700dcc69c5b0bfb5a48f &
get AgriciDaniel/claude-shorts a369fad9d84287edbb8fa3ab515f268e770f683b &
get cloudai-x/threejs-skills 9dd1234d3a3bbc23be6d0d46bce63c2962b940c6 &
get Impertio-Studio/Three.js-Claude-Skill-Package 6c190f0db95d6e4b77d7843d181c6d3325c09d0e &
get iart-ai/motion-skills eaa73411fc299ef205c89ada88f0d74f018378d1 &
get Barty-Bart/motion-graphics 3d83d987d658601d8a1269eb691622bdcd427335 &
get mattypark/Motion-graphics-skill 5db5896235cb2894dab70a94e89d004dfc28d444 &
get heygen-com/hyperframes f257da5a0a1ec7eacede11673889d3bed8ecdeeb skills &
get remotion-dev/remotion b6891efa79254b1f1fda7a2a93f32dd6d00ded14 packages/skills &
wait
for s in Barty-Bart__motion-graphics cloudai-x__threejs-skills heygen-com__hyperframes iart-ai__motion-skills mattypark__Motion-graphics-skill kajisho5__ffmpeg-skill Impertio-Studio__Three.js-Claude-Skill-Package remotion-dev__remotion/packages/skills; do
  find "$R/$s/skills" -name SKILL.md -not -path '*/assets/*' 2>/dev/null | while read -r f; do d=$(dirname "$f"); [ -e "$K/$(basename "$d")" ] || cp -r "$d" "$K/"; done; done
[ -e "$K/ffmpeg-usage" ] || { mkdir "$K/ffmpeg-usage"; cp "$R"/ychoi-kr__claude-ffmpeg-skill/{SKILL.md,LICENSE} "$K/ffmpeg-usage/"; }
# Without its Zernio part: that one posts to social accounts, and posting is the Social Media Manager's job.
[ -e "$K/ghost-editor" ] || { mkdir "$K/ghost-editor"; tar -C "$R/kurbaitaev__ghost-editor" --exclude=.git --exclude=skills/zernio -cf - . | tar -C "$K/ghost-editor" -xf -; }
[ -e "$K/shorts" ] || { mkdir "$K/shorts"; cp -r "$R"/AgriciDaniel__claude-shorts/{SKILL.md,scripts,references,remotion} "$K/shorts/"; }
pip install -q yt-dlp==2026.12.12 openai-whisper==20250625 safetensors &
npm i -g --silent hyperframes@0.10.73 && hyperframes telemetry disable >/dev/null &
wait
[ -f "$HOME/.cache/whisper/large-v3-turbo.pt" ] || python3 "$HERE/get_whisper.py" large-v3-turbo
echo "skills: $(ls "$K" | wc -l)"
