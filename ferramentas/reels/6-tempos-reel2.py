import subprocess,numpy as np,soundfile as sf,json
SP=1.1;x,sr=sf.read('d48.wav',dtype='float32')
# (ini,fim,pausa,[(tempo da pagina, posicao na fala)])
C=[(2.0,9.18,.25,[]),(9.42,15.64,.35,[(5,-.05),(8.3,.55)]),(17.12,21.56,.4,[(12.5,-.05),(16.2,.93)]),(22.14,24.84,.45,[(21,-.05),(24.6,1)]),
(25.98,28.36,.35,[(25.2,.1),(26.55,.75)]),(28.7,29.48,.25,[]),(29.98,31.8,.15,[(28.9,.15)]),(32.38,32.9,.35,[]),(33.42,37.42,.2,[(32.5,-.02)]),(37.74,39.04,.12,[]),
(39.68,40.62,.3,[]),(41.22,42.48,.15,[]),(43.94,46.54,.4,[]),(46.9,47.44,.3,[(36.95,0),(37.5,1)]),(48.64,49.52,.5,[(39.4,0)]),(50.9,52.0,.15,[]),(52.46,54.94,.15,[]),(55.26,56.48,.4,[]),(56.96,58.75,.2,[])]
out=[];t=0;K=[(0,0)]
for a,b,g,ev in C:
    g=.2 if g==.25 and t==0 else (.14 if g>=.4 else .03);t+=g;out.append(np.zeros(int(g*sr),'f'));c=x[int(max(0,a-.07)*sr):int((b+.1)*sr)].copy();f=int(.02*sr);c[:f]*=np.linspace(0,1,f);c[-f:]*=np.linspace(1,0,f)
    sf.write('t.wav',c,sr);subprocess.run(['ffmpeg','-y','-loglevel','error','-i','t.wav','-af',f'atempo={SP}','t2.wav'],check=True);c,_=sf.read('t2.wav',dtype='float32');d=len(c)/sr
    for p,w in ev:K.append((t+(w if w<0 else w*d),p))
    out.append(c);t+=d
t+=2.2;out.append(np.zeros(int(2.2*sr),'f'));K.append((t,43));sf.write('voz.wav',np.concatenate(out),sr)
assert all(K[i][0]<K[i+1][0] and K[i][1]<K[i+1][1] for i in range(len(K)-1)),K
# dentro de cada cena a pagina nao pode passar para a cena seguinte antes da fala
T=np.arange(int(t*30))/30;P=np.interp(T,*zip(*K));P2=[]
B=[5,12.5,21,32.5]
for s,p in zip(T,P):P2.append(float(p))
json.dump(P2,open('../r/times.json','w'));print('total',round(t,2),K)
