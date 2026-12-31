import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0328-12 — "E se você comprasse só a casa dos fundos?" (grade 28/03/2027 · 12h · E SE…? · Maquete 3D).
 * Terreno com duas casas e a de trás acesa → corredor e dona na frente → folha única e banco parado → casas que baixam e viram um terreno só → folha na mão → terreno cortado com metade pequena → cerca em volta das duas → duas folhas e passagem → moedas → anúncio com a verdade → duas portas e duas folhas.
 * Hipótese ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Só a casa <G>dos fundos</G></> },
  { de: ini(tl, "oferta") + 0.1, atm: "explicacao", chip: "A OFERTA", titulo: <>Parece <G>simples</G></> },
  { de: ini(tl, "papel") + 0.1, atm: "tensao", chip: "NO PAPEL", titulo: <>Uma folha <G>para duas</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "O CARTÓRIO", titulo: <>Vê um <G>terreno só</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "solucao", chip: "ANTES DO SINAL", titulo: <>Peça <G>a matrícula</G></> },
  { de: c.a_prefeitura - 0.55, atm: "explicacao", chip: "CAMINHO 1", titulo: <>Dá para <G>dividir?</G></> },
  { de: c.a_lei - 1.35, atm: "solucao", chip: "CAMINHO 2 · LEI DE 2017", titulo: <>Condomínio <G>de casas</G></> },
  { de: c.a_paga - 0.65, atm: "explicacao", chip: "A CONTA", titulo: <>Quem <G>paga?</G></> },
  { de: c.a_anuncio - 0.95, atm: "tensao", chip: "NO ANÚNCIO", titulo: <>Diga <G>a verdade</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>Dois imóveis <G>de fato</G></> },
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
  { t: c.h_fundos, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_corredor, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_frente, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_matricula, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_banco, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_duas, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_cartorio, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_matricula, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_prefeitura, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_pequena, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_lei, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_ganha, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_passagem, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_paga, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_anuncio, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_portas, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_matriculas, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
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
/** Casinha (base em 0, ~1,1 × 1,3): `k` cor da parede; `p` cor da porta. */
export const Csa: React.FC<{ k?: string; p?: string }> = ({ k = PAPEL, p = "#2C3444" }) => <group><Cb p={[0, 0.38, 0]} a={[1.05, 0.76, 0.95]} cor={k} b={k === PAPEL ? 0.45 : 0.85} /><mesh position={[0, 0.98, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[0.86, 0.46, 4]} /><Mt cor="#59606E" b={0.15} /></mesh><Cb p={[0.2, 0.27, 0.49]} a={[0.26, 0.54, 0.04]} cor={p} b={p === "#2C3444" ? 0.08 : 0.95} /><Cb p={[-0.25, 0.44, 0.49]} a={[0.28, 0.26, 0.04]} cor="#2C3444" b={0.08} /></group>;
/** Terreno comprido com a rua à esquerda: `c` corredor; `h` altura das casas; `a` casa da frente; `f` casa dos fundos; `s` piso. */
export const Lte: React.FC<{ c?: string; h?: number; a?: string; f?: string; s?: string; pa?: string; pf?: string }> = ({ c = "#C9CDD4", h = 1, a = PAPEL, f = PAPEL, s = "#8E9096", pa, pf }) => <group><Cb p={[0, 0.06, 0]} a={[3.3, 0.12, 1.75]} cor={s} b={s === "#8E9096" ? 0.2 : 0.8} /><Cb p={[0, 0.13, 0.7]} a={[3.2, 0.03, 0.28]} cor={c} b={c === "#C9CDD4" ? 0.3 : 0.95} />{h > 0.03 ? <><group position={[-0.9, 0.12, -0.16]} scale={[1, h, 1]}><Csa k={a} p={pa} /></group><group position={[0.9, 0.12, -0.16]} scale={[1, h, 1]}><Csa k={f} p={pf} /></group></> : null}<Cb p={[-1.9, 0.02, 0]} a={[0.34, 0.06, 2.1]} cor="#2C3444" b={0.1} />{[-0.7, 0, 0.7].map((z) => <Cb key={z} p={[-1.9, 0.06, z]} a={[0.04, 0.02, 0.36]} cor={PAPEL} b={0.6} />)}</group>;
/** Folha de matrícula em pé (~0,95 × 1,3): `k` faixa; `n` casas desenhadas. */
export const Mat: React.FC<{ k: string; n?: number }> = ({ k, n = 1 }) => <group><Cb p={[0, 0.68, 0]} a={[1.0, 1.34, 0.06]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.24, 0.04]} a={[1.0, 0.22, 0.03]} cor={k} b={k === "#C9CDD4" ? 0.35 : 0.95} />{[0.98, 0.84].map((y) => <Cb key={y} p={[0, y, 0.04]} a={[0.72, 0.05, 0.02]} cor="#8E9096" b={0.2} />)}{Array.from({ length: n }, (_, i) => { const x = (i - (n - 1) / 2) * 0.44; return <group key={i} position={[x, 0.36, 0.045]}><Cb p={[0, 0, 0]} a={[0.3, 0.24, 0.02]} cor="#59606E" b={0.15} /><mesh position={[0, 0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.2, 0.2, 0.02, 3]} /><Mt cor="#59606E" b={0.15} /></mesh></group>; })}</group>;
/** Banco com colunas: `k` frontão. */
const Bco: React.FC<{ k: string }> = ({ k }) => <group><Cb p={[0, 0.07, 0]} a={[1.5, 0.14, 0.9]} cor="#8E9096" b={0.2} />{[-0.54, -0.18, 0.18, 0.54].map((x) => <mesh key={x} position={[x, 0.55, 0.24]}><cylinderGeometry args={[0.08, 0.09, 0.84, 20]} /><Mt cor={PAPEL} b={0.5} /></mesh>)}<Cb p={[0, 0.52, -0.14]} a={[1.3, 0.8, 0.4]} cor="#59606E" b={0.1} /><Cb p={[0, 1.05, 0.02]} a={[1.5, 0.18, 0.9]} cor={k} b={k === "#C9CDD4" ? 0.35 : 0.9} /><mesh position={[0, 1.3, 0.3]} rotation={[-Math.PI / 2, 0, 0]} scale={[1.7, 1, 0.75]}><cylinderGeometry args={[0.5, 0.5, 0.2, 3]} /><Mt cor={k} b={k === "#C9CDD4" ? 0.35 : 0.9} /></mesh></group>;
/** Cerca em volta do terreno: `p` 0–1 de altura. */
const Cer: React.FC<{ p: number; k: string }> = ({ p, k }) => p < 0.03 ? null : <group scale={[1, p, 1]}>{[[0, -0.95, 3.5, 0.07], [0, 0.95, 3.5, 0.07], [-1.72, 0, 0.07, 1.9], [1.72, 0, 0.07, 1.9]].map(([x, z, w, d], i) => <Cb key={i} p={[x, 0.2, z]} a={[w, 0.28, d]} cor={k} b={0.95} />)}</group>;
/** Pilha de moedas: `n` moedas. */
const Moe: React.FC<{ n: number; k: string }> = ({ n, k }) => <group>{Array.from({ length: n }, (_, i) => <mesh key={i} position={[(i % 2) * 0.03, 0.07 + i * 0.13, 0]}><cylinderGeometry args={[0.27, 0.27, 0.11, 32]} /><Mt cor={k} b={0.8} /></mesh>)}</group>;
/** Placa de anúncio com casa e faixa de texto. */
const Anc: React.FC<{ k: string }> = ({ k }) => <group><Cb p={[-0.75, 0.4, 0]} a={[0.08, 0.8, 0.08]} cor="#8E9096" b={0.2} /><Cb p={[0.75, 0.4, 0]} a={[0.08, 0.8, 0.08]} cor="#8E9096" b={0.2} /><Cb p={[0, 1.15, 0]} a={[2.1, 1.3, 0.08]} cor={PAPEL} b={0.5} /><group position={[-0.5, 0.95, 0.08]} scale={[0.7, 0.62, 0.12]}><Csa k="#8E9096" /></group><group position={[0.5, 0.95, 0.08]} scale={[0.7, 0.62, 0.12]}><Csa k={A.hex} /></group><Cb p={[0, 0.7, 0.06]} a={[1.8, 0.22, 0.03]} cor={k} b={k === "#C9CDD4" ? 0.35 : 0.95} /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iO = ini(tl, "oferta") - 0.05, iP = ini(tl, "papel") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iR = c.a_prefeitura - 0.6, iL = c.a_lei - 1.4, iG = c.a_ganha - 0.6, iQ = c.a_paga - 0.7, iN = c.a_anuncio - 1.0, iF = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const ac = (k: number) => t > k - 0.3;
  const kk = (k: number) => (ac(k) ? A.hex : "#C9CDD4");
  const RT: V3 = [0, -0.24, 0];
  const cai = 1 - 0.99 * prog(t, c.v_cartorio - 0.5, 0.6, ease.inOut);
  const abre = 0.32 * prog(t, c.a_prefeitura + 0.2, 0.7, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iO ? <group position={[0.1, 0.08, 0]} rotation={RT}><Lte f={t > 0.9 ? A.hex : PAPEL} /></group> : null}
        {t > iO && t < iP ? <group position={[0.1, 0.08, 0]} rotation={RT}><Lte f={A.hex} c={ac(c.t_corredor) ? A.hex : "#C9CDD4"} /><group position={[-0.05, 0.12, 0.35]}><Boneco pos={[0, 0, 0]} rot={-0.5} escala={0.85} surge={1} gravata={false} acende={ac(c.t_frente) ? 1 : 0.4} mat={ac(c.t_frente) ? "aceso" : "argila"} pose="aponta" /></group></group> : null}
        {t > iP && t < iV ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.85, 0, 0.1]} scale={1.28}><Mat k={ac(c.p_matricula) ? AL : "#C9CDD4"} n={2} /></group><group position={[1.0, 0, -0.05]} scale={1.05}><Bco k={ac(c.p_banco) ? AL : "#C9CDD4"} /></group></group> : null}
        {t > iV && t < iA ? <group position={[0.1, 0.08, 0]} rotation={RT}><Lte h={cai} a={ac(c.v_duas) ? A.hex : PAPEL} f={ac(c.v_duas) ? A.hex : PAPEL} s={ac(c.v_cartorio) ? AL : "#8E9096"} /></group> : null}
        {t > iA && t < iR ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0.5, 0, 0]} scale={1.45}><Mat k={kk(c.a_matricula)} n={2} /></group><Boneco pos={[-0.95, 0, 0.45]} rot={0.6} escala={1.15} surge={1} acende={0.8} mat="aceso" pose="aponta" /></group> : null}
        {t > iR && t < iL ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.35 - abre, 0, 0]}><Cb p={[-0.55, 0.08, 0]} a={[2.0, 0.16, 1.7]} cor={kk(c.a_prefeitura + 0.4)} b={0.6} /><group position={[-0.6, 0.16, 0]} scale={1.02}><Csa /></group></group><group position={[0.7 + abre, 0, 0]}><Cb p={[0.35, 0.08, 0]} a={[1.2, 0.16, 1.7]} cor={ac(c.a_pequena) ? AL : kk(c.a_prefeitura + 0.4)} b={0.7} /><group position={[0.35, 0.16, 0]} scale={1.02}><Csa /></group></group></group> : null}
        {t > iL && t < iG ? <group position={[0.1, 0.08, 0]} rotation={RT}><Lte /><Cer p={prog(t, c.a_lei - 0.4, 0.7, ease.out)} k={A.hex} /></group> : null}
        {t > iG && t < iQ ? <group position={[0.1, 0.08, 0]} rotation={RT}><Lte c={kk(c.a_passagem)} /><Cer p={1} k="#C9CDD4" />{[-0.9, 0.9].map((x) => <group key={x} position={[x + 0.1, 1.42, -0.1]} scale={0.62 * Math.max(0.01, pula(c.a_ganha))}><Mat k={A.hex} /></group>)}</group> : null}
        {t > iQ && t < iN ? <group position={[0, 0.08, 0]} rotation={RT}>{[3, 5, 7].map((n, i) => <group key={n} position={[-1.35 + i * 0.68, 0, 0.1]}><Moe n={Math.max(1, Math.round(n * prog(t, iQ, 0.9, ease.linear)))} k={kk(c.a_paga)} /></group>)}<group position={[1.05, 0, 0]} scale={1.2}><Mat k={kk(c.a_paga + 0.9)} /></group></group> : null}
        {t > iN && t < iF ? <group position={[0, 0.08, 0]} rotation={RT}><group scale={1.12}><Anc k={kk(c.a_anuncio + 0.6)} /></group></group> : null}
        {t > iF ? <group position={[0.1, 0.08, 0]} rotation={RT}><Lte pa={ac(c.d_portas) ? A.hex : undefined} pf={ac(c.d_portas) ? A.hex : undefined} />{[-0.9, 0.9].map((x) => <group key={x} position={[x + 0.1, 1.42, -0.1]} scale={0.62 * Math.max(0.01, pula(c.d_matriculas))}><Mat k={A.hex} /></group>)}</group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={(t > iA && t < iQ) || t > iF ? 0.5 : 0} />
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
    { id: "b1", pos: T, texto: "CORREDOR SEPARADO", tom: "acento", p: ate(c.t_corredor - 0.2, c.t_frente - 1.5) },
    { id: "b2", pos: T, texto: "A DONA NA FRENTE", tom: "neutra", p: ate(c.t_frente - 0.6, c.p_matricula - 2.6) },
    { id: "p1", pos: T, texto: "1 MATRÍCULA", tom: "alerta", p: ate(c.p_matricula - 0.3, c.p_banco - 1.4) },
    { id: "p2", pos: T, texto: "O BANCO PODE TRAVAR", tom: "alerta", p: ate(c.p_banco - 0.2, c.v_duas - 1.2) },
    { id: "v1", pos: T, texto: "VOCÊ VÊ 2 CASAS", tom: "acento", p: ate(c.v_duas - 0.4, c.v_cartorio - 0.35) },
    { id: "v2", pos: T, texto: "1 TERRENO", tom: "alerta", p: ate(c.v_cartorio + 0.1, c.v_cartorio + 1.3) },
    { id: "d1", pos: T, texto: "LEIA ANTES", tom: "acento", p: ate(c.a_matricula - 0.6, c.a_prefeitura - 0.75) },
    { id: "d2", pos: T, texto: "NA PREFEITURA", tom: "acento", p: ate(c.a_prefeitura - 0.2, c.a_pequena - 0.9) },
    { id: "d3", pos: T, texto: "PEQUENA DEMAIS?", tom: "alerta", p: ate(c.a_pequena - 0.4, c.a_lei - 1.55) },
    { id: "d4", pos: T, texto: "SE A CIDADE ACEITAR", tom: "acento", p: ate(c.a_lei + 0.4, c.a_ganha - 0.8) },
    { id: "d5", pos: T, texto: "PAGA QUEM?", tom: "neutra", p: ate(c.a_paga - 0.2, c.a_paga + 0.9) },
    { id: "d6", pos: T, texto: "ESCREVA NA PROPOSTA", tom: "acento", p: ate(c.a_paga + 1.1, c.a_anuncio - 1.15) },
    { id: "d7", pos: T, texto: "SEM MATRÍCULA PRÓPRIA", tom: "acento", p: ate(c.a_anuncio + 1.6, c.d_portas - 0.9) },
  ];
};
