import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0129-12 — "E se o seu imóvel tivesse um gêmeo mais barato?" (grade 29/01/2027 · 12h · E SE…? · Maquete 3D).
 * Dois prédios iguais com preços diferentes → o cliente vira para o mais barato → melhor em quê? → os dois viram um prédio só, com dois
 * andares acesos → andar, sol e vaga sobem → sem diferença, o anúncio vai para o proprietário → as três acesas. Valores ilustrativos.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dados", chip: "HIPÓTESE", titulo: <>Ele tem <G>um gêmeo</G></> },
  { de: ini(tl, "achar") + 0.1, atm: "explicacao", chip: "O CLIENTE ACHOU", titulo: <>Por que <G>mais caro</G>?</> },
  { de: ini(tl, "melhor") + 0.1, atm: "dilema", chip: "A RESPOSTA", titulo: <>Melhor <G>em quê</G>?</> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "NÃO É SÓ HIPÓTESE", titulo: <>O gêmeo <G>existe</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "ACHE ANTES", titulo: <>Três <G>diferenças</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "CONTA FEITA", titulo: <>Faça a conta <G>antes</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 11.9, 1.3), fov: 40 },
  { t: c.h_barato, ...est(0.15, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_achar, ...est(0.05, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_caro, ...est(-0.15, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_melhor, ...est(0, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_silencio, ...est(-0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_existir, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cliente, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_diferencas, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_vaga, ...est(0.05, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_nenhuma, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_proprietario, ...est(0, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_comparar, ...est(-0.05, 12.0, 1.3), fov: 40, e: ease.inOut },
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


const PAPEL = "#E9E5DB", ACO = "#7A8390";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
const ESCURO = "#22252C";
/** Prédio de quatro andares (base em 0); `f1`/`f2` acendem o 2º e o 4º andar em verde. */
export const Gemeo: React.FC<{ f1?: number; f2?: number; cor?: string }> = ({ f1 = 0, f2 = 0, cor = ACO }) => <group>{[0, 1, 2, 3].map((i) => { const on = i === 1 ? f1 : i === 3 ? f2 : 0; return <group key={i} position={[0, 0.03 + i * 0.44, 0]}><Cb p={[0, 0.2, 0]} a={[1.2, 0.39, 0.86]} cor={on > 0.5 ? A.hex : i % 2 ? cor : "#6E7480"} b={0.12 + 0.45 * on} /><Cb p={[0, 0.415, 0]} a={[1.28, 0.05, 0.94]} cor={ESCURO} />{[-0.36, 0, 0.36].map((x) => <Cb key={x} p={[x, 0.21, 0.44]} a={[0.22, 0.2, 0.03]} cor={on > 0.5 ? PAPEL : ESCURO} b={on > 0.5 ? 0.9 : 0.05} />)}</group>; })}</group>;
/** Etiqueta de preço no pé do prédio. */
const Etq: React.FC<{ on: number }> = ({ on }) => <group><Cb p={[0, 0.22, 0]} a={[0.9, 0.38, 0.06]} cor={on > 0.5 ? A.hex : PAPEL} b={0.25 + 0.5 * on} />{[-0.24, -0.08, 0.08, 0.24].map((x) => <Cb key={x} p={[x, 0.24, 0.05]} a={[0.1, 0.16, 0.03]} cor={ESCURO} />)}</group>;
/** Pedestal com a peça da diferença: 0 andar, 1 sol, 2 vaga. */
const Peca: React.FC<{ k: 0 | 1 | 2; p: number; on: number }> = ({ k, p, on }) => p < 0.02 ? null : <group scale={[1, p, 1]}><Cb p={[0, 0.14, 0]} a={[0.86, 0.28, 0.7]} cor={on > 0.5 ? A.hex : ACO} b={0.15 + 0.4 * on} />
  {k === 0 ? <group position={[0, 0.28, 0]}>{[0, 1, 2, 3].map((i) => <Cb key={i} p={[-0.1, 0.08 + i * 0.15, 0]} a={[0.36, 0.11, 0.34]} cor={i === 3 ? A.hex : PAPEL} b={i === 3 ? 0.7 : 0.25} />)}<Cb p={[0.24, 0.24, 0]} a={[0.05, 0.4, 0.05]} cor={A.hex} b={0.7} /><mesh position={[0.24, 0.52, 0]}><coneGeometry args={[0.1, 0.18, 18]} /><Mt cor={A.hex} b={0.7} /></mesh></group> : null}
  {k === 1 ? <group position={[0, 0.66, 0]}><mesh><sphereGeometry args={[0.2, 26, 20]} /><Mt cor={PAPEL} b={0.9} /></mesh>{Array.from({ length: 8 }, (_, i) => { const a = (i * Math.PI) / 4; return <Cb key={i} p={[0.33 * Math.cos(a), 0.33 * Math.sin(a), 0]} a={[0.13, 0.05, 0.05]} r={[0, 0, a]} cor={PAPEL} b={0.8} />; })}</group> : null}
  {k === 2 ? <group position={[0, 0.28, 0]}><Cb p={[0, 0.17, 0]} a={[0.66, 0.18, 0.34]} cor={PAPEL} b={0.3} /><Cb p={[-0.03, 0.33, 0]} a={[0.36, 0.16, 0.3]} cor={ESCURO} b={0.15} />{[-0.2, 0.2].map((x) => <mesh key={x} position={[x, 0.09, 0.18]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.09, 0.09, 0.06, 20]} /><Mt cor={ESCURO} /></mesh>)}</group> : null}</group>;
/** Folha do anúncio em pé. */
const Anu: React.FC = () => <group><Cb p={[0, 0.55, 0]} a={[0.92, 1.1, 0.06]} cor={PAPEL} b={0.35} /><Cb p={[0, 0.78, 0.04]} a={[0.72, 0.46, 0.03]} cor={ACO} b={0.15} /><Cb p={[0, 0.74, 0.07]} a={[0.26, 0.3, 0.03]} cor={ESCURO} /><Cb p={[-0.1, 0.4, 0.04]} a={[0.52, 0.09, 0.03]} cor={A.hex} b={0.8} />{[0.24, 0.12].map((y) => <Cb key={y} p={[0, y, 0.04]} a={[0.72, 0.05, 0.03]} cor={ACO} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const mer = prog(t, c.v_existir - 1.0, 0.9, ease.inOut), X = 1.2 * (1 - mer);
  const g = prog(t, c.h_gemeo - 0.35, 0.5, ease.out), e1 = prog(t, 0.1, 0.3) * (1 - prog(t, c.v_hipotese - 0.6, 0.3)), e2 = prog(t, c.h_barato - 0.9, 0.35, ease.out) * (1 - prog(t, c.v_hipotese - 0.6, 0.3));
  const bar = prog(t, c.h_barato - 0.2, 0.25), acha = prog(t, c.t_achar - 0.3, 0.5, ease.inOut), dois = prog(t, c.v_existir - 0.15, 0.3);
  const sai = prog(t, c.a_diferencas - 1.0, 0.5, ease.inOut), nen = prog(t, c.a_nenhuma - 0.35, 0.4, ease.inOut), dono = prog(t, c.a_proprietario - 0.9, 0.45, ease.out) * (1 - prog(t, c.d_comparar - 0.8, 0.35)), volta = prog(t, c.d_comparar - 0.5, 0.45, ease.out);
  const pk = (q: number) => Math.max(prog(t, q - 0.25, 0.35, ease.out) * (1 - nen), volta), fim = prog(t, c.d_pronta - 0.25, 0.3);
  const cx = 0 + 1.8 * sai;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <mesh position={[0, 0.0, 0]} receiveShadow><boxGeometry args={[5.0, 0.05, 4.4]} /><Mt cor="#59606E" /></mesh>
        <group position={[-X, 0, -0.75]}><Gemeo f2={Math.max(0.9 * prog(t, 0.1, 0.3), dois)} f1={dois} /></group>
        {g > 0.02 && mer < 0.985 ? <group position={[X, 0, -0.75]} scale={[1, g, 1]}><Gemeo f1={bar} cor="#8E9096" /></group> : null}
        {e1 > 0.02 ? <group position={[-1.2, 0.03, 0.0]} scale={e1}><Etq on={0} /></group> : null}
        {e2 > 0.02 ? <group position={[1.2, 0.03, 0.0]} scale={e2}><Etq on={1} /></group> : null}
        <Boneco pos={[cx, 0.05, 1.15 - 0.95 * sai]} rot={sai > 0.5 ? -0.8 : Math.PI + (t < c.h_gemeo ? 0.5 : -0.6 * acha - 0.2)} escala={0.92} surge={1} acende={0.3} pose={(t > c.t_achar - 0.2 && t < c.p_melhor - 1.2) ? "aponta" : fim > 0.5 ? "bracos" : "pe"} />
        <Boneco pos={[-1.75 + 0.5 * dono, 0.05, 1.0 - 0.6 * sai + 0.75 * dono]} rot={0.6} escala={0.98} surge={1} gravata acende={0.4} pose={t > c.p_melhor - 1.2 && t < c.v_hipotese - 0.4 ? "bracos" : dono > 0.4 ? "aponta" : "pe"} />
        {([[-1.0, c.a_andar], [0, c.a_sol], [1.0, c.a_vaga]] as [number, number][]).map(([x, q], i) => <group key={i} position={[x, 0.03, 0.95]}><Peca k={i as 0 | 1 | 2} p={pk(q)} on={Math.max(fim, volta * 0.9)} /></group>)}
        {dono > 0.02 ? <><group position={[-0.15, 0.03, 0.7]} scale={dono}><Anu /></group><Boneco pos={[1.05, 0.05, 1.1]} rot={-0.7} escala={0.98 * dono} surge={1} acende={0.3} pose="pe" /></> : null}
        <ConeLuz pos={[mer * 0 + (1 - mer) * (bar > 0.5 ? 1.2 : -1.2), 0.05, -0.6]} alt={6} raio={1.5} p={0.35 + 0.35 * dois} verde={0.6 * Math.max(dois, bar)} />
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
  const T: V3 = [0.05, 2.9, -0.4];
  return [
    { id: "a", pos: [-1.2, 2.45, -0.6], texto: "530 MIL", tom: "neutra", p: ate(0.15, c.t_caro - 1.3) },
    { id: "b", pos: [1.2, 2.45, -0.6], texto: "500 MIL", tom: "acento", p: ate(c.h_barato - 0.4, c.t_caro - 1.3) },
    { id: "ca", pos: T, texto: "POR QUE O SEU É MAIS CARO?", tom: "alerta", p: ate(c.t_caro - 0.9, c.p_melhor - 1.5) },
    { id: "me", pos: T, texto: "“O NOSSO É MELHOR”", tom: "neutra", p: ate(c.p_melhor - 0.35, c.p_melhor + 0.55) },
    { id: "si", pos: T, texto: "EM QUÊ? …", tom: "alerta", p: ate(c.p_melhor + 0.8, c.v_hipotese - 0.5) },
    { id: "ex", pos: T, texto: "MESMO PRÉDIO", tom: "acento", p: ate(c.v_existir - 0.4, c.a_cliente - 0.9) },
    { id: "ac", pos: T, texto: "PROCURE HOJE", tom: "acento", p: ate(c.a_cliente + 0.2, c.a_diferencas - 0.9) },
    { id: "an", pos: [-1.0, 1.75, 1.0], texto: "ANDAR", tom: "acento", p: ate(c.a_andar - 0.15, c.a_sol - 0.25) },
    { id: "so", pos: [0, 1.75, 1.0], texto: "SOL", tom: "acento", p: ate(c.a_sol - 0.1, c.a_vaga - 0.25) },
    { id: "va", pos: [1.0, 1.75, 1.0], texto: "VAGA", tom: "acento", p: ate(c.a_vaga - 0.1, c.a_nenhuma - 0.5) },
    { id: "ne", pos: T, texto: "NENHUMA DIFERENÇA?", tom: "alerta", p: ate(c.a_nenhuma - 0.2, c.a_proprietario - 1.1) },
    { id: "pr", pos: T, texto: "MOSTRE AO PROPRIETÁRIO", tom: "acento", p: ate(c.a_proprietario - 0.7, c.d_comparar - 0.9) },
    { id: "fi", pos: T, texto: "COMPARAÇÃO PRONTA", tom: "acento", p: ate(c.d_pronta - 0.7, c.cta_quer - 0.3) },
  ];
};
