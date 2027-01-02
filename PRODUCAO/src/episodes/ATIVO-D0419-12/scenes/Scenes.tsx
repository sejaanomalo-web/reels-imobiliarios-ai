import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0419-12 — "E se ele casasse no meio da compra?" (grade 19/04/2027 · 12h · E SE…? · Maquete 3D).
 * Um cliente, depois dois → três paradas: proposta, festa, escritura → mesa do cartório e aliança → mesma casa, dois compradores → pergunta no começo → banco → cartório e certidão → regime em três caixas → parcelas → advogado → ordem das datas → caixa-surpresa → convite para banco e cartório.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Casou <G>no meio</G></> },
  { de: ini(tl, "festa") + 0.1, atm: "explicacao", chip: "TRÊS DATAS", titulo: <>Festa <G>no caminho</G></> },
  { de: ini(tl, "cartorio") + 0.1, atm: "tensao", chip: "NO DIA DE ASSINAR", titulo: <>Ninguém <G>contou</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A MESMA CASA", titulo: <>Mudou <G>quem compra</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "solucao", chip: "LOGO NO COMEÇO", titulo: <>Vai <G>casar?</G></> },
  { de: c.a_banco - 0.9, atm: "explicacao", chip: "1 · AVISE", titulo: <>O <G>banco</G></> },
  { de: c.a_cartorio - 0.9, atm: "explicacao", chip: "2 · AVISE", titulo: <>O <G>cartório</G></> },
  { de: c.a_regime - 0.6, atm: "explicacao", chip: "3 · PERGUNTE", titulo: <>Qual é <G>o regime?</G></> },
  { de: c.a_parcelas - 1.2, atm: "dilema", chip: "DEPOIS DA FESTA", titulo: <>Quem <G>paga?</G></> },
  { de: c.a_advogado - 2.0, atm: "explicacao", chip: "FICOU DÚVIDA?", titulo: <>Os dois <G>juntos</G></> },
  { de: c.a_ordem - 0.9, atm: "solucao", chip: "ESCOLHAM", titulo: <>Qual vem <G>antes?</G></> },
  { de: c.a_surpresa - 1.5, atm: "tensao", chip: "O QUE NÃO SERVE", titulo: <>A <G>surpresa</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A LIÇÃO", titulo: <>Convide <G>os dois</G></> },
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
  { t: c.h_cliente, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_casasse, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_solteiro, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_escritura, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_festa, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_ninguem, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_cartorio, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_alianca, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_casa, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_mudou, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_casar, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_banco, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cartorio, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_certidao, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_regime, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_parcelas, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_advogado, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_ordem, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_surpresa, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_lista, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_banco, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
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
/** Casa (base em 0, ~1,7 × 2): `k` cor do telhado. */
const Csa: React.FC<{ p: V3; e?: number; k: string }> = ({ p, e = 1, k }) => <group position={p} scale={e}><Cb p={[0, 0.6, 0]} a={[1.6, 1.2, 1.2]} cor={PAPEL} b={0.35} /><mesh position={[0, 1.55, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[1.34, 0.76, 4]} /><Mt cor={k} b={0.5} /></mesh><Cb p={[0, 0.4, 0.61]} a={[0.4, 0.8, 0.05]} cor="#59606E" b={0.4} />{[-0.52, 0.52].map((x) => <Cb key={x} p={[x, 0.72, 0.61]} a={[0.34, 0.34, 0.05]} cor="#6E86B0" b={0.5} />)}</group>;
/** Duas alianças entrelaçadas (centro em 0). */
const Anl: React.FC<{ p: V3; e?: number; k: string }> = ({ p, e = 1, k }) => <group position={p} scale={e}>{[-0.2, 0.2].map((x, i) => <mesh key={x} position={[x, 0, 0]} rotation={[0, i ? 0.5 : -0.5, 0]}><torusGeometry args={[0.32, 0.065, 20, 48]} /><Mt cor={k} b={0.75} /></mesh>)}</group>;
/** Arco da festa com flores (base em 0, ~1,6 × 2,1): `k` cor das alianças. */
export const Alt: React.FC<{ p?: V3; e?: number; k: string }> = ({ p = [0, 0, 0], e = 1, k }) => <group position={p} scale={e}>{[-0.72, 0.72].map((x) => <Cb key={x} p={[x, 0.7, 0]} a={[0.12, 1.4, 0.12]} cor="#A98A6A" b={0.5} />)}<mesh position={[0, 1.38, 0]}><torusGeometry args={[0.72, 0.07, 16, 48, Math.PI]} /><Mt cor="#A98A6A" b={0.5} /></mesh>{[0.02, 0.17, 0.33, 0.5, 0.67, 0.83, 0.98].map((q, i) => <mesh key={q} position={[0.72 * Math.cos(Math.PI * q), 1.38 + 0.72 * Math.sin(Math.PI * q), 0.05]}><sphereGeometry args={[i % 2 ? 0.17 : 0.13, 20, 20]} /><Mt cor={i % 2 ? "#C98C94" : PAPEL} b={0.55} /></mesh>)}<Anl p={[0, 1.24, 0.1]} e={0.72} k={k} /></group>;
/** Folha em pé (base em 0, ~1 × 1,4): `k` faixa, `s` selo. */
const Flh: React.FC<{ p: V3; e?: number; k: string; s?: boolean }> = ({ p, e = 1, k, s = false }) => <group position={p} scale={e}><group rotation={[-0.14, 0, 0]}><Cb p={[0, 0.74, 0]} a={[1.05, 1.42, 0.07]} cor={PAPEL} b={0.5} /><Cb p={[0, 1.3, 0.05]} a={[1.05, 0.28, 0.03]} cor={k} b={0.7} />{[0.96, 0.76, 0.56].map((y, i) => <Cb key={y} p={[i === 2 ? -0.14 : 0, y, 0.05]} a={[i === 2 ? 0.5 : 0.78, 0.07, 0.02]} cor="#8E9096" b={0.3} />)}{s ? <mesh position={[0.28, 0.34, 0.07]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.17, 0.17, 0.05, 32]} /><Mt cor={k} b={0.9} /></mesh> : null}</group></group>;
/** Banco com colunas (base em 0). */
const Bnc: React.FC<{ p: V3; e?: number; k: string }> = ({ p, e = 1, k }) => <group position={p} scale={e}><Cb p={[0, 0.08, 0]} a={[2.3, 0.16, 1.3]} cor="#8E9096" b={0.3} /><Cb p={[0, 0.8, -0.2]} a={[1.9, 1.3, 0.7]} cor="#59606E" b={0.3} />{[-0.8, -0.27, 0.27, 0.8].map((x) => <mesh key={x} position={[x, 0.8, 0.36]}><cylinderGeometry args={[0.11, 0.11, 1.28, 24]} /><Mt cor={PAPEL} b={0.5} /></mesh>)}<Cb p={[0, 1.52, 0]} a={[2.2, 0.18, 1.2]} cor={k} b={0.6} /><mesh position={[0, 1.8, 0.1]} rotation={[0, 0, 0]} scale={[1, 0.36, 0.5]}><cylinderGeometry args={[0.02, 1.25, 1.1, 4, 1, false, Math.PI / 4]} /><Mt cor={k} b={0.6} /></mesh></group>;
/** Carimbo (base em 0). */
const Crb: React.FC<{ p: V3; k: string }> = ({ p, k }) => <group position={p}><Cb p={[0, 0.07, 0]} a={[0.5, 0.14, 0.34]} cor={k} b={0.7} /><mesh position={[0, 0.3, 0]}><cylinderGeometry args={[0.07, 0.11, 0.34, 24]} /><Mt cor="#A98A6A" b={0.5} /></mesh><mesh position={[0, 0.52, 0]}><sphereGeometry args={[0.13, 24, 24]} /><Mt cor="#A98A6A" b={0.5} /></mesh></group>;
/** Mesa (tampo em y 0,72). */
const Msa: React.FC<{ p?: V3; w?: number }> = ({ p = [0, 0, 0], w = 2.2 }) => <group position={p}><Cb p={[0, 0.68, 0]} a={[w, 0.1, 1.0]} cor="#A98A6A" b={0.4} />{[-1, 1].map((x) => [-0.4, 0.4].map((z) => <Cb key={`${x}${z}`} p={[x * (w / 2 - 0.1), 0.32, z]} a={[0.1, 0.64, 0.1]} cor="#59606E" b={0.3} />))}</group>;
/** Pilha de moedas. */
const Pil: React.FC<{ x: number; n: number; k: string; z?: number }> = ({ x, n, k, z = 0.1 }) => <group position={[x, 0, z]}>{Array.from({ length: n }, (_, i) => <mesh key={i} position={[0, 0.07 + i * 0.14, 0]}><cylinderGeometry args={[0.28, 0.28, 0.11, 32]} /><Mt cor={k} b={0.5} /></mesh>)}</group>;
/** Caixa aberta com blocos (base em 0): `n` blocos, `k` cor. */
const Cxa: React.FC<{ x: number; n: number; k: string; on: boolean }> = ({ x, n, k, on }) => <group position={[x, 0, 0.3]}><Cb p={[0, 0.28, 0]} a={[0.98, 0.56, 0.7]} cor={on ? k : "#59606E"} b={on ? 0.7 : 0.3} />{Array.from({ length: n }, (_, i) => <Cb key={i} p={[(i % 2 ? 0.22 : -0.22), 0.72 + Math.floor(i / 2) * 0.34, 0]} a={[0.36, 0.3, 0.36]} cor={on ? PAPEL : "#8E9096"} b={0.5} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iT = ini(tl, "festa") - 0.05, iP = ini(tl, "cartorio") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iB = c.a_banco - 1.0, iC = c.a_cartorio - 1.0, iR = c.a_regime - 0.7, iQ = c.a_parcelas - 1.3, iD = c.a_advogado - 2.1, iO = c.a_ordem - 1.0, iS = c.a_surpresa - 1.6, iF = ini(tl, "desfecho") - 0.05;
  const ac = (k: number) => t > k - 0.3;
  const RT: V3 = [0, -0.2, 0];
  const G0: V3 = [0, 0.08, 0];
  const tr = prog(t, c.a_ordem + 1.3, 0.9, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iT ? <group position={G0} rotation={RT}><Csa p={[-0.8, 0, -0.35]} e={1.1} k="#59606E" /><Boneco pos={[0.75, 0, 0.5]} rot={-0.1} escala={1.15} surge={1} acende={0.2} mat="argila" pose="pe" /><Boneco pos={[1.55, 0, 0.5]} rot={-0.2} escala={1.15} surge={prog(t, c.h_casasse - 0.4, 0.4)} acende={0.9} mat="aceso" pose="pe" />{ac(c.h_casasse) ? <Anl p={[1.15, 2.72, 0.5]} e={0.8 * prog(t, c.h_casasse - 0.3, 0.4)} k={A.hex} /> : null}</group> : null}
        {t > iT && t < iP ? <group position={G0} rotation={RT}><Cb p={[0, 0.03, 0.55]} a={[3.9, 0.04, 0.34]} cor="#C9CDD4" b={0.4} /><Flh p={[-1.4, 0, -0.2]} k={ac(c.t_solteiro - 0.6) ? A.hex : "#8E9096"} s={ac(c.t_solteiro)} /><Alt p={[0, 0, -0.3]} e={ac(c.t_festa) ? 0.94 : 0.8} k={ac(c.t_festa) ? AL : "#8E9096"} /><Flh p={[1.4, 0, -0.2]} k={ac(c.t_escritura) ? A.hex : "#8E9096"} /><Boneco pos={[-1.4 + 1.4 * prog(t, c.t_festa - 0.7, 0.8, ease.inOut), 0.04, 0.62]} rot={0.5} escala={0.8} surge={1} acende={0.2} mat="argila" pose="pe" /></group> : null}
        {t > iP && t < iV ? <group position={G0} rotation={RT}><Msa p={[0, 0, 0.3]} /><Cb p={[-0.45, 0.76, 0.35]} a={[0.7, 0.04, 0.6]} cor={PAPEL} b={0.8} /><Crb p={[0.72, 0.73, 0.2]} k={ac(c.p_cartorio) ? A.hex : "#8E9096"} />{ac(c.p_alianca) ? <Anl p={[-0.1, 1.5, 0.45]} e={1.15 * prog(t, c.p_alianca - 0.3, 0.4)} k={AL} /> : null}<Boneco pos={[-1.5, 0, -0.5]} rot={0.3} escala={1.15} surge={1} gravata acende={0.2} mat="argila" pose={ac(c.p_alianca) ? "bracos" : "pe"} /><Boneco pos={[1.5, 0, -0.5]} rot={-0.3} escala={1.15} surge={1} acende={0.2} mat="grafite" pose="pe" /></group> : null}
        {t > iV && t < iA ? <group position={G0} rotation={RT}><Csa p={[-0.7, 0, -0.3]} e={1.2} k={ac(c.v_casa) && t < c.v_mudou - 0.6 ? A.hex : "#59606E"} /><Boneco pos={[0.85, 0, 0.5]} rot={-0.1} escala={1.15} surge={1} acende={0.2} mat="argila" pose="pe" /><Boneco pos={[1.65, 0, 0.5]} rot={-0.2} escala={1.15} surge={prog(t, c.v_mudou - 0.4, 0.4)} acende={0.9} mat="aceso" pose="pe" /></group> : null}
        {t > iA && t < iB ? <group position={G0} rotation={RT}><Alt p={[0.7, 0, -0.1]} e={1.1} k={ac(c.a_casar) ? A.hex : "#8E9096"} /><Boneco pos={[-1.2, 0, 0.3]} rot={0.5} escala={1.2} surge={1} gravata acende={0.2} mat="argila" pose="aponta" /></group> : null}
        {t > iB && t < iC ? <group position={G0} rotation={RT}><Bnc p={[-0.5, 0, -0.4]} e={1.08} k={ac(c.a_banco) ? A.hex : "#8E9096"} /><Boneco pos={[1.15, 0, 0.6]} rot={-0.3} escala={1.0} surge={1} acende={0.9} mat="aceso" pose="pe" /><Boneco pos={[1.8, 0, 0.6]} rot={-0.3} escala={1.0} surge={prog(t, c.a_banco + 1.4, 0.4)} acende={0.1} mat="grafite" pose="pe" /></group> : null}
        {t > iC && t < iR ? <group position={G0} rotation={RT}><Flh p={[-0.5, 0, 0]} e={1.5} k={ac(c.a_certidao) ? A.hex : "#8E9096"} s={ac(c.a_certidao + 0.4)} /><group position={[1.2, 0, 0.4]} scale={1.7}><Crb p={[0, 0.03, 0]} k={ac(c.a_cartorio) ? A.hex : "#8E9096"} /></group></group> : null}
        {t > iR && t < iQ ? <group position={G0} rotation={RT}><Cxa x={-1.35} n={2} k="#6E86B0" on={ac(c.a_regime + 1.2)} /><Cxa x={0} n={4} k={A.hex} on={ac(c.a_regime + 2.0)} /><Cxa x={1.35} n={2} k="#C98C94" on={ac(c.a_regime + 2.8)} /></group> : null}
        {t > iQ && t < iD ? <group position={G0} rotation={RT}><Boneco pos={[-1.5, 0, 0.2]} rot={0.4} escala={1.15} surge={1} acende={0.2} mat="argila" pose="pe" /><Boneco pos={[1.5, 0, 0.2]} rot={-0.4} escala={1.15} surge={1} acende={0.2} mat="grafite" pose="pe" />{[-0.6, 0, 0.6].map((x, i) => <Pil key={x} x={x} n={3 + 2 * i} k={ac(c.a_parcelas + 0.3 * i) ? A.hex : "#C9CDD4"} z={0.3} />)}</group> : null}
        {t > iD && t < iO ? <group position={G0} rotation={RT}><Msa p={[0, 0, 0.5]} /><Cb p={[0, 0.76, 0.55]} a={[0.7, 0.04, 0.5]} cor={PAPEL} b={0.8} /><Boneco pos={[0, 0, -0.5]} rot={0} escala={1.3} surge={1} gravata acende={ac(c.a_advogado) ? 0.9 : 0.2} mat={ac(c.a_advogado) ? "aceso" : "argila"} pose="bracos" /><Boneco pos={[-1.5, 0, 0.4]} rot={0.6} escala={1.1} surge={1} acende={0.2} mat="argila" pose="pe" /><Boneco pos={[1.5, 0, 0.4]} rot={-0.6} escala={1.1} surge={1} acende={0.2} mat="grafite" pose="pe" /></group> : null}
        {t > iO && t < iS ? <group position={G0} rotation={RT}><Flh p={[-1.0 + 2.0 * tr, 0, -0.1 + 0.9 * Math.sin(Math.PI * tr)]} e={1.25} k={A.hex} s /><Alt p={[1.0 - 2.0 * tr, 0, -0.1 - 0.5 * Math.sin(Math.PI * tr)]} e={0.98} k={A.hex} /></group> : null}
        {t > iS && t < iF ? <group position={G0} rotation={RT}><Cb p={[0, 0.55, 0]} a={[1.3, 1.1, 1.1]} cor={AL} b={0.6} /><Cb p={[0, 0.55, 0.56]} a={[0.2, 1.1, 0.03]} cor={PAPEL} b={0.7} /><group position={[0, 1.18 + 0.7 * prog(t, c.a_surpresa - 0.2, 0.3), 0]} rotation={[0, 0, 0.35 * prog(t, c.a_surpresa - 0.2, 0.3)]}><Cb p={[0, 0, 0]} a={[1.46, 0.2, 1.24]} cor={AL} b={0.6} /><Anl p={[0, 0.26, 0]} e={0.5} k={PAPEL} /></group><Boneco pos={[-1.5, 0, 0.3]} rot={0.5} escala={1.1} surge={1} gravata acende={0.2} mat="argila" pose="bracos" /></group> : null}
        {t > iF ? <group position={G0} rotation={RT}><Alt p={[0, 0, -0.5]} e={1.1} k={A.hex} /><Boneco pos={[-0.3, 0, 0.1]} rot={0.1} escala={0.62} surge={1} acende={0.2} mat="argila" pose="pe" /><Boneco pos={[0.3, 0, 0.1]} rot={-0.1} escala={0.62} surge={1} acende={0.2} mat="grafite" pose="pe" /><Bnc p={[-1.45, 0, 0.35]} e={0.52 * prog(t, c.d_banco - 0.4, 0.4) + 0.001} k={A.hex} /><Flh p={[1.45, 0, 0.35]} e={0.8 * prog(t, c.d_banco + 0.3, 0.4) + 0.001} k={A.hex} s /></group> : null}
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
  const T: V3 = [0.0, 2.98, -0.4];
  return [
    { id: "t1", pos: T, texto: "PROPOSTA: HOJE", tom: "acento", p: ate(c.t_solteiro - 0.7, c.t_escritura - 0.5) },
    { id: "t2", pos: T, texto: "ESCRITURA: 3 MESES", tom: "acento", p: ate(c.t_escritura - 0.1, c.t_festa - 0.9) },
    { id: "t3", pos: T, texto: "FESTA: 1 MÊS", tom: "alerta", p: ate(c.t_festa - 0.4, c.p_ninguem - 1.0) },
    { id: "p1", pos: T, texto: "PAPEL: SOLTEIRO", tom: "acento", p: ate(c.p_cartorio + 0.3, c.p_alianca - 0.8) },
    { id: "p2", pos: T, texto: "E A ALIANÇA?", tom: "alerta", p: ate(c.p_alianca - 0.2, c.v_casa - 1.3) },
    { id: "a1", pos: T, texto: "OU SE SEPARAR?", tom: "alerta", p: ate(c.a_casar + 0.5, c.a_banco - 1.2) },
    { id: "a2", pos: T, texto: "ANALISOU UMA PESSOA", tom: "alerta", p: ate(c.a_banco + 1.0, c.a_cartorio - 1.2) },
    { id: "a3", pos: T, texto: "CERTIDÃO NOVA", tom: "acento", p: ate(c.a_certidao - 0.3, c.a_regime - 0.9) },
    { id: "a4", pos: T, texto: "O QUE É DE CADA UM", tom: "acento", p: ate(c.a_regime + 1.2, c.a_parcelas - 1.5) },
    { id: "a5", pos: T, texto: "AS DUAS FUNCIONAM", tom: "acento", p: ate(c.a_ordem + 2.6, c.a_surpresa - 1.8) },
  ];
};
