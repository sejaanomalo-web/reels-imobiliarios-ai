import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0407-12 — "E se tivesse um andaime na sua janela?" (grade 07/04/2027 · 12h · E SE…? · Maquete 3D).
 * Prédio e andaime subindo → pintor na altura do quarto → janela fechada e varanda vazia → prédio bonito e calendário → síndico → começo, fim e chuva → qual lado → parcelas → seis anos → data no anúncio → cara nova → reforma × susto.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Um <G>andaime</G></> },
  { de: ini(tl, "pintor") + 0.1, atm: "tensao", chip: "SETE DA MANHÃ", titulo: <>Bom <G>dia!</G></> },
  { de: ini(tl, "poeira") + 0.1, atm: "tensao", chip: "TODO DIA", titulo: <>Tudo <G>fechado</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "NINGUÉM AVISOU", titulo: <>Lindo, <G>mas quando?</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "ANTES DA PROPOSTA", titulo: <>Pergunte <G>ao síndico</G></> },
  { de: c.a_comeca - 0.7, atm: "explicacao", chip: "O PRAZO", titulo: <>Começo <G>e fim</G></> },
  { de: c.a_frente - 1.0, atm: "explicacao", chip: "O LADO", titulo: <>Vai passar <G>aqui?</G></> },
  { de: c.a_paga - 1.8, atm: "dilema", chip: "AS PARCELAS", titulo: <>Quem <G>paga?</G></> },
  { de: c.a_pintura - 1.6, atm: "explicacao", chip: "A ÚLTIMA PINTURA", titulo: <>Faz <G>quanto tempo?</G></> },
  { de: c.a_data - 0.8, atm: "solucao", chip: "NO ANÚNCIO", titulo: <>Escreva <G>a data</G></> },
  { de: c.a_nova - 1.7, atm: "solucao", chip: "O LADO BOM", titulo: <>Cara <G>nova</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A DIFERENÇA", titulo: <>Avisar <G>antes</G></> },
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
  { t: c.h_andaime, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_janela, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_pintor, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_pijama, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_cortina, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_varanda, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_lindo, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_obra, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sindico, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_fachada, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_comeca, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_chuva, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_frente, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_paga, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_pintura, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_seis, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_data, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_nova, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_reforma, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_susto, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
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
/** Prédio (base em 0, ~1,4 × 2,1): `pt` porta, `j` índice da janela acesa (0–8), `jk` cor dela. */
export const Pre: React.FC<{ cor: string; b?: number; pt: string; j?: number; jk?: string }> = ({ cor, b = 0.35, pt, j = -1, jk = "#2C3444" }) => <group><Cb p={[0, 1.02, 0]} a={[1.4, 2.04, 0.8]} cor={cor} b={b} /><Cb p={[0, 2.08, 0]} a={[1.5, 0.1, 0.9]} cor="#8E9096" b={0.2} />{[1, 2, 3].map((y) => [0, 1, 2].map((x) => { const u = (y - 1) * 3 + x === j; return <Cb key={`${x}${y}`} p={[-0.43 + x * 0.43, 0.44 + y * 0.43, 0.41]} a={[u ? 0.32 : 0.26, u ? 0.31 : 0.25, 0.04]} cor={u ? jk : "#2C3444"} b={u ? 1 : 0.12} />; }))}<Cb p={[0, 0.33, 0.41]} a={[0.46, 0.66, 0.05]} cor={pt} b={0.9} /></group>;
/** Andaime (base em 0, 0,9 de largura): `h` altura, `k` cor. */
export const Adm: React.FC<{ h: number; k?: string }> = ({ h, k = "#C9CDD4" }) => <group>{[-0.42, 0.42].map((x) => [0, 0.34].map((z) => <Cb key={`${x}${z}`} p={[x, h / 2, z]} a={[0.055, h, 0.055]} cor={k} b={0.6} />))}{Array.from({ length: Math.max(1, Math.floor(h / 0.55)) }, (_, i) => <group key={i} position={[0, (i + 1) * 0.55, 0]}><Cb p={[0, 0, 0.17]} a={[0.94, 0.05, 0.4]} cor="#A98A6A" b={0.35} /><Cb p={[0, 0.2, 0.34]} a={[0.9, 0.035, 0.035]} cor={k} b={0.6} /></group>)}</group>;
/** Fachada ampliada (base em 0, 3,4 × 2,0) com janela à esquerda: `f` fechada, `v` varanda à direita. */
const Fcd: React.FC<{ f: boolean; v?: boolean }> = ({ f, v }) => <group><Cb p={[-1.55, 1.0, -0.4]} a={[0.3, 2.0, 0.14]} cor="#C9CDD4" b={0.35} /><Cb p={[0.75, 1.0, -0.4]} a={[1.9, 2.0, 0.14]} cor="#C9CDD4" b={0.35} /><Cb p={[-0.8, 0.22, -0.4]} a={[1.2, 0.44, 0.14]} cor="#C9CDD4" b={0.35} /><Cb p={[-0.8, 1.86, -0.4]} a={[1.2, 0.28, 0.14]} cor="#C9CDD4" b={0.35} /><Cb p={[-0.8, 1.08, -0.95]} a={[1.5, 1.7, 0.06]} cor="#6E86B0" b={0.4} />{f ? <group>{[0, 1, 2, 3, 4, 5].map((i) => <Cb key={i} p={[-1.3 + i * 0.2, 1.08, -0.42]} a={[0.19, 1.28, i % 2 ? 0.1 : 0.05]} cor={i % 2 ? "#8E9096" : "#59606E"} b={0.3} />)}</group> : null}{v ? <group position={[0.95, 0.42, 0]}><Cb p={[0, 0, 0]} a={[1.3, 0.09, 0.7]} cor="#8E9096" b={0.3} />{[-0.58, -0.29, 0, 0.29, 0.58].map((x) => <Cb key={x} p={[x, 0.24, 0.32]} a={[0.05, 0.42, 0.05]} cor="#8E9096" b={0.4} />)}<Cb p={[0, 0.46, 0.32]} a={[1.3, 0.06, 0.07]} cor="#8E9096" b={0.4} /><Cb p={[0, 0.72, -0.3]} a={[0.8, 1.3, 0.05]} cor="#2C3444" b={0.12} /><Cb p={[0.1, 0.22, 0]} a={[0.36, 0.06, 0.34]} cor="#A98A6A" b={0.4} /><Cb p={[0.26, 0.42, 0]} a={[0.05, 0.42, 0.34]} cor="#A98A6A" b={0.4} /></group> : null}</group>;
/** Plataforma suspensa com pintor (piso em 0). */
const Bal: React.FC<{ t: number; s: number }> = ({ t, s }) => <group>{[-0.62, 0.62].map((x) => <Cb key={x} p={[x, 1.1, 0]} a={[0.03, 2.2, 0.03]} cor="#F4F4F2" b={0.7} />)}<Cb p={[0, 0, 0]} a={[1.4, 0.08, 0.5]} cor="#A98A6A" b={0.4} /><Cb p={[0, 0.36, 0.24]} a={[1.36, 0.05, 0.05]} cor={AL} b={0.7} /><Boneco pos={[0, 0.04, 0]} rot={-0.7} escala={0.78} surge={s} acende={0.95} mat="aceso" pose="aponta" /><group position={[-0.44, 0.92 + 0.12 * Math.sin(t * 4), 0.05]}><mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.07, 0.07, 0.26, 18]} /><Mt cor="#F4F4F2" b={0.9} /></mesh></group></group>;
/** Calendário (centro em 0, ~1,9 × 1,6): `n` células acesas a partir da 3ª, `k` cor. */
const Cdr: React.FC<{ n: number; k: string }> = ({ n, k }) => <group><Cb p={[0, 0, 0]} a={[1.9, 1.62, 0.1]} cor="#F4F4F2" b={0.6} /><Cb p={[0, 0.66, 0.06]} a={[1.9, 0.3, 0.06]} cor="#6E86B0" b={0.5} />{Array.from({ length: 15 }, (_, i) => { const u = i >= 2 && i < 2 + n; return <Cb key={i} p={[-0.68 + (i % 5) * 0.34, 0.3 - Math.floor(i / 5) * 0.4, 0.07]} a={[0.26, 0.3, 0.06]} cor={u ? k : "#8E9096"} b={u ? 1 : 0.3} />; })}</group>;
/** Nuvem com chuva: `d` cor das gotas. */
const Nvm: React.FC<{ t: number }> = ({ t }) => <group>{[[-0.3, 0, 0.24], [0.02, 0.1, 0.32], [0.34, 0, 0.24]].map(([x, y, r], i) => <mesh key={i} position={[x, y, 0]}><sphereGeometry args={[r, 20, 16]} /><Mt cor="#C9CDD4" b={0.4} /></mesh>)}{[-0.36, -0.12, 0.12, 0.36].map((x, i) => <Cb key={x} p={[x, -0.34 - ((t * 1.1 + i * 0.3) % 0.7), 0]} a={[0.05, 0.18, 0.05]} cor="#6E86B0" b={0.9} />)}</group>;
/** Boleto (base em 0). */
const Blt: React.FC<{ k: string }> = ({ k }) => <group><Cb p={[0, 0.34, 0]} a={[0.44, 0.66, 0.05]} cor="#F4F4F2" b={0.7} /><Cb p={[0, 0.54, 0.035]} a={[0.34, 0.12, 0.03]} cor={k} b={0.9} /><Cb p={[-0.04, 0.32, 0.035]} a={[0.26, 0.05, 0.03]} cor="#8E9096" b={0.3} /><Cb p={[0, 0.14, 0.035]} a={[0.34, 0.12, 0.03]} cor="#2C3444" b={0.05} /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iP = ini(tl, "pintor") - 0.05, iF = ini(tl, "poeira") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iC = c.a_comeca - 0.8, iL = c.a_frente - 1.1, iG = c.a_paga - 1.9, iU = c.a_pintura - 1.7, iD = c.a_data - 0.9, iN = c.a_nova - 1.8, iZ = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const mx = (v: number) => Math.max(0.001, v);
  const ac = (k: number) => t > k - 0.3;
  const RT: V3 = [0, -0.24, 0];
  const TOM = ["#F4F4F2", "#DADDE2", "#C9CDD4", "#A6A8AE", "#8E9096", AL];
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iP ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.1, 0, -0.45]} scale={1.08}><Pre cor={PAPEL} pt="#59606E" j={8} jk={ac(c.h_janela) ? A.hex : "#2C3444"} /></group><group position={[0.36, 0, 0.12]}><Adm h={0.6 + 1.6 * prog(t, c.h_andaime - 1.4, 1.9, ease.inOut)} k={ac(c.h_andaime) ? AL : "#C9CDD4"} /></group></group> : null}
        {t > iP && t < iF ? <group position={[0, 0.08, 0]} rotation={RT}><Fcd f={false} /><Boneco pos={[-0.95, 0.26, -0.72]} rot={0.3} escala={0.82} surge={pula(c.t_pijama - 0.4)} acende={0.6} mat="argila" pose="bracos" /><group position={[0.45, 0.34 + 0.5 * (1 - prog(t, iP, 1.0, ease.out)), 0.2]}><Bal t={t} s={1} /></group></group> : null}
        {t > iF && t < iV ? <group position={[0, 0.08, 0]} rotation={RT}><Fcd f v />{Array.from({ length: 26 }, (_, i) => <mesh key={i} position={[-1.4 + ((i * 0.37 + t * 0.12) % 2.8), 0.3 + ((i * 0.53 + t * 0.2) % 1.7), 0.35 + 0.3 * Math.sin(i * 2.1)]}><sphereGeometry args={[0.028 + 0.012 * (i % 3), 10, 8]} /><Mt cor={ac(c.p_cortina) ? AL : "#C9CDD4"} b={0.7} /></mesh>)}</group> : null}
        {t > iV && t < iA ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.95, 0, -0.3]} scale={1.05}><Pre cor={ac(c.v_lindo) ? "#F4F4F2" : "#8E9096"} b={ac(c.v_lindo) ? 0.7 : 0.25} pt={A.hex} /></group><group position={[0.95, 0.95, 0.1]} rotation={[0, -0.1, 0]}><Cdr n={ac(c.v_obra) ? 13 : 0} k={AL} /></group></group> : null}
        {t > iA && t < iC ? <group position={[0, 0.08, 0]} rotation={RT}><Boneco pos={[-1.05, 0, 0.45]} rot={0.5} escala={1.12} surge={pula(c.a_sindico)} gravata acende={0.95} mat="aceso" pose="aponta" /><group position={[0.65, 0, -0.35]} scale={1.05}><Pre cor={ac(c.a_fachada) ? A.hex : PAPEL} b={ac(c.a_fachada) ? 0.6 : 0.35} pt="#59606E" /></group></group> : null}
        {t > iC && t < iL ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.45, 0.95, -0.1]} scale={1.1}><Cdr n={Math.max(1, Math.floor(prog(t, c.a_comeca - 0.2, 1.4, ease.linear) * 9))} k={A.hex} /></group><group position={[1.35, 1.55, 0.2]} scale={mx(1.05 * pula(c.a_chuva))}><Nvm t={t} /></group></group> : null}
        {t > iL && t < iG ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0, 0, -0.45]} scale={1.08}><Pre cor={PAPEL} pt="#59606E" j={5} jk={A.hex} /></group><group position={[-0.5 + 0.98 * prog(t, c.a_frente - 0.6, 0.9, ease.inOut), 0, 0.12]}><Adm h={1.7} k={ac(c.a_frente) ? AL : "#C9CDD4"} /></group></group> : null}
        {t > iG && t < iU ? <group position={[0, 0.08, 0]} rotation={RT}><Boneco pos={[-1.45, 0, 0.2]} rot={0.4} escala={1.0} surge={1} acende={0.6} mat="argila" pose="aponta" /><Boneco pos={[1.45, 0, 0.2]} rot={-0.4} escala={1.0} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" />{[0, 1, 2, 3].map((i) => <group key={i} position={[-0.72 + i * 0.48, 0, 0.1 - 0.12 * (i % 2)]} scale={mx(1.05 * pula(iG + 0.5 + i * 0.22))}><Blt k={ac(c.a_paga) ? AL : "#6E86B0"} /></group>)}</group> : null}
        {t > iU && t < iD ? <group position={[0, 0.08, 0]} rotation={RT}>{TOM.map((k, i) => <group key={i} position={[-1.6 + i * 0.64, 0, 0.35 - 0.55 * (i % 2)]} scale={mx(0.46 * pula(c.a_pintura - 0.5 + i * 0.4))}><Pre cor={k} b={i === 5 ? 0.7 : 0.5 - 0.07 * i} pt="#59606E" /></group>)}</group> : null}
        {t > iD && t < iN ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.98, -0.1]} a={[2.7, 1.92, 0.1]} cor="#F4F4F2" b={0.7} /><group position={[-0.78, 0.66, 0.02]} scale={0.56}><Pre cor="#C9CDD4" pt="#59606E" /></group><group position={[0.6, 1.2, 0.02]} scale={mx(0.62 * pula(c.a_data))}><Cdr n={8} k={A.hex} /></group>{[0, 1].map((i) => <Cb key={i} p={[0.55 - 0.14 * i, 0.46 - i * 0.2, -0.03]} a={[1.1 - 0.28 * i, 0.09, 0.04]} cor="#8E9096" b={0.3} />)}</group> : null}
        {t > iN && t < iZ ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0.1, 0, -0.35]} scale={1.12}><Pre cor={ac(c.a_nova) ? "#F4F4F2" : "#8E9096"} b={ac(c.a_nova) ? 0.8 : 0.25} pt={A.hex} j={5} jk={A.hex} /></group><Boneco pos={[-1.25, 0, 0.6]} rot={0.4} escala={0.95} surge={1} acende={0.95} mat="aceso" pose="bracos" /></group> : null}
        {t > iZ ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-1.0, 0, -0.1]} scale={mx(0.92 * pula(c.d_reforma - 0.6))}><Pre cor="#F4F4F2" b={0.6} pt={A.hex} /><group position={[0.25, 0, 0.5]}><Adm h={1.4} k={A.hex} /></group></group><group position={[1.0, 0, -0.1]} scale={mx(0.92 * pula(c.d_susto - 0.9))}><Pre cor="#8E9096" b={0.25} pt="#59606E" /><group position={[0.25, 0, 0.5]}><Adm h={1.4} k={AL} /></group></group></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iD ? 0.5 : 0} />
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
    { id: "h1", pos: T, texto: "NA SUA JANELA", tom: "alerta", p: ate(c.h_janela - 0.2, c.t_pintor - 1.0) },
    { id: "t1", pos: T, texto: "VOCÊ, DE PIJAMA", tom: "alerta", p: ate(c.t_pijama - 0.2, c.p_cortina - 1.1) },
    { id: "p1", pos: T, texto: "PÓ E BARULHO", tom: "alerta", p: ate(c.p_cortina + 0.2, c.p_varanda - 0.4) },
    { id: "p2", pos: T, texto: "VARANDA SEM USO", tom: "alerta", p: ate(c.p_varanda - 0.1, c.v_lindo - 1.0) },
    { id: "v1", pos: T, texto: "COMEÇA AGORA", tom: "alerta", p: ate(c.v_obra - 0.1, c.a_sindico - 1.6) },
    { id: "a1", pos: T, texto: "OBRA APROVADA?", tom: "acento", p: ate(c.a_fachada - 0.6, c.a_comeca - 0.9) },
    { id: "a2", pos: T, texto: "QUANTOS DIAS?", tom: "acento", p: ate(c.a_comeca - 0.1, c.a_chuva - 0.5) },
    { id: "a3", pos: T, texto: "CHUVA CONTA?", tom: "alerta", p: ate(c.a_chuva - 0.2, c.a_frente - 1.3) },
    { id: "a4", pos: T, texto: "NESTA JANELA?", tom: "alerta", p: ate(c.a_frente - 0.1, c.a_paga - 2.1) },
    { id: "a5", pos: T, texto: "DONO OU COMPRADOR", tom: "alerta", p: ate(c.a_paga - 0.1, c.a_pintura - 1.9) },
    { id: "a6", pos: T, texto: "ATÉ 6 ANOS", tom: "acento", p: ate(c.a_seis - 0.2, c.a_data - 1.1) },
    { id: "a7", pos: T, texto: "DE MAIO A JULHO", tom: "acento", p: ate(c.a_data - 0.1, c.a_nova - 2.0) },
    { id: "a8", pos: T, texto: "PRÉDIO RENOVADO", tom: "acento", p: ate(c.a_nova - 0.2, c.d_reforma - 1.4) },
    { id: "z1", pos: T, texto: "REFORMA", tom: "acento", p: ate(c.d_reforma - 0.2, c.d_susto - 0.5) },
    { id: "z2", pos: T, texto: "SUSTO", tom: "alerta", p: ate(c.d_susto - 0.3, c.cta_quer + 0.1) },
  ];
};
