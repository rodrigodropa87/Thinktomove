# Reels em dupla (modelo: mão av03, 25/dez/2026)
**Antes de escolher a mão: leia ferramentas/solver/LEIA-ME.md. Toda mão passa pelo solver.**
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

## Depois de postar cada dupla: comentário do Fórum RPG (pedido do Dropa em 25/dez, faz parte da dupla, sem pedir ok de novo)
Assim que o reel 2 for publicado, comente nele (Windsor, instagram_create_comment, com o media_id do reel 2) este mesmo texto, uma vez só. A partir de 1º/fev/2027, troque as duas frases sobre 1º de fevereiro por "As vendas já estão valendo."

```
Não concorda com a resposta? Conteste. ✋

No site da ThinktoMove você cria o seu nick, joga a mão e toca em "Contesto esta resposta". A sua contestação vai direto para o Fórum RPG, onde todo mundo pode comentar.

🧠 O que é o Fórum RPG?
Um fórum de poker em que cada jogador tem um nível. Ao criar o seu nick, você informa quanto de profit você tem, e a equipe confere no Sharkscope.

🔝 Quem fica no topo?
Quem tem mais profit conferido. Assim, você sabe de quem está ouvindo a resposta.

💰 Dá para vender a sua resposta?
Sim. Profissionais verificados e moderadores escolhem o preço das próprias respostas, e a comunidade paga para assistir às melhores. As vendas começam a valer em 1º de fevereiro. Até lá, é tudo grátis.

🛡️ Como virar moderador?
Só com prova. São 20 perguntas inéditas: quem acerta 80% ou mais vira moderador e ganha o direito de cobrar pelas próprias respostas.

Lá você encontra várias mãos, várias dúvidas e várias contestações. Escolha uma e dê a sua opinião. 👊

👉 thinktomove.com.br (link na bio) > Fórum RPG
```

## Depois do reel 2: stories fixos (Fórum RPG em 2 telas, moderador, treino) (pedido do Dropa em 25/dez, fazem parte da dupla, sem pedir ok de novo)
Logo após o reel 2 e o comentário, publique nesta ordem (Windsor, instagram_create_story, image_url = link raw do GitHub com o hash do commit): `stories/forum-rpg-story-1.jpg`, `stories/forum-rpg-story-2.jpg`, `stories/moderador-story.jpg`, `stories/treino-story.jpg`. A partir de 1º/fev/2027, refaça o story 2 sem "a partir de 1º de fevereiro" e confira se "grátis" no do treino ainda vale. Se as regras de maos/moderador.html mudarem, refaça o do moderador.
