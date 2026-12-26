import sys,numpy as np,soundfile as sf
D=float(sys.argv[1]);sr=48000;t=np.arange(int(D*sr))/sr;y=np.zeros((len(t),2));CH=[[110,164.8,220,261.6,329.6],[87.3,174.6,220,261.6,349.2],[130.8,196,261.6,329.6,392],[98,196,246.9,293.7,392]];L=6
for k in range(int(D//L)+2):
    c=CH[k%4];u=(t-k*L)/L;w=np.where((u>-.25)&(u<1.25),np.clip((u+.25)/.5,0,1)*np.clip((1.25-u)/.5,0,1),0);w=np.sin(w*np.pi/2)
    for j,f in enumerate(c):
        for ch,de in((0,.9985),(1,1.0015)):y[:,ch]+=w*(np.sin(2*np.pi*f*de*t+j)+.25*np.sin(4*np.pi*f*de*t))/(1+j*.35)*(1+.15*np.sin(2*np.pi*.13*t+j))
y/=np.abs(y).max();y*=np.clip(t/1.0,0,1)[:,None]*np.clip((D-t)/1.5,0,1)[:,None];sf.write(sys.argv[2],y*.5,sr)
