// Elenco cartum: 6 lutadores originais feitos em código (sem arquivo .glb), no estilo
// "peças simples + rosto 2D". Cada um devolve { scene, animations } no mesmo formato de um GLB,
// com ossos chamados Hips / RightHand / LeftHand, que é o que o jogo procura.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const TINTA = '#140a26';

// ---------- peças ----------
const mat = cor => new THREE.MeshStandardMaterial({ color: cor, roughness: 0.85, metalness: 0 });
const peca = (geo, cor, x = 0, y = 0, z = 0) => { const m = new THREE.Mesh(geo, mat(cor)); m.position.set(x, y, z); return m; };
const caixa = (w, h, d, cor, r = 0.06) => peca(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2, h / 2, d / 2)), cor);
const esfera = (r, cor) => peca(new THREE.SphereGeometry(r, 18, 12), cor);
const cilindro = (r1, r2, h, cor, lados = 16) => peca(new THREE.CylinderGeometry(r1, r2, h, lados), cor);
const cone = (r, h, cor, lados = 8) => peca(new THREE.ConeGeometry(r, h, lados), cor);
const em = (m, x, y, z, rx = 0, ry = 0, rz = 0) => { m.position.set(x, y, z); m.rotation.set(rx, ry, rz); return m; };
function osso(nome, pai, x = 0, y = 0, z = 0) { const b = new THREE.Bone(); b.name = nome; b.position.set(x, y, z); pai.add(b); return b; }

// ---------- rosto 2D ----------
const rostos = {};
function texturaRosto(id, desenha) {
  if (rostos[id]) return rostos[id];
  const c = document.createElement('canvas'); c.width = c.height = 256;
  const g = c.getContext('2d'); g.lineCap = g.lineJoin = 'round';
  desenha(g);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  t.userData.compartilhado = true; // uma textura por personagem, usada por todos os lutadores dele
  return (rostos[id] = t);
}
function olho(g, x, y, r, cor = TINTA, brilho = true) {
  g.fillStyle = cor; g.beginPath(); g.ellipse(x, y, r * 0.8, r, 0, 0, 7); g.fill();
  if (brilho) { g.fillStyle = '#fff'; g.beginPath(); g.arc(x - r * 0.25, y - r * 0.35, r * 0.3, 0, 7); g.fill(); }
}
function traco(g, pts, larg = 10, cor = TINTA) {
  g.strokeStyle = cor; g.lineWidth = larg; g.beginPath();
  g.moveTo(pts[0], pts[1]);
  if (pts.length === 6) g.quadraticCurveTo(pts[2], pts[3], pts[4], pts[5]); else g.lineTo(pts[2], pts[3]);
  g.stroke();
}
function placaRosto(id, larg, alt, desenha) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(larg, alt),
    new THREE.MeshBasicMaterial({ map: texturaRosto(id, desenha), transparent: true, depthWrite: false }));
  m.material.userData.outlineParameters = { visible: false }; // o rosto não ganha contorno
  m.renderOrder = 2;
  return m;
}

