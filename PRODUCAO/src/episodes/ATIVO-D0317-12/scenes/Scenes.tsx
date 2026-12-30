import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, Instituicao, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0317-12 — "E se a casa tiver um poço?" (grade 17/03/2027 · 12h · E SE…? · Maquete 3D).
 * Casa com poço → piscina e horta → terreno em corte com a mesma água sob três lotes → estado, autorização e cadastro → folha que passa de dono → papel do poço → copo e laboratório → bomba, jato e areia → fossa e água da rua → anúncio com dois itens → poço com papel × sem papel.
 * Hipótese ilustrativa. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>E se tiver <G>um poço?</G></> },
  { de: ini(tl, "adorou") + 0.1, atm: "explicacao", chip: "O COMPRADOR", titulo: <>Ele <G>adorou</G></> },
  { de: ini(tl, "estado") + 0.1, atm: "neutra", chip: "DEBAIXO DA TERRA", titulo: <>De quem é <G>a água?</G></> },
  { de: c.p_estado - 1.6, atm: "explicacao", chip: "QUEM CUIDA", titulo: <>É <G>o estado</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "O PROBLEMA", titulo: <>Muda de <G>dono</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "solucao", chip: "PEDIDO 1", titulo: <>O papel <G>do poço</G></> },
  { de: c.a_analise - 0.75, atm: "explicacao", chip: "PEDIDO 2", titulo: <>Análise <G>da água</G></> },
  { de: c.a_bomba - 0.9, atm: "solucao", chip: "PEDIDO 3", titulo: <>Ligue <G>a bomba</G></> },
  { de: c.a_fossa - 1.4, atm: "neutra", chip: "PERGUNTE", titulo: <>Fossa e <G>água da rua</G></> },
  { de: c.a_anuncio - 0.75, atm: "solucao", chip: "NO ANÚNCIO", titulo: <>Aí, sim, <G>escreva</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>Com papel, <G>vantagem</G></> },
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
  { t: c.h_poco, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_conta, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_problema, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_piscina, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_horta, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_terra, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_estado, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_autorizacao, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_cadastro, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_dono, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_casa, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_documento, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_analise, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_bacteria, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_bomba, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_areia, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_fossa, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_rua, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_anuncio, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_vantagem, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_duvida, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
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
/** Folha em pé (0,85 × 1,15): `k` cor do cabeçalho; `nm` 0–1 acende a linha do meio; `se` selo. */
export const Flh: React.FC<{ k?: string; nm?: number; se?: boolean }> = ({ k = "#8E9096", nm = 0, se }) => <group><Cb p={[0, 0.6, 0]} a={[0.85, 1.15, 0.06]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.06, 0.04]} a={[0.85, 0.22, 0.03]} cor={k} b={k === "#8E9096" ? 0.2 : 0.9} />{[0.8, 0.48, 0.34].map((y) => <Cb key={y} p={[0, y, 0.04]} a={[0.62, 0.05, 0.02]} cor="#8E9096" b={0.2} />)}<Cb p={[0, 0.64, 0.04]} a={[0.66, 0.05 + 0.09 * nm, 0.02 + 0.02 * nm]} cor={nm > 0.4 ? A.hex : "#8E9096"} b={0.2 + 0.7 * nm} />{se ? <mesh position={[0.24, 0.17, 0.06]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.12, 0.12, 0.05, 24]} /><Mt cor={A.hex} b={1} /></mesh> : null}</group>;
/** Cilindro com raio `r`, altura `h` e base em `p`. */
const Cil: React.FC<{ p: V3; r: number; h: number; cor: string; b?: number; r2?: number }> = ({ p, r, h, cor, b = 0.2, r2 }) => <mesh position={[p[0], p[1] + h / 2, p[2]]}><cylinderGeometry args={[r2 ?? r, r, h, 36]} /><Mt cor={cor} b={b} /></mesh>;
/** Bolinha. */
const Bol: React.FC<{ p: V3; r: number; cor: string; b?: number }> = ({ p, r, cor, b = 0.8 }) => <mesh position={p}><sphereGeometry args={[r, 20, 16]} /><Mt cor={cor} b={b} /></mesh>;
/** Poço com telhadinho e balde (~1,1 de largura, 1,5 de altura): `on` 0–1 acende a água. */
export const Pco: React.FC<{ on: number }> = ({ on }) => <group><Cil p={[0, 0, 0]} r={0.46} h={0.5} cor="#C9CDD4" b={0.3} />{[0.12, 0.3].map((y) => <mesh key={y} position={[0, y, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.465, 0.018, 10, 40]} /><Mt cor="#8E9096" b={0.2} /></mesh>)}<Cil p={[0, 0.49, 0]} r={0.36} h={0.03} cor={on > 0.3 ? A.hex : "#59606E"} b={0.1 + 0.9 * on} />{[-0.44, 0.44].map((x) => <Cb key={x} p={[x, 0.75, 0]} a={[0.08, 0.95, 0.08]} cor="#8E9096" b={0.2} />)}{[1, -1].map((l) => <Cb key={l} p={[0, 1.3, l * 0.2]} a={[1.15, 0.07, 0.5]} cor={PAPEL} b={0.5} r={[l * 0.6, 0, 0]} />)}<Cb p={[0, 1.02, 0]} a={[0.9, 0.06, 0.06]} cor="#8E9096" b={0.2} /><Cb p={[0, 0.9, 0]} a={[0.025, 0.26, 0.025]} cor={PAPEL} b={0.4} /><Cil p={[0, 0.62, 0]} r={0.1} r2={0.13} h={0.18} cor="#C9CDD4" b={0.4} /></group>;
/** Piscina (1,5 × 0,85). */
const Psn: React.FC<{ t: number }> = ({ t }) => <group><Cb p={[0, 0.07, 0]} a={[1.5, 0.14, 0.95]} cor={PAPEL} b={0.5} /><Cb p={[0, 0.13, 0]} a={[1.28, 0.05, 0.73]} cor={A.hex} b={0.75} />{[-0.3, 0.05, 0.38].map((x, i) => <Cb key={x} p={[x, 0.165, -0.18 + 0.18 * i + 0.03 * Math.sin(t * 2 + i)]} a={[0.32, 0.015, 0.04]} cor={PAPEL} b={0.7} />)}</group>;
/** Horta: canteiro com nove pés (`p` 0–1 cresce). */
const Hrt: React.FC<{ p: number }> = ({ p }) => <group><Cb p={[0, 0.08, 0]} a={[1.15, 0.16, 0.85]} cor="#59606E" b={0.1} />{[-0.36, 0, 0.36].map((x) => [-0.24, 0, 0.24].map((z) => <Bol key={`${x}${z}`} p={[x, 0.17 + 0.09 * p, z]} r={0.04 + 0.08 * p} cor={A.hex} b={0.6} />))}</group>;
/** Terreno em corte: três lotes com a mesma faixa de água por baixo (`p` 0–1 acende). */
const Crt: React.FC<{ t: number; p: number }> = ({ t, p }) => <group><Cb p={[0, 0.2, 0]} a={[3.7, 0.4, 1.3]} cor="#59606E" b={0.08} /><Cb p={[0, 0.55, 0]} a={[3.7, 0.3, 1.3]} cor={p > 0.3 ? A.hex : "#8E9096"} b={0.15 + 0.7 * p} /><Cb p={[0, 0.92, 0]} a={[3.7, 0.44, 1.3]} cor="#8E9096" b={0.12} />{[0, 1, 2, 3, 4].map((i) => <Cb key={i} p={[-1.7 + ((t * 0.5 + i * 0.7) % 3.4), 0.55 + (i % 2 ? 0.06 : -0.06), 0.665]} a={[0.34, 0.035, 0.02]} cor={PAPEL} b={0.8} />)}{[-1.22, 0, 1.22].map((x, i) => <group key={x}><Casa pos={[x, 1.14, -0.15]} escala={0.58} surge={1} acende={0.5} mat={i === 1 ? "aceso" : "argila"} duasAguas />{i < 2 ? <Cb p={[x + 0.61, 1.2, 0]} a={[0.04, 0.14, 1.3]} cor={PAPEL} b={0.6} /> : null}</group>)}<Cb p={[0.42, 0.95, 0.66]} a={[0.09, 0.5, 0.03]} cor={PAPEL} b={0.7} /></group>;
/** Copo com água (~0,9 de altura): `n` 0–1 mostra os pontos. */
const Cpo: React.FC<{ n: number }> = ({ n }) => <group><Cil p={[0, 0, 0]} r={0.36} r2={0.44} h={0.08} cor={PAPEL} b={0.6} /><mesh position={[0, 0.62, 0]}><cylinderGeometry args={[0.5, 0.38, 1.15, 40, 1, true]} /><meshStandardMaterial color={PAPEL} transparent opacity={0.22} side={2} /></mesh><mesh position={[0, 0.5, 0]}><cylinderGeometry args={[0.44, 0.37, 0.84, 40]} /><meshStandardMaterial color={A.hex} transparent opacity={0.42} emissive={A.hex} emissiveIntensity={0.25} depthWrite={false} /></mesh><mesh position={[0, 1.19, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.5, 0.025, 12, 44]} /><Mt cor={PAPEL} b={0.8} /></mesh>{n > 0.03 ? ([[-0.2, 0.35], [0.12, 0.28], [0.22, 0.55], [-0.08, 0.62], [-0.26, 0.72], [0.1, 0.8]] as [number, number][]).map(([x, y], i) => <Bol key={i} p={[x, y, 0.42]} r={0.055 * n} cor={AL} b={1} />) : null}</group>;
/** Microscópio (~1,2 de altura). */
const Mic: React.FC = () => <group><Cb p={[0, 0.05, 0]} a={[0.7, 0.1, 0.55]} cor="#8E9096" b={0.2} /><Cb p={[-0.24, 0.55, 0]} a={[0.13, 0.95, 0.16]} cor="#C9CDD4" b={0.35} /><Cb p={[0.06, 0.42, 0]} a={[0.5, 0.06, 0.42]} cor="#8E9096" b={0.2} /><Cb p={[0.06, 0.47, 0]} a={[0.18, 0.04, 0.18]} cor={A.hex} b={0.9} /><Cb p={[-0.02, 0.96, 0]} a={[0.5, 0.12, 0.16]} cor="#C9CDD4" b={0.35} /><Cil p={[0.1, 0.62, 0]} r={0.08} h={0.62} cor={PAPEL} b={0.5} /></group>;
/** Bomba com cano e jato: `j` 0–1 força; `a` 0–1 areia. */
const Bmb: React.FC<{ t: number; j: number; a: number }> = ({ t, j, a }) => <group><Cb p={[-1.0, 0.1, 0]} a={[0.95, 0.12, 0.6]} cor="#59606E" b={0.1} /><mesh position={[-1.0, 0.45, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.27, 0.27, 0.8, 36]} /><Mt cor="#C9CDD4" b={0.35} /></mesh><Bol p={[-1.0, 0.8, 0]} r={0.07} cor={j > 0.3 ? A.hex : AL} b={1} /><Cb p={[-0.4, 0.45, 0]} a={[0.5, 0.15, 0.15]} cor="#8E9096" b={0.2} /><Cb p={[-0.16, 0.85, 0]} a={[0.15, 0.95, 0.15]} cor="#8E9096" b={0.2} /><Cb p={[0.03, 1.3, 0]} a={[0.5, 0.15, 0.15]} cor="#8E9096" b={0.2} />{j > 0.03 ? Array.from({ length: 22 }, (_, i) => { const k = (t * 1.3 + i / 22) % 1; const sj = a > 0.3 && i % 3 === 0; return <Bol key={i} p={[0.3 + 0.78 * k * j, 1.3 - 0.98 * k * k, 0.05 * Math.sin(i * 2.3)]} r={sj ? 0.075 : 0.085} cor={sj ? AL : A.hex} b={0.9} />; }) : null}<Cil p={[1.05, 0.02, 0]} r={0.36} r2={0.44} h={0.44} cor={PAPEL} b={0.45} /><Cil p={[1.05, 0.44, 0]} r={0.38} h={0.03} cor={A.hex} b={0.3 + 0.6 * j} />{a > 0.03 ? [0, 1, 2, 3, 4, 5].map((i) => <Bol key={i} p={[1.05 + 0.22 * Math.cos(i * 1.05), 0.49, 0.22 * Math.sin(i * 1.05)]} r={0.06 * a} cor={AL} b={0.9} />) : null}</group>;
/** Torneira da rua em pé: `on` 0–1. */
const Trn: React.FC<{ on: number }> = ({ on }) => <group><Cb p={[0, 0.45, 0]} a={[0.13, 0.9, 0.13]} cor="#8E9096" b={0.2} /><Cb p={[0.16, 0.86, 0]} a={[0.4, 0.13, 0.13]} cor="#C9CDD4" b={0.4} /><Cb p={[0.33, 0.76, 0]} a={[0.13, 0.16, 0.13]} cor="#C9CDD4" b={0.4} /><Cb p={[0.12, 1.0, 0]} a={[0.3, 0.06, 0.06]} cor={on > 0.4 ? A.hex : "#8E9096"} b={0.2 + 0.8 * on} />{on > 0.1 ? [0, 1, 2].map((i) => <Bol key={i} p={[0.33, 0.6 - 0.2 * i, 0]} r={0.06 * on} cor={A.hex} b={0.9} />) : null}</group>;
/** Placa de anúncio em dois pés (1,7 × 1,1): `n` 0–2 itens marcados. */
const Anu: React.FC<{ n: number }> = ({ n }) => <group>{[-0.62, 0.62].map((x) => <Cb key={x} p={[x, 0.4, -0.04]} a={[0.1, 0.8, 0.1]} cor="#8E9096" b={0.2} />)}<Cb p={[0, 1.15, 0]} a={[1.75, 1.15, 0.08]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.62, 0.05]} a={[1.75, 0.22, 0.03]} cor={A.hex} b={0.9} />{[1.28, 0.88].map((y, i) => <group key={y} position={[0, y, 0.05]}><mesh position={[-0.62, 0, 0.02]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.13, 0.13, 0.05, 28]} /><Mt cor={n > i ? A.hex : "#C9CDD4"} b={n > i ? 1 : 0.2} /></mesh>{n > i ? <><Cb p={[-0.65, -0.015, 0.06]} a={[0.08, 0.03, 0.03]} cor={DS.cor.acento.ink} b={0.1} r={[0, 0, -0.8]} /><Cb p={[-0.59, 0.01, 0.06]} a={[0.13, 0.03, 0.03]} cor={DS.cor.acento.ink} b={0.1} r={[0, 0, 0.85]} /></> : null}<Cb p={[0.16, 0, 0.01]} a={[1.1, n > i ? 0.13 : 0.09, 0.03]} cor={n > i ? "#59606E" : "#C9CDD4"} b={0.15} /></group>)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iT = ini(tl, "adorou") - 0.05, iE = ini(tl, "estado") - 0.05, iG = c.p_estado - 1.65, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iL = c.a_analise - 0.8, iB = c.a_bomba - 0.95, iF = c.a_fossa - 1.45, iN = c.a_anuncio - 0.8, iD = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const passa = prog(t, c.v_dono - 1.0, 1.0, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iT ? <>
          <Casa pos={[-0.85, 0.08, -0.45]} escala={1.15} surge={1} acende={0.6} mat="argila" duasAguas />
          <group position={[0.95, 0.08, 0.35]} scale={0.7 + 0.45 * pula(c.h_poco)}><Pco on={0.3 + 0.7 * pula(c.h_poco)} /></group>
          {pula(c.h_conta) > 0.03 ? <group position={[-0.25, 0.08, 0.95]} scale={0.8 * pula(c.h_conta)}><Flh k={t > c.h_problema - 0.3 ? AL : A.hex} /></group> : null}
        </> : null}
        {t > iT && t < iE ? <>
          <Casa pos={[-1.05, 0.08, -0.65]} escala={1.05} surge={1} acende={0.8} mat="argila" duasAguas />
          <group position={[1.35, 0.08, -0.75]} scale={0.85}><Pco on={1} /></group>
          <group position={[0.7, 0.08, 0.6]} scale={0.3 + 0.8 * pula(c.t_piscina)}><Psn t={t} /></group>
          <group position={[-1.15, 0.08, 0.75]} scale={0.35 + 0.65 * pula(c.t_horta)}><Hrt p={pula(c.t_horta + 0.2)} /></group>
          <Boneco pos={[-0.25, 0.08, 0.2]} rot={0.3} escala={0.95} surge={1} gravata={false} acende={0.6} mat="argila" pose="bracos" />
        </> : null}
        {t > iE && t < iG ? <group position={[0, 0.08, 0]}><Crt t={t} p={pula(c.p_terra - 0.2)} /></group> : null}
        {t > iG && t < iV ? <>
          <Instituicao pos={[-0.95, 0.08, -0.6]} escala={0.86} surge={1} acende={0.3 + 0.6 * pula(c.p_estado)} />
          <group position={[-0.75, 0.08, 0.85]} scale={0.72}><Pco on={0.7} /></group>
          <group position={[0.65, 0.08, 0.5]} scale={0.75 + 0.35 * pula(c.p_autorizacao)}><Flh k={pula(c.p_autorizacao) > 0.4 ? A.hex : "#8E9096"} se={pula(c.p_autorizacao) > 0.4} /></group>
          <group position={[1.5, 0.08, 0.1]} scale={0.75 + 0.35 * pula(c.p_cadastro)}><Flh k="#C9CDD4" nm={pula(c.p_cadastro)} /></group>
        </> : null}
        {t > iV && t < iA ? <>
          <Casa pos={[0, 0.08, -0.7]} escala={1.08} surge={1} acende={0.2 + 0.6 * pula(c.v_casa)} mat="argila" duasAguas />
          <Boneco pos={[-1.4, 0.08, 0.45]} rot={0.5} escala={1.15} surge={1} gravata={false} acende={0.3} mat="grafite" pose={passa > 0.5 ? "pe" : "aponta"} />
          <Boneco pos={[1.4, 0.08, 0.45]} rot={-0.5} escala={1.15} surge={1} gravata={false} acende={0.6} mat="argila" pose={passa > 0.8 ? "bracos" : "pe"} />
          <group position={[-0.75 + 1.5 * passa, 0.12 + 0.5 * Math.sin(Math.PI * passa), 0.85]} scale={0.95}><Flh k={AL} /></group>
        </> : null}
        {t > iA && t < iL ? <>
          <group position={[-1.0, 0.08, 0]} scale={1.2}><Pco on={0.8} /></group>
          <group position={[0.35, 0.08, 0.35]} scale={0.8 + 0.5 * pula(c.a_documento)}><Flh k={A.hex} se={pula(c.a_documento) > 0.4} /></group>
          <Boneco pos={[1.45, 0.08, 0.3]} rot={-0.5} escala={1.1} surge={1} acende={0.8} mat="aceso" pose="aponta" />
        </> : null}
        {t > iL && t < iB ? <>
          <group position={[-0.75, 0.08, 0.2]} scale={1.25}><Cpo n={pula(c.a_bacteria)} /></group>
          <group position={[0.95, 0.08, 0]} scale={1.3}><Mic /></group>
        </> : null}
        {t > iB && t < iF ? <group position={[0, 0.08, 0.1]} scale={1.12}><Bmb t={t} j={prog(t, c.a_bomba - 0.1, 0.5)} a={pula(c.a_areia)} /></group> : null}
        {t > iF && t < iN ? <>
          <Casa pos={[0, 0.08, -0.7]} escala={1.02} surge={1} acende={0.5} mat="argila" duasAguas />
          <group position={[-1.35, 0.08, 0.5]} scale={0.95}><Pco on={0.7} /></group>
          <group position={[0.25, 0.08, 0.75]} scale={0.7 + 0.4 * pula(c.a_fossa)}><Cil p={[0, 0, 0]} r={0.42} h={0.1} cor="#8E9096" /><Cil p={[0, 0.1, 0]} r={0.34} h={0.05} cor={pula(c.a_fossa) > 0.4 ? AL : "#59606E"} b={0.1 + 0.7 * pula(c.a_fossa)} /></group>
          {pula(c.a_fossa) > 0.03 ? <Cb p={[-0.52, 0.12, 0.95]} a={[0.75 * pula(c.a_fossa), 0.05, 0.06]} cor={PAPEL} b={0.9} /> : null}
          <group position={[1.35, 0.08, 0.5]} scale={0.95 + 0.25 * pula(c.a_rua)}><Trn on={pula(c.a_rua)} /></group>
        </> : null}
        {t > iN && t < iD ? <>
          <group position={[0.15, 0.08, 0]} scale={1.15}><Anu n={(t > c.a_anuncio + 0.3 ? 1 : 0) + (t > c.a_anuncio + 1.5 ? 1 : 0)} /></group>
          <group position={[-1.45, 0.08, 0.55]} scale={0.85}><Pco on={1} /></group>
          <Boneco pos={[1.55, 0.08, 0.6]} rot={-0.5} escala={1.0} surge={1} acende={0.8} mat="aceso" pose="aponta" />
        </> : null}
        {t > iD ? <>
          <group position={[-1.25, 0.08, -0.25]} scale={0.95 + 0.15 * pula(c.d_vantagem)}><Pco on={pula(c.d_vantagem)} /></group>
          <group position={[-0.45, 0.08, 0.6]} scale={0.95}><Flh k={A.hex} se /></group>
          <group position={[1.15, 0.08, -0.05]} scale={0.95 + 0.15 * pula(c.d_duvida)}><Pco on={0} /></group>
          {pula(c.d_duvida) > 0.03 ? <group position={[1.15, 0.55, 0.62]} scale={0.75 * pula(c.d_duvida)}>{[0.78, -0.78].map((r) => <Cb key={r} p={[0, 0, 0]} a={[1.0, 0.18, 0.1]} cor={AL} b={0.95} r={[0, 0, r]} />)}</group> : null}
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={(t > iA && t < iL) || (t > iB && t < iF) || t > iN ? 0.5 : 0} />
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
  const T: V3 = [0.0, 2.75, -0.4];
  return [
    { id: "a1", pos: T, texto: "UM POÇO NO QUINTAL", tom: "neutra", p: ate(0.2, c.h_conta - 1.0) },
    { id: "a2", pos: T, texto: "ÁGUA SEM CONTA", tom: "acento", p: ate(c.h_conta - 0.5, c.h_problema - 1.4) },
    { id: "a3", pos: T, texto: "VANTAGEM OU PROBLEMA?", tom: "alerta", p: ate(c.h_problema - 0.9, c.t_piscina - 2.1) },
    { id: "b1", pos: T, texto: "PISCINA E HORTA", tom: "neutra", p: ate(c.t_piscina - 1.3, c.p_terra - 1.8) },
    { id: "p1", pos: T, texto: "NÃO É DO DONO", tom: "alerta", p: ate(c.p_terra - 0.3, c.p_estado - 1.8) },
    { id: "p2", pos: T, texto: "QUEM CUIDA É O ESTADO", tom: "neutra", p: ate(c.p_estado - 1.1, c.p_autorizacao - 1.0) },
    { id: "p3", pos: T, texto: "PRECISA AUTORIZAR", tom: "acento", p: ate(c.p_autorizacao - 0.5, c.p_cadastro - 0.6) },
    { id: "p4", pos: T, texto: "OU, PELO MENOS, CADASTRO", tom: "acento", p: ate(c.p_cadastro - 0.15, c.v_dono - 2.2) },
    { id: "v1", pos: T, texto: "VAI JUNTO COM A CASA", tom: "alerta", p: ate(c.v_dono - 0.6, c.a_documento - 2.95) },
    { id: "d1", pos: T, texto: "PEÇA AO VENDEDOR", tom: "acento", p: ate(c.a_documento - 1.8, c.a_analise - 0.9) },
    { id: "d2", pos: T, texto: "DE LABORATÓRIO", tom: "acento", p: ate(c.a_analise - 0.1, c.a_bacteria - 1.6) },
    { id: "d3", pos: T, texto: "TRANSPARENTE NÃO BASTA", tom: "alerta", p: ate(c.a_bacteria - 1.1, c.a_bomba - 1.05) },
    { id: "d4", pos: T, texto: "DEIXE CORRER", tom: "acento", p: ate(c.a_bomba - 0.1, c.a_areia - 0.9) },
    { id: "d5", pos: T, texto: "VEIO COM AREIA?", tom: "alerta", p: ate(c.a_areia - 0.45, c.a_fossa - 1.5) },
    { id: "d6", pos: T, texto: "ONDE FICA A FOSSA?", tom: "neutra", p: ate(c.a_fossa - 0.8, c.a_rua - 1.0) },
    { id: "d7", pos: T, texto: "TEM ÁGUA DA RUA?", tom: "neutra", p: ate(c.a_rua - 0.55, c.a_anuncio - 0.85) },
    { id: "d8", pos: T, texto: "POÇO CADASTRADO", tom: "acento", p: ate(c.a_anuncio + 0.1, c.a_anuncio + 1.05) },
    { id: "d9", pos: T, texto: "ÁGUA ANALISADA", tom: "acento", p: ate(c.a_anuncio + 1.4, c.d_vantagem - 1.3) },
    { id: "e1", pos: T, texto: "COM PAPEL: VANTAGEM", tom: "acento", p: ate(c.d_vantagem - 0.8, c.d_duvida - 0.9) },
    { id: "e2", pos: T, texto: "SEM PAPEL: DÚVIDA", tom: "alerta", p: ate(c.d_duvida - 0.45, c.cta_quer - 0.1) },
  ];
};
