/* Boneco piloto da Elite Pirata: proporção de gente, jeito de boneco, leve no celular.
   Tudo é desenhado em código. Só desenha de novo quando algo muda (não gasta bateria parado).
   Para gerar piloto.js: npx esbuild fonte/piloto.src.js --bundle --minify --format=esm --outfile=piloto.js */
import * as T from "three";
import {RoomEnvironment} from "three/examples/jsm/environments/RoomEnvironment.js";

const PI = Math.PI;

/* ---------- texturas feitas em código ---------- */
function canvasTex(size, draw, rep = 4) {
  const c = document.createElement("canvas"); c.width = c.height = size;
  const g = c.getContext("2d"); draw(g, size);
  const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(rep, rep);
  t.anisotropy = 4; return t;
}
const rnd = (s => () => (s = (s * 16807) % 2147483647) / 2147483647)(7);
const TEX = {
  tecido: canvasTex(256, (g, n) => { // trama de tecido
    g.fillStyle = "#808080"; g.fillRect(0, 0, n, n);
    for (let y = 0; y < n; y += 4) { g.fillStyle = y % 8 ? "#8a8a8a" : "#747474"; g.fillRect(0, y, n, 2); }
    for (let x = 0; x < n; x += 4) { g.fillStyle = "rgba(0,0,0,.08)"; g.fillRect(x, 0, 1, n); }
    for (let i = 0; i < 2500; i++) { const v = 100 + rnd() * 60 | 0; g.fillStyle = `rgba(${v},${v},${v},.25)`; g.fillRect(rnd() * n, rnd() * n, 1 + rnd() * 3, 1); }
  }, 6),
  couro: canvasTex(256, (g, n) => { // grão de couro
    g.fillStyle = "#808080"; g.fillRect(0, 0, n, n);
    for (let i = 0; i < 1800; i++) { const v = 90 + rnd() * 80 | 0; g.fillStyle = `rgba(${v},${v},${v},.5)`; g.beginPath(); g.arc(rnd() * n, rnd() * n, .6 + rnd() * 2.2, 0, 7); g.fill(); }
    g.strokeStyle = "rgba(40,40,40,.25)"; for (let i = 0; i < 40; i++) { g.beginPath(); let x = rnd() * n, y = rnd() * n; g.moveTo(x, y); for (let k = 0; k < 4; k++) { x += (rnd() - .5) * 30; y += (rnd() - .5) * 30; g.lineTo(x, y); } g.stroke(); }
  }, 3),
  pele: canvasTex(128, (g, n) => { // poros bem suaves
    g.fillStyle = "#808080"; g.fillRect(0, 0, n, n);
    for (let i = 0; i < 900; i++) { const v = 110 + rnd() * 40 | 0; g.fillStyle = `rgba(${v},${v},${v},.35)`; g.fillRect(rnd() * n, rnd() * n, 1, 1); }
  }, 8),
  cabelo: canvasTex(128, (g, n) => { // fios
    g.fillStyle = "#808080"; g.fillRect(0, 0, n, n);
    for (let i = 0; i < 700; i++) { const v = 60 + rnd() * 120 | 0; g.strokeStyle = `rgba(${v},${v},${v},.6)`; g.beginPath(); const x = rnd() * n, y = rnd() * n; g.moveTo(x, y); g.lineTo(x + (rnd() - .5) * 4, y + 6 + rnd() * 10); g.stroke(); }
  }, 3),
};

