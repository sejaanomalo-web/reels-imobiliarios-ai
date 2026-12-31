import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0331-12 — "E se um raio caísse agora?" (grade 31/03/2027 · 12h · E SE…? · Maquete 3D).
 * Prédio, nuvem e raio na visita → raios por todo lado e um telhado → descarga desce para a terra → elevador parado e televisão queimada → haste no telhado × peça na tomada → quadro com a peça DPS → eletricista e preço → vistoria e laudo → cabo solto → porteiro no temporal → portão, câmera, elevador → anúncio sem essa linha → prédio preparado.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>E se caísse <G>agora?</G></> },
  { de: ini(tl, "raios") + 0.1, atm: "tensao", chip: "TODO ANO", titulo: <>78 milhões <G>de raios</G></> },
  { de: ini(tl, "descarga") + 0.1, atm: "explicacao", chip: "O PARA-RAIOS", titulo: <>Leva <G>para a terra</G></> },
  { de: c.p_elevador - 1.2, atm: "tensao", chip: "MESMO ASSIM", titulo: <>O resto <G>queima</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "NA VERDADE", titulo: <>São <G>duas peças</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "NO QUADRO DE LUZ", titulo: <>Procure <G>o DPS</G></> },
  { de: c.a_vistoria - 1.9, atm: "explicacao", chip: "NO PRÉDIO", titulo: <>Peça <G>o laudo</G></> },
  { de: c.a_cabo + 2.4, atm: "solucao", chip: "NA PORTARIA", titulo: <>O que <G>queimou?</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>Prédio <G>preparado</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 11.7, 1.3), fov: 40 },
  { t: c.h_raio, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_visita, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_milhoes, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_telhado, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_terra, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_elevador, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_queima, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_predio, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_tomada, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_dps, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_procure, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_eletricista, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_vistoria, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_laudo, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cabo, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_temporal, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_elevador, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_anuncio, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_escolhe, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_preparado, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(0, 12.4, 1.15), fov: 40 },
  { t: c.cta_quer + 0.9, pos: [CTA_BASE[0], 9.0, CTA_BASE[2] + 13.5], alvo: [CTA_BASE[0], 2.1, CTA_BASE[2] - 0.8], fov: 38, e: ease.inOut },
  { t: c.cta_comment - 0.2, pos: [CTA_BASE[0], 9.2, CTA_BASE[2] + 13.8], alvo: [CTA_BASE[0], 2.2, CTA_BASE[2] - 0.8], fov: 38 },
  { t: c.cta_comment + 0.5, pos: [CTA_BASE[0], 10.0, CTA_BASE[2] + 15.0], alvo: [CTA_BASE[0], 3.2, CTA_BASE[2] - 1.0], fov: 38, e: ease.inOut },
  { t: tl.duration, pos: [CTA_BASE[0] + 0.6, 10.4, CTA_BASE[2] + 15.8], alvo: [CTA_BASE[0], 3.2, CTA_BASE[2] - 1.0], fov: 38 },
]));

export const clima = (t: number, c: Record<string, number>, tl: Timeline) => {
  const caps = capitulos(c, tl);
  const i = caps.reduce((acc, k, j) => (t >= k.de ? j : acc), 0);
  const ant = caps[Math.max(0, i - 1)].atm;
  return { atm: ant, atmPara: caps[i].atm, atmK: i === 0 ? 1 : prog(t, caps[i].de, 0.6, ease.inOut) };
};


