import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0402-12 — "E se a visita fosse às sete da manhã?" (grade 02/04/2027 · 12h · E SE…? · Maquete 3D).
 * Família e relógio das sete → fila no banheiro → o mesmo banheiro no sábado → casa parada × casa correndo → teatro de três minutos → banho → dentes sem espelho nem tomada → cozinha para dois → geladeira na cadeira → pia no corredor → segundo banheiro → sábado × segunda.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>E se fosse <G>às sete?</G></> },
  { de: ini(tl, "fila") + 0.1, atm: "tensao", chip: "7:05", titulo: <>Um banheiro <G>para quatro</G></> },
  { de: ini(tl, "sabado") + 0.1, atm: "explicacao", chip: "NO SÁBADO", titulo: <>Era <G>lindo</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A DIFERENÇA", titulo: <>Parada <G>ou correndo?</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "NA VISITA", titulo: <>Teatro de <G>3 minutos</G></> },
  { de: c.a_banho - 1.0, atm: "explicacao", chip: "CENA 1", titulo: <>Um no banho, <G>e o outro?</G></> },
  { de: c.a_cafe - 1.5, atm: "explicacao", chip: "CENA 2", titulo: <>Dois <G>na cozinha</G></> },
  { de: c.a_geladeira - 0.8, atm: "tensao", chip: "CENA 3", titulo: <>A geladeira <G>abre?</G></> },
  { de: c.a_pia - 1.5, atm: "solucao", chip: "SAÍDA 1", titulo: <>Uma pia <G>no corredor</G></> },
  { de: c.a_saber - 2.6, atm: "solucao", chip: "SAÍDA 2", titulo: <>Mais <G>um banheiro</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>Sábado <G>e segunda</G></> },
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
  { t: c.h_sete, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_atrasada, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_banheiro, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_anda, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_lindo, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_fila, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_parada, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_correndo, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_teatro, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_banho, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_dentes, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_tomada, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cafe, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_geladeira, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_travou, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_pia, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_saber, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_encanta, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_funcionar, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Relógio grande marcando sete horas (centro em 0, raio ~0,55): `k` cor do aro. */
export const Rlg: React.FC<{ k: string }> = ({ k }) => <group><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.58, 0.58, 0.1, 48]} /><Mt cor={k} b={0.85} /></mesh><mesh position={[0, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.48, 0.48, 0.06, 48]} /><Mt cor="#F4F4F2" b={0.6} /></mesh><Cb p={[0, 0.17, 0.1]} a={[0.06, 0.36, 0.03]} cor="#2C3444" b={0.1} /><Cb p={[-0.07, -0.12, 0.1]} a={[0.07, 0.26, 0.03]} cor="#2C3444" b={0.1} r={[0, 0, -0.52]} />{Array.from({ length: 12 }, (_, i) => <Cb key={i} p={[0.4 * Math.sin((i * Math.PI) / 6), 0.4 * Math.cos((i * Math.PI) / 6), 0.09]} a={[0.04, 0.04, 0.02]} cor="#59606E" b={0.2} />)}</group>;
/** Pia com espelho (base em 0, ~0,6 × 1,5): `k` cor do espelho. */
const Pia: React.FC<{ k: string; b?: number }> = ({ k, b = 0.6 }) => <group><Cb p={[0, 0.28, 0]} a={[0.16, 0.56, 0.16]} cor={PAPEL} b={0.4} /><Cb p={[0, 0.6, 0.05]} a={[0.6, 0.14, 0.42]} cor="#F4F4F2" b={0.6} /><Cb p={[0, 0.74, -0.08]} a={[0.05, 0.18, 0.05]} cor="#8E9096" b={0.3} /><Cb p={[0, 1.18, -0.18]} a={[0.56, 0.6, 0.05]} cor={k} b={b} /></group>;
/** Banheiro aberto (largura 1,7 × altura 1,7): `on` chuveiro ligado, `e` cor do espelho, `p` cor da porta e `a` abertura 0–1. */
const Bnr: React.FC<{ on?: boolean; e?: string; p?: string; a?: number; t?: number }> = ({ on, e = "#6E86B0", p, a = 0, t = 0 }) => <group><Cb p={[0, 0.85, -0.6]} a={[1.8, 1.7, 0.1]} cor={PAPEL} b={0.4} /><Cb p={[-0.9, 0.85, 0]} a={[0.1, 1.7, 1.3]} cor={PAPEL} b={0.3} /><Cb p={[-0.5, 1.4, -0.4]} a={[0.05, 0.05, 0.34]} cor="#8E9096" b={0.3} /><Cb p={[-0.5, 1.36, -0.2]} a={[0.3, 0.05, 0.3]} cor="#8E9096" b={0.3} />{on ? [0, 1, 2, 3, 4, 5].map((i) => <Cb key={i} p={[-0.6 + (i % 3) * 0.1, 1.24 - (((t * 1.6 + i * 0.17) % 1) * 1.1), -0.2 + (i > 2 ? 0.08 : -0.08)]} a={[0.025, 0.16, 0.025]} cor="#6E86B0" b={0.9} />) : null}<group position={[0.36, 0, -0.32]}><Pia k={e} /></group>{p ? <group position={[-0.9, 0, 0.66]} rotation={[0, -1.5 * a, 0]}><Cb p={[0.9, 0.82, 0]} a={[1.8, 1.64, 0.07]} cor={p} b={0.7} /><Cb p={[1.6, 0.8, 0.07]} a={[0.07, 0.16, 0.08]} cor="#2C3444" b={0.1} /></group> : null}</group>;
/** Geladeira (base em 0, 0,75 × 1,6): `a` abertura da porta 0–1. */
const Gel: React.FC<{ a: number; k: string }> = ({ a, k }) => <group><Cb p={[0, 0.8, -0.3]} a={[0.76, 1.6, 0.5]} cor="#8E9096" b={0.25} /><Cb p={[0, 0.8, -0.04]} a={[0.64, 1.46, 0.03]} cor="#F4F4F2" b={0.9} /><group position={[-0.38, 0, -0.02]} rotation={[0, -1.35 * a, 0]}><Cb p={[0.38, 0.8, 0.03]} a={[0.76, 1.6, 0.08]} cor={k} b={0.8} /><Cb p={[0.66, 0.95, 0.1]} a={[0.05, 0.4, 0.06]} cor="#2C3444" b={0.1} /></group></group>;
/** Mesa e cadeira (base em 0). */
const Msa: React.FC<{ k?: string }> = ({ k = PAPEL }) => <group><Cb p={[0, 0.58, 0]} a={[1.0, 0.08, 0.8]} cor={k} b={0.5} />{[[-0.42, -0.32], [0.42, -0.32], [-0.42, 0.32], [0.42, 0.32]].map(([x, z]) => <Cb key={`${x}${z}`} p={[x, 0.28, z]} a={[0.07, 0.56, 0.07]} cor="#59606E" b={0.2} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iF = ini(tl, "fila") - 0.05, iS = ini(tl, "sabado") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iB = c.a_banho - 1.0, iD = c.a_dentes - 0.9, iC = c.a_cafe - 1.5, iG = c.a_geladeira - 0.8, iP = c.a_pia - 1.5, iQ = c.a_saber - 2.6, iZ = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const ac = (k: number) => t > k - 0.3;
  const kk = (k: number) => (ac(k) ? A.hex : "#C9CDD4");
  const al = (k: number) => (ac(k) ? AL : "#C9CDD4");
  const RT: V3 = [0, -0.24, 0];
  const pulo = (i: number, v = 7) => 0.07 * Math.abs(Math.sin(t * v + i * 1.1));
  const bat = 0.05 * Math.max(0, Math.sin(t * 16));
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iF ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.95, -0.7]} a={[3.4, 1.9, 0.1]} cor={PAPEL} b={0.35} /><group position={[0, 1.24, -0.58]} scale={0.98}><Rlg k={ac(c.h_atrasada) ? AL : kk(c.h_sete)} /></group>{[-1.25, -0.45, 0.4, 1.2].map((x, i) => <Boneco key={x} pos={[x + 0.12 * Math.sin(t * (ac(c.h_atrasada) ? 5 : 2) + i), pulo(i, ac(c.h_atrasada) ? 9 : 4), 0.4]} rot={i % 2 ? -0.5 : 0.5} escala={[0.84, 0.78, 0.6, 0.5][i]} surge={pula(c.h_sete + 0.5 + i * 0.25)} acende={0.4} mat="argila" pose={i % 2 ? "bracos" : "pe"} />)}</group> : null}
        {t > iF && t < iS ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.95, 0, -0.1]}><Bnr p={ac(c.t_anda) ? AL : "#8E9096"} /></group>{[0.42, 1.02, 1.6].map((x, i) => <Boneco key={x} pos={[x - (i ? 0 : bat), pulo(i, 6), 0.7]} rot={-1.1} escala={[0.88, 0.7, 0.54][i]} surge={pula(c.t_banheiro - 0.5 + i * 0.3)} acende={0.4} mat="argila" pose={i ? "pe" : "aponta"} />)}</group> : null}
        {t > iS && t < iV ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[ac(c.p_fila) ? -0.95 : -0.1, 0, -0.1]} scale={ac(c.p_fila) ? 1 : 1.08}><Bnr e={ac(c.p_fila) ? "#6E86B0" : kk(c.p_lindo)} p={ac(c.p_fila) ? AL : "#C9CDD4"} a={ac(c.p_fila) ? 0 : 1} /></group>{ac(c.p_fila) ? [0.42, 1.02, 1.6].map((x, i) => <Boneco key={x} pos={[x, pulo(i, 7), 0.7]} rot={-1.1} escala={[0.88, 0.7, 0.54][i]} surge={pula(c.p_fila + i * 0.12)} acende={0.4} mat="argila" pose={i ? "pe" : "aponta"} />) : null}</group> : null}
        {t > iV && t < iA ? <group position={[0, 0.08, 0]} rotation={RT}>{[0, 1].map((i) => <group key={i} position={[-1.02 + i * 2.04, 0, 0]}><Cb p={[0, 0.7, -0.65]} a={[1.8, 1.4, 0.1]} cor={i ? al(c.v_correndo) : kk(c.v_parada)} b={0.75} /><group position={[0.35, 0, -0.3]} scale={0.8}><Msa /></group>{i ? [0, 1, 2].map((j) => <Boneco key={j} pos={[(ac(c.v_correndo) ? 0.55 * Math.sin(t * 4.2 + j * 2.1) : -0.5 + j * 0.5), ac(c.v_correndo) ? pulo(j, 10) : 0, 0.4 + 0.2 * j]} rot={Math.cos(t * 4.2 + j * 2.1) > 0 ? 1.2 : -1.2} escala={0.6} surge={1} acende={0.4} mat="argila" pose="bracos" />) : <Boneco pos={[-0.4, 0, 0.35]} rot={0.3} escala={0.66} surge={1} acende={0.4} mat="argila" pose="pe" />}</group>)}</group> : null}
        {t > iA && t < iB ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[-0.6, 0.5, -0.3]} a={[0.12, 1.0, 0.12]} cor="#59606E" b={0.2} /><group position={[-0.6, 1.4, -0.2]} scale={1.2 + 0.08 * prog(t, c.a_teatro + 1.4, 0.3)}><Rlg k={kk(c.a_teatro)} /></group><Boneco pos={[1.0, 0, 0.5]} rot={-0.6} escala={1.06} surge={1} gravata acende={ac(c.a_teatro) ? 1 : 0.4} mat={ac(c.a_teatro) ? "aceso" : "argila"} pose="aponta" /></group> : null}
        {t > iB && t < iD ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.2, 0, 0]} scale={1.1}><Bnr on={ac(c.a_banho)} t={t} /></group><Boneco pos={[-0.78, 0, 0.1]} rot={0.2} escala={0.82} surge={pula(c.a_banho)} acende={0.6} mat="argila" pose="bracos" /><Boneco pos={[1.35, pulo(1, 6), 0.7]} rot={-1.0} escala={0.72} surge={1} acende={0.4} mat="argila" pose="pe" /></group> : null}
        {t > iD && t < iC ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.85, -0.6]} a={[3.2, 1.7, 0.1]} cor={PAPEL} b={0.35} /><Cb p={[-0.7, 1.05, -0.5]} a={[0.7, 0.84, 0.05]} cor={ac(c.a_tomada - 0.9) ? AL : "#59606E"} b={0.6} /><Cb p={[-0.7, 1.05, -0.47]} a={[0.58, 0.72, 0.05]} cor="#2C3444" b={0.05} /><Cb p={[0.35, 0.86, -0.5]} a={[0.34, 0.26, 0.06]} cor={al(c.a_tomada)} b={0.8} />{[-0.07, 0.07].map((x) => <Cb key={x} p={[0.35 + x, 0.86, -0.45]} a={[0.05, 0.05, 0.03]} cor="#2C3444" b={0.05} />)}<Boneco pos={[-0.62, pulo(0, 5), 0.45]} rot={0.5} escala={0.98} surge={1} acende={0.5} mat="argila" pose="aponta" /><Cb p={[-0.1, 1.12, 0.72]} a={[0.34, 0.05, 0.05]} cor={kk(c.a_dentes)} b={1} /><Cb p={[0.05, 1.17, 0.72]} a={[0.1, 0.07, 0.05]} cor="#F4F4F2" b={1} /></group> : null}
        {t > iC && t < iG ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.4, -0.7]} a={[3.0, 0.8, 0.5]} cor="#8E9096" b={0.3} /><Cb p={[0, 0.83, -0.7]} a={[3.1, 0.07, 0.56]} cor={PAPEL} b={0.5} /><group position={[0.5, 0.87, -0.65]}><Cb p={[0, 0.2, 0]} a={[0.26, 0.4, 0.26]} cor={kk(c.a_cafe)} b={0.85} /><Cb p={[0.19, 0.22, 0]} a={[0.1, 0.24, 0.06]} cor={kk(c.a_cafe)} b={0.85} /></group><group position={[0.1, 0, 0.75]}><Msa k={ac(c.a_cafe + 1.0) ? AL : PAPEL} /></group><Boneco pos={[0.45, 0, -0.12]} rot={Math.PI} escala={0.86} surge={1} acende={0.4} mat="argila" pose="pe" /><Boneco pos={[-1.5 + 1.15 * prog(t, c.a_cafe + 0.2, 1.0, ease.out), 0, -0.05]} rot={1.3} escala={0.86} surge={1} acende={0.5} mat="argila" pose="pe" /></group> : null}
        {t > iG && t < iP ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.85, 0, -0.2]} scale={1.08}><Gel a={0.72 * prog(t, c.a_geladeira - 0.2, 0.7, ease.inOut)} k={ac(c.a_travou) ? AL : kk(c.a_geladeira)} /></group><group position={[0.95, 0, 0.35]}><Msa /></group><Cb p={[0.12, 0.3, 0.5]} a={[0.44, 0.08, 0.44]} cor="#8E9096" b={0.3} /><Cb p={[-0.08, 0.6, 0.5]} a={[0.07, 0.6, 0.44]} cor="#8E9096" b={0.3} /><Boneco pos={[0.16, 0.16, 0.5]} rot={1.2} escala={0.78} surge={1} acende={0.5} mat="argila" pose="bracos" /></group> : null}
        {t > iP && t < iQ ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.85, -0.6]} a={[3.2, 1.7, 0.1]} cor={PAPEL} b={0.35} /><Cb p={[-1.0, 0.72, -0.52]} a={[0.86, 1.44, 0.08]} cor="#8E9096" b={0.35} /><Cb p={[-0.7, 0.7, -0.45]} a={[0.07, 0.14, 0.07]} cor="#2C3444" b={0.1} /><group position={[0.35, 0, -0.32]} scale={1.1 * Math.max(0.001, pula(c.a_pia))}><Pia k={kk(c.a_pia)} b={0.9} /></group><Boneco pos={[1.15, 0, 0.35]} rot={-0.8} escala={0.94} surge={1} acende={ac(c.a_pia) ? 0.9 : 0.4} mat="argila" pose="bracos" /></group> : null}
        {t > iQ && t < iZ ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-1.02, 0, -0.2]} scale={0.98}><Bnr /></group><group position={[0.98, 0, -0.2]} scale={0.98 * Math.max(0.001, pula(c.a_saber - 1.0))}><Bnr e={A.hex} /></group><Boneco pos={[0, 0, 0.85]} rot={0} escala={0.94} surge={1} gravata acende={ac(c.a_saber) ? 1 : 0.4} mat={ac(c.a_saber) ? "aceso" : "argila"} pose="bracos" /></group> : null}
        {t > iZ ? <group position={[0, 0.08, 0]} rotation={RT}>{[0, 1].map((i) => { const k = i ? c.d_funcionar : c.d_encanta; return <group key={i} position={[-1.02 + i * 2.04, 0, 0]}><Cb p={[0, 0.8, -0.65]} a={[1.8, 1.6, 0.1]} cor={kk(k)} b={0.8} />{i ? <><group position={[0, 1.02, -0.52]} scale={0.72}><Rlg k={ac(k) ? "#F4F4F2" : "#8E9096"} /></group>{[-0.55, 0, 0.5].map((x, j) => <Boneco key={x} pos={[x, 0, 0.35]} rot={0.2 - j * 0.2} escala={[0.78, 0.66, 0.5][j]} surge={pula(k - 0.4 + j * 0.15)} acende={0.6} mat="argila" pose="pe" />)}</> : <><mesh position={[0.1, 1.08, -0.52]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.32, 0.32, 0.08, 36]} /><Mt cor="#F4F4F2" b={1} /></mesh><Boneco pos={[-0.1, 0, 0.35]} rot={0.2} escala={0.78} surge={1} acende={0.6} mat="argila" pose="bracos" /></>}</group>; })}</group> : null}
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
    { id: "h1", pos: T, texto: "TODO MUNDO ATRASADO", tom: "alerta", p: ate(c.h_atrasada - 0.1, c.t_banheiro - 1.6) },
    { id: "t1", pos: T, texto: "ANDA LOGO!", tom: "alerta", p: ate(c.t_anda - 0.1, c.p_lindo - 2.2) },
    { id: "p1", pos: T, texto: "SÁBADO À TARDE", tom: "acento", p: ate(c.p_lindo - 1.3, c.p_fila - 0.8) },
    { id: "p2", pos: T, texto: "SEGUNDA, 7H: FILA", tom: "alerta", p: ate(c.p_fila - 0.2, c.v_parada - 1.8) },
    { id: "v0", pos: T, texto: "ELE VISITA PARADA", tom: "acento", p: ate(c.v_parada - 0.1, c.v_correndo - 0.9) },
    { id: "v1", pos: T, texto: "ELE MORA CORRENDO", tom: "alerta", p: ate(c.v_correndo - 0.4, c.a_teatro - 1.3) },
    { id: "d1", pos: T, texto: "SETE HORAS, VALENDO", tom: "acento", p: ate(c.a_teatro + 1.4, c.a_banho - 1.2) },
    { id: "d3", pos: T, texto: "ESPELHO? TOMADA?", tom: "alerta", p: ate(c.a_tomada - 0.6, c.a_cafe - 1.7) },
    { id: "d4", pos: T, texto: "O OUTRO PASSA?", tom: "alerta", p: ate(c.a_cafe + 0.7, c.a_geladeira - 1.0) },
    { id: "d5", pos: T, texto: "TRAVOU? CONVERSEM", tom: "alerta", p: ate(c.a_travou - 0.1, c.a_pia - 1.7) },
    { id: "d6", pos: T, texto: "ÀS VEZES, RESOLVE", tom: "acento", p: ate(c.a_pia + 0.3, c.a_saber - 2.8) },
    { id: "d7", pos: T, texto: "MELHOR SABER HOJE", tom: "acento", p: ate(c.a_saber - 0.5, c.d_encanta - 1.3) },
  ];
};
