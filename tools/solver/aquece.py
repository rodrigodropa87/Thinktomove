# lê os cálculos em dois processos e guarda em cache
import glob,sys,os,pickle
from multiprocessing import Pool
from drill import limpas
J=[(f,l) for p,l in (("out/b3_*.jsonl",.5),("out/bw*.jsonl",.7),("out/df_*.jsonl",.7),("out/s_*.jsonl",.7),("out/hu_*.jsonl",.7),("out/k_*.jsonl",.7)) for f in glob.glob(p)]
def u(a):
    f,l=a; pk=f"cache/{os.path.basename(f)}.{l}.pk"
    if not os.path.exists(pk): pickle.dump(limpas(f,l)[1],open(pk,"wb"))
if __name__=="__main__":
    with Pool(2) as p: p.map(u,J,chunksize=2)
