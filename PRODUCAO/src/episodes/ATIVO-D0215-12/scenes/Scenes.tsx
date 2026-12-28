import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0215-12 — "E se a casa viesse com data de saída?" (grade 15/02/2027 · 12h · E SE…? · Maquete 3D).
 * Duas casas com calendário → três anos olha quem compra, vinte olha a escada → ninguém perguntou → pergunta e listas → certa e errada.
 * Hipótese autoral; casas e prazos ilustrativos.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Data de <G>saída</G></> },
  { de: ini(tl, "placas") + 0.1, atm: "explicacao", chip: "NA PORTA", titulo: <>Três ou <G>vinte anos</G></> },
  { de: ini(tl, "olhar") + 0.1, atm: "dados", chip: "O QUE VOCÊ OLHA", titulo: <>Muda <G>o olhar</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "NA VIDA REAL", titulo: <>Ninguém <G>perguntou</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "PERGUNTE CEDO", titulo: <>Por quanto <G>tempo?</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A MESMA CASA", titulo: <>Certa ou <G>errada</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.3, 1.35), fov: 40 },
  { t: c.h_casa, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.h_sair, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_primeira, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_vinte, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_compra, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_escada, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_prazo, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_ninguem, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_pergunte, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_tempo, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_pouco, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_onibus, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_muito, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_quarto, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_banheiro, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_souber, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.d_certa, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.d_errada, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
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
/** Dígito de sete segmentos em blocos (0,34 × 0,6, centro em 0). */
const SEG: Record<string, string> = { "0": "abcdef", "2": "abged", "3": "abgcd", "?": "abge" };
const Dig: React.FC<{ d: string; cor: string; b?: number }> = ({ d, cor, b = 0.5 }) => { const s = SEG[d] ?? ""; const P: [string, V3, V3][] = [["a", [0, 0.27, 0], [0.32, 0.07, 0.05]], ["b", [0.13, 0.14, 0], [0.07, 0.28, 0.05]], ["c", [0.13, -0.14, 0], [0.07, 0.28, 0.05]], ["d", [0, -0.27, 0], [0.32, 0.07, 0.05]], ["e", [-0.13, -0.14, 0], [0.07, 0.28, 0.05]], ["f", [-0.13, 0.14, 0], [0.07, 0.28, 0.05]], ["g", [0, 0, 0], [0.32, 0.07, 0.05]]]; return <group>{P.filter(([k]) => s.includes(k)).map(([k, p, a]) => <Cb key={k} p={p} a={a} cor={cor} b={b} />)}</group>; };
/** Calendário em pé (1,0 × 1,0, base em 0): `n` texto de dígitos. */
export const Cal: React.FC<{ n: string; m?: number }> = ({ n, m = 0 }) => <group><Cb p={[0, 0.55, 0]} a={[1.04, 0.98, 0.1]} cor={PAPEL} b={0.12} /><Cb p={[0, 0.95, 0.01]} a={[1.04, 0.2, 0.13]} cor={m === 1 ? A.hex : m === 2 ? DS.cor.alerta.hex : "#8E9096"} b={m > 0 ? 0.5 : 0} />{[-0.3, 0.3].map((x) => <Cb key={x} p={[x, 1.07, 0.01]} a={[0.07, 0.16, 0.07]} cor="#59606E" />)}{n.split("").map((d, i) => <group key={i} position={[(i - (n.length - 1) / 2) * 0.44, 0.46, 0.08]}><Dig d={d} cor="#1B2433" b={0} /></group>)}</group>;
/** Sobrado (1,5 de largura, base em 0): `luz` 0 neutro, 1 verde, 2 vermelho; `esc` 0–2 cor da escada; `ex` quarto a mais; `wc` banheiro embaixo. */
export const Sobr: React.FC<{ luz?: number; esc?: number; ex?: number; wc?: number }> = ({ luz = 0, esc = 0, ex = 0, wc = 0 }) => { const j = luz === 1 ? A.hex : luz === 2 ? DS.cor.alerta.hex : "#3A4A60", bj = luz > 0 ? 0.5 : 0; return <group>
  <Cb p={[0, 0.42, 0]} a={[1.3, 0.84, 0.9]} cor={PAPEL} b={0.08} /><Cb p={[0, 1.24, 0]} a={[1.3, 0.76, 0.9]} cor={PAPEL} b={0.08} /><Cb p={[0, 0.85, 0]} a={[1.38, 0.06, 0.98]} cor="#8E9096" />
  {[0, 1, 2].map((i) => <Cb key={i} p={[0, 1.68 + i * 0.13, 0]} a={[1.46 - i * 0.44, 0.13, 1.02 - i * 0.2]} cor="#59606E" />)}
  {[[-0.36, 1.26], [0.2, 1.26], [-0.36, 0.48]].map(([x, y]) => <Cb key={`${x}${y}`} p={[x, y, 0.46]} a={[0.3, 0.32, 0.03]} cor={j} b={bj} />)}<Cb p={[0.06, 0.3, 0.46]} a={[0.26, 0.56, 0.03]} cor="#59606E" /><Cb p={[0.5, 1.16, 0.46]} a={[0.22, 0.54, 0.03]} cor="#59606E" />
  {[0, 1, 2, 3, 4, 5].map((i) => <Cb key={i} p={[0.62 - i * 0.02, 0.07 + i * 0.14, 1.12 - i * 0.12]} a={[0.36, 0.14, 0.13]} cor={esc === 1 ? A.hex : esc === 2 ? DS.cor.alerta.hex : "#C9CDD4"} b={esc > 0 ? 0.5 : 0.05} />)}
  {ex > 0.01 ? <group position={[-0.98, 0, 0]} scale={[1, ex, 1]}><Cb p={[0, 0.36, 0]} a={[0.62, 0.72, 0.8]} cor={A.hex} b={0.35} /><Cb p={[0, 0.76, 0]} a={[0.7, 0.08, 0.88]} cor="#59606E" /></group> : null}
  {wc > 0.01 ? <group position={[-0.36, 0.0, 0.62]} scale={Math.max(0.001, wc)}><Cb p={[0, 0.13, 0]} a={[0.2, 0.24, 0.2]} cor={A.hex} b={0.6} /><Cb p={[0, 0.27, 0.04]} a={[0.28, 0.06, 0.3]} cor={PAPEL} b={0.3} /><Cb p={[0, 0.42, -0.1]} a={[0.28, 0.28, 0.08]} cor={PAPEL} b={0.3} /></group> : null}</group>; };
/** Ônibus e ponto (~1,1 de largura). */
export const Onib: React.FC = () => <group><Cb p={[0, 0.3, 0]} a={[1.0, 0.4, 0.36]} cor={A.hex} b={0.4} />{[-0.33, -0.11, 0.11, 0.33].map((x) => <Cb key={x} p={[x, 0.37, 0.19]} a={[0.16, 0.16, 0.02]} cor="#1B2433" />)}{[-0.3, 0.3].map((x) => <Cb key={x} p={[x, 0.08, 0.14]} a={[0.16, 0.16, 0.12]} cor="#59606E" />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const q = (a: number, b: number) => t > a - 0.3 && t < b - 0.3;
  const duo = prog(t, c.t_primeira - 1.0, 0.5, ease.inOut) * (1 - prog(t, c.d_certa - 1.1, 0.5, ease.inOut)), fim = t > c.d_certa - 1.1;
  const cli = prog(t, c.v_prazo - 1.3, 0.35, ease.out) * (1 - prog(t, c.a_pouco - 0.9, 0.3)), bus = prog(t, c.a_onibus - 0.5, 0.5, ease.out) * (1 - prog(t, c.d_certa - 1.3, 0.3));
  const ex = prog(t, c.a_quarto - 0.4, 0.4, ease.out) * (1 - prog(t, c.d_certa - 1.3, 0.3)), wc = prog(t, c.a_banheiro - 0.4, 0.4, ease.out) * (1 - prog(t, c.d_certa - 1.3, 0.3));
  const na = t < c.h_sair - 0.4 ? "?" : fim ? (t < c.d_errada - 0.4 ? "3" : "20") : t < c.t_primeira - 1.0 ? "?" : "3";
  const nv = t > c.v_prazo - 1.3 && t < c.a_pouco - 0.9;
  const mA = fim ? (t < c.d_errada - 0.4 ? (t > c.d_certa - 0.3 ? 1 : 0) : 2) : q(c.a_pouco, c.a_muito) || t > c.a_souber - 0.3 ? 1 : 0, mB = q(c.a_muito, c.a_souber) || (t > c.a_souber - 0.3 && !fim) ? 1 : 0;
  const x0 = -1.2 * duo, k = 1 - 0.18 * duo, fila = prog(t, c.p_compra - 0.6, 0.4, ease.out) * (1 - prog(t, c.v_prazo - 1.4, 0.3));
  const sobe = prog(t, c.p_escada - 0.8, 1.6, ease.linear);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0.0, 0]} a={[4.8, 0.06, 3.4]} cor="#59606E" />
        <group position={[x0, 0.03, -0.7]} scale={k}><Sobr luz={mA} esc={fim && t > c.d_errada - 0.4 ? 2 : 0} /></group>
        {duo > 0.02 ? <group position={[1.2 + 0.6 * (1 - duo), 0.03, -0.7]} scale={Math.max(0.001, k * duo)}><Sobr luz={mB} esc={q(c.p_escada, c.v_prazo - 1.1) ? 2 : 0} ex={ex} wc={wc} />{q(c.p_escada - 0.4, c.v_prazo - 1.1) ? <Boneco pos={[0.6, 0.14 + 0.62 * sobe, 1.12 - 0.52 * sobe]} rot={Math.PI} escala={0.34} surge={1} gravata={false} acende={0.4} mat="argila" pose="pe" /> : null}</group> : null}
        <group position={[x0 - 0.35 * duo, 0.03, 0.95 + 0.1 * duo]} scale={(0.95 - 0.2 * duo) * (1 - cli) + 0.001}><Cal n={na} m={mA} /></group>
        {duo > 0.02 ? <group position={[0.85, 0.03, 1.05]} scale={Math.max(0.001, 0.75 * duo * (1 - cli) * prog(t, c.t_vinte - 0.5, 0.3, ease.out))}><Cal n="20" m={mB || (q(c.p_escada, c.v_prazo - 1.1) ? 2 : 0)} /></group> : null}
        {fila > 0.01 ? [0, 1, 2].map((i) => <Boneco key={i} pos={[-1.05 + i * 0.36, 0.03, 0.75 + i * 0.22]} rot={Math.PI - 0.5} escala={0.42 * prog(t, c.p_compra - 0.6 + i * 0.12, 0.3) * fila + 0.001} surge={1} gravata={false} acende={0.5} mat="argila" pose="pe" />) : null}
        {cli > 0.01 ? <group><Boneco pos={[0, 0.03, 0.75]} rot={0} escala={0.62 * cli} surge={1} gravata={false} acende={0.5} mat="argila" pose="pe" /><group position={[-0.02, 0.32, 1.15]} scale={0.62 * cli}><Cal n={t > c.a_tempo - 0.3 ? "?" : ""} m={nv && t > c.a_pergunte - 0.3 ? 1 : 2} /></group>{t > c.a_pergunte - 0.8 ? <Boneco pos={[1.0, 0.03, 0.85]} rot={-0.6} escala={0.62 * prog(t, c.a_pergunte - 0.8, 0.3) * cli + 0.001} surge={1} gravata acende={0.5} mat="aceso" pose="aponta" /> : null}</group> : null}
        {bus > 0.01 ? <group position={[-1.75 + 1.05 * bus, 0.03, 1.35]} scale={Math.min(1, bus * 2) * 0.85 + 0.001}><Onib /></group> : null}
        <ConeLuz pos={[0, 0.05, 0.2]} alt={6} raio={2.0} p={0.45} verde={fim && mA === 1 ? 0.6 : 0} />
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
  const T: V3 = [0.0, 3.05, -0.6];
  return [
    { id: "a1", pos: T, texto: "QUANDO VOCÊ SAI?", tom: "neutra", p: ate(c.h_casa - 0.6, c.t_primeira - 1.2) },
    { id: "b1", pos: T, texto: "3 ANOS", tom: "acento", p: ate(c.t_tres - 0.4, c.t_vinte - 0.35) },
    { id: "b2", pos: T, texto: "3 ANOS OU 20 ANOS", tom: "acento", p: ate(c.t_vinte - 0.15, c.p_compra - 1.3) },
    { id: "c1", pos: T, texto: "3: QUEM COMPRA DEPOIS?", tom: "neutra", p: ate(c.p_compra - 1.0, c.p_escada - 1.3) },
    { id: "c2", pos: T, texto: "20: E ESTA ESCADA?", tom: "alerta", p: ate(c.p_escada - 1.0, c.v_prazo - 1.4) },
    { id: "v1", pos: T, texto: "ELE TEM UM PRAZO", tom: "neutra", p: ate(c.v_prazo - 0.9, c.v_ninguem - 0.5) },
    { id: "v2", pos: T, texto: "NINGUÉM PERGUNTOU", tom: "alerta", p: ate(c.v_ninguem - 0.3, c.a_pergunte - 0.6) },
    { id: "d1", pos: T, texto: "QUANTO TEMPO MORANDO ALI?", tom: "acento", p: ate(c.a_pergunte - 0.4, c.a_pouco - 0.7) },
    { id: "d2", pos: T, texto: "POUCO: FÁCIL DE PASSAR", tom: "acento", p: ate(c.a_pouco - 0.4, c.a_onibus - 0.5) },
    { id: "d3", pos: T, texto: "ÔNIBUS E PLANTA COMUM", tom: "acento", p: ate(c.a_onibus - 0.3, c.a_muito - 0.6) },
    { id: "d4", pos: T, texto: "MUITO: AGUENTA MUDANÇA", tom: "acento", p: ate(c.a_muito - 0.4, c.a_quarto - 0.4) },
    { id: "d5", pos: T, texto: "QUARTO E BANHEIRO A MAIS", tom: "acento", p: ate(c.a_quarto - 0.2, c.a_souber - 0.8) },
    { id: "d6", pos: T, texto: "NÃO SABE? UM DE CADA", tom: "acento", p: ate(c.a_souber - 0.5, c.d_certa - 1.2) },
    { id: "e1", pos: T, texto: "CERTA PARA 3 ANOS", tom: "acento", p: ate(c.d_certa - 0.5, c.d_errada - 0.55) },
    { id: "e2", pos: T, texto: "ERRADA PARA 20", tom: "alerta", p: ate(c.d_errada - 0.35, c.cta_quer - 0.2) },
  ];
};
