import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, Fluxo, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0302-12 — "E se ele quebrasse o pé?" (grade 02/03/2027 · 12h · E SE…? · Maquete 3D).
 * Mudança e pé quebrado → muleta e pista de obstáculo → degraus, tapete, porta estreita e box → nada no anúncio → caminho da calçada até a cama → oitenta centímetros → quarto embaixo ou elevador → anúncio novo → serve num dia ruim.
 * Hipótese; o vão livre de oitenta centímetros é da norma de acessibilidade. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>E se fosse <G>na mudança</G>?</> },
  { de: ini(tl, "muleta") + 0.1, atm: "tensao", chip: "UM MÊS DE MULETA", titulo: <>Pista de <G>obstáculo</G></> },
  { de: ini(tl, "pista") + 0.1, atm: "tensao", chip: "DENTRO DA CASA", titulo: <>Quatro <G>armadilhas</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "NO ANÚNCIO", titulo: <>E ninguém <G>contou</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "FAÇA O CAMINHO", titulo: <>Da calçada <G>à cama</G></> },
  { de: c.a_porta - 0.5, atm: "dados", chip: "MEÇA A PORTA", titulo: <>O vão <G>livre</G></> },
  { de: c.a_quarto - 1.5, atm: "explicacao", chip: "VEJA TAMBÉM", titulo: <>Sem <G>escada</G></> },
  { de: c.a_escreva - 0.9, atm: "solucao", chip: "ESCREVA", titulo: <>Conte <G>os degraus</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "CASA BOA", titulo: <>Serve <G>sempre</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 11.8, 1.3), fov: 40 },
  { t: c.h_cliente, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_pe, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_muleta, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_obstaculo, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_degraus, ...est(-0.2, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_tapete, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_banheiro, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_box, ...est(0.2, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_anuncio, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_caminho, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_calcada, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_banho, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_conte, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_porta, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_oitenta, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cadeira, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_quarto, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_elevador, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_escreva, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_joelho, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_serve, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_ruim, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Boneco com o pé engessado e duas muletas: `p` 0–1 as muletas sobem. */
export const Mul: React.FC<{ pos: [number, number, number]; rot?: number; e?: number; p?: number; passo?: number }> = ({ pos, rot = 0, e = 0.86, p = 1, passo = 0 }) => <group position={pos} rotation={[0, rot, 0]}><Boneco pos={[0, 0.03 * Math.abs(Math.sin(passo * 3)), 0]} rot={0} escala={e} surge={1} acende={0.5} mat="argila" pose="pe" />{p > 0.03 ? <><Cb p={[0.16 * e, 0.13 * e, 0.08 * e]} a={[0.24 * e, 0.27 * e * p, 0.42 * e]} cor={PAPEL} b={0.7} />{[-1, 1].map((k) => <group key={k} position={[k * 0.47 * e, 0, 0.16 * e + 0.07 * Math.sin(passo * 3)]} scale={[1, p, 1]} rotation={[-0.1, 0, k * 0.09]}><Cb p={[-0.05 * e, 0.6 * e, 0]} a={[0.05, 1.16 * e, 0.06]} cor={A.hex} b={0.8} /><Cb p={[0.05 * e, 0.6 * e, 0]} a={[0.05, 1.16 * e, 0.06]} cor={A.hex} b={0.8} /><Cb p={[0, 1.2 * e, 0]} a={[0.2, 0.08, 0.13]} cor={A.hex} b={0.8} /><Cb p={[0, 0.74 * e, 0]} a={[0.16, 0.05, 0.09]} cor={PAPEL} b={0.5} /></group>)}</> : null}</group>;
/** Dois degraus com a porta no fundo: `n` degraus acesos; `cor` do aceso. */
export const Dgu: React.FC<{ n: number; cor?: string }> = ({ n, cor = AL }) => <group><Cb p={[0, 0.1, 0.12]} a={[0.86, 0.2, 1.0]} cor={n > 0 ? cor : "#8E9096"} b={n > 0 ? 0.75 : 0.22} /><Cb p={[0, 0.3, -0.13]} a={[0.86, 0.2, 0.5]} cor={n > 1 ? cor : "#8E9096"} b={n > 1 ? 0.75 : 0.22} /><Cb p={[0, 0.95, -0.42]} a={[0.86, 1.1, 0.08]} cor="#C9CDD4" b={0.3} /><Cb p={[0, 0.83, -0.36]} a={[0.42, 0.86, 0.06]} cor="#59606E" b={0.2} /></group>;
/** Tapete com a ponta levantada: `p` 0–1. */
export const Tpt: React.FC<{ p: number }> = ({ p }) => <group><Cb p={[0, 0.03, -0.1]} a={[0.84, 0.05, 0.86]} cor="#C9CDD4" b={0.4} />{[-0.2, 0.02].map((z) => <Cb key={z} p={[0, 0.06, z - 0.1]} a={[0.84, 0.02, 0.07]} cor="#59606E" b={0.2} />)}<group position={[0, 0.04, 0.33]} rotation={[-0.75 * p, 0, 0]}><Cb p={[0, 0.01, 0.17]} a={[0.84, 0.05, 0.36]} cor={p > 0.4 ? AL : "#C9CDD4"} b={p > 0.4 ? 0.75 : 0.4} /></group></group>;
/** Parede com porta: `v` vão em unidades; `on` acende a guarnição; `cor`. */
export const Pvo: React.FC<{ v: number; on: number; cor?: string; h?: number; w?: number }> = ({ v, on, cor = AL, h = 1.35, w = 0.9 }) => { const l = (w - v) / 2, cc = on > 0.5 ? cor : "#8E9096", b = on > 0.5 ? 0.8 : 0.25; return <group>{[-1, 1].map((k) => <group key={k}><Cb p={[k * (v / 2 + l / 2), h / 2, 0]} a={[l, h, 0.12]} cor="#C9CDD4" b={0.3} /><Cb p={[k * (v / 2 + 0.035), h / 2, 0.05]} a={[0.07, h, 0.16]} cor={cc} b={b} /></group>)}<Cb p={[0, h + 0.09, 0]} a={[w, 0.18, 0.14]} cor="#C9CDD4" b={0.3} /></group>; };
/** Box com beirada: `on` 0–1 acende a beirada. */
export const Bxb: React.FC<{ on: number }> = ({ on }) => <group><Cb p={[0, 0.7, -0.4]} a={[0.86, 1.4, 0.06]} cor="#59606E" b={0.2} /><Cb p={[0.2, 1.22, -0.26]} a={[0.06, 0.06, 0.26]} cor={PAPEL} b={0.5} /><mesh position={[0.2, 1.16, -0.12]}><cylinderGeometry args={[0.13, 0.13, 0.05, 24]} /><Mt cor={PAPEL} b={0.5} /></mesh>{[-0.1, 0.0, 0.1].map((x) => <Cb key={x} p={[0.2 + x * 0.7, 0.72, -0.12]} a={[0.02, 0.72, 0.02]} cor="#C9CDD4" b={0.5} />)}<Cb p={[-0.42, 0.62, 0]} a={[0.04, 1.24, 0.8]} cor="#C9CDD4" b={0.3} /><Cb p={[0, 0.12, 0.4]} a={[0.9, 0.24, 0.12]} cor={on > 0.5 ? AL : "#8E9096"} b={on > 0.5 ? 0.8 : 0.25} /></group>;
/** Placa de anúncio em pé: `n` linhas verdes escritas. */
export const Anu: React.FC<{ n: number; e?: number }> = ({ n, e = 1 }) => <group scale={[e, e, e]}>{[-0.55, 0.55].map((x) => <Cb key={x} p={[x, 0.3, -0.03]} a={[0.09, 0.62, 0.09]} cor="#8E9096" b={0.25} />)}<Cb p={[0, 1.15, 0]} a={[1.6, 1.4, 0.09]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.46, 0.06]} a={[1.36, 0.62, 0.04]} cor="#59606E" b={0.2} /><Cb p={[0, 1.38, 0.1]} a={[0.4, 0.3, 0.05]} cor="#C9CDD4" b={0.5} /><Cb p={[0, 1.57, 0.1]} a={[0.3, 0.3, 0.05]} cor="#C9CDD4" b={0.5} r={[0, 0, Math.PI / 4]} />{[0, 1, 2].map((i) => { const on = n > i; return <Cb key={i} p={[i === 2 ? -0.2 : 0, 1.0 - i * 0.18, 0.06]} a={[i === 2 ? 0.9 : 1.3, 0.09, 0.03]} cor={on ? A.hex : "#8E9096"} b={on ? 0.9 : 0.25} />; })}</group>;
/** Cadeira de rodas de argila (~1,1 de altura). */
export const Cdr: React.FC<{ on: number }> = ({ on }) => { const cor = on > 0.5 ? A.hex : "#C9CDD4", b = on > 0.5 ? 0.8 : 0.35; return <group>{[-0.3, 0.3].map((x) => <group key={x}><mesh position={[x, 0.33, -0.08]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.29, 0.04, 12, 36]} /><Mt cor={cor} b={b} /></mesh><mesh position={[x * 0.8, 0.1, 0.36]} rotation={[0, Math.PI / 2, 0]}><torusGeometry args={[0.08, 0.03, 10, 20]} /><Mt cor={cor} b={b} /></mesh><Cb p={[x * 0.8, 0.8, -0.26]} a={[0.05, 0.56, 0.05]} cor={cor} b={b} /></group>)}<Cb p={[0, 0.5, 0.04]} a={[0.46, 0.07, 0.5]} cor={PAPEL} b={0.5} /><Cb p={[0, 0.8, -0.24]} a={[0.44, 0.5, 0.06]} cor={PAPEL} b={0.5} /><Cb p={[0, 0.18, 0.42]} a={[0.36, 0.05, 0.16]} cor={cor} b={b} /></group>; };
/** Cama: `on` acesa. */
export const Cma: React.FC<{ on: number }> = ({ on }) => <group><Cb p={[0, 0.2, 0]} a={[0.7, 0.24, 1.0]} cor="#8E9096" b={0.25} /><Cb p={[0, 0.36, 0.06]} a={[0.68, 0.12, 0.88]} cor={on > 0.5 ? A.hex : PAPEL} b={on > 0.5 ? 0.75 : 0.5} /><Cb p={[0, 0.46, -0.32]} a={[0.5, 0.12, 0.22]} cor={PAPEL} b={0.7} /><Cb p={[0, 0.45, -0.52]} a={[0.74, 0.62, 0.07]} cor="#59606E" b={0.2} /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iM = ini(tl, "muleta") - 0.1, iP = ini(tl, "pista") - 0.1, iV = ini(tl, "virada") - 0.1, iC = ini(tl, "acao") - 0.05, iF = c.a_porta - 0.55, iQ = c.a_quarto - 1.6, iE = c.a_escreva - 1.0, iD = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const vem = (k: number) => 0.18 + 0.82 * pula(k);
  const z = prog(t, c.a_cadeira - 1.2, 2.0, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0.1]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iM ? <>
          <Casa pos={[-0.95, 0.08, -0.45]} escala={1.12} surge={1} acende={0.4} mat="argila" />
          {t < c.h_pe - 0.3 ? <Boneco pos={[0.55, 0.08, 0.55]} rot={-0.2} escala={0.9} surge={1} acende={0.5} mat="argila" pose="bracos" /> : <Mul pos={[0.55, 0.08, 0.55]} rot={-0.2} e={0.9} p={prog(t, c.h_pe - 0.3, 0.35, ease.out)} />}
          {[[1.42, 0, 0.3], [1.38, 0.5, 0.28]].map(([x, y, zz], i) => <group key={i} position={[x!, 0.08 + y!, zz!]} rotation={[0, i * 0.25, 0]}><Cb p={[0, 0.24, 0]} a={[0.62 - i * 0.12, 0.48, 0.52]} cor="#C9CDD4" b={0.35} /><Cb p={[0, 0.24, 0.265]} a={[0.1, 0.48, 0.01]} cor="#8E9096" b={0.2} /></group>)}
        </> : null}
        {t > iM && t < iP ? <>
          <Casa pos={[1.05, 0.08, -0.45]} escala={1.0} surge={1} acende={0.35} mat="argila" />
          <Mul pos={[-1.45 + 0.35 * prog(t, iM, 2.4, ease.linear), 0.08, 0.5]} rot={0.75} e={0.9} passo={t} />
          {[-0.55, 0.05, 0.65].map((x, i) => { const k = pula(c.t_obstaculo - 0.5 + i * 0.25); return k < 0.03 ? null : <group key={x} position={[x, 0.08, 0.72]} rotation={[0, -0.5, 0]} scale={[1, k, 1]}>{[-0.24, 0.24].map((q) => <Cb key={q} p={[0, 0.24, q]} a={[0.07, 0.48, 0.07]} cor={PAPEL} b={0.45} />)}<Cb p={[0, 0.42, 0]} a={[0.08, 0.13, 0.62]} cor={AL} b={0.8} /></group>; })}
        </> : null}
        {t > iP && t < iV ? <>
          <group position={[-1.42, 0.08, 0.1]}><Dgu n={(t > c.p_degraus - 0.7 ? 1 : 0) + (t > c.p_degraus - 0.2 ? 1 : 0)} /></group>
          <group position={[-0.47, 0.08, 0.1]} scale={[1, vem(c.p_tapete), 1]}><Tpt p={pula(c.p_tapete)} /></group>
          <group position={[0.47, 0.08, 0.0]} scale={[1, vem(c.p_banheiro), 1]}><Pvo v={0.3} on={pula(c.p_banheiro)} /></group>
          <group position={[1.42, 0.08, 0.1]} scale={[1, vem(c.p_box), 1]}><Bxb on={pula(c.p_box)} /></group>
        </> : null}
        {t > iV && t < iC ? <>
          <group position={[0.5, 0.08, -0.2]}><Anu n={0} e={1.15} /></group>
          <Mul pos={[-1.2, 0.08, 0.55]} rot={0.6} e={0.9} />
        </> : null}
        {t > iC && t < iF ? <>
          <Cb p={[-1.62, 0.1, 0.2]} a={[0.62, 0.05, 2.3]} cor="#C9CDD4" b={0.35} />
          <group position={[-0.72, 0.08, 0.1]} scale={[0.86, 0.86, 0.86]}><Dgu n={t > c.a_conte - 0.3 ? (t > c.a_conte + 0.25 ? 2 : 1) : 0} cor={A.hex} /></group>
          <group position={[0.42, 0.08, -0.05]}><Cma on={t > c.a_calcada + 0.6 ? 1 : 0} /></group>
          <group position={[1.42, 0.08, 0.0]} scale={[0.92, 0.92, 0.92]}><Bxb on={0} /></group>
          <Fluxo de={[-1.6, 0.35, 0.7]} para={[0.42, 0.8, 0.35]} altura={0.95} p={prog(t, c.a_calcada - 0.3, 1.0, ease.inOut)} n={20} mat="aceso" />
          <Fluxo de={[0.42, 0.8, 0.35]} para={[1.38, 0.5, 0.35]} altura={0.6} p={prog(t, c.a_banho - 0.7, 0.7, ease.inOut)} n={14} mat="aceso" />
        </> : null}
        {t > iF && t < iQ ? <>
          <group position={[0.1, 0.08, -0.25]}><Pvo v={1.0} on={1} cor={A.hex} h={1.85} w={2.5} /></group>
          {pula(c.a_oitenta) > 0.03 && z < 0.3 ? <group position={[0.1, 1.2, 0.0]} scale={[pula(c.a_oitenta), 1, 1]}><Cb p={[0, 0, 0]} a={[0.96, 0.07, 0.07]} cor={A.hex} b={0.9} />{[-0.46, 0.46].map((x) => <Cb key={x} p={[x, 0, 0]} a={[0.05, 0.28, 0.08]} cor={A.hex} b={0.9} />)}</group> : null}
          <Boneco pos={[-1.5, 0.08, 0.75]} rot={0.5} escala={0.84} surge={1} acende={0.5} mat="argila" pose="aponta" />
          {t > c.a_cadeira - 1.25 ? <group position={[0.1, 0.08, -1.0 + 1.75 * z]}><Cdr on={z > 0.5 ? 1 : 0} /></group> : null}
        </> : null}
        {t > iQ && t < iE ? <>
          <group position={[-0.75, 0.08, -0.1]}>{[0.04, 1.12, 2.16].map((y) => <Cb key={y} p={[0, y, 0]} a={[1.9, 0.08, 1.3]} cor="#8E9096" b={0.22} />)}{[-0.92, 0.92].map((x) => <Cb key={x} p={[x, 1.1, -0.58]} a={[0.08, 2.1, 0.08]} cor="#8E9096" b={0.22} />)}<Cb p={[0, 1.1, -0.62]} a={[1.9, 2.1, 0.05]} cor="#59606E" b={0.15} /><group position={[-0.32, 0.08, 0.05]}><Cma on={pula(c.a_quarto)} /></group><group position={[0.42, 1.16, 0.0]} scale={[0.72, 0.72, 0.72]}><Cma on={0} /></group></group>
          <group position={[1.2, 0.08, -0.1]}>{[-0.42, 0.42].map((x) => <Cb key={x} p={[x, 1.1, 0]} a={[0.07, 2.2, 0.07]} cor="#C9CDD4" b={0.35} />)}<Cb p={[0, 2.2, 0]} a={[0.94, 0.1, 0.5]} cor="#C9CDD4" b={0.35} /><Cb p={[0, 1.55 + 0.5 * prog(t, c.a_elevador - 0.3, 1.1, ease.inOut), 0]} a={[0.03, 1.1, 0.03]} cor="#8E9096" b={0.3} /><Cb p={[0, 0.48 + 1.08 * prog(t, c.a_elevador - 0.3, 1.1, ease.inOut), 0]} a={[0.72, 0.86, 0.6]} cor={t > c.a_elevador - 0.4 ? A.hex : "#8E9096"} b={t > c.a_elevador - 0.4 ? 0.8 : 0.25} /></group>
        </> : null}
        {t > iE && t < iD ? <>
          <group position={[-0.75, 0.08, -0.3]}><Anu n={(t > c.a_escreva - 0.2 ? 1 : 0) + (t > c.a_escreva + 0.9 ? 1 : 0) + (t > c.a_escreva + 1.9 ? 1 : 0)} e={1.1} /></group>
          {([[0.55, 0.74, -2.3], [1.12, 0.78, -1.1], [1.66, 0.76, -0.1]] as [number, number, number][]).map(([x, e, d], i) => { const k = pula(c.a_joelho + d); return k < 0.03 ? null : <group key={x} position={[x, 0.08, 0.55 + (i % 2) * 0.22]} scale={[k, k, k]}>{i === 2 ? <Mul pos={[0, 0, 0]} rot={-0.3} e={e} /> : <Boneco pos={[0, 0, 0]} rot={-0.3} escala={e} surge={1} gravata={false} acende={0.5} mat={i ? "aceso" : "grafite"} pose="pe" />}{i === 0 ? <Cb p={[-0.34, 0.33, 0.2]} a={[0.05, 0.66, 0.05]} cor={A.hex} b={0.7} /> : null}{i === 1 ? <mesh position={[0.02, 0.8, 0.3]}><sphereGeometry args={[0.15, 20, 16]} /><Mt cor={PAPEL} b={0.7} /></mesh> : null}</group>; })}
          {t < c.a_joelho - 2.7 ? <Boneco pos={[1.0, 0.08, 0.6]} rot={-0.5} escala={0.86} surge={1} acende={0.5} mat="argila" pose="aponta" /> : null}
        </> : null}
        {t > iD ? <>
          <Casa pos={[0.75, 0.08, -0.45]} escala={1.15} surge={1} acende={1} mat="aceso" />
          <Cb p={[-0.5, 0.13, 0.62]} a={[2.5, 0.06, 0.62]} cor="#C9CDD4" b={0.35} />
          <Mul pos={[-1.5 + 0.95 * prog(t, iD, 1.8, ease.inOut), 0.16, 0.62]} rot={0.9} e={0.88} passo={t < iD + 1.8 ? t : 0} />
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > c.a_escreva - 0.3 ? 0.6 : 0} />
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
  const T: V3 = [0.0, 2.78, -0.4];
  return [
    { id: "a1", pos: T, texto: "SEMANA DA MUDANÇA", tom: "neutra", p: ate(0.3, c.h_pe - 0.6) },
    { id: "a2", pos: T, texto: "PÉ QUEBRADO", tom: "alerta", p: ate(c.h_pe - 0.1, c.t_muleta - 0.9) },
    { id: "b1", pos: T, texto: "UM MÊS ASSIM", tom: "neutra", p: ate(c.t_muleta - 0.4, c.t_obstaculo - 0.9) },
    { id: "b2", pos: T, texto: "PISTA DE OBSTÁCULO", tom: "alerta", p: ate(c.t_obstaculo - 0.4, c.p_degraus - 0.85) },
    { id: "p1", pos: T, texto: "DOIS DEGRAUS", tom: "alerta", p: ate(c.p_degraus - 0.3, c.p_tapete - 0.65) },
    { id: "p2", pos: T, texto: "TAPETE SOLTO", tom: "alerta", p: ate(c.p_tapete - 0.2, c.p_banheiro - 0.9) },
    { id: "p3", pos: T, texto: "PORTA ESTREITA", tom: "alerta", p: ate(c.p_banheiro - 0.4, c.p_box - 0.9) },
    { id: "p4", pos: T, texto: "BEIRADA DO BOX", tom: "alerta", p: ate(c.p_box - 0.4, c.v_anuncio - 1.25) },
    { id: "v1", pos: T, texto: "NADA DISSO AQUI", tom: "alerta", p: ate(c.v_anuncio - 0.7, c.a_caminho - 1.1) },
    { id: "d1", pos: T, texto: "ANTES DELE", tom: "acento", p: ate(c.a_caminho - 0.2, c.a_calcada - 0.6) },
    { id: "d2", pos: T, texto: "CALÇADA, CAMA, BANHO", tom: "acento", p: ate(c.a_calcada - 0.1, c.a_conte - 0.45) },
    { id: "d3", pos: T, texto: "CONTE OS DEGRAUS", tom: "acento", p: ate(c.a_conte, c.a_porta - 0.7) },
    { id: "d4", pos: T, texto: "80 CM LIVRES", tom: "acento", p: ate(c.a_oitenta - 0.3, c.a_cadeira + 1.0) },
    { id: "d5", pos: T, texto: "TEM MENOS? DIGA", tom: "neutra", p: ate(c.a_cadeira + 1.45, c.a_quarto - 1.8) },
    { id: "d6", pos: [0.0, 2.95, -0.4], texto: "QUARTO EMBAIXO", tom: "acento", p: ate(c.a_quarto - 0.3, c.a_elevador - 0.6) },
    { id: "d7", pos: [0.0, 2.95, -0.4], texto: "OU ELEVADOR", tom: "acento", p: ate(c.a_elevador - 0.15, c.a_escreva - 1.2) },
    { id: "d8", pos: T, texto: "ATÉ A CAMA: 2 DEGRAUS", tom: "acento", p: ate(c.a_escreva + 0.4, c.a_joelho - 2.9) },
    { id: "d9", pos: T, texto: "AJUDA MUITA GENTE", tom: "neutra", p: ate(c.a_joelho - 2.4, c.d_serve - 1.6) },
    { id: "e1", pos: T, texto: "SERVE NUM DIA RUIM", tom: "acento", p: ate(c.d_serve - 0.2, c.cta_quer - 0.2) },
  ];
};
