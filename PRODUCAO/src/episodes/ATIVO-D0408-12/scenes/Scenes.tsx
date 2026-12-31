import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0408-12 — "E se ventasse forte hoje à noite?" (grade 08/04/2027 · 12h · E SE…? · Maquete 3D).
 * Casa com riscos de vento → telha, vaso e janela → dia de sol → olhar para cima → telhas → galho → varanda → trinco → calha → vizinho → conserto e foto → olhar do chão → casa firme.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Vem <G>vento</G></> },
  { de: ini(tl, "noite") + 0.1, atm: "tensao", chip: "TRÊS DA MANHÃ", titulo: <>Ninguém <G>dorme</G></> },
  { de: ini(tl, "sol") + 0.1, atm: "dilema", chip: "NO DIA DA VISITA", titulo: <>Só <G>sol</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "O AVISO", titulo: <>Olhe <G>para cima</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "OLHADA 1", titulo: <>As <G>telhas</G></> },
  { de: c.a_galho - 0.8, atm: "explicacao", chip: "OLHADA 2", titulo: <>O <G>galho</G></> },
  { de: c.a_voar - 1.6, atm: "explicacao", chip: "OLHADA 3", titulo: <>A <G>varanda</G></> },
  { de: c.a_janela - 0.9, atm: "explicacao", chip: "OLHADA 4", titulo: <>A <G>janela</G></> },
  { de: c.a_calha - 0.7, atm: "explicacao", chip: "OLHADA 5", titulo: <>A <G>calha</G></> },
  { de: c.a_vizinho - 1.0, atm: "dilema", chip: "OLHADA 6", titulo: <>Pergunte <G>ao vizinho</G></> },
  { de: c.a_foto - 2.2, atm: "solucao", chip: "ANTES DO ANÚNCIO", titulo: <>Conserte <G>e mostre</G></> },
  { de: c.a_chao - 2.4, atm: "tensao", chip: "CUIDADO", titulo: <>Não <G>suba lá</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A DIFERENÇA", titulo: <>A casa <G>avisa</G></> },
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
  { t: c.h_noite, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_vento, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_telha, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_vaso, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_janela, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_sol, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_folha, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_cima, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_aviso, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_seis, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_telhas, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_galho, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_voar, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_janela, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_calha, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_vizinho, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_foto, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_chao, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_vento, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_casa, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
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
/** Casa com telhado de telhas (base em 0, ~2,2 × 1,75): `sol` telha solta 0–1, `k` cor dela, `jk` janelas, `pt` porta. */
export const Csa: React.FC<{ t: number; sol?: number; k?: string; jk?: string; pt?: string; cor?: string }> = ({ t, sol = 0, k = "#8E9096", jk = "#2C3444", pt = "#59606E", cor = PAPEL }) => <group><Cb p={[0, 0.5, 0]} a={[1.9, 1.0, 1.2]} cor={cor} b={0.35} />{[0, 1, 2, 3].map((i) => <Cb key={i} p={[0, 1.05 + i * 0.12, 0]} a={[1.88, 0.13, 1.1 - i * 0.29]} cor={cor} b={0.35} />)}{[-0.6, 0.6].map((x) => <Cb key={x} p={[x, 0.56, 0.61]} a={[0.42, 0.4, 0.05]} cor={jk} b={jk === "#2C3444" ? 0.12 : 0.9} />)}<Cb p={[0, 0.36, 0.61]} a={[0.36, 0.72, 0.05]} cor={pt} b={0.8} /><group position={[0, 1.3, -0.38]} rotation={[-0.666, 0, 0]}><Cb p={[0, 0, 0]} a={[2.2, 0.07, 0.98]} cor="#59606E" b={0.2} /></group><group position={[0, 1.3, 0.38]} rotation={[0.666, 0, 0]}><Cb p={[0, 0, 0]} a={[2.2, 0.05, 0.98]} cor="#2C3444" b={0.1} />{[0, 1, 2].map((r) => [0, 1, 2, 3, 4, 5].map((q) => { const u = r === 1 && q === 4; return <Cb key={`${r}${q}`} p={[-0.91 + q * 0.364, 0.06 + (u ? sol * (0.3 + 0.12 * Math.sin(t * 9)) : 0), -0.31 + r * 0.31]} a={[0.33, 0.07, 0.29]} r={u ? [-0.5 * sol - 0.15 * sol * Math.sin(t * 9), 0, 0.25 * sol] : [0, 0, 0]} cor={u ? k : (r + q) % 2 ? "#8E9096" : "#A6A8AE"} b={u && k !== "#8E9096" ? 1 : 0.3} />; }))}</group></group>;
/** Riscos de vento correndo para a direita: `k` cor, `o` 0–1. */
export const Vnt: React.FC<{ t: number; k: string; o: number }> = ({ t, k, o }) => <group>{Array.from({ length: 14 }, (_, i) => { const l = (0.5 + (i % 4) * 0.22) * Math.max(0.001, o); return <Cb key={i} p={[-1.9 + ((i * 0.83 + t * (2.2 + (i % 3) * 0.5)) % 3.8), 0.35 + ((i * 0.47) % 1.95), 0.85 + 0.25 * Math.sin(i * 1.7)]} a={[l, 0.028, 0.028]} cor={k} b={0.9} />; })}</group>;
/** Fachada ampliada (base em 0, 3,4 × 2,0) com janela à esquerda: `f` fechada, `v` varanda à direita. */
const Fcd: React.FC<{ f: boolean; v?: boolean }> = ({ f, v }) => <group><Cb p={[-1.55, 1.0, -0.4]} a={[0.3, 2.0, 0.14]} cor="#C9CDD4" b={0.35} /><Cb p={[0.75, 1.0, -0.4]} a={[1.9, 2.0, 0.14]} cor="#C9CDD4" b={0.35} /><Cb p={[-0.8, 0.22, -0.4]} a={[1.2, 0.44, 0.14]} cor="#C9CDD4" b={0.35} /><Cb p={[-0.8, 1.86, -0.4]} a={[1.2, 0.28, 0.14]} cor="#C9CDD4" b={0.35} /><Cb p={[-0.8, 1.08, -0.95]} a={[1.5, 1.7, 0.06]} cor="#6E86B0" b={0.4} />{f ? <group>{[0, 1, 2, 3, 4, 5].map((i) => <Cb key={i} p={[-1.3 + i * 0.2, 1.08, -0.42]} a={[0.19, 1.28, i % 2 ? 0.1 : 0.05]} cor={i % 2 ? "#8E9096" : "#59606E"} b={0.3} />)}</group> : null}{v ? <group position={[0.95, 0.42, 0]}><Cb p={[0, 0, 0]} a={[1.3, 0.09, 0.7]} cor="#8E9096" b={0.3} />{[-0.58, -0.29, 0, 0.29, 0.58].map((x) => <Cb key={x} p={[x, 0.24, 0.32]} a={[0.05, 0.42, 0.05]} cor="#8E9096" b={0.4} />)}<Cb p={[0, 0.46, 0.32]} a={[1.3, 0.06, 0.07]} cor="#8E9096" b={0.4} /><Cb p={[0, 0.72, -0.3]} a={[0.8, 1.3, 0.05]} cor="#2C3444" b={0.12} /><Cb p={[0.1, 0.22, 0]} a={[0.36, 0.06, 0.34]} cor="#A98A6A" b={0.4} /><Cb p={[0.26, 0.42, 0]} a={[0.05, 0.42, 0.34]} cor="#A98A6A" b={0.4} /></group> : null}</group>;
/** Vaso com planta (base em 0). */
const Vso: React.FC<{ k: string }> = ({ k }) => <group><mesh position={[0, 0.13, 0]}><cylinderGeometry args={[0.15, 0.1, 0.26, 20]} /><Mt cor={k} b={0.7} /></mesh>{[[-0.08, 0.36, 0.12], [0.08, 0.38, 0.12], [0, 0.48, 0.12]].map(([x, y, r]) => <mesh key={`${x}${y}`} position={[x, y, 0]}><sphereGeometry args={[r, 16, 12]} /><Mt cor="#6E7480" b={0.4} /></mesh>)}</group>;
/** Folha de janela de vidro (centro em 0, 1,2 × 1,3): `k` moldura, `tr` trinco. */
const Jnl: React.FC<{ k: string; tr?: string }> = ({ k, tr }) => <group>{[-0.57, 0, 0.57].map((x) => <Cb key={x} p={[x, 0, 0]} a={[0.08, 1.3, 0.08]} cor={k} b={0.5} />)}{[-0.62, 0.62].map((y) => <Cb key={y} p={[0, y, 0]} a={[1.22, 0.08, 0.08]} cor={k} b={0.5} />)}<Cb p={[0, 0, -0.02]} a={[1.1, 1.2, 0.02]} cor="#6E86B0" b={0.35} />{tr ? <Cb p={[0, 0, 0.09]} a={[0.1, 0.34, 0.08]} cor={tr} b={1} /> : null}</group>;
/** Árvore (base em 0): `g` galho para a direita com cor. */
const Arv: React.FC<{ g?: string }> = ({ g }) => <group><Cb p={[0, 0.6, 0]} a={[0.16, 1.2, 0.16]} cor="#A98A6A" b={0.35} />{[[0, 1.45, 0.42], [-0.26, 1.25, 0.3], [0.24, 1.3, 0.28]].map(([x, y, r]) => <mesh key={`${x}${y}`} position={[x, y, 0]}><sphereGeometry args={[r, 20, 16]} /><Mt cor="#6E7480" b={0.35} /></mesh>)}{g ? <group><Cb p={[0.52, 1.42, 0.1]} a={[0.9, 0.09, 0.09]} r={[0, 0, 0.18]} cor={g} b={0.9} />{[0.6, 0.86].map((x) => <mesh key={x} position={[x, 1.56, 0.12]}><sphereGeometry args={[0.15, 16, 12]} /><Mt cor={g} b={0.8} /></mesh>)}</group> : null}</group>;
/** Calha ampliada (centro em 0, 3,2 de comprimento): `f` folhas 0–1, `k` cor. */
const Clh: React.FC<{ f: number; k: string }> = ({ f, k }) => <group><Cb p={[0, 0, 0]} a={[3.2, 0.07, 0.5]} cor={k} b={0.5} /><Cb p={[0, 0.2, 0.25]} a={[3.2, 0.42, 0.06]} cor={k} b={0.5} /><Cb p={[0, 0.3, -0.25]} a={[3.2, 0.62, 0.06]} cor={k} b={0.4} /><Cb p={[1.4, -0.55, 0]} a={[0.26, 1.05, 0.26]} cor={k} b={0.5} />{Array.from({ length: 15 }, (_, i) => <mesh key={i} position={[-1.4 + i * 0.2, 0.36 + 0.09 * Math.sin(i * 2.3) + (1 - f) * 1.1, 0.02 + 0.1 * Math.cos(i)]} scale={Math.max(0.001, f)} rotation={[0.6, i, 0.3]}><sphereGeometry args={[0.15, 10, 6]} /><Mt cor={i % 3 ? "#A98A6A" : AL} b={0.6} /></mesh>)}</group>;
/** Escada (base em 0). */
const Esd: React.FC<{ k: string }> = ({ k }) => <group rotation={[-0.18, 0, 0]}>{[-0.17, 0.17].map((x) => <Cb key={x} p={[x, 0.8, 0]} a={[0.06, 1.6, 0.06]} cor={k} b={0.6} />)}{[0.2, 0.48, 0.76, 1.04, 1.32].map((y) => <Cb key={y} p={[0, y, 0]} a={[0.32, 0.05, 0.05]} cor={k} b={0.6} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iN = ini(tl, "noite") - 0.05, iS = ini(tl, "sol") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iG = c.a_galho - 0.9, iB = c.a_voar - 1.7, iJ = c.a_janela - 1.0, iC = c.a_calha - 0.8, iZ = c.a_vizinho - 1.1, iF = c.a_foto - 2.3, iH = c.a_chao - 2.5, iD = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const mx = (v: number) => Math.max(0.001, v);
  const ac = (k: number) => t > k - 0.3;
  const RT: V3 = [0, -0.24, 0];
  const queda = prog(t, c.t_vaso - 0.1, 0.6, ease.in);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iN ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0, 0, -0.3]} scale={1.15}><Csa t={t} sol={prog(t, c.h_vento - 0.2, 0.5)} k={ac(c.h_vento) ? AL : "#8E9096"} jk={ac(c.h_noite) ? A.hex : "#2C3444"} /></group><Vnt t={t} k={ac(c.h_vento) ? AL : "#C9CDD4"} o={prog(t, 0.2, 2.4)} /></group> : null}
        {t > iN && t < iS ? <group position={[0, 0.08, 0]} rotation={RT}><Fcd f={false} v /><group position={[-0.8 + (ac(c.t_janela) ? 0.035 * Math.sin(t * 42) : 0), 1.08, -0.3]} rotation={[0, ac(c.t_janela) ? 0.08 * Math.sin(t * 30) : 0, 0]}><Jnl k={ac(c.t_janela) ? AL : "#F4F4F2"} /></group><group position={[0.5 + 0.5 * queda, 0.92 - 0.82 * queda, 0.4 + 0.42 * queda]} rotation={[0, 0, -1.4 * queda]}><Vso k={ac(c.t_vaso) ? AL : "#F4F4F2"} /></group>{ac(c.t_telha) ? <group position={[-1.7 + 3.4 * ((t - c.t_telha + 0.3) * 0.42 % 1), 2.15 + 0.15 * Math.sin(t * 5), 0.2]} rotation={[t * 3, 0, t * 4]}><Cb p={[0, 0, 0]} a={[0.42, 0.07, 0.32]} cor={AL} b={1} /></group> : null}<Vnt t={t} k="#C9CDD4" o={0.8} /></group> : null}
        {t > iS && t < iV ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0.3, 0, -0.35]} scale={1.0}><Csa t={0} pt={A.hex} /></group><group position={[-1.45, 0, -0.2]} scale={0.86}><Arv /></group><mesh position={[1.5, 2.15, -0.6]} scale={mx(pula(c.p_sol))}><sphereGeometry args={[0.32, 28, 22]} /><Mt cor="#F4F4F2" b={1.4} /></mesh><Boneco pos={[-0.55, 0, 0.75]} rot={0.3} escala={0.72} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /><Boneco pos={[1.5, 0, 0.6]} rot={-0.4} escala={0.72} surge={1} acende={0.6} mat="argila" pose="pe" /></group> : null}
        {t > iV && t < iA ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0.3, 0, -0.3]} scale={1.15}><Csa t={t * 0.3} sol={0.75 * prog(t, c.v_cima - 0.3, 0.4)} k={ac(c.v_cima) ? AL : "#8E9096"} /></group><Boneco pos={[-1.45, 0, 0.55]} rot={0.6} escala={0.9} surge={1} gravata acende={0.95} mat="aceso" pose={ac(c.v_cima) ? "aponta" : "pe"} /></group> : null}
        {t > iA && t < iG ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0, -0.32, 0]} scale={1.5}><Csa t={t * 0.3} sol={0.7} k={ac(c.a_telhas) ? AL : "#8E9096"} /></group></group> : null}
        {t > iG && t < iB ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0.6, 0, -0.35]} scale={1.05}><Csa t={0} /></group><group position={[-1.3, 0, 0.1]} scale={1.12}><Arv g={ac(c.a_galho) ? AL : "#A98A6A"} /></group></group> : null}
        {t > iB && t < iJ ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.55, -0.2, 0]} scale={1.18}><Fcd f={false} v /><group position={[0.5, 0.92, 0.32]}><Vso k={ac(c.a_voar) ? AL : "#F4F4F2"} /></group><group position={[0.95, 1.55, 0.0]} rotation={[0.5, 0, 0]}><Cb p={[0, 0, 0]} a={[1.2, 0.05, 0.6]} cor={ac(c.a_voar + 0.5) ? AL : "#6E86B0"} b={0.8} /></group></group></group> : null}
        {t > iJ && t < iC ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0.35, 1.06, -0.3]} a={[2.3, 2.1, 0.1]} cor="#C9CDD4" b={0.3} /><group position={[0.35, 1.08, -0.16]} rotation={[0, ac(c.a_janela + 0.9) ? 0.06 * Math.sin(t * 26) : 0, 0]} scale={1.22}><Jnl k={ac(c.a_janela + 1.4) ? AL : "#F4F4F2"} tr={A.hex} /></group><Boneco pos={[-1.2, 0, 0.5]} rot={0.9} escala={1.05} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /></group> : null}
        {t > iC && t < iZ ? <group position={[0, 1.05, 0]} rotation={RT}><Clh f={1 - prog(t, c.a_calha + 0.7, 0.6, ease.inOut)} k={ac(c.a_calha + 1.1) ? A.hex : "#C9CDD4"} /></group> : null}
        {t > iZ && t < iF ? <group position={[0, 0.08, 0]} rotation={RT}>{[-1.0, 1.0].map((x, i) => <group key={x} position={[x, 0, -0.5]} scale={0.78}><Csa t={t * 0.3} cor={i ? "#C9CDD4" : PAPEL} sol={i ? 0.8 * prog(t, c.a_vizinho + 0.9, 0.4) : 0} k={i && ac(c.a_vizinho + 1.2) ? AL : "#8E9096"} /></group>)}<Boneco pos={[-0.55, 0, 0.75]} rot={0.6} escala={0.92} surge={1} gravata acende={0.95} mat="aceso" pose="pe" /><Boneco pos={[0.6, 0, 0.75]} rot={-0.6} escala={0.92} surge={pula(c.a_vizinho)} acende={0.6} mat="argila" pose="aponta" /></group> : null}
        {t > iF && t < iH ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0, 0, -0.45]} scale={1.05}><Csa t={0} sol={0.7 * (1 - prog(t, iF + 0.5, 0.5))} k={A.hex} /></group>{ac(c.a_foto) ? <group position={[0, 0.95, 0.75]}>{[[-1.25, 0, 0.07, 1.9], [1.25, 0, 0.07, 1.9], [0, 0.95, 2.57, 0.07], [0, -0.95, 2.57, 0.07]].map(([x, y, l, h]) => <Cb key={`${x}${y}`} p={[x, y, 0]} a={[l, h, 0.07]} cor={A.hex} b={1} />)}</group> : null}</group> : null}
        {t > iH && t < iD ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0.45, 0, -0.45]} scale={1.05}><Csa t={0} /></group><group position={[0.75, 0, 0.55]} scale={0.98}><Esd k={A.hex} /></group><Boneco pos={[0.75, 0.52, 0.72]} rot={3.1} escala={0.62} surge={1} acende={0.6} mat="argila" pose="bracos" /><Boneco pos={[-1.2, 0, 0.6]} rot={0.7} escala={0.95} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" />{ac(c.a_chao) ? <Cb p={[-1.2, 0.02, 0.6]} a={[0.9, 0.05, 0.8]} cor={A.hex} b={1} /> : null}</group> : null}
        {t > iD ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0, 0, -0.3]} scale={1.15}><Csa t={0} jk={ac(c.d_casa) ? A.hex : "#2C3444"} pt={A.hex} /></group><Vnt t={t} k={ac(c.d_casa) ? "#C9CDD4" : AL} o={1 - 0.5 * prog(t, c.d_casa - 0.3, 0.5)} /></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iF ? 0.5 : 0} />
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
    { id: "h1", pos: T, texto: "NA PRIMEIRA NOITE", tom: "alerta", p: ate(c.h_vento - 0.3, c.t_telha - 0.6) },
    { id: "t1", pos: T, texto: "TELHA SOLTA", tom: "alerta", p: ate(c.t_telha - 0.1, c.t_vaso - 0.3) },
    { id: "t2", pos: T, texto: "VASO CAIU", tom: "alerta", p: ate(c.t_vaso + 0.1, c.t_janela - 0.4) },
    { id: "t3", pos: T, texto: "JANELA TREME", tom: "alerta", p: ate(c.t_janela - 0.1, c.p_sol - 1.7) },
    { id: "p1", pos: T, texto: "ZERO VENTO", tom: "acento", p: ate(c.p_folha - 0.1, c.v_cima - 2.0) },
    { id: "v1", pos: T, texto: "ESTAVA LÁ EM CIMA", tom: "alerta", p: ate(c.v_aviso - 0.5, c.a_seis - 1.0) },
    { id: "a0", pos: T, texto: "SEIS OLHADAS", tom: "acento", p: ate(c.a_seis - 0.2, c.a_telhas - 0.2) },
    { id: "a1", pos: T, texto: "ALINHADAS E PRESAS?", tom: "alerta", p: ate(c.a_telhas + 0.1, c.a_galho - 1.1) },
    { id: "a2", pos: T, texto: "ENCOSTA NO TELHADO?", tom: "alerta", p: ate(c.a_galho - 0.1, c.a_voar - 1.9) },
    { id: "a3", pos: T, texto: "O QUE PODE VOAR?", tom: "alerta", p: ate(c.a_voar - 0.3, c.a_janela - 1.2) },
    { id: "a4", pos: T, texto: "TRANQUE E EMPURRE", tom: "acento", p: ate(c.a_janela - 0.1, c.a_calha - 1.0) },
    { id: "a5", pos: T, texto: "ESTÁ LIMPA?", tom: "acento", p: ate(c.a_calha - 0.1, c.a_vizinho - 1.3) },
    { id: "a6", pos: T, texto: "O QUE VOOU POR AQUI?", tom: "alerta", p: ate(c.a_vizinho + 0.8, c.a_foto - 2.5) },
    { id: "a7", pos: T, texto: "CONSERTO COM FOTO", tom: "acento", p: ate(c.a_foto - 0.2, c.a_chao - 2.7) },
    { id: "a8", pos: T, texto: "VOCÊ OLHA DO CHÃO", tom: "acento", p: ate(c.a_chao - 0.8, c.d_vento - 0.4) },
    { id: "z1", pos: T, texto: "CASA FIRME", tom: "acento", p: ate(c.d_casa - 0.2, c.cta_quer + 0.1) },
  ];
};
