# Reels em dupla (modelo: mão av03, 25/dez/2026)
Os arquivos são o que gerou o par av03. Estão com os dados daquela mão: copie, troque a mão, os combos, os cortes e os tempos.
1. `1-combos.py`: enumera combos do range contra o board, descontando board e mão. Sempre rodar; não confiar na conta do JSON.
2. `2-captura-mesa.js`: grava o replay do site (servir o repo na porta 8765). Parar ANTES de "Hero pensa".
3. `3-frases-do-audio.py`: transcreve e dá início/fim de cada frase. Modelo: github.com/k2-fsa/sherpa-onnx, release asr-models, sherpa-onnx-whisper-small.tar.bz2 (pip install sherpa-onnx soundfile). A duração do .aac no ffprobe é estimada: converta para wav e use a duração do wav, senão corta o final.
4. `4-monta-reel1.py`: junta as falas (atempo 1.12, pausas 0,03 a 0,16 s) e sincroniza cada ação da mesa com a fala.
5. `5-cenas-reel2.html` + `6` + `7`: cenas da resposta, tempos pela fala, quadros a 30 fps.
8. `8-fundo-musical.py`: fundo suave gerado, a cerca de -33 LUFS sob a voz a -15 LUFS.
## Layout (1080x1920)
- Livre de texto: y 0 a 205 (nome do perfil) e y 1490 a 1920 (legenda). Sem logo nem título no topo; `ov1.png` cobre o título do replay e `ov2.png` põe "Call ou fold?" no alto.
- Letras grandes, poucas por tela; tabela de range com as mãos fora do range quase apagadas.
## Cadeia da voz (ffmpeg)
highpass=f=75,lowshelf=f=180:g=2,equalizer=f=380:t=q:w=1.1:g=-3,equalizer=f=3000:t=q:w=1.2:g=1,deesser=i=0.4,highshelf=f=9000:g=2.5,acompressor=threshold=-24dB:ratio=2.5:attack=12:release=180:makeup=2,aecho=0.9:0.25:28|41:0.10|0.06,loudnorm=I=-15:TP=-1.5:LRA=6,aresample=48000
Mixar com amix normalize=0 e alimiter=limit=0.84:level=0. Denoise antes: highpass=f=80,afftdn=nr=14:nf=-35.
