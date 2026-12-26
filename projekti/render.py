import sys,time,base64,subprocess,os
from playwright.sync_api import sync_playwright
def page(p):
    b=p.chromium.launch(args=['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--allow-file-access-from-files'])
    g=b.new_page(viewport={'width':1080,'height':1920});g.set_default_timeout(300000)
    g.on('pageerror',lambda e:print('ERR',e));g.on('console',lambda m:print(m.text) if m.type=='error' else 0)
    g.goto('file://'+os.path.join(os.path.dirname(os.path.abspath(__file__)),'index.html'));g.evaluate('init()');return g
with sync_playwright() as p:
    g=page(p);get=lambda t:base64.b64decode(g.evaluate(f'shot({t})').split(',')[1])
    if sys.argv[1]=='s':
        import cv2,numpy as np;L=[];t0=time.time()
        for t in map(float,sys.argv[3].split(',')):im=cv2.imdecode(np.frombuffer(get(t),np.uint8),1);L.append(cv2.resize(im,(im.shape[1]//2,im.shape[0]//2),interpolation=3))
        print('s/frame',(time.time()-t0)/len(L));n=int(sys.argv[4]) if len(sys.argv)>4 else 4
        while len(L)%n:L.append(L[0]*0)
        cv2.imwrite(sys.argv[2],np.vstack([np.hstack(L[i:i+n]) for i in range(0,len(L),n)]))
    else:
        a,b,o=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]
        f=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-framerate','24','-c:v','mjpeg','-i','-','-vf','scale=out_range=tv,format=yuv420p','-c:v','libx264','-crf','17','-preset','veryfast','tmp_'+o],stdin=subprocess.PIPE)
        for i in range(a,b):
            f.stdin.write(get(i/24))
            if i%24==0:print(i,flush=True)
        f.stdin.close()
        if f.wait()==0:os.rename('tmp_'+o,o);print('done',flush=True)