/* ---------- materiais ---------- */
const M = {};
function mat(nome, cor, tipo) {
  const base = { color: new T.Color(cor) };
  let m;
  if (tipo === "pele") m = new T.MeshPhysicalMaterial({ ...base, roughness: .55, sheen: .35, sheenColor: new T.Color("#ff9c7a"), sheenRoughness: .6, bumpMap: TEX.pele, bumpScale: .4 });
  else if (tipo === "tecido") m = new T.MeshPhysicalMaterial({ ...base, roughness: .88, sheen: .5, sheenRoughness: .8, sheenColor: new T.Color(cor).lerp(new T.Color("#ffffff"), .35), map: TEX.tecido, bumpMap: TEX.tecido, bumpScale: .9 });
  else if (tipo === "couro") m = new T.MeshStandardMaterial({ ...base, roughness: .55, map: TEX.couro, bumpMap: TEX.couro, bumpScale: 1.2 });
  else if (tipo === "metal") m = new T.MeshStandardMaterial({ ...base, metalness: 1, roughness: .28 });
  else if (tipo === "cabelo") m = new T.MeshStandardMaterial({ ...base, roughness: .7, map: TEX.cabelo, bumpMap: TEX.cabelo, bumpScale: 1.5 });
  else if (tipo === "olho") m = new T.MeshPhysicalMaterial({ ...base, roughness: .1, clearcoat: 1 });
  else m = new T.MeshStandardMaterial({ ...base, roughness: .6 });
  m.userData.tipo = tipo; M[nome] = m; return m;
}
mat("pele", "#c98f6b", "pele"); mat("casaco", "#1d2a44", "tecido"); mat("camisa", "#e9dfc9", "tecido");
mat("calca", "#3a3128", "tecido"); mat("faixa", "#7a1f2b", "tecido"); mat("couro", "#3b2416", "couro");
mat("chapeu", "#1b1612", "couro"); mat("ouro", "#d6a13a", "metal"); mat("aco", "#b9c0c8", "metal");
mat("cabelo", "#2a1b12", "cabelo"); mat("branco", "#f4f1ea", "olho"); mat("iris", "#3c2a1a", "olho");
mat("bandana", "#7a1f2b", "tecido"); mat("boca", "#8a4a3c");

/* ---------- formas ---------- */
const mesh = (geo, m, sombra = true) => { const x = new T.Mesh(geo, m); x.castShadow = sombra; x.receiveShadow = true; return x; };
const lathe = (pts, seg = 40, ini = 0, tam = 2 * PI) => new T.LatheGeometry(pts.map(([r, y]) => new T.Vector2(r, y)), seg, ini, tam);
const capsula = (r, h) => new T.CapsuleGeometry(r, h, 8, 20);
const esfera = (r, a = 28) => new T.SphereGeometry(r, a, Math.round(a * .7));
function membro(r1, r2, h, m) { // segmento afunilado com pontas redondas
  const g = lathe([[0, 0], [r2 * .7, .002], [r2, r2 * .5], [r1, h - r1 * .5], [r1 * .7, h - .002], [0, h]], 24);
  g.translate(0, -h, 0); return mesh(g, m);
}

