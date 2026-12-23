# Full 3D reel (Blender/Cycles on CPU), starring Arshad's 3D clone. Reference DhRuHdXM31Q (amx_trader), rebuilt with own script, sets and palette.
- `pip install bpy==5.3.1` (PyPI; no Blender download needed, Python 3.13). work/ needs fonts/M600,M800,M900.ttf (Montserrat instances) and arshad.glb.
- **PRIVATE, never commit:** the clone model (arshad.glb / clone.blend) and tex/dp.png.
- clone.py: splits the head island, cuts the lips open, adds mouth interior + teeth; pose(yaw,pitch,roll,mouth). Arms are fused to the jacket, so no arm gestures.
- env.py: voice loudness → mouth opening. tex.py: screens/cards. shots.py: 19 shots. rq.py: resumable render queue. comp.py: grade + word captions + audio.
- Order: clone.py → env.py → tex.py → rq.py fin 720 7 1 4 30 → audio.py → comp.py fin out.mp4
- Voice: Speko google-tts gemini-3.8-flash-tts hi-IN. It said "Harshad" for Arshad, so the name was trimmed; say only "follow karo".
