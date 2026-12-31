import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0405-12 — "E se ele nunca mais fosse a uma loja?" (grade 05/04/2027 · 12h · E SE…? · Maquete 3D).
 * Loja apaga e caixa brota → pilha de cinco → prédio fechado às onze → sala bonita, caixa sem lugar → caminho da caixa → portaria → armário → dias → geladeira → sobe ou desce → carrinho → canto coberto → linha do anúncio → caixa dentro de casa.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Adeus, <G>loja</G></> },
  { de: ini(tl, "entregas") + 0.1, atm: "explicacao", chip: "TODA SEMANA", titulo: <>Cinco <G>entregas</G></> },
  { de: ini(tl, "abre") + 0.1, atm: "tensao", chip: "ONZE DA MANHÃ", titulo: <>Quem <G>abre?</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "NO ANÚNCIO", titulo: <>E a <G>caixa?</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "NA VISITA", titulo: <>Siga <G>uma caixa</G></> },
  { de: c.a_portaria - 1.0, atm: "explicacao", chip: "CONFIRA 1", titulo: <>Quem <G>recebe?</G></> },
  { de: c.a_armario - 1.3, atm: "explicacao", chip: "CONFIRA 2", titulo: <>Tem <G>armário?</G></> },
  { de: c.a_geladeira - 3.7, atm: "explicacao", chip: "CONFIRA 3", titulo: <>Carne <G>e leite</G></> },
  { de: c.a_sobe - 1.0, atm: "explicacao", chip: "CONFIRA 4", titulo: <>Sobe <G>ou desce?</G></> },
  { de: c.a_carrinho - 2.0, atm: "explicacao", chip: "CONFIRA 5", titulo: <>Tem <G>carrinho?</G></> },
  { de: c.a_coberto - 1.7, atm: "explicacao", chip: "CASA DE RUA", titulo: <>Canto <G>coberto</G></> },
  { de: c.a_linha - 1.5, atm: "solucao", chip: "NO ANÚNCIO", titulo: <>Uma <G>linha só</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "PARA ELE", titulo: <>Uma casa <G>que recebe</G></> },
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
  { t: c.h_loja, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_caixa, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_remedio, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_entregas, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_fora, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_onze, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_abre, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_varanda, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_caixa, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_siga, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_portaria, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_armario, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_dias, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_geladeira, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sobe, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_desce, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_carrinho, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_coberto, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_linha, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_loja, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_receba, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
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
/** Caixa de papelão (base em 0, lado ~0,6): `f` cor da fita. */
export const Cxa: React.FC<{ s?: number; f?: string; b?: number }> = ({ s = 1, f = "#F4F4F2", b = 0.4 }) => <group scale={s}><Cb p={[0, 0.27, 0]} a={[0.68, 0.54, 0.56]} cor="#A98A6A" b={b} /><Cb p={[0, 0.27, 0]} a={[0.14, 0.56, 0.58]} cor={f} b={0.9} /><Cb p={[0.2, 0.18, 0.285]} a={[0.18, 0.14, 0.01]} cor="#F4F4F2" b={0.7} /></group>;
/** Loja (base em 0, ~1,5 × 1,5): `l` luz 0–1. */
export const Loj: React.FC<{ l: boolean }> = ({ l }) => <group><Cb p={[0, 0.66, 0]} a={[1.5, 1.32, 0.9]} cor={l ? PAPEL : "#59606E"} b={l ? 0.5 : 0.1} /><Cb p={[0, 1.4, 0]} a={[1.62, 0.16, 1.0]} cor="#8E9096" b={0.2} />{[0, 1, 2, 3, 4].map((i) => <Cb key={i} p={[-0.6 + i * 0.3, 1.08, 0.56]} a={[0.3, 0.1, 0.36]} cor={i % 2 ? "#F4F4F2" : l ? A.hex : "#8E9096"} b={l ? 0.8 : 0.15} r={[0.4, 0, 0]} />)}<Cb p={[-0.3, 0.52, 0.46]} a={[0.7, 0.62, 0.03]} cor={l ? "#F4F4F2" : "#2C3444"} b={l ? 1 : 0.06} /><Cb p={[0.42, 0.42, 0.46]} a={[0.38, 0.84, 0.03]} cor={l ? "#6E86B0" : "#2C3444"} b={l ? 0.5 : 0.06} /></group>;
/** Prédio simples (base em 0, ~1,5 × 2,1): `pt` cor da porta. */
const Pre: React.FC<{ cor: string; b?: number; pt: string; pb?: number; jan?: string }> = ({ cor, b = 0.3, pt, pb = 0.9, jan = "#2C3444" }) => <group><Cb p={[0, 1.02, 0]} a={[1.5, 2.04, 0.9]} cor={cor} b={b} /><Cb p={[0, 2.08, 0]} a={[1.6, 0.1, 1.0]} cor="#8E9096" b={0.2} />{[1, 2, 3].map((y) => [0, 1, 2].map((x) => <Cb key={`${x}${y}`} p={[-0.46 + x * 0.46, 0.44 + y * 0.43, 0.46]} a={[0.28, 0.25, 0.04]} cor={jan} b={0.12} />))}<Cb p={[0, 0.33, 0.46]} a={[0.5, 0.66, 0.05]} cor={pt} b={pb} /></group>;
/** Dígito 1 de blocos (base em 0). */
const Um: React.FC<{ k: string }> = ({ k }) => <group><Cb p={[0, 0.45, 0]} a={[0.14, 0.9, 0.1]} cor={k} b={1} /><Cb p={[-0.11, 0.8, 0]} a={[0.16, 0.12, 0.1]} cor={k} b={1} r={[0, 0, 0.6]} /><Cb p={[0, 0.05, 0]} a={[0.36, 0.1, 0.1]} cor={k} b={1} /></group>;
/** Geladeira (base em 0, 0,8 × 1,8): `a` porta aberta 0–1. */
const Gel: React.FC<{ a: number; k: string }> = ({ a, k }) => <group><Cb p={[0, 0.9, -0.05]} a={[0.86, 1.8, 0.66]} cor="#C9CDD4" b={0.35} /><Cb p={[0, 0.6, 0.29]} a={[0.74, 1.1, 0.03]} cor={a > 0.1 ? "#F4F4F2" : "#8E9096"} b={a > 0.1 ? 1 : 0.2} />{a > 0.1 ? <><Cb p={[0, 0.62, 0.34]} a={[0.7, 0.04, 0.1]} cor="#8E9096" b={0.3} /><Cb p={[-0.16, 0.82, 0.36]} a={[0.16, 0.34, 0.14]} cor={k} b={1} /><Cb p={[0.16, 0.74, 0.36]} a={[0.26, 0.18, 0.14]} cor={AL} b={0.7} /></> : null}<group position={[-0.43, 0, 0.32]} rotation={[0, -1.9 * a, 0]}><Cb p={[0.43, 0.6, 0]} a={[0.86, 1.14, 0.08]} cor="#F4F4F2" b={0.5} /></group><Cb p={[0, 1.5, 0.31]} a={[0.86, 0.54, 0.08]} cor="#F4F4F2" b={0.5} /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iE = ini(tl, "entregas") - 0.05, iB = ini(tl, "abre") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iP = c.a_portaria - 1.1, iR = c.a_armario - 1.4, iG = c.a_geladeira - 3.8, iS = c.a_sobe - 1.1, iC = c.a_carrinho - 2.1, iH = c.a_coberto - 1.8, iL = c.a_linha - 1.6, iZ = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const mx = (v: number) => Math.max(0.001, v);
  const ac = (k: number) => t > k - 0.3;
  const kk = (k: number) => (ac(k) ? A.hex : "#C9CDD4");
  const RT: V3 = [0, -0.24, 0];
  const via = prog(t, iA + 0.4, 2.2, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iE ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.85, 0, -0.2]} scale={1.2}><Loj l={!ac(c.h_loja + 0.3)} /></group><group position={[1.1, 0, 0.3]} scale={mx(pula(c.h_caixa))}><Cxa s={1.5} f={A.hex} /></group></group> : null}
        {t > iE && t < iB ? <group position={[0, 0.08, 0]} rotation={RT}>{([[-0.62, 0, 0.1, 1.25], [0.42, 0, 0.1, 1.45], [-0.5, 0.67, 0.1, 1.0], [0.4, 0.78, 0.1, 1.05], [-0.05, 1.3, 0.1, 0.8]] as const).map(([x, y, z, e], i) => <group key={i} position={[x, y + 0.5 * (1 - pula(c.t_remedio + i * 0.55)), z]} rotation={[0, (i % 2 ? 1 : -1) * 0.14, 0]} scale={mx(pula(c.t_remedio + i * 0.55))}><Cxa s={e} f={ac(c.t_entregas) ? A.hex : "#F4F4F2"} /></group>)}</group> : null}
        {t > iB && t < iV ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0.55, 0, -0.3]}><Pre cor="#8E9096" b={0.2} pt={ac(c.p_abre) ? AL : "#59606E"} /></group><Boneco pos={[-0.75, 0, 0.55]} rot={1.0} escala={0.95} surge={1} acende={0.4} mat="grafite" pose={ac(c.p_abre) ? "bracos" : "pe"} /><group position={[-0.08, 0, 0.85]}><Cxa s={0.8} f={ac(c.p_abre) ? AL : "#F4F4F2"} /></group><group position={[-1.35, 1.25, -0.5]} scale={mx(pula(c.p_onze))}><Cb p={[0.12, 0.4, -0.08]} a={[1.15, 1.1, 0.08]} cor="#2C3444" b={0.1} />{[-0.12, 0.38].map((x) => <group key={x} position={[x, 0, 0.02]} scale={0.88}><Um k="#F4F4F2" /></group>)}</group></group> : null}
        {t > iV && t < iA ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[-0.5, 0.95, -0.9]} a={[2.4, 1.9, 0.1]} cor="#8E9096" b={0.18} /><Cb p={[-0.9, 0.3, -0.35]} a={[1.3, 0.34, 0.6]} cor="#6E86B0" b={0.3} /><Cb p={[-0.9, 0.62, -0.62]} a={[1.3, 0.5, 0.16]} cor="#6E86B0" b={0.3} /><Cb p={[-0.9, 1.35, -0.83]} a={[0.7, 0.5, 0.04]} cor="#F4F4F2" b={0.5} />{[0, 1, 2, 3, 4].map((i) => <Cb key={i} p={[0.95 + i * 0.22, 0.42, -0.5]} a={[0.05, 0.84, 0.05]} cor={kk(c.v_varanda)} b={0.8} />)}<Cb p={[1.39, 0.86, -0.5]} a={[1.0, 0.08, 0.1]} cor={kk(c.v_varanda)} b={0.8} /><group position={[0.35, 0.02 * Math.abs(Math.sin(t * 6)) * (ac(c.v_caixa) ? 1 : 0), 0.7]} scale={mx(pula(c.v_caixa - 0.7))}><Cxa s={1.35} f={AL} b={0.6} /></group></group> : null}
        {t > iA && t < iP ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-1.3, 0, -0.45]} scale={0.7}><Pre cor={PAPEL} b={0.4} pt={A.hex} /></group><group position={[1.25, 0, -0.35]} scale={0.8}><Gel a={0} k={A.hex} /></group>{Array.from({ length: 9 }, (_, i) => <Cb key={i} p={[-1.6 + i * 0.4, 0.04, 0.55]} a={[0.24, 0.04, 0.08]} cor={via * 9 > i ? A.hex : "#8E9096"} b={via * 9 > i ? 1 : 0.2} />)}<group position={[-1.6 + 3.0 * via, 0.06 + 0.05 * Math.abs(Math.sin(t * 8)) * (via < 1 ? 1 : 0), 0.55]}><Cxa s={0.95} f={A.hex} b={0.6} /></group></group> : null}
        {t > iP && t < iR ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.95, -0.9]} a={[3.2, 1.9, 0.1]} cor="#59606E" b={0.12} /><Boneco pos={[-0.35, 0, -0.35]} rot={0} escala={1.25} surge={1} gravata acende={ac(c.a_portaria) ? 0.95 : 0.3} mat={ac(c.a_portaria) ? "aceso" : "argila"} pose="pe" /><Cb p={[0, 0.42, 0.3]} a={[2.4, 0.84, 0.5]} cor={PAPEL} b={0.35} /><Cb p={[0, 0.88, 0.3]} a={[2.54, 0.08, 0.62]} cor="#8E9096" b={0.3} /><group position={[0.72, 0.92, 0.3]} scale={mx(pula(c.a_portaria + 0.4))}><Cxa s={0.86} f={A.hex} b={0.6} /></group></group> : null}
        {t > iR && t < iG ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.98, -0.2]} a={[2.5, 1.92, 0.6]} cor="#59606E" b={0.12} />{[0, 1, 2].map((y) => [0, 1, 2, 3].map((x) => { const e = ac(c.a_armario) && x === 1 && y === 1; return e ? <group key={`${x}${y}`}><Cb p={[-0.3, 0.98, 0.09]} a={[0.52, 0.52, 0.04]} cor="#2C3444" b={0.08} /><group position={[-0.3, 0.76, 0.2]}><Cxa s={0.62} f={A.hex} b={0.7} /></group><group position={[-0.56, 0.98, 0.12]} rotation={[0, -1.9 * pula(c.a_armario + 0.1), 0]}><Cb p={[0.27, 0, 0]} a={[0.54, 0.54, 0.05]} cor={A.hex} b={0.9} /></group></group> : <Cb key={`${x}${y}`} p={[-0.9 + x * 0.6, 0.38 + y * 0.6, 0.12]} a={[0.54, 0.54, 0.06]} cor={PAPEL} b={0.35} />; }))}</group> : null}
        {t > iG && t < iS ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0.55, 0, -0.2]} scale={1.1}><Gel a={prog(t, c.a_geladeira - 0.7, 0.7, ease.inOut)} k={A.hex} /></group><group position={[-0.95, 0, 0.35]} scale={mx(pula(iG + 0.6))}><Cb p={[0, 0.42, 0]} a={[0.8, 0.84, 0.5]} cor="#C9CDD4" b={0.4} />{!ac(c.a_geladeira) ? <><Cb p={[-0.18, 0.96, 0]} a={[0.2, 0.42, 0.2]} cor="#F4F4F2" b={0.9} /><Cb p={[0.18, 0.9, 0]} a={[0.3, 0.24, 0.22]} cor={AL} b={0.7} /></> : null}</group></group> : null}
        {t > iS && t < iC ? <group position={[0, 0.08, 0]} rotation={RT}>{[0.02, 1.12].map((y) => <Cb key={y} p={[0, y, -0.1]} a={[3.3, 0.08, 1.2]} cor="#8E9096" b={0.25} />)}<Cb p={[0, 1.08, -0.72]} a={[3.3, 2.1, 0.06]} cor="#59606E" b={0.1} /><group position={[0, 0, 0.2]}><Cb p={[0, 1.02, 0.35]} a={[0.18, 1.3, 0.1]} cor={ac(c.a_desce) ? "#6E86B0" : A.hex} b={1} />{[-1, 1].map((q) => <Cb key={q} p={[q * 0.16, (ac(c.a_desce) ? 0.5 : 1.54), 0.35]} a={[0.44, 0.15, 0.1]} cor={ac(c.a_desce) ? "#6E86B0" : A.hex} b={1} r={[0, 0, (ac(c.a_desce) ? -q : q) * -0.8]} />)}</group><Boneco pos={[-1.1, 0.06 + 1.1 * prog(t, c.a_sobe - 0.2, 0.7, ease.inOut) * (1 - prog(t, c.a_desce - 0.7, 0.5, ease.inOut)), 0.05]} rot={0.5} escala={0.72} surge={1} acende={0.4} mat="grafite" pose="pe" /><Boneco pos={[1.1, 1.16 - 1.1 * prog(t, c.a_desce - 0.4, 0.7, ease.inOut), 0.05]} rot={-0.5} escala={0.72} surge={1} acende={0.95} mat="aceso" pose="pe" /></group> : null}
        {t > iC && t < iH ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-1.6 * (1 - prog(t, c.a_carrinho - 0.8, 0.8, ease.out)), 0, 0]}><Cb p={[0, 0.3, 0]} a={[1.7, 0.1, 0.9]} cor={kk(c.a_carrinho)} b={0.95} /><Cb p={[-0.84, 0.85, 0]} a={[0.08, 1.1, 0.08]} cor={kk(c.a_carrinho)} b={0.95} /><Cb p={[-0.84, 1.4, 0]} a={[0.1, 0.1, 0.8]} cor={kk(c.a_carrinho)} b={0.95} />{[-0.6, 0.6].map((x) => <mesh key={x} position={[x, 0.13, 0.4]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.13, 0.13, 0.1, 22]} /><Mt cor="#2C3444" b={0.1} /></mesh>)}</group><group position={[0.08, 0.35, 0]}><Cxa s={1.95} f={ac(c.a_carrinho) ? A.hex : AL} b={0.5} /></group></group> : null}
        {t > iH && t < iL ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.3, 0, -0.4]}><Cb p={[0, 0.6, 0]} a={[2.0, 1.2, 0.9]} cor={PAPEL} b={0.4} /><Cb p={[0, 1.42, 0.0]} a={[1.55, 0.1, 1.2]} cor="#59606E" b={0.15} /><Cb p={[0, 1.28, 0]} a={[2.2, 0.14, 1.1]} cor="#59606E" b={0.15} /><Cb p={[-0.45, 0.62, 0.46]} a={[0.5, 0.4, 0.04]} cor="#6E86B0" b={0.4} /><Cb p={[0.4, 0.42, 0.46]} a={[0.42, 0.84, 0.04]} cor="#59606E" b={0.15} /></group><Cb p={[0.35, 1.16, 0.45]} a={[1.3, 0.08, 0.9]} cor={kk(c.a_coberto)} b={0.95} />{[-0.22, 0.92].map((x) => <Cb key={x} p={[x, 0.56, 0.84]} a={[0.07, 1.14, 0.07]} cor={kk(c.a_coberto)} b={0.9} />)}<group position={[0.35, 0.02, 0.5]} scale={mx(pula(c.a_coberto - 0.6))}><Cxa s={0.95} f={A.hex} b={0.7} /></group>{[-1.5, -1.1, 1.4, 1.75].map((x, i) => <Cb key={x} p={[x, 0.3 + 1.6 * (1 - ((t * 0.9 + i * 0.27) % 1)), 0.8 - 0.3 * (i % 2)]} a={[0.04, 0.2, 0.04]} cor="#6E86B0" b={0.7} />)}</group> : null}
        {t > iL && t < iZ ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.98, 0]} a={[2.3, 1.92, 0.1]} cor="#F4F4F2" b={0.7} /><Cb p={[-0.5, 1.45, 0.07]} a={[1.0, 0.66, 0.04]} cor="#6E86B0" b={0.4} /><Cb p={[0.62, 1.6, 0.07]} a={[0.8, 0.12, 0.03]} cor="#8E9096" b={0.3} /><Cb p={[0.52, 1.34, 0.07]} a={[0.6, 0.12, 0.03]} cor="#8E9096" b={0.3} /><Cb p={[-1.0 + 1.0 * prog(t, c.a_linha - 0.5, 0.6, ease.out), 0.74, 0.08]} a={[mx(2.0 * prog(t, c.a_linha - 0.5, 0.6, ease.out)), 0.3, 0.05]} cor={A.hex} b={1} /><Cb p={[-0.2, 0.36, 0.07]} a={[1.6, 0.12, 0.03]} cor="#8E9096" b={0.3} /></group> : null}
        {t > iZ ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-1.35, 0, -0.55]} scale={0.7}><Loj l={false} /></group><group position={[0.55, 0, -0.1]}><Cb p={[0, 0.72, -0.55]} a={[2.1, 1.44, 0.08]} cor={PAPEL} b={0.4} />{[-1.02, 1.02].map((x) => <Cb key={x} p={[x, 0.72, 0]} a={[0.08, 1.44, 1.1]} cor={PAPEL} b={0.4} />)}{[-1, 1].map((q) => <Cb key={q} p={[q * 0.56, 1.72, 0]} a={[1.32, 0.1, 1.24]} cor={ac(c.d_receba) ? A.hex : "#8E9096"} b={ac(c.d_receba) ? 0.8 : 0.2} r={[0, 0, -q * 0.52]} />)}<group position={[0.35 - 2.0 * (1 - prog(t, c.d_receba - 1.1, 1.0, ease.out)), 0.02, 0.25]}><Cxa s={1.1} f={A.hex} b={0.7} /></group><Boneco pos={[-0.5, 0, -0.1]} rot={0.4} escala={0.82} surge={pula(c.d_receba - 0.5)} acende={0.95} mat="aceso" pose="bracos" /></group></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iL ? 0.5 : 0} />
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
    { id: "h1", pos: T, texto: "TUDO NUMA CAIXA", tom: "acento", p: ate(c.h_caixa - 0.1, c.t_remedio - 0.5) },
    { id: "t1", pos: T, texto: "5 POR SEMANA", tom: "acento", p: ate(c.t_entregas - 0.2, c.p_fora - 0.9) },
    { id: "p1", pos: T, texto: "NINGUÉM EM CASA", tom: "alerta", p: ate(c.p_abre - 0.1, c.v_varanda - 1.9) },
    { id: "v1", pos: T, texto: "SEM LUGAR", tom: "alerta", p: ate(c.v_caixa - 0.1, c.a_siga - 0.8) },
    { id: "d0", pos: T, texto: "DA RUA À COZINHA", tom: "acento", p: ate(c.a_siga + 0.5, c.a_portaria - 1.3) },
    { id: "d1", pos: T, texto: "PORTARIA", tom: "acento", p: ate(c.a_portaria - 0.1, c.a_armario - 1.6) },
    { id: "d2", pos: T, texto: "QUANTOS DIAS?", tom: "acento", p: ate(c.a_dias - 0.1, c.a_geladeira - 4.0) },
    { id: "d3", pos: T, texto: "ALGUÉM GUARDA?", tom: "acento", p: ate(c.a_geladeira - 0.4, c.a_sobe - 1.3) },
    { id: "d4", pos: T, texto: "ELE SOBE", tom: "acento", p: ate(c.a_sobe - 0.1, c.a_desce - 0.6) },
    { id: "d5", pos: T, texto: "VOCÊ DESCE", tom: "acento", p: ate(c.a_desce - 0.2, c.a_carrinho - 2.2) },
    { id: "d6", pos: T, texto: "O PRÉDIO EMPRESTA?", tom: "acento", p: ate(c.a_carrinho - 0.3, c.a_coberto - 2.0) },
    { id: "d7", pos: T, texto: "LONGE DA CHUVA", tom: "acento", p: ate(c.a_coberto - 0.1, c.a_linha - 1.8) },
    { id: "d8", pos: T, texto: "ESCREVA ISSO", tom: "acento", p: ate(c.a_linha - 0.3, c.d_loja - 0.9) },
    { id: "z1", pos: T, texto: "CHEGOU BEM", tom: "acento", p: ate(c.d_receba - 0.1, c.cta_quer + 0.1) },
  ];
};