/* ---------- o boneco ---------- */
// Altura total ~1,75. Cabeça um pouco maior que a de gente (1/6,3 do corpo): jeito de boneco.
export function criaPirata() {
  const P = new T.Group(); const parte = {};
  const add = (pai, obj, x = 0, y = 0, z = 0) => { obj.position.set(x, y, z); pai.add(obj); return obj; };

  // pernas e botas
  for (const s of [-1, 1]) {
    const coxa = add(P, membro(.085, .072, .44, M.calca), s * .1, .98, 0); coxa.rotation.z = s * .03;
    add(coxa, mesh(esfera(.072, 20), M.calca), 0, -.43, 0);
    const canela = add(coxa, membro(.07, .055, .42, M.calca), 0, -.43, 0);
    const bota = add(canela, mesh(lathe([[0, 0], [.068, 0], [.07, .05], [.066, .3], [.078, .34], [.08, .36], [0, .36]], 28), M.couro), 0, -.55, 0);
    const pe = add(bota, mesh(new T.CapsuleGeometry(.055, .12, 6, 16), M.couro), 0, .045, .06); pe.rotation.x = PI / 2; pe.scale.set(1.1, 1, .8);
    add(bota, mesh(new T.TorusGeometry(.079, .012, 8, 32), M.couro), 0, .345, 0).rotation.x = PI / 2;
  }
  // quadril e tronco
  const tronco = add(P, new T.Group(), 0, .98, 0); parte.tronco = tronco;
  const torso = mesh(lathe([[0, -.02], [.17, 0], [.165, .12], [.15, .26], [.18, .42], [.19, .5], [.14, .56], [.06, .6], [0, .6]], 40), M.camisa);
  torso.scale.z = .68; tronco.add(torso);
  // gola em V da camisa (pele aparecendo)
    // pescoço e cabeça
  add(tronco, mesh(capsula(.05, .06), M.pele), 0, .64, 0);
  const cab = add(tronco, new T.Group(), 0, .79, .01); parte.cabeca = cab;
  const cranio = add(cab, mesh(esfera(.112, 40), M.pele)); cranio.scale.set(.95, 1.12, 1.02);
  const queixo = add(cab, mesh(esfera(.085, 32), M.pele), 0, -.06, .02); queixo.scale.set(1, .9, 1.05);
  const nariz = add(cab, mesh(capsula(.017, .035), M.pele), 0, -.005, .108); nariz.rotation.x = -.35;
  add(cab, mesh(esfera(.02, 16), M.pele), 0, -.025, .115);
  for (const s of [-1, 1]) {
    const orelha = add(cab, mesh(esfera(.028, 16), M.pele), s * .106, 0, -.005); orelha.scale.set(.45, 1, .75);
    add(cab, mesh(esfera(.02, 20), M.branco), s * .038, .022, .092).scale.set(1, .8, .6);
    add(cab, mesh(esfera(.0105, 16), M.iris, false), s * .038, .022, .104);
    const sob = add(cab, mesh(new T.BoxGeometry(.04, .009, .012), M.cabelo, false), s * .039, .052, .1); sob.rotation.z = s * -.12;
    const bigode = add(cab, mesh(capsula(.011, .04), M.cabelo, false), s * .024, -.05, .106); bigode.rotation.z = s * 1.25;
  }
  add(cab, mesh(capsula(.005, .026), M.boca, false), 0, -.068, .106).rotation.z = PI / 2;
  // barba curta cobrindo o queixo
  const barba = add(cab, mesh(new T.SphereGeometry(.092, 32, 20, 0, 2 * PI, PI * .42, PI * .58), M.cabelo), 0, -.045, .012); barba.scale.set(1.04, .95, 1.06);
  parte.barba = barba;
  // cabelo atrás (aparece embaixo do chapéu)
  const cabelo = add(cab, mesh(esfera(.12, 32), M.cabelo), 0, .01, -.025); cabelo.scale.set(1, 1.08, .95); parte.cabelo = cabelo;
  add(cab, mesh(new T.TorusGeometry(.012, .003, 8, 20), M.ouro, false), -.11, -.035, 0).rotation.y = PI / 2;

  // braços (levemente afastados, com cotovelo dobrado)
  for (const s of [-1, 1]) {
    const ombro = add(tronco, new T.Group(), s * .2, .5, 0);
    ombro.rotation.z = s * .16; ombro.rotation.x = .05;
    add(ombro, mesh(esfera(.07, 20), M.casaco));
    const braco = add(ombro, membro(.064, .055, .3, M.casaco));
    const cotovelo = add(braco, new T.Group(), 0, -.3, 0); cotovelo.rotation.x = -.35; add(cotovelo, mesh(esfera(.056, 18), M.casaco));
    const ante = add(cotovelo, membro(.055, .048, .27, M.casaco));
    add(ante, mesh(lathe([[.05, 0], [.062, -.02], [.06, -.07], [.045, -.075]], 24), M.camisa), 0, -.24, 0); // punho da camisa
    const mao = add(ante, mesh(esfera(.042, 20), M.pele), 0, -.33, .005); mao.scale.set(.75, 1.15, .55);
    const ded = add(mao, mesh(capsula(.014, .03), M.pele), s * -.028, .01, .02); ded.rotation.z = s * .6;
    parte["braco" + s] = ombro;
  }

  // casaco longo, aberto na frente
  const casaco = mesh(lathe([[.2, .54], [.21, .46], [.18, .3], [.19, .12], [.215, 0], [.25, -.2], [.28, -.42], [.285, -.45]], 48, .45, 2 * PI - .9), M.casaco);
  casaco.scale.z = .74; casaco.material.side = T.DoubleSide; tronco.add(casaco); parte.casaco = casaco;
  for (const s of [-1, 1]) { // lapelas e botões dourados
    const lap = add(tronco, mesh(new T.BoxGeometry(.05, .2, .012), M.casaco), s * .07, .44, .132); lap.rotation.z = s * -.35; lap.rotation.y = s * .25;
    for (let i = 0; i < 4; i++) add(tronco, mesh(esfera(.011, 12), M.ouro, false), s * .095, .36 - i * .09, .13 - (i > 1 ? 0 : 0));
    const drag = add(tronco, mesh(new T.CylinderGeometry(.062, .075, .022, 28), M.ouro), s * .2, .565, 0); drag.rotation.z = s * -.18; // dragona
    for (let i = 0; i < 9; i++) { const a = (i / 8 - .5) * 2.4 + (s > 0 ? 0 : PI); const f = add(tronco, mesh(new T.CylinderGeometry(.005, .005, .045, 6), M.ouro, false), s * .2 + Math.cos(a) * .07, .535, Math.sin(a) * .07 * 0 + (i / 8 - .5) * .12); f.rotation.z = s * -.18; }
  }
  // faixa e cinto
  const faixa = add(tronco, mesh(new T.TorusGeometry(.172, .03, 12, 48), M.faixa), 0, .1, 0); faixa.rotation.x = PI / 2; faixa.scale.y = .7;
  const cinto = add(tronco, mesh(new T.TorusGeometry(.175, .016, 8, 48), M.couro), 0, .045, 0); cinto.rotation.x = PI / 2; cinto.scale.y = .7;
  add(tronco, mesh(new T.BoxGeometry(.06, .045, .015), M.ouro), 0, .045, .125);
  const ponta = add(tronco, mesh(capsula(.022, .12), M.faixa), .12, .0, .09); ponta.rotation.z = .3;
  // sabre na cintura (bainha + empunhadura)
  const sabre = add(tronco, new T.Group(), -.2, .02, .03); sabre.rotation.z = -.5; sabre.rotation.x = .25;
  add(sabre, mesh(capsula(.02, .62), M.couro), 0, -.33, 0);
  add(sabre, mesh(new T.TorusGeometry(.05, .008, 8, 24, PI), M.ouro), 0, .03, 0).rotation.y = PI / 2;
  add(sabre, mesh(capsula(.013, .08), M.couro), 0, .06, 0);
  add(sabre, mesh(esfera(.02, 12), M.ouro), 0, .12, 0);
  parte.sabre = sabre;

  // pingente da Tempestade (peça de Guerra)
  const ping = add(tronco, new T.Group(), 0, .4, .125); parte.pingente = ping;
  add(ping, mesh(new T.TorusGeometry(.06, .003, 6, 32, PI), M.ouro, false), 0, .07, -.01).rotation.z = PI;
  const raio = new T.Shape([[0, .04], [.018, .005], [.004, .005], [.016, -.04], [-.018, -.002], [-.004, -.002]].map(([x, y]) => new T.Vector2(x, y)));
  add(ping, mesh(new T.ExtrudeGeometry(raio, { depth: .008, bevelEnabled: true, bevelSize: .002, bevelThickness: .002, bevelSegments: 2 }), M.ouro, false));

  // chapéus
  const tricornio = add(cab, new T.Group(), 0, .075, -.005); parte.tricornio = tricornio;
  const copa = mesh(lathe([[0, .1], [.09, .1], [.112, .06], [.118, 0], [.12, -.01]], 40), M.chapeu); copa.scale.z = .95; tricornio.add(copa);
  const aba = lathe([[.118, 0], [.28, 0], [.28, .012], [.118, .012]], 96);
  const pos = aba.attributes.position, v = new T.Vector3();
  const dobra = (x, z) => { const r = Math.hypot(x, z), ph = Math.atan2(x, z); const k = Math.max(0, r - .125); return 1.6 * k * k * 4 * Math.pow((1 + Math.cos(3 * ph)) / 2, 1.4) + k * .35; };
  for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); pos.setY(i, v.y + dobra(v.x, v.z)); }
  aba.computeVertexNormals(); const abaM = mesh(aba, M.chapeu); abaM.material.side = T.DoubleSide; tricornio.add(abaM);
  const borda = []; for (let i = 0; i <= 96; i++) { const ph = i / 96 * 2 * PI, x = .28 * Math.sin(ph), z = .28 * Math.cos(ph); borda.push(new T.Vector3(x, .012 + dobra(x, z), z)); }
  tricornio.add(mesh(new T.TubeGeometry(new T.CatmullRomCurve3(borda, true), 200, .006, 6, true), M.ouro, false));
  const pena = add(tricornio, mesh(lathe([[0, 0], [.02, .04], [.016, .16], [0, .24]], 16), M.camisa), .08, .08, -.06); pena.rotation.z = -1; pena.scale.set(1, 1, .25);

  const bandana = add(cab, new T.Group(), 0, .045, -.012); parte.bandana = bandana;
  const pano = mesh(esfera(.122, 32), M.bandana); pano.scale.set(.98, .9, 1.04); bandana.add(pano);
  pano.geometry = new T.SphereGeometry(.122, 32, 22, 0, 2 * PI, 0, PI * .44); pano.rotation.x = -.25;
  const no = add(bandana, mesh(esfera(.03, 14), M.bandana), 0, .0, -.12);
  for (const s of [-1, 1]) { const f = add(no, mesh(capsula(.018, .09), M.bandana), s * .02, -.06, 0); f.rotation.z = s * .3; f.scale.z = .4; }

  P.userData.parte = parte;
  return P;
}

