import glob,numpy as np,sherpa_onnx,soundfile as sf
d=glob.glob('w/*')[0]+'/small-'
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+'encoder.int8.onnx',decoder=d+'decoder.int8.onnx',tokens=d+'tokens.txt',language='pt',task='transcribe',num_threads=2)
x,sr=sf.read('v.wav',dtype='float32');h=320
e=np.array([np.sqrt((x[i:i+h]**2).mean()) for i in range(0,len(x)-h,h)]);db=20*np.log10(e+1e-6)
print('percentis',np.percentile(db,[5,10,20,30,50,80,95]).round(1))
th=np.percentile(db,8)+ (np.percentile(db,80)-np.percentile(db,8))*.35
v=db>th; P=[];p=None;last=-99
for i,a in enumerate(v):
    if a:
        if i-last>11: 
            if p is not None:P.append((p,last))
            p=i
        last=i
P.append((p,last))
P=[(a*.02,(b+1)*.02) for a,b in P if b-a>4]
for a,b in P:
    s=r.create_stream();s.accept_waveform(sr,np.concatenate([np.zeros(4000,'f'),x[int(max(0,a-.06)*sr):int((b+.08)*sr)],np.zeros(6000,'f')]));r.decode_stream(s);print(f'{a:.2f}-{b:.2f}',s.result.text)