// ---------- animações ----------
const OSSOS = ['Hips', 'Spine', 'Head', 'RightArm', 'LeftArm', 'RightUpLeg', 'LeftUpLeg'];
const _e = new THREE.Euler(), _q = new THREE.Quaternion();
// quadros: [[tempo, pose], ...]; pose = { Osso: [rx, ry, rz], P: [dx, dy, dz] } (P desloca o quadril)
function clipe(nome, quadros, quadrilY) {
  const tempos = quadros.map(q => q[0]);
  const trilhas = OSSOS.map(o => {
    const v = [];
    for (const [, pose] of quadros) { const r = pose[o] || [0, 0, 0]; _q.setFromEuler(_e.set(r[0], r[1], r[2], 'YXZ')); v.push(_q.x, _q.y, _q.z, _q.w); }
    return new THREE.QuaternionKeyframeTrack(`${o}.quaternion`, tempos, v);
  });
  const p = [];
  for (const [, pose] of quadros) { const d = pose.P || [0, 0, 0]; p.push(d[0], quadrilY + d[1], d[2]); }
  trilhas.push(new THREE.VectorKeyframeTrack('Hips.position', tempos, p));
  return new THREE.AnimationClip(nome, tempos[tempos.length - 1], trilhas);
}
// Braço: rx negativo leva para a frente; rz negativo abre o braço direito, positivo abre o esquerdo.
// Guarda de lutador: braços perto do corpo e desiguais, para dois frente a frente não parecerem de mãos dadas.
const G = { RightArm: [-0.35, 0, -0.3], LeftArm: [-0.7, 0, 0.24] }; // guarda
const LADO = { Hips: [0, 0.2, 0], Head: [0, -0.2, 0] };                // parado: corpo um pouco de lado
const mais = (...ps) => Object.assign({}, G, ...ps);
function fazerClipes(hy) {
  const passo = (a, b, s) => ({ RightUpLeg: [-a, 0, 0], LeftUpLeg: [a, 0, 0], RightArm: [b, 0, -0.1], LeftArm: [-b, 0, 0.1], Spine: [s, 0, 0] });
  const anda = (nome, dur, a, b, s) => clipe(nome, [
    [0, passo(a, b, s)], [dur / 4, { ...passo(0, 0, s), P: [0, 0.04, 0] }], [dur / 2, passo(-a, -b, s)],
    [dur * 3 / 4, { ...passo(0, 0, s), P: [0, 0.04, 0] }], [dur, passo(a, b, s)]], hy);
  const birra = [];
  for (let i = 0; i <= 8; i++) { const l = i % 2 ? 1 : -1;
    birra.push([i * 0.175, { RightArm: [-2.7 + l * 0.25, 0, -0.5], LeftArm: [-2.7 - l * 0.25, 0, 0.5], Head: [0.1, l * 0.35, 0],
      RightUpLeg: [l > 0 ? -0.8 : 0, 0, 0], LeftUpLeg: [l > 0 ? 0 : -0.8, 0, 0], P: [0, i % 2 ? 0.06 : -0.04, 0] }]); }
  birra[0][1] = mais(); birra[8][1] = mais();
  const abre = { RightArm: [0, 0, -1.5], LeftArm: [0, 0, 1.5] };
  const deitado = { Hips: [-1.5, 0, 0], P: [0, -(hy - 0.2), -0.3], RightArm: [-2.6, 0, -0.6], LeftArm: [-2.6, 0, 0.6],
    RightUpLeg: [-0.3, 0, -0.3], LeftUpLeg: [-0.3, 0, 0.3], Head: [-0.2, 0, 0] };
  return [
    clipe('idle', [[0, mais(LADO)], [0.3, mais(LADO, { P: [0, -0.04, 0], Spine: [0.06, 0, 0], LeftArm: [-0.85, 0, 0.24] })], [0.6, mais(LADO, { P: [0, 0.03, 0] })],
      [0.9, mais(LADO, { P: [0, -0.04, 0], Spine: [0.06, 0, 0], RightArm: [-0.55, 0, -0.3] })], [1.2, mais(LADO)]], hy),
    anda('walk', 0.7, 0.5, 0.45, 0.05),
    anda('run', 0.44, 0.95, 0.9, 0.28),
    clipe('punch', [
      [0, mais()],
      [0.12, mais({ RightArm: [0.5, 0, -0.3], Spine: [0, -0.45, 0], P: [0, -0.04, -0.05] })],
      [0.24, mais({ RightArm: [-1.57, 0, 0.1], Spine: [0.15, 0.55, 0], P: [0, -0.02, 0.22], RightUpLeg: [0.35, 0, 0], LeftUpLeg: [-0.35, 0, 0] })],
      [0.36, mais({ RightArm: [-1.57, 0, 0.1], Spine: [0.15, 0.55, 0], P: [0, -0.02, 0.22], RightUpLeg: [0.35, 0, 0], LeftUpLeg: [-0.35, 0, 0] })],
      [0.6, mais()]], hy),
    clipe('hit', [
      [0, mais()],
      [0.1, { Spine: [-0.5, 0, 0.1], Head: [-0.4, 0, 0], RightArm: [-0.3, 0, -1.2], LeftArm: [-0.3, 0, 1.2], P: [0, 0, -0.15], LeftUpLeg: [-0.4, 0, 0] }],
      [0.3, mais({ Spine: [-0.2, 0, 0], Head: [-0.15, 0, 0], P: [0, 0, -0.06] })],
      [0.5, mais()]], hy),
    clipe('death', [
      [0, mais()],
      [0.25, { Hips: [-0.6, 0, 0], P: [0, 0.15, -0.1], ...abre, RightUpLeg: [-0.5, 0, 0], LeftUpLeg: [-0.2, 0, 0] }],
      [0.6, deitado],
      [0.75, { ...deitado, P: [0, -(hy - 0.2) + 0.07, -0.3] }],
      [0.9, deitado], [1.2, deitado]], hy),
    clipe('dance', [
      [0, { Hips: [0, 0, 0.15], Spine: [0, 0.3, 0], RightArm: [-2.7, 0, -0.3], LeftArm: [-0.4, 0, 0.5], P: [0, -0.05, 0] }],
      [0.4, { RightArm: [-1.4, 0, -0.6], LeftArm: [-1.4, 0, 0.6], P: [0, 0.05, 0] }],
      [0.8, { Hips: [0, 0, -0.15], Spine: [0, -0.3, 0], RightArm: [-0.4, 0, -0.5], LeftArm: [-2.7, 0, 0.3], P: [0, -0.05, 0] }],
      [1.2, { RightArm: [-1.4, 0, -0.6], LeftArm: [-1.4, 0, 0.6], P: [0, 0.05, 0] }],
      [1.6, { Hips: [0, 0, 0.15], Spine: [0, 0.3, 0], RightArm: [-2.7, 0, -0.3], LeftArm: [-0.4, 0, 0.5], P: [0, -0.05, 0] }]], hy),
    clipe('slam', [
      [0, mais()],
      [0.2, { RightArm: [0.8, 0, -0.2], LeftArm: [0.8, 0, 0.2], Spine: [0.3, 0, 0], P: [0, -0.15, 0], RightUpLeg: [-0.5, 0, 0], LeftUpLeg: [-0.5, 0, 0] }],
      [0.4, { RightArm: [-2.9, 0, -0.2], LeftArm: [-2.9, 0, 0.2], Spine: [-0.2, 0, 0], P: [0, 0.5, 0.1] }],
      [0.55, { RightArm: [-1.0, 0, 0], LeftArm: [-1.0, 0, 0], Spine: [0.5, 0, 0], P: [0, -0.2, 0.15], RightUpLeg: [-0.7, 0, 0], LeftUpLeg: [-0.7, 0, 0] }],
      [0.8, mais()]], hy),
    clipe('groundslam', [
      [0, mais()],
      [0.25, { RightArm: [-3.0, 0, -0.2], LeftArm: [-3.0, 0, 0.2], P: [0, -0.2, 0], RightUpLeg: [-0.6, 0, 0], LeftUpLeg: [-0.6, 0, 0] }],
      [0.5, { RightArm: [-3.0, 0, -0.3], LeftArm: [-3.0, 0, 0.3], P: [0, 0.7, 0], RightUpLeg: [-0.9, 0, 0], LeftUpLeg: [-0.9, 0, 0] }],
      [0.65, { RightArm: [-0.7, 0, 0.1], LeftArm: [-0.7, 0, -0.1], Spine: [0.7, 0, 0], P: [0, -0.25, 0], RightUpLeg: [-0.9, 0, -0.2], LeftUpLeg: [-0.9, 0, 0.2] }],
      [0.8, { RightArm: [-0.7, 0, 0.1], LeftArm: [-0.7, 0, -0.1], Spine: [0.7, 0, 0], P: [0, -0.25, 0], RightUpLeg: [-0.9, 0, -0.2], LeftUpLeg: [-0.9, 0, 0.2] }],
      [1.0, mais()]], hy),
    clipe('dodge', [
      [0, mais()],
      [0.15, mais({ Hips: [0, 0, -0.45], Spine: [0.2, 0, -0.2], P: [0.45, -0.2, 0], RightUpLeg: [-0.5, 0, 0.3], LeftUpLeg: [-0.2, 0, 0.6] })],
      [0.4, mais({ Hips: [0, 0, -0.45], Spine: [0.2, 0, -0.2], P: [0.45, -0.2, 0], RightUpLeg: [-0.5, 0, 0.3], LeftUpLeg: [-0.2, 0, 0.6] })],
      [0.7, mais()]], hy),
    clipe('block', [
      [0, { RightArm: [-1.5, 0, 0.7], LeftArm: [-1.5, 0, -0.7], Spine: [0.15, 0, 0], P: [0, -0.08, 0], RightUpLeg: [-0.2, 0, -0.15], LeftUpLeg: [-0.2, 0, 0.15] }],
      [0.5, { RightArm: [-1.55, 0, 0.7], LeftArm: [-1.55, 0, -0.7], Spine: [0.2, 0, 0], P: [0, -0.11, 0], RightUpLeg: [-0.25, 0, -0.15], LeftUpLeg: [-0.25, 0, 0.15] }],
      [1.0, { RightArm: [-1.5, 0, 0.7], LeftArm: [-1.5, 0, -0.7], Spine: [0.15, 0, 0], P: [0, -0.08, 0], RightUpLeg: [-0.2, 0, -0.15], LeftUpLeg: [-0.2, 0, 0.15] }]], hy),
    clipe('spin', [
      [0, mais()],
      [0.15, { ...abre, P: [0, -0.08, 0] }],
      [0.325, { ...abre, Hips: [0, Math.PI * 0.5, 0], P: [0, 0.1, 0] }],
      [0.5, { ...abre, Hips: [0, Math.PI, 0], P: [0, 0.16, 0] }],
      [0.675, { ...abre, Hips: [0, Math.PI * 1.5, 0], P: [0, 0.1, 0] }],
      [0.85, { ...abre, Hips: [0, Math.PI * 2, 0], P: [0, -0.05, 0] }],
      [1.0, mais()]], hy),
    clipe('tantrum', birra, hy),
    clipe('kick', [
      [0, mais()],
      [0.15, mais({ RightUpLeg: [0.5, 0, 0], Spine: [0.15, 0, 0] })],
      [0.3, { RightUpLeg: [-1.5, 0, 0], LeftUpLeg: [0.5, 0, 0], Spine: [-0.35, 0, 0], RightArm: [-0.2, 0, -1.0], LeftArm: [-0.6, 0, 0.9], P: [0, 0.12, 0.42] }],
      [0.42, { RightUpLeg: [-1.5, 0, 0], LeftUpLeg: [0.5, 0, 0], Spine: [-0.35, 0, 0], RightArm: [-0.2, 0, -1.0], LeftArm: [-0.6, 0, 0.9], P: [0, 0.12, 0.42] }],
      [0.7, mais()]], hy),
  ];
}
const clipesPorAltura = {};
const CHAVES = ['idle', 'walk', 'run', 'punch', 'hit', 'death', 'dance', 'slam', 'groundslam', 'dodge', 'block', 'spin', 'tantrum', 'kick'];
const ANIM_MAP = Object.fromEntries(CHAVES.map(k => [k, k]));
const DURACOES = { punch: 0.6, hit: 0.5, death: 1.2, dance: 1.6, slam: 0.8, dodge: 0.7, block: 1.0, spin: 1.0, tantrum: 1.4, kick: 0.7, groundslam: 1.0 };

