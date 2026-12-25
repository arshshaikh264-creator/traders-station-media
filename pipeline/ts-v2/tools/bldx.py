import subprocess,sys,os
os.chdir('/home/user/traders_station')
for n in sys.argv[1:]:
    for d,v in ((n,'MAD'),(n+'2','BE'),(n+'3','CF')):
        for c in (f'VERS={v} python3 tools/listreel.py {d} tl',f'python3 tools/listreel.py {d} scenes',f'python3 tools/patch_spark.py reel{d}',f'python3 tools/patch_pic.py reel{d}',f'python3 tools/patch_x75.py reel{d}',f'python3 tools/patch_x79.py reel{d}'):
            r=subprocess.run(c,shell=True,capture_output=True,text=True)
            if r.returncode: print(c,r.stderr[-900:]); sys.exit(1)
            if ' tl' in c: print(r.stdout.strip().replace('\n',' | '))
