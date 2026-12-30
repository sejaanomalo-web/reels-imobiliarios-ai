import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0327-12 — "E se você enchesse uma piscina na sacada?" (grade 27/03/2027 · 12h · E SE…? · Maquete 3D).
 * Prédio com a piscininha na sacada → água subindo na régua → seis blocos de cinquenta contra o limite de cinco → amigos vão embora e a água fica → ofurô na cobertura → um centímetro que vira cinquenta → pasta do projeto → engenheiro → convenção → banheira com laudo → trena que engana → medida certa e peso na laje.
 * Hipótese ilustrativa, fora de escala; não diz que a sacada cai. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Piscina <G>na sacada</G></> },
  { de: ini(tl, "leve") + 0.1, atm: "explicacao", chip: "30 CM DE ÁGUA", titulo: <>Parece <G>leve</G></> },
  { de: ini(tl, "peso") + 0.1, atm: "tensao", chip: "POR METRO QUADRADO", titulo: <>300 <G>contra 250</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A DIFERENÇA", titulo: <>A água <G>fica</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "O SONHO", titulo: <>Ofurô <G>lá em cima</G></> },
  { de: c.a_dez - 1.9, atm: "explicacao", chip: "A CONTA", titulo: <>1 cm são <G>10 quilos</G></> },
  { de: c.a_projeto - 1.65, atm: "solucao", chip: "PERGUNTA 1", titulo: <>Cadê <G>o projeto?</G></> },
  { de: c.a_engenheiro - 2.45, atm: "solucao", chip: "PERGUNTA 2", titulo: <>Quem <G>responde?</G></> },
  { de: c.a_convencao - 2.35, atm: "explicacao", chip: "PERGUNTA 3", titulo: <>Pode <G>fazer a obra?</G></> },
  { de: c.a_banheira - 0.55, atm: "solucao", chip: "JÁ INSTALADA?", titulo: <>Peça <G>o laudo</G></> },
  { de: c.a_trena - 3.2, atm: "tensao", chip: "NO ANÚNCIO", titulo: <>Não escreva <G>cabe</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>Cabe <G>no peso?</G></> },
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
  { t: c.h_piscina, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_trinta, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_leve, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_trezentos, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_duzentos, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_amigos, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_fica, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_ofuro, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_dez, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_tonelada, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_projeto, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_engenheiro, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_convencao, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_banheira, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_trena, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_espaco, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_peso, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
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
const AGUA = "#6E86B0";
/** Prédio de quatro andares com sacadas na frente (base em 0, ~2,3 de altura): `k` sacada de cima. */
export const Psc: React.FC<{ k?: string }> = ({ k = "#8E9096" }) => <group><Cb p={[0, 1.12, -0.35]} a={[1.7, 2.24, 1.1]} cor={PAPEL} b={0.42} />{[0, 1, 2, 3].map((i) => { const y = 0.12 + i * 0.56, u = i === 3 ? k : "#8E9096"; return <group key={i} position={[0, y, 0.2]}>{i > 0 ? <><Cb p={[0, 0, 0.3]} a={[1.5, 0.08, 0.72]} cor={u} b={u === "#8E9096" ? 0.2 : 0.9} />{i < 3 ? <><Cb p={[0, 0.26, 0.64]} a={[1.5, 0.05, 0.05]} cor="#C9CDD4" b={0.3} />{[-0.7, -0.35, 0, 0.35, 0.7].map((x) => <Cb key={x} p={[x, 0.14, 0.64]} a={[0.035, 0.24, 0.035]} cor="#C9CDD4" b={0.3} />)}</> : null}</> : null}{[-0.42, 0.42].map((x) => <Cb key={x} p={[x, 0.24, 0.01]} a={[0.5, 0.36, 0.05]} cor="#2C3444" b={0.1} />)}</group>; })}</group>;
/** Piscina redonda (base em 0): `r` raio; `h` água 0–1; `k` borda. */
export const Pcn: React.FC<{ r?: number; alt?: number; h: number; k?: string; w?: string }> = ({ r = 0.5, alt = 0.32, h, k = PAPEL, w = AGUA }) => <group>{[0, 1, 2].map((i) => <mesh key={i} position={[0, alt * (0.18 + i * 0.32), 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[r, alt * 0.17, 14, 48]} /><Mt cor={k} b={k === PAPEL ? 0.5 : 0.9} /></mesh>)}<mesh position={[0, alt * (0.06 + 0.42 * h), 0]}><cylinderGeometry args={[r * 0.95, r * 0.95, alt * (0.1 + 0.84 * h), 44]} /><Mt cor={w} b={w === AGUA ? 0.5 : 0.95} /></mesh></group>;
/** Ofurô de madeira (base em 0, ~1,2 × 0,8): `k` água. */
const Ofu: React.FC<{ k?: string }> = ({ k = AGUA }) => <group><mesh position={[0, 0.38, 0]}><cylinderGeometry args={[0.62, 0.54, 0.76, 40, 1, true]} /><meshStandardMaterial color={PAPEL} roughness={0.9} side={2} /></mesh>{[0.2, 0.6].map((y) => <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.57 + 0.06 * y, 0.03, 10, 48]} /><Mt cor="#59606E" b={0.15} /></mesh>)}<mesh position={[0, 0.66, 0]}><cylinderGeometry args={[0.6, 0.6, 0.04, 40]} /><Mt cor={k} b={k === AGUA ? 0.5 : 0.95} /></mesh></group>;
/** Laje de sacada solta (topo em 0): `k` cor. */
const Laj: React.FC<{ w?: number; d?: number; k?: string }> = ({ w = 2.6, d = 1.5, k = "#8E9096" }) => <group><Cb p={[0, -0.09, 0]} a={[w, 0.18, d]} cor={k} b={k === "#8E9096" ? 0.2 : 0.85} /><Cb p={[0, 0.36, -d / 2 + 0.04]} a={[w, 0.06, 0.06]} cor="#C9CDD4" b={0.3} />{[-0.48, -0.24, 0, 0.24, 0.48].map((q) => <Cb key={q} p={[q * w, 0.17, -d / 2 + 0.04]} a={[0.05, 0.36, 0.05]} cor="#C9CDD4" b={0.3} />)}</group>;
/** Régua em pé com `n` marcas acesas de 6. */
const Rgu: React.FC<{ n: number; h?: number }> = ({ n, h = 1.2 }) => <group><Cb p={[0, h / 2, 0]} a={[0.22, h, 0.05]} cor={PAPEL} b={0.5} />{[1, 2, 3, 4, 5, 6].map((i) => <Cb key={i} p={[0.02, (i * h) / 6.5, 0.04]} a={[0.16, 0.045, 0.03]} cor={n >= i ? A.hex : "#8E9096"} b={n >= i ? 0.95 : 0.2} />)}</group>;
/** Pasta do projeto: folha com planta em linha. */
const Prj: React.FC<{ k: string }> = ({ k }) => { const b = k === "#C9CDD4" ? 0.35 : 0.95; return <group><Cb p={[0, 0.72, 0]} a={[1.7, 1.25, 0.06]} cor={PAPEL} b={0.5} /><Cb p={[0, 1.27, 0.04]} a={[1.7, 0.16, 0.03]} cor={k} b={b} />{[[0, 1.05, 1.3, 0.05], [0, 0.35, 1.3, 0.05], [-0.65, 0.7, 0.05, 0.74], [0.65, 0.7, 0.05, 0.74], [0.1, 0.84, 0.05, 0.42], [0.38, 0.64, 0.56, 0.05]].map(([x, y, w, h], i) => <Cb key={i} p={[x, y, 0.045]} a={[w, h, 0.03]} cor={i < 4 ? "#59606E" : k} b={i < 4 ? 0.1 : b} />)}</group>; };
/** Livro da convenção aberto em pé. */
const Lvr: React.FC<{ k: string }> = ({ k }) => { const b = k === "#C9CDD4" ? 0.35 : 0.95; return <group>{[-1, 1].map((q) => <group key={q} position={[q * 0.44, 0.62, 0.08]} rotation={[0, -q * 0.28, 0]}><Cb p={[0, 0, 0]} a={[0.88, 1.15, 0.07]} cor={PAPEL} b={0.5} />{[0.32, 0.12, -0.08, -0.28].map((y, i) => <Cb key={y} p={[0, y, 0.05]} a={[0.62, 0.07, 0.02]} cor={q > 0 && i === 1 ? k : "#8E9096"} b={q > 0 && i === 1 ? b : 0.2} />)}</group>)}</group>; };
/** Folha de laudo com carimbo: `c` 0–1. */
const Lau: React.FC<{ c: number }> = ({ c }) => <group><Cb p={[0, 0.68, 0]} a={[0.95, 1.3, 0.06]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.2, 0.04]} a={[0.95, 0.24, 0.03]} cor={c > 0.5 ? A.hex : "#8E9096"} b={c > 0.5 ? 0.9 : 0.2} />{[0.95, 0.78, 0.61].map((y) => <Cb key={y} p={[0, y, 0.04]} a={[0.66, 0.06, 0.02]} cor="#8E9096" b={0.2} />)}{c > 0.02 ? <group position={[0.14, 0.3, 0.06]} scale={0.6 + 0.4 * c}><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.19, 0.19, 0.05, 32]} /><Mt cor={A.hex} b={0.95} /></mesh><Cb p={[-0.05, -0.02, 0.05]} a={[0.05, 0.13, 0.03]} cor="#2C3444" b={0.05} r={[0, 0, 0.7]} /><Cb p={[0.045, 0.02, 0.05]} a={[0.05, 0.22, 0.03]} cor="#2C3444" b={0.05} r={[0, 0, -0.7]} /></group> : null}</group>;
/** Trena esticada: `w` largura; `k` fita. */
const Trn: React.FC<{ w: number; k: string }> = ({ w, k }) => <group><Cb p={[-w / 2 - 0.12, 0.14, 0]} a={[0.3, 0.28, 0.18]} cor="#59606E" b={0.12} /><Cb p={[0, 0.06, 0]} a={[w, 0.12, 0.03]} cor={k} b={k === PAPEL ? 0.5 : 0.95} />{Array.from({ length: 7 }, (_, i) => <Cb key={i} p={[-w / 2 + ((i + 0.5) * w) / 7, 0.085, 0.025]} a={[0.03, 0.07, 0.01]} cor="#2C3444" b={0.05} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iL = ini(tl, "leve") - 0.05, iP = ini(tl, "peso") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iD = c.a_dez - 1.95, iJ = c.a_projeto - 1.7, iE = c.a_engenheiro - 2.5, iC = c.a_convencao - 2.4, iB = c.a_banheira - 0.6, iT = c.a_trena - 3.25, iF = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const ac = (k: number) => t > k - 0.3;
  const kk = (k: number) => (ac(k) ? A.hex : "#C9CDD4");
  const RT: V3 = [0, -0.22, 0];
  const blo = Math.floor(6.99 * prog(t, c.p_trezentos - 1.4, 1.4, ease.linear));
  const foi = prog(t, c.v_amigos + 0.35, 0.9, ease.in);
  const cm = 0.03 + 0.97 * prog(t, c.a_tonelada - 1.7, 1.5, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iL ? <group position={[0, 0.08, -0.15]} rotation={[0, -0.32, 0]} scale={0.98}><Psc k={ac(c.h_piscina) ? A.hex : "#8E9096"} /><group position={[0, 1.86, 0.5]} scale={0.6 + 0.4 * pula(c.h_piscina)}><Pcn r={0.27} alt={0.24} h={prog(t, 0.1, 1.8, ease.linear)} k={kk(c.h_piscina)} /></group></group> : null}
        {t > iL && t < iP ? <group position={[-0.2, 0.5, 0]} rotation={RT}><Laj /><Cb p={[0, -0.3, -0.5]} a={[2.2, 0.26, 0.3]} cor="#59606E" b={0.1} /><group position={[-0.2, 0.02, 0.05]}><Pcn r={0.72} alt={0.5} h={prog(t, iL + 0.1, c.t_trinta - iL, ease.linear)} k={kk(c.t_leve)} /></group><group position={[1.0, 0.02, 0.5]}><Rgu n={Math.floor(3.9 * prog(t, iL + 0.1, c.t_trinta - iL, ease.linear))} h={0.95} /></group></group> : null}
        {t > iP && t < iV ? <group position={[0, 0.32, 0]} rotation={RT}><Laj w={3.0} k={ac(c.p_duzentos) ? AL : "#8E9096"} />{Array.from({ length: 6 }, (_, i) => i < blo ? <Cb key={i} p={[-0.6, 0.15 + i * 0.3, 0]} a={[0.9, 0.27, 0.9]} cor={i === 5 && ac(c.p_duzentos) ? AL : AGUA} b={i === 5 && ac(c.p_duzentos) ? 0.95 : 0.45} /> : null)}{Array.from({ length: 5 }, (_, i) => <Cb key={i} p={[0.75, 0.15 + i * 0.3, 0]} a={[0.9, 0.27, 0.9]} cor={ac(c.p_duzentos) ? A.hex : "#59606E"} b={ac(c.p_duzentos) ? 0.8 : 0.1} />)}<Cb p={[0.05, 1.53, 0.48]} a={[2.6, 0.04, 0.04]} cor={ac(c.p_duzentos) ? A.hex : "#8E9096"} b={ac(c.p_duzentos) ? 0.95 : 0.2} /></group> : null}
        {t > iV && t < iA ? <group position={[0, 0.3, 0]} rotation={RT}><Laj w={3.3} d={2.1} /><group position={[0, 0.02, 0.1]}><Pcn r={0.62} alt={0.42} h={1} w={ac(c.v_fica) ? A.hex : AGUA} k={PAPEL} /></group>{[0, 1, 2, 3, 4, 5].map((i) => { const x = [-1.3, -0.95, -0.45, 0.45, 0.95, 1.3][i], z = [0.35, -0.45, -0.72, -0.72, -0.45, 0.35][i], v = Math.max(0, 1 - Math.max(0, foi * 1.5 - i * 0.1)); return v > 0.04 ? <Boneco key={i} pos={[x * (1 + 0.25 * (1 - v)), 0, z]} rot={x > 0 ? -0.8 : 0.8} escala={0.72 * v} surge={1} gravata={false} acende={0.6} mat="argila" pose={i % 2 ? "bracos" : "pe"} /> : null; })}</group> : null}
        {t > iA && t < iD ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.35, -0.1]} a={[3.0, 0.7, 1.9]} cor={PAPEL} b={0.4} />{[-1.05, -0.35, 0.35, 1.05].map((x) => <Cb key={x} p={[x, 0.36, 0.86]} a={[0.42, 0.34, 0.04]} cor="#2C3444" b={0.1} />)}<group position={[0.45, 0.7, -0.05]} scale={0.95 + 0.1 * pula(c.a_ofuro)}><Ofu k={kk(c.a_ofuro)} /></group><Boneco pos={[-0.8, 0.7, 0.1]} rot={0.7} escala={0.95} surge={1} gravata={false} acende={0.8} mat="argila" pose="aponta" /></group> : null}
        {t > iD && t < iJ ? <group position={[-0.25, 0.1, 0]} rotation={RT}><Cb p={[0, 0.05, 0]} a={[1.5, 0.1, 1.5]} cor="#8E9096" b={0.2} /><Cb p={[0, 0.1 + 0.8 * cm, 0]} a={[1.4, 1.6 * cm, 1.4]} cor={ac(c.a_dez) ? A.hex : AGUA} b={ac(c.a_dez) ? 0.75 : 0.5} /><group position={[1.15, 0.05, 0.55]}><Rgu n={Math.floor(6.5 * cm)} h={1.7} /></group>{[0, 1, 2, 3, 4].map((i) => cm > 0.2 + i * 0.18 ? <Cb key={i} p={[1.72, 0.17 + i * 0.32, 0.1]} a={[0.5, 0.28, 0.5]} cor={ac(c.a_tonelada) ? AL : "#59606E"} b={ac(c.a_tonelada) ? 0.85 : 0.1} /> : null)}</group> : null}
        {t > iJ && t < iE ? <group position={[0, 0.1, 0]} rotation={RT}><group position={[0.35, 0, 0]} scale={1.2}><Prj k={kk(c.a_projeto)} /></group><Boneco pos={[-1.25, 0, 0.45]} rot={0.6} escala={1.1} surge={1} acende={0.8} mat="aceso" pose="aponta" /></group> : null}
        {t > iE && t < iC ? <group position={[0, 0.1, 0]} rotation={RT}><group position={[0.6, 0, -0.1]}><Laj w={1.9} d={1.4} k={ac(c.a_engenheiro) ? A.hex : "#8E9096"} />{[-0.75, 0.75].map((x) => <Cb key={x} p={[x, -0.02, 0.3]} a={[0.2, 0.1, 0.2]} cor="#59606E" b={0.1} />)}<Ofu /></group><Boneco pos={[-1.0, 0, 0.5]} rot={0.6} escala={1.2} surge={1} acende={ac(c.a_engenheiro) ? 1 : 0.5} mat={ac(c.a_engenheiro) ? "aceso" : "argila"} pose="aponta" /><group position={[-1.0, 1.32, 0.5]}><mesh position={[0, 0.02, 0]}><sphereGeometry args={[0.2, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2]} /><Mt cor={PAPEL} b={0.6} /></mesh></group></group> : null}
        {t > iC && t < iB ? <group position={[0, 0.1, 0]} rotation={RT}><group position={[0, 0, 0]} scale={1.35}><Lvr k={kk(c.a_convencao)} /></group></group> : null}
        {t > iB && t < iT ? <group position={[0, 0.1, 0]} rotation={RT}><group position={[-0.7, 0, 0]} scale={1.15}><Ofu k={kk(c.a_banheira)} /></group><group position={[0.95, 0, 0.3]} scale={1.15}><Lau c={pula(c.a_banheira + 1.7)} /></group></group> : null}
        {t > iT && t < iF ? <group position={[0, 0.1, 0]} rotation={RT}><group position={[0, 0, -0.3]} scale={1.25}><Ofu /></group><group position={[0.08, 0, 0.75]} scale={1.2}><Trn w={1.6} k={ac(c.a_trena) ? AL : PAPEL} /></group></group> : null}
        {t > iF ? <group position={[0, 0.42, 0]} rotation={RT}><Laj w={3.0} d={1.7} k={ac(c.d_peso) ? A.hex : "#8E9096"} />{[-1.2, 1.2].map((x) => <Cb key={x} p={[x, -0.26, -0.2]} a={[0.26, 0.2, 0.9]} cor="#59606E" b={0.1} />)}<group position={[-0.35, 0, -0.1]} scale={1.05}><Ofu k={kk(c.d_peso)} /></group><group position={[-0.28, 0, 0.72]} scale={0.95}><Trn w={1.45} k={ac(c.d_espaco) && !ac(c.d_peso) ? A.hex : PAPEL} /></group>{[0, 1, 2].map((i) => <Cb key={i} p={[1.0, 0.16 + i * 0.32 * pula(c.d_peso), 0.1]} a={[0.52, 0.28, 0.52]} cor={ac(c.d_peso) ? A.hex : "#59606E"} b={ac(c.d_peso) ? 0.85 : 0.1} />)}</group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={(t > iJ && t < iT) || t > iF ? 0.5 : 0} />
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
  const T: V3 = [0.0, 2.8, -0.4];
  return [
    { id: "b1", pos: T, texto: "30 CM", tom: "neutra", p: ate(c.t_trinta - 0.3, c.t_leve - 0.5) },
    { id: "b2", pos: T, texto: "PARECE POUCO", tom: "acento", p: ate(c.t_leve - 0.2, c.p_trezentos - 2.0) },
    { id: "p1", pos: T, texto: "300 KG EM 1 M²", tom: "neutra", p: ate(c.p_trezentos - 0.3, c.p_duzentos - 1.6) },
    { id: "p2", pos: T, texto: "BASE DA NORMA: 250", tom: "alerta", p: ate(c.p_duzentos - 0.7, c.v_amigos - 0.6) },
    { id: "v1", pos: T, texto: "A FESTA ACABA", tom: "neutra", p: ate(c.v_amigos - 0.1, c.v_fica - 0.75) },
    { id: "v2", pos: T, texto: "A ÁGUA, NÃO", tom: "acento", p: ate(c.v_fica - 0.4, c.v_fica + 0.6) },
    { id: "d1", pos: T, texto: "FAÇA A CONTA", tom: "acento", p: ate(c.a_ofuro + 1.6, c.a_dez - 2.1) },
    { id: "d2", pos: T, texto: "10 KG POR M²", tom: "acento", p: ate(c.a_dez - 0.3, c.a_tonelada - 1.9) },
    { id: "d3", pos: T, texto: "50 CM = 500 KG", tom: "alerta", p: ate(c.a_tonelada - 0.4, c.a_projeto - 1.85) },
    { id: "d4", pos: T, texto: "PEÇA AO SÍNDICO", tom: "acento", p: ate(c.a_projeto + 0.3, c.a_engenheiro - 2.65) },
    { id: "d5", pos: T, texto: "SÓ ENGENHEIRO", tom: "acento", p: ate(c.a_engenheiro - 0.3, c.a_convencao - 2.5) },
    { id: "d6", pos: T, texto: "VEJA A CONVENÇÃO", tom: "acento", p: ate(c.a_convencao - 0.5, c.a_banheira - 0.7) },
    { id: "d7", pos: T, texto: "ANTES DA PROPOSTA", tom: "acento", p: ate(c.a_banheira + 1.6, c.a_trena - 3.4) },
    { id: "d8", pos: T, texto: "“CABE UM OFURÔ”", tom: "alerta", p: ate(c.a_trena - 1.9, c.d_espaco - 0.6) },
    { id: "e1", pos: T, texto: "NO ESPAÇO, SIM", tom: "neutra", p: ate(c.d_espaco - 0.2, c.d_peso - 0.8) },
    { id: "e2", pos: T, texto: "E NO PESO?", tom: "acento", p: ate(c.d_peso - 0.4, c.cta_quer - 0.1) },
  ];
};