// ---------- fusão de peças ----------
// Cada lutador tinha 15 a 22 malhas, e cada malha é desenhada 3 vezes por quadro (cor, sombra e contorno).
// As peças de cor lisa presas ao mesmo osso viram uma malha só, com a cor guardada por vértice.
// Ficam de fora o rosto (tem textura) e qualquer peça transparente.
const _cor = new THREE.Color();
function fundirPecasPorOsso(raiz) {
  const ossos = [];
  raiz.traverse(n => { if (n.isBone) ossos.push(n); });
  for (const b of ossos) {
    const pecas = b.children.filter(c => c.isMesh && c.children.length === 0 && c.material.isMeshStandardMaterial
      && !c.material.map && !c.material.transparent);
    if (pecas.length < 2) continue;
    const geos = pecas.map(m => {
      m.updateMatrix();
      const src = m.geometry.index ? m.geometry.toNonIndexed() : m.geometry.clone();
      const g = new THREE.BufferGeometry();
      for (const nome of ['position', 'normal', 'uv']) g.setAttribute(nome, src.getAttribute(nome));
      g.applyMatrix4(m.matrix);
      _cor.copy(m.material.color);
      const n = g.getAttribute('position').count, cores = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) { cores[i * 3] = _cor.r; cores[i * 3 + 1] = _cor.g; cores[i * 3 + 2] = _cor.b; }
      g.setAttribute('color', new THREE.BufferAttribute(cores, 3));
      return g;
    });
    const fundida = mergeGeometries(geos, false);
    if (!fundida) continue; // geometrias incompatíveis: mantém as peças separadas
    for (const m of pecas) { b.remove(m); m.geometry.dispose(); m.material.dispose(); }
    const malha = new THREE.Mesh(fundida, mat('#ffffff'));
    malha.material.vertexColors = true;
    b.add(malha);
  }
}

