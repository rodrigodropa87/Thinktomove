# Solver (obrigatório em toda mão nova, pedido do Dropa em 27/dez/2026)
1. `git clone --depth 1 https://github.com/b-inary/postflop-solver ps`
2. `sed -i 's/&\*(\*node)\.children\[\([a-z0]*\)\]\.lock()/\&*(\&(*node).children)[\1].lock()/' ps/src/action_tree.rs` (compilador novo)
3. Copie os dois .rs para `ps/examples/` (como `reel.rs` e `det.rs`) e compile: `cargo build --release --no-default-features --features rayon --examples`
4. `reel Kc8h4c 120`: varre turns e rivers e lista mãos do IP que apostam as 3 ruas e levam all-in.
5. `det Kc8h4c 300 2d Tc 8s8d 64% 72% 49%`: confere uma mão (frequência e EV de cada ação) e lista o range de all-in com pesos.
Dados: BTN contra BB, 2,5 bb, 100 bb (pote 55, stack 975, em décimos de bb). Troque ranges, pote e stack para outros spots. Os ranges de pré-flop são aproximados: diga isso.
Regras: rode com exploração até 0,1; a mão só entra se cada ação do hero tiver pelo menos 90% de frequência e a decisão final tiver EV longe de zero (mais de 1 bb), mantida com outros tamanhos de aposta. Hero sempre com iniciativa: abre ou dá 3-bet e aposta flop e turn. Nada de limp, call de 3-bet duvidoso ou check com mão de valor.