const PAPEL = "#E9E5DB";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
const AL = DS.cor.alerta.hex;
/** Trecho reto entre dois pontos no plano da frente. */
const Tr: React.FC<{ a: [number, number]; b: [number, number]; e?: number; cor: string; br?: number }> = ({ a, b, e = 0.09, cor, br = 1 }) => <Cb p={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0]} a={[e, Math.hypot(b[0] - a[0], b[1] - a[1]) + e * 0.5, e]} cor={cor} b={br} r={[0, 0, -Math.atan2(b[0] - a[0], b[1] - a[1])]} />;
/** Raio (ponta em 0, ~1,0 de altura). */
export const Rai: React.FC<{ k: string }> = ({ k }) => <group><Tr a={[0, 0]} b={[0.17, 0.44]} cor={k} e={0.1} /><Tr a={[0.17, 0.44]} b={[-0.12, 0.52]} cor={k} e={0.1} /><Tr a={[-0.12, 0.52]} b={[0.1, 1.0]} cor={k} e={0.12} /></group>;
/** Nuvem (centro em 0, ~1,5 de largura). */
export const Nuv: React.FC<{ k?: string }> = ({ k = "#8E9096" }) => <group>{([[-0.5, 0, 0.24], [-0.18, 0.12, 0.33], [0.2, 0.08, 0.3], [0.52, 0, 0.23]] as V3[]).map(([x, y, r], i) => <mesh key={i} position={[x, y, 0]}><sphereGeometry args={[r, 28, 28]} /><Mt cor={k} b={0.35} /></mesh>)}<Cb p={[0, -0.1, 0]} a={[1.1, 0.2, 0.34]} cor={k} b={0.35} /></group>;
/** Prédio (base em 0, 1,2 × 1,45): `all` corpo aceso; `h` cor da haste do para-raios (ausente = sem haste). */
export const Prd: React.FC<{ all?: string; h?: string; k?: string }> = ({ all, h, k = "#59606E" }) => <group>{[0, 1, 2, 3].map((i) => <group key={i} position={[0, 0.17 + i * 0.33, 0]}><Cb p={[0, 0, 0]} a={[1.2, 0.3, 1.0]} cor={all ?? PAPEL} b={all ? 0.8 : 0.45} />{[-0.4, 0, 0.4].map((x) => <Cb key={x} p={[x, 0.02, 0.505]} a={[0.22, 0.17, 0.03]} cor="#2C3444" b={0.08} />)}<Cb p={[0, 0.165, 0]} a={[1.28, 0.04, 1.08]} cor="#8E9096" b={0.2} /></group>)}<Cb p={[0, 1.4, 0]} a={[1.3, 0.1, 1.1]} cor={k} b={k === "#59606E" ? 0.12 : 0.95} />{h ? <><mesh position={[0, 1.68, 0]}><cylinderGeometry args={[0.03, 0.04, 0.5, 14]} /><Mt cor={h} b={0.95} /></mesh><mesh position={[0, 1.95, 0]}><sphereGeometry args={[0.07, 20, 20]} /><Mt cor={h} b={0.95} /></mesh></> : null}</group>;
/** Elevador: caixa com cabine na altura `y`. */
const Elv: React.FC<{ y: number; k: string }> = ({ y, k }) => <group><Cb p={[-0.47, 0.85, 0]} a={[0.1, 1.7, 0.7]} cor="#59606E" b={0.15} /><Cb p={[0.47, 0.85, 0]} a={[0.1, 1.7, 0.7]} cor="#59606E" b={0.15} /><Cb p={[0, 1.72, 0]} a={[1.04, 0.1, 0.7]} cor="#59606E" b={0.15} /><Cb p={[0, y + 0.38, 0]} a={[0.78, 0.74, 0.56]} cor={k} b={k === "#C9CDD4" ? 0.4 : 0.9} /><Cb p={[0, y + 0.38, 0.29]} a={[0.03, 0.7, 0.02]} cor="#2C3444" b={0.1} /></group>;
/** Televisão (base em 0, ~1,2 × 0,95): `k` tela. */
const Tel: React.FC<{ k: string }> = ({ k }) => <group><Cb p={[0, 0.05, 0]} a={[0.5, 0.08, 0.3]} cor="#59606E" b={0.15} /><Cb p={[0, 0.58, 0]} a={[1.24, 0.8, 0.09]} cor="#59606E" b={0.15} /><Cb p={[0, 0.58, 0.05]} a={[1.1, 0.66, 0.03]} cor={k} b={k === "#C9CDD4" ? 0.4 : 0.85} /></group>;
/** Tomada de parede (base em 0, ~1,0 × 1,2). */
const Tmd: React.FC<{ k: string }> = ({ k }) => <group><Cb p={[0, 0.62, 0]} a={[1.0, 1.2, 0.1]} cor={PAPEL} b={0.5} /><mesh position={[0, 0.62, 0.07]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.34, 0.34, 0.06, 36]} /><Mt cor={k} b={k === "#C9CDD4" ? 0.35 : 0.95} /></mesh>{[-0.13, 0.13].map((x) => <mesh key={x} position={[x, 0.62, 0.11]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.05, 0.05, 0.05, 18]} /><Mt cor="#2C3444" b={0.1} /></mesh>)}</group>;
/** Quadro de luz aberto (base em 0, ~1,5 × 1,7): `k` cor da peça de proteção; `v` vaga vazia. */
const Qdr: React.FC<{ k: string; v?: boolean }> = ({ k, v }) => <group><Cb p={[0, 0.88, 0]} a={[1.5, 1.7, 0.12]} cor="#59606E" b={0.15} /><Cb p={[0, 0.88, 0.05]} a={[1.32, 1.52, 0.06]} cor={PAPEL} b={0.45} />{[0, 1, 2, 3].map((i) => <group key={i} position={[-0.45 + i * 0.3, 1.24, 0.12]}><Cb p={[0, 0, 0]} a={[0.22, 0.52, 0.12]} cor="#8E9096" b={0.25} /><Cb p={[0, 0.06, 0.08]} a={[0.1, 0.16, 0.08]} cor="#2C3444" b={0.1} /></group>)}{v ? <Cb p={[0, 0.5, 0.09]} a={[0.62, 0.5, 0.02]} cor={k} b={0.85} /> : <><Cb p={[0, 0.5, 0.14]} a={[0.62, 0.5, 0.16]} cor={k} b={k === "#C9CDD4" ? 0.35 : 0.95} />{[-0.16, 0, 0.16].map((x) => <Cb key={x} p={[x, 0.5, 0.23]} a={[0.07, 0.3, 0.03]} cor="#2C3444" b={0.1} />)}</>}</group>;
/** Pilha de moedas. */
const Moe: React.FC<{ n: number; k: string; r?: number }> = ({ n, k, r = 0.27 }) => <group>{Array.from({ length: Math.max(0, Math.round(n)) }, (_, i) => <mesh key={i} position={[(i % 2) * 0.03, 0.07 + i * 0.13, 0]}><cylinderGeometry args={[r, r, 0.11, 32]} /><Mt cor={k} b={0.8} /></mesh>)}</group>;
/** Folha em pé (~1,0 × 1,34): `k` faixa. */
const Flh: React.FC<{ k: string; children?: React.ReactNode }> = ({ k, children }) => <group><Cb p={[0, 0.68, 0]} a={[1.0, 1.34, 0.06]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.22, 0.04]} a={[1.0, 0.26, 0.03]} cor={k} b={k === "#C9CDD4" ? 0.35 : 0.95} />{[0.94, 0.8].map((y) => <Cb key={y} p={[0, y, 0.04]} a={[0.72, 0.05, 0.02]} cor="#8E9096" b={0.2} />)}{children}</group>;
/** Portão de grade (base em 0, ~1,0 × 0,9). */
const Ptn: React.FC<{ k: string }> = ({ k }) => <group>{[-0.44, -0.22, 0, 0.22, 0.44].map((x) => <Cb key={x} p={[x, 0.45, 0]} a={[0.07, 0.9, 0.08]} cor={k} b={0.8} />)}{[0.1, 0.8].map((y) => <Cb key={y} p={[0, y, 0]} a={[1.0, 0.09, 0.1]} cor={k} b={0.8} />)}</group>;
/** Câmera de vigilância num poste (base em 0, ~1,3). */
const Cmr: React.FC<{ k: string }> = ({ k }) => <group><Cb p={[0, 0.5, 0]} a={[0.09, 1.0, 0.09]} cor="#59606E" b={0.2} /><Cb p={[0.06, 1.08, 0.08]} a={[0.56, 0.28, 0.3]} cor={k} b={0.8} r={[0.18, -0.4, 0]} /><mesh position={[0.02, 1.05, 0.27]} rotation={[Math.PI / 2 + 0.18, 0, 0]}><cylinderGeometry args={[0.1, 0.1, 0.08, 24]} /><Mt cor="#2C3444" b={0.1} /></mesh></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iR = ini(tl, "raios") - 0.05, iD = ini(tl, "descarga") - 0.05, iQ = c.p_elevador - 1.2, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iE = c.a_eletricista - 1.9, iS = c.a_vistoria - 1.9, iL = c.a_laudo - 0.75, iC = c.a_cabo - 0.75, iP = c.a_cabo + 2.4, iT = c.a_temporal + 0.4, iN = c.a_anuncio - 1.3, iZ = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const ac = (k: number) => t > k - 0.3;
  const kk = (k: number) => (ac(k) ? A.hex : "#C9CDD4");
  const al = (k: number) => (ac(k) ? AL : "#C9CDD4");
  const RT: V3 = [0, -0.24, 0];
  const desce = prog(t, c.p_terra - 1.3, 1.2, ease.inOut);
  const pisca = (k: number) => (t > k - 0.2 && (t > k + 0.35 || Math.floor((t - k) * 14) % 2 === 0));
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iR ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.55, 0, -0.2]} scale={0.86}><Prd k={ac(c.h_raio) ? AL : undefined} /></group><group position={[-0.5, 2.18, -0.2]} scale={0.9}><Nuv /></group>{pisca(c.h_raio) ? <group position={[-0.5, 1.26, -0.05]} scale={0.8}><Rai k={PAPEL} /></group> : null}{[0, 1].map((i) => <Boneco key={i} pos={[0.75 + i * 0.62, 0, 0.5 - i * 0.1]} rot={-0.4} escala={1.0} surge={pula(c.h_visita - 1.0 + i * 0.2)} gravata={i === 0} acende={i === 0 ? 1 : 0.6} mat={i === 0 ? "aceso" : "argila"} pose={i === 0 ? "aponta" : "pe"} />)}</group> : null}
        {t > iR && t < iD ? <group position={[0, 0.08, 0]} rotation={RT}>{Array.from({ length: 12 }, (_, i) => { const z = iR + 0.4 + i * 0.24, x = -1.55 + (i % 4) * 1.03, p = -0.85 + Math.floor(i / 4) * 0.8, meu = i === 6; return <group key={i} position={[x, 0, p]}><Cb p={[0, 0.16, 0]} a={[0.42, 0.32, 0.42]} cor={meu && ac(c.t_telhado) ? AL : PAPEL} b={meu && ac(c.t_telhado) ? 0.95 : 0.4} /><Cb p={[0, 0.35, 0]} a={[0.48, 0.06, 0.48]} cor="#59606E" b={0.15} />{t > z && (meu ? true : (t - z) % 1.5 < 0.7) ? <group position={[0, 0.4, 0]} scale={meu && ac(c.t_telhado) ? 1.25 : 0.62}><Rai k={meu && ac(c.t_telhado) ? AL : PAPEL} /></group> : null}</group>; })}</group> : null}
        {t > iD && t < iQ ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.2, 0, -0.2]} scale={1.05}><Prd h={kk(iD + 0.9)} />{[0.68].map((x) => <group key={x}><Cb p={[x, 0.72, 0.52]} a={[0.06, 1.44, 0.06]} cor={desce > 0.1 ? A.hex : "#8E9096"} b={0.9} /><mesh position={[x, 1.45 - 1.4 * desce, 0.56]}><sphereGeometry args={[0.13, 24, 24]} /><Mt cor={A.hex} b={1} /></mesh></group>)}</group>{ac(c.p_terra) ? <mesh position={[0.52, 0.03, 0.5]}><cylinderGeometry args={[0.5 * pula(c.p_terra) + 0.01, 0.5 * pula(c.p_terra) + 0.01, 0.05, 40]} /><Mt cor={A.hex} b={0.9} /></mesh> : null}</group> : null}
        {t > iQ && t < iV ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.85, 0, 0]} scale={1.1}><Elv y={0.2 + 0.42 * prog(t, iQ, 0.9, ease.linear)} k={al(c.p_elevador)} /></group><group position={[0.85, 0, 0.15]} scale={1.16}><Tel k={al(c.p_queima)} />{pula(c.p_queima) > 0.05 ? <group position={[0.1, 0.32, 0.12]} scale={0.5 * pula(c.p_queima)}><Rai k={PAPEL} /></group> : null}</group></group> : null}
        {t > iV && t < iA ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.85, 0, -0.1]} scale={1.02}><Prd h={kk(c.v_predio)} /></group><group position={[0.95, 0, 0.15]} scale={1.3}><Tmd k={kk(c.v_tomada)} /></group></group> : null}
        {t > iA && t < iE ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.35, 0, -0.1]} scale={1.2}><Qdr k={kk(c.a_dps)} /></group><Boneco pos={[1.25, 0, 0.55]} rot={-0.6} escala={1.1} surge={1} acende={ac(c.a_procure) ? 1 : 0.4} mat={ac(c.a_procure) ? "aceso" : "argila"} pose="aponta" /></group> : null}
        {t > iE && t < iS ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.65, 0, -0.1]} scale={1.1}><Qdr k={AL} v /></group><Boneco pos={[0.72, 0, 0.35]} rot={-0.5} escala={1.1} surge={pula(c.a_eletricista)} gravata={false} acende={1} mat="aceso" pose="aponta" /><group position={[1.5, 0, 0.6]}><Moe n={ac(c.a_eletricista) ? 4 : 1} k={kk(c.a_eletricista)} r={0.26} /></group></group> : null}
        {t > iS && t < iL ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.6, 0, -0.2]} scale={1.02}><Prd h={kk(c.a_vistoria)} /></group><Boneco pos={[1.0, 0, 0.45]} rot={-0.5} escala={1.1} surge={1} gravata={false} acende={0.6} mat="argila" pose="pe" /></group> : null}
        {t > iL && t < iC ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.65, 0, 0.1]} scale={1.36}><Flh k={kk(c.a_laudo)}><mesh position={[0.2, 0.36, 0.06]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.17, 0.17, 0.05, 32]} /><Mt cor={kk(c.a_laudo + 0.8)} b={0.9} /></mesh></Flh></group><group position={[1.0, 0, 0.1]}><Cb p={[0, 0.6, 0]} a={[1.05, 1.05, 0.14]} cor={PAPEL} b={0.5} /><Cb p={[0, 1.04, 0.03]} a={[1.05, 0.22, 0.16]} cor={kk(c.a_laudo + 0.5)} b={0.85} />{[0, 1, 2, 3, 4, 5].map((i) => <Cb key={i} p={[-0.32 + (i % 3) * 0.32, 0.7 - Math.floor(i / 3) * 0.34, 0.09]} a={[0.22, 0.22, 0.04]} cor={i === 4 ? kk(c.a_laudo + 0.5) : "#8E9096"} b={i === 4 ? 0.9 : 0.2} />)}</group></group> : null}
        {t > iC && t < iP ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[-0.4, 0.98, -0.2]} a={[2.2, 1.9, 0.2]} cor={PAPEL} b={0.4} />{[0.5, 1.2].map((y) => <Cb key={y} p={[-1.05, y, -0.08]} a={[0.4, 0.42, 0.05]} cor="#2C3444" b={0.08} />)}<Cb p={[0.05, 1.55, -0.04]} a={[0.08, 0.72, 0.08]} cor={kk(c.a_cabo)} b={0.95} />{t > c.a_cabo + 1.0 ? <Cb p={[0.27, 0.92, 0.08]} a={[0.08, 0.66, 0.08]} cor={AL} b={0.95} r={[0, 0, 0.62]} /> : <Cb p={[0.05, 0.88, -0.04]} a={[0.08, 0.66, 0.08]} cor={kk(c.a_cabo)} b={0.95} />}<Cb p={[0.05, 0.3, -0.04]} a={[0.08, 0.52, 0.08]} cor={kk(c.a_cabo)} b={0.95} /><Boneco pos={[1.25, 0, 0.45]} rot={-0.7} escala={1.12} surge={1} acende={1} mat="aceso" pose="aponta" /></group> : null}
        {t > iP && t < iT ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.85, 0, -0.1]}><Cb p={[0, 0.7, 0]} a={[1.1, 1.4, 0.9]} cor="#59606E" b={0.15} /><Cb p={[0, 0.86, 0.46]} a={[0.78, 0.6, 0.05]} cor={PAPEL} b={0.5} /><Cb p={[0, 0.5, 0.56]} a={[1.1, 0.08, 0.34]} cor="#8E9096" b={0.25} /></group><Boneco pos={[0.25, 0, 0.45]} rot={0.3} escala={1.05} surge={1} gravata={false} acende={0.6} mat="argila" pose="pe" /><Boneco pos={[1.25, 0, 0.45]} rot={-0.6} escala={1.1} surge={1} acende={1} mat="aceso" pose="aponta" />{ac(c.a_temporal) ? <group position={[-0.85, 1.42, 0]} scale={0.72 * pula(c.a_temporal)}><Rai k={AL} /></group> : null}</group> : null}
        {t > iT && t < iN ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-1.25, 0, 0.1]}><Ptn k={al(iT + 0.3)} /></group><group position={[0.02, 0, 0.1]} scale={1.1}><Cmr k={al(c.a_elevador - 0.35)} /></group><group position={[1.25, 0, 0]} scale={0.92}><Elv y={0.45} k={al(c.a_elevador)} /></group></group> : null}
        {t > iN && t < iZ ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.55, 0, 0.1]} scale={1.36}><Flh k="#C9CDD4"><Cb p={[0, 0.42, 0.05]} a={[0.76, 0.36, 0.03]} cor={al(c.a_anuncio)} b={0.9} /></Flh></group><Boneco pos={[1.1, 0, 0.35]} rot={-0.6} escala={1.12} surge={1} acende={1} mat="aceso" pose="aponta" /></group> : null}
        {t > iZ ? <group position={[0, 0.08, 0]} rotation={RT}><group scale={0.98}><Prd h={A.hex} all={ac(c.d_preparado) ? A.hex : undefined} /></group><group position={[1.2, 1.75, -0.2]} scale={0.8}><Nuv /></group><group position={[-1.25, 1.75, -0.2]} scale={0.8}><Nuv /></group>{pisca(c.d_escolhe) ? <group position={[1.2, 0.72, -0.1]} scale={0.86}><Rai k={PAPEL} /></group> : null}</group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iP ? 0.5 : 0} />
      </group>
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  return { pos: [0.6, 8, 6] as V3, alvo: [0, 0.9, 0] as V3, intensidade: 0.6 * prog(t, 0.0, 0.4) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.25) * (1 - prog(t, fim, 0.2));
  const T: V3 = [0.0, 2.85, -0.4];
  return [
    { id: "h1", pos: T, texto: "NO MEIO DA VISITA", tom: "alerta", p: ate(c.h_visita - 0.5, c.t_milhoes - 2.4) },
    { id: "t1", pos: T, texto: "O SEU TELHADO", tom: "alerta", p: ate(c.t_telhado - 0.2, c.p_terra - 3.1) },
    { id: "p0", pos: T, texto: "PARA A TERRA", tom: "acento", p: ate(c.p_terra - 0.3, c.p_elevador - 1.4) },
    { id: "p1", pos: T, texto: "PAROU", tom: "alerta", p: ate(c.p_elevador - 0.1, c.p_queima - 0.6) },
    { id: "p2", pos: T, texto: "QUEIMOU", tom: "alerta", p: ate(c.p_queima - 0.2, c.v_predio - 1.6) },
    { id: "v1", pos: T, texto: "OUTRA PEÇA", tom: "acento", p: ate(c.v_tomada, c.v_tomada + 1.3) },
    { id: "d1", pos: T, texto: "D · P · S", tom: "acento", p: ate(c.a_dps - 0.4, c.a_eletricista - 2.1) },
    { id: "d2", pos: T, texto: "NÃO ACHOU?", tom: "alerta", p: ate(c.a_eletricista - 1.6, c.a_eletricista - 0.5) },
    { id: "d3", pos: T, texto: "PEÇA O PREÇO", tom: "acento", p: ate(c.a_eletricista - 0.2, c.a_vistoria - 2.1) },
    { id: "d4", pos: T, texto: "ÚLTIMA VISTORIA?", tom: "neutra", p: ate(c.a_vistoria - 0.4, c.a_laudo - 0.9) },
    { id: "d5", pos: T, texto: "DATA E ASSINATURA", tom: "acento", p: ate(c.a_laudo - 0.1, c.a_cabo - 0.95) },
    { id: "d6", pos: T, texto: "ESTÁ SOLTO?", tom: "alerta", p: ate(c.a_cabo + 1.0, c.a_cabo + 2.2) },
    { id: "d7", pos: T, texto: "NO ANÚNCIO, NÃO", tom: "alerta", p: ate(c.a_anuncio - 0.8, c.d_escolhe - 1.0) },
  ];
};