// ---------- esqueleto comum ----------
// d: medidas e cores; enfeita(o): recebe os ossos e pendura chapéu, mochila etc.
function montar(d, enfeita) {
  const raiz = new THREE.Group(); raiz.name = d.id;
  const hy = d.perna.comp + 0.07;
  const o = {};
  o.Hips = osso('Hips', raiz, 0, hy, 0);
  o.Spine = osso('Spine', o.Hips);
  o.Head = osso('Head', o.Spine, 0, d.torso.h, 0);
  const t = d.torso;
  o.Spine.add(em(caixa(t.w, t.h, t.d, t.cor, t.raio ?? 0.1), 0, t.h / 2, 0));
  if (d.cabeca) {
    const c = d.cabeca;
    const cab = c.esfera ? esfera(c.w / 2, c.cor) : caixa(c.w, c.h, c.d, c.cor, c.raio ?? 0.1);
    o.Head.add(em(cab, 0, c.h / 2 + 0.01, 0));
  }
  for (const [lado, s] of [['Right', -1], ['Left', 1]]) {
    const b = d.braco, p = d.perna;
    const ombro = osso(lado + 'Arm', o.Spine, s * (t.w / 2 + b.esp * 0.7), t.h - b.esp - (b.desce || 0), 0);
    ombro.add(em(peca(new THREE.CapsuleGeometry(b.esp, Math.max(0.01, b.comp - 2 * b.esp), 4, 10), b.cor), 0, -b.comp / 2, 0));
    const mao = osso(lado + 'Hand', ombro, 0, -b.comp, 0);
    mao.add(esfera(b.esp * 1.45, b.mao));
    const coxa = osso(lado + 'UpLeg', o.Hips, s * t.w * 0.24, 0.02, 0);
    coxa.add(em(peca(new THREE.CapsuleGeometry(p.esp, Math.max(0.01, p.comp - 2 * p.esp), 4, 10), p.cor), 0, -p.comp / 2, 0));
    coxa.add(em(caixa(p.esp * 2.5, 0.11, p.esp * 3.6, p.pe, 0.05), 0, -p.comp - 0.015, p.esp * 0.6));
    o[lado + 'Arm'] = ombro; o[lado + 'Hand'] = mao; o[lado + 'UpLeg'] = coxa;
  }
  enfeita(o, d);
  fundirPecasPorOsso(raiz);
  const chave = hy.toFixed(3);
  const animations = clipesPorAltura[chave] || (clipesPorAltura[chave] = fazerClipes(hy));
  return { scene: raiz, animations };
}

