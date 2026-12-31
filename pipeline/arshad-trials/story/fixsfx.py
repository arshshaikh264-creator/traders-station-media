# fixsfx.py <cues.json>: sound names this page's library does not have -> the nearest one it has
import sys,re
M={'clunk':'click','pop':'click','sneak':'magic_reveal','tick':'click','ring':'magic_reveal','buzz':'wrong','sad':'wrong','notes':'cash_register'}
for p in sys.argv[1:]:
    s=open(p).read()
    for a,b in M.items(): s=s.replace(f'"{a}"',f'"{b}"')
    open(p,'w').write(s)