/* ---------- cena ---------- */
export function palco(el, pirata) {
  const r = new T.WebGLRenderer({ antialias: true, powerPreference: "low-power" });
  r.setPixelRatio(Math.min(devicePixelRatio, 2)); r.outputColorSpace = T.SRGBColorSpace;
  r.toneMapping = T.ACESFilmicToneMapping; r.toneMappingExposure = 1.05;
  r.shadowMap.enabled = true; r.shadowMap.type = T.PCFSoftShadowMap;
  el.appendChild(r.domElement);
  const cena = new T.Scene(); cena.background = new T.Color("#0d1118");
  const pm = new T.PMREMGenerator(r); cena.environment = pm.fromScene(new RoomEnvironment(), .04).texture; cena.environmentIntensity = .55;
  const cam = new T.PerspectiveCamera(30, 1, .1, 20);
  const sol = new T.DirectionalLight("#fff1dc", 2.4); sol.position.set(1.6, 3, 2.2); sol.castShadow = true;
  sol.shadow.mapSize.set(1024, 1024); sol.shadow.camera.left = sol.shadow.camera.bottom = -1; sol.shadow.camera.right = sol.shadow.camera.top = 1; sol.shadow.radius = 4; sol.shadow.bias = -.0004; sol.shadow.normalBias = .01;
  cena.add(sol);
  const contra = new T.DirectionalLight("#7fa6ff", 1.2); contra.position.set(-2, 2, -2.5); cena.add(contra);
  const chao = new T.Mesh(new T.CircleGeometry(1.3, 64), new T.MeshStandardMaterial({ color: "#1a1f29", roughness: .9 }));
  chao.rotation.x = -PI / 2; chao.receiveShadow = true; cena.add(chao);
  const piso = new T.Mesh(new T.TorusGeometry(1.3, .012, 8, 96), M.ouro); piso.rotation.x = PI / 2; cena.add(piso);
  cena.add(pirata);
  let ang = .35, alvo = .35, zoom = 0, foco = 0, pedido = false;
  const quadro = () => {
    const w = el.clientWidth, h = el.clientHeight; r.setSize(w, h, false); cam.aspect = w / h;
    const dist = (foco ? 1.5 : 5.3) - zoom, y = foco ? 1.74 : 1.0;
    cam.position.set(Math.sin(ang) * dist, y + .1, Math.cos(ang) * dist); cam.lookAt(0, y, 0); cam.updateProjectionMatrix();
    r.render(cena, cam);
  };
  const desenha = () => { if (pedido) return; pedido = true; requestAnimationFrame(() => { pedido = false; ang += (alvo - ang) * .25; quadro(); if (Math.abs(alvo - ang) > .002) desenha(); }); };
  let x0 = null;
  el.addEventListener("pointerdown", e => { x0 = e.clientX; el.setPointerCapture(e.pointerId); });
  el.addEventListener("pointermove", e => { if (x0 === null) return; alvo += (e.clientX - x0) * .012; x0 = e.clientX; desenha(); });
  el.addEventListener("pointerup", () => x0 = null);
  new ResizeObserver(desenha).observe(el);
  desenha();
  return { desenha, foco: f => { foco = f; desenha(); }, gira: a => { alvo += a; desenha(); } };
}

export { M as MATERIAIS };