// ---------- os 6 lutadores ----------
const LUTADORES = [
  { id: 'FAISCA', nome: 'Spark', papel: 'scientist',
    d: { torso: { w: 0.46, h: 0.58, d: 0.3, cor: '#bff0dc' }, cabeca: { w: 0.44, h: 0.42, d: 0.4, cor: '#c98a5e' },
      braco: { comp: 0.5, esp: 0.065, cor: '#bff0dc', mao: '#c98a5e' }, perna: { comp: 0.42, esp: 0.075, cor: '#2b2350', pe: '#ffd23f' } },
    enfeita(o) {
      o.Spine.add(em(caixa(0.07, 0.36, 0.02, '#2b2350', 0.01), 0, 0.36, 0.156));            // gravata
      o.Spine.add(em(caixa(0.5, 0.2, 0.33, '#bff0dc', 0.06), 0, 0.02, 0));                   // barra do jaleco
      o.Head.add(em(caixa(0.47, 0.14, 0.43, '#18b6c9', 0.05), 0, 0.42, -0.01));              // cabelo
      for (const [x, z, h] of [[-0.13, 0.05, 0.2], [0.02, 0.02, 0.27], [0.15, 0.06, 0.18], [-0.04, -0.12, 0.2]])
        o.Head.add(em(cone(0.085, h, '#18b6c9', 6), x, 0.5 + h / 2 - 0.03, z, 0, 0, -x * 1.2));
      for (const x of [-0.1, 0.1]) {                                                         // óculos de proteção na testa
        o.Head.add(em(cilindro(0.075, 0.075, 0.07, '#ffd23f'), x, 0.36, 0.2, Math.PI / 2));
        o.Head.add(em(cilindro(0.052, 0.052, 0.075, '#2b2350'), x, 0.36, 0.203, Math.PI / 2));
      }
      o.Head.add(em(placaRosto('FAISCA', 0.4, 0.4, g => {
        olho(g, 82, 150, 22); olho(g, 174, 150, 22);
        traco(g, [58, 108, 104, 100], 9); traco(g, [152, 100, 198, 108], 9);
        traco(g, [96, 200, 128, 228, 164, 198], 10);
      }), 0, 0.2, 0.206));
    } },
  { id: 'SOMBRA', nome: 'Shadow', papel: 'detective',
    d: { torso: { w: 0.46, h: 0.6, d: 0.3, cor: '#1f5a6b' }, cabeca: { w: 0.42, h: 0.4, d: 0.38, cor: '#e8b98f' },
      braco: { comp: 0.52, esp: 0.065, cor: '#1f5a6b', mao: '#e8b98f' }, perna: { comp: 0.42, esp: 0.07, cor: '#241a3d', pe: '#140a26' } },
    enfeita(o) {
      o.Spine.add(em(cilindro(0.25, 0.36, 0.34, '#1f5a6b', 10), 0, -0.02, 0));                // saia do sobretudo
      o.Spine.add(em(caixa(0.5, 0.07, 0.34, '#143d49', 0.02), 0, 0.2, 0));                    // cinto
      o.Spine.add(em(caixa(0.09, 0.09, 0.03, '#ffd23f', 0.01), 0, 0.2, 0.17));                // fivela
      o.Head.add(em(peca(new THREE.TorusGeometry(0.2, 0.065, 8, 16), '#e63950'), 0, -0.01, 0, Math.PI / 2)); // cachecol
      o.Head.add(em(caixa(0.09, 0.24, 0.05, '#e63950', 0.02), 0.13, -0.13, 0.17, 0, 0, 0.15));
      o.Head.add(em(cilindro(0.37, 0.37, 0.04, '#4a4458', 20), 0, 0.4, 0, 0.08));             // aba
      o.Head.add(em(cilindro(0.2, 0.23, 0.2, '#4a4458', 16), 0, 0.5, 0, 0.08));               // copa
      o.Head.add(em(cilindro(0.235, 0.235, 0.06, '#ffd23f', 16), 0, 0.44, 0, 0.08));          // faixa
      o.Head.add(em(placaRosto('SOMBRA', 0.38, 0.38, g => {
        olho(g, 84, 160, 18, TINTA, false); olho(g, 172, 160, 18, TINTA, false);
        g.fillStyle = '#e8b98f'; g.fillRect(50, 128, 156, 22);                                // pálpebra: olhar desconfiado
        traco(g, [56, 138, 110, 150], 11); traco(g, [146, 150, 200, 138], 11);
        traco(g, [104, 216, 156, 210], 9);
      }), 0, 0.19, 0.196));
    } },
  { id: 'PARAFUSO', nome: 'Bolt', papel: 'robot',
    d: { torso: { w: 0.54, h: 0.5, d: 0.36, cor: '#e8503a', raio: 0.07 }, cabeca: { w: 0.52, h: 0.38, d: 0.4, cor: '#fff1d0', raio: 0.07 },
      braco: { comp: 0.48, esp: 0.06, cor: '#8d8aa6', mao: '#ffd23f' }, perna: { comp: 0.36, esp: 0.07, cor: '#8d8aa6', pe: '#e8503a' } },
    enfeita(o) {
      o.Spine.add(em(caixa(0.3, 0.22, 0.03, '#2b2350', 0.02), 0, 0.3, 0.18));                 // painel
      for (const [x, c] of [[-0.08, '#ffd23f'], [0, '#3ee6c1'], [0.08, '#ffd23f']])
        o.Spine.add(em(cilindro(0.028, 0.028, 0.03, c), x, 0.3, 0.2, Math.PI / 2));
      o.Spine.add(em(cilindro(0.1, 0.1, 0.06, '#8d8aa6'), 0, 0.5, 0));                        // pescoço
      o.Head.add(em(cilindro(0.015, 0.015, 0.18, '#8d8aa6', 6), 0.12, 0.47, 0));              // antena
      o.Head.add(em(esfera(0.05, '#ffd23f'), 0.12, 0.57, 0));
      for (const s of [-1, 1]) o.Head.add(em(cilindro(0.06, 0.06, 0.06, '#8d8aa6'), s * 0.28, 0.2, 0, 0, 0, Math.PI / 2)); // parafusos
      o.Head.add(em(placaRosto('PARAFUSO', 0.46, 0.34, g => {
        g.fillStyle = '#1b1440'; g.beginPath(); g.roundRect(20, 44, 216, 168, 30); g.fill();
        g.fillStyle = '#3ee6c1'; g.beginPath(); g.roundRect(60, 86, 44, 60, 12); g.roundRect(152, 86, 44, 60, 12); g.fill();
        g.fillRect(96, 172, 64, 12);
      }), 0, 0.2, 0.206));
    } },
  { id: 'APITO', nome: 'Whistle', papel: 'coach',
    d: { torso: { w: 0.5, h: 0.56, d: 0.32, cor: '#2fbf71' }, cabeca: { w: 0.44, h: 0.4, d: 0.4, cor: '#8a5a3c' },
      braco: { comp: 0.5, esp: 0.07, cor: '#2fbf71', mao: '#8a5a3c' }, perna: { comp: 0.42, esp: 0.08, cor: '#1f8f55', pe: '#ffffff' } },
    enfeita(o) {
      o.Spine.add(em(caixa(0.05, 0.5, 0.02, '#ffffff', 0.01), 0, 0.29, 0.166));               // zíper
      o.Spine.add(em(caixa(0.53, 0.09, 0.35, '#ffffff', 0.03), 0, 0.06, 0));                  // barra
      for (const lado of ['RightArm', 'LeftArm']) o[lado].add(em(cilindro(0.074, 0.074, 0.06, '#ffffff'), 0, -0.14, 0)); // faixa da manga
      o.Spine.add(em(caixa(0.1, 0.06, 0.05, '#ffd23f', 0.02), 0.1, 0.36, 0.18));              // apito
      const bone = esfera(0.235, '#e63950'); bone.scale.set(1, 0.62, 1);                      // boné
      o.Head.add(em(bone, 0, 0.36, -0.01));
      o.Head.add(em(caixa(0.3, 0.035, 0.2, '#e63950', 0.015), 0, 0.38, 0.26, 0.12));
      o.Head.add(em(placaRosto('APITO', 0.4, 0.4, g => {
        olho(g, 84, 136, 18); olho(g, 172, 136, 18);
        traco(g, [54, 104, 110, 116], 14); traco(g, [146, 116, 202, 104], 14);
        g.fillStyle = TINTA; g.beginPath(); g.ellipse(128, 200, 34, 24, 0, 0, 7); g.fill();   // boca gritando
        g.fillStyle = '#e63950'; g.beginPath(); g.ellipse(128, 210, 20, 10, 0, 0, 7); g.fill();
      }), 0, 0.19, 0.206));
    } },
  { id: 'BOLOTA', nome: 'Acorn', papel: 'mascot',
    d: { torso: { w: 0.72, h: 0.66, d: 0.56, cor: '#8e5bff', raio: 0.24 },
      braco: { comp: 0.32, esp: 0.075, cor: '#8e5bff', mao: '#8e5bff', desce: 0.2 }, perna: { comp: 0.2, esp: 0.085, cor: '#8e5bff', pe: '#ffd23f' } },
    enfeita(o) {
      for (const s of [-1, 1]) {                                                              // orelhas
        o.Spine.add(em(cone(0.11, 0.26, '#8e5bff', 10), s * 0.22, 0.72, 0, 0, 0, -s * 0.3));
        o.Spine.add(em(cone(0.055, 0.14, '#ff9ecb', 10), s * 0.215, 0.7, 0.045, 0, 0, -s * 0.3));
      }
      o.Spine.add(em(esfera(0.07, '#ffd23f'), 0, 0.12, -0.3));                                // rabinho
      o.Spine.add(em(placaRosto('BOLOTA', 0.58, 0.58, g => {
        g.fillStyle = '#ff9ecb'; g.globalAlpha = 0.8;
        g.beginPath(); g.ellipse(56, 150, 22, 14, 0, 0, 7); g.ellipse(200, 150, 22, 14, 0, 0, 7); g.fill(); g.globalAlpha = 1;
        olho(g, 86, 112, 26); olho(g, 170, 112, 26);
        traco(g, [100, 160, 128, 190, 156, 160], 10);
      }), 0, 0.36, 0.286));
    } },
  { id: 'COMETA', nome: 'Comet', papel: 'astronaut',
    d: { torso: { w: 0.5, h: 0.54, d: 0.36, cor: '#f4f1ff' }, cabeca: { w: 0.56, h: 0.56, d: 0.56, cor: '#f4f1ff', esfera: true },
      braco: { comp: 0.48, esp: 0.075, cor: '#f4f1ff', mao: '#ff8a3d' }, perna: { comp: 0.38, esp: 0.085, cor: '#f4f1ff', pe: '#ff8a3d' } },
    enfeita(o) {
      o.Spine.add(em(caixa(0.4, 0.42, 0.18, '#8d8aa6', 0.05), 0, 0.32, -0.25));               // mochila
      o.Spine.add(em(caixa(0.22, 0.14, 0.03, '#2b2350', 0.02), 0, 0.34, 0.18));               // painel do peito
      o.Spine.add(em(cilindro(0.025, 0.025, 0.03, '#ff8a3d'), -0.05, 0.34, 0.2, Math.PI / 2));
      o.Spine.add(em(cilindro(0.025, 0.025, 0.03, '#3ee6c1'), 0.05, 0.34, 0.2, Math.PI / 2));
      o.Spine.add(em(cilindro(0.2, 0.2, 0.06, '#ff8a3d'), 0, 0.54, 0));                       // gola
      for (const lado of ['RightArm', 'LeftArm']) o[lado].add(em(cilindro(0.08, 0.08, 0.06, '#ff8a3d'), 0, -0.3, 0));
      const visor = esfera(0.23, '#1b1440'); visor.scale.set(1, 0.82, 0.6);
      o.Head.add(em(visor, 0, 0.29, 0.15));
      o.Head.add(em(placaRosto('COMETA', 0.34, 0.34, g => {
        olho(g, 86, 128, 22, '#ffffff', false); olho(g, 170, 128, 22, '#ffffff', false);
        traco(g, [100, 182, 128, 202, 156, 182], 9, '#ffffff');
      }), 0, 0.28, 0.292));
    } },
];

export const ELENCO_CARTUM = LUTADORES.map(l => ({
  id: l.id, nome: l.nome, papel: l.papel,
  animMap: ANIM_MAP, animDurations: DURACOES,
  build: () => montar({ id: l.id, ...l.d }, l.enfeita),
}));
