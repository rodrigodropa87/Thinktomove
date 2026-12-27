import subprocess,numpy as np,soundfile as sf
SP=1.07
def monta(n,C,out,tail=1.6):
    """C=[(ini,fim,[(marca,pos)])] -> voz tratada + marcas em segundos"""
    x,sr=sf.read(f'a/d{n}.wav',dtype='float32');P=[];t=.15;M=[];P.append(np.zeros(int(t*sr),'f'))
    for i,(a,b,ev) in enumerate(C):
        pa=C[i-1][1] if i else 0;nb=C[i+1][0] if i+1<len(C) else len(x)/sr
        a0=max(a-.09,(pa+a)/2 if pa<a else a);b0=min(b+.17,max(b,(b+nb)/2),len(x)/sr)
        if i:
            g=min(.30,max(.05,(a-pa)*.38))-.12
            if g>0:t+=g;P.append(np.zeros(int(g*sr),'f'))
        c=x[int(a0*sr):int(b0*sr)].copy();f=int(.02*sr);c[:f]*=np.linspace(0,1,f);c[-f:]*=np.linspace(1,0,f)
        sf.write('t.wav',c,sr);subprocess.run(['ffmpeg','-y','-v','error','-i','t.wav','-af',f'atempo={SP}','t2.wav'],check=True);c,_=sf.read('t2.wav',dtype='float32');d=len(c)/sr
        for m,w in ev:M.append((t+w*d,m))
        P.append(c);t+=d
    P.append(np.zeros(int(tail*sr),'f'));t+=tail
    sf.write('v0.wav',np.concatenate(P),sr);D=sum(map(len,P))/sr
    subprocess.run(['python3','fundo.py',str(D),'m.wav'],check=True)
    ch="highpass=f=75,lowshelf=f=180:g=2,equalizer=f=380:t=q:w=1.1:g=-3,equalizer=f=3000:t=q:w=1.2:g=1.5,deesser=i=0.4,highshelf=f=9000:g=2.5,acompressor=threshold=-24dB:ratio=2.5:attack=12:release=180:makeup=2,aecho=0.9:0.25:28|41:0.08|0.05,loudnorm=I=-15:TP=-1.5:LRA=6,aresample=48000,aformat=channel_layouts=stereo"
    subprocess.run(['ffmpeg','-y','-v','error','-i','v0.wav','-i','m.wav','-filter_complex',f'[0:a]{ch}[v];[1:a]loudnorm=I=-24:TP=-6,volume=-9dB,aresample=48000[m];[v][m]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.84:level=0[o]','-map','[o]',out],check=True)
    return M,D
