import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, Instituicao, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0322-12 — "E se a janela tivesse que fechar?" (grade 22/03/2027 · 12h · E SE…? · Maquete 3D).
 * Janela que recebe tijolo enquanto o vizinho aponta → régua de um metro e meio até o muro → tribunal e janela marcada → quarto claro e trena apagada → medida curta → calendário de um ano e um dia → janela que fica → planta e foto antiga → comprador avisado → parede lisa medida antes da marreta → janela e régua acesas.
 * Hipótese ilustrativa, medidas fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>E se <G>tapassem?</G></> },
  { de: ini(tl, "lei") + 0.1, atm: "explicacao", chip: "CÓDIGO CIVIL", titulo: <>Um metro <G>e meio</G></> },
  { de: ini(tl, "tribunal") + 0.1, atm: "tensao", chip: "NO TRIBUNAL", titulo: <>Não <G>importa</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "NA VISITA", titulo: <>Ninguém <G>mediu</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "solucao", chip: "NA CAPTAÇÃO", titulo: <>Leve <G>uma trena</G></> },
  { de: c.a_ano - 1.55, atm: "explicacao", chip: "O PRAZO", titulo: <>Um ano <G>e um dia</G></> },
  { de: c.a_fica - 1.55, atm: "solucao", chip: "PASSOU DISSO", titulo: <>A janela <G>fica</G></> },
  { de: c.a_provar - 0.75, atm: "explicacao", chip: "MAS PROVE", titulo: <>Qual foi <G>a data?</G></> },
  { de: c.a_comprador - 1.1, atm: "dilema", chip: "NÃO ACHOU?", titulo: <>Conte <G>antes</G></> },
  { de: c.a_nova - 2.05, atm: "tensao", chip: "JANELA NOVA", titulo: <>Meça <G>primeiro</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>Luz <G>com medida</G></> },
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
  { t: c.h_fechar, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_vendeu, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_metro, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_divisa, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_incomoda, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_regra, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_claro, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_distancia, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_trena, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_menos, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_ano, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_fica, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_provar, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_antiga, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_comprador, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_nova, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_quebrar, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_quarto, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_segura, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Folha em pé (0,85 × 1,15): `k` cor do cabeçalho. */
const Flh: React.FC<{ k?: string }> = ({ k = "#8E9096" }) => <group><Cb p={[0, 0.6, 0]} a={[0.85, 1.15, 0.06]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.06, 0.04]} a={[0.85, 0.22, 0.03]} cor={k} b={k === "#8E9096" ? 0.2 : 0.9} /><Cb p={[-0.14, 0.62, 0.04]} a={[0.42, 0.05, 0.02]} cor="#8E9096" b={0.2} /><Cb p={[-0.14, 0.26, 0.04]} a={[0.42, 0.05, 0.02]} cor="#8E9096" b={0.2} />{[-0.35, 0.07, 0.3].map((x) => <Cb key={x} p={[x, 0.44, 0.04]} a={[0.05, x > 0.2 ? 0.2 : 0.41, 0.02]} cor="#8E9096" b={0.2} />)}</group>;
/** Casa com janela lateral, chão, muro e vizinho: `d` distância; `jan` 0–1 luz da janela (−1 parede lisa); `tij` 0–1 tijolos; `reg` 0–1 régua; `kr` cor da régua; `km` cor do muro. */
export const Lte: React.FC<{ d: number; jan?: number; tij?: number; reg?: number; kr?: string; km?: string; gh?: boolean }> = ({ d, jan = 1, tij = 0, reg = 0, kr = A.hex, km = "#C9CDD4", gh = false }) => <group>
  <Cb p={[-1.0, 0.55, 0]} a={[1.2, 1.1, 1.3]} cor="#A3A8B2" b={0.16} />
  <group position={[-1.0, 1.1, 0]}>{[-1, 1].map((l) => <Cb key={l} p={[0, 0.27, l * 0.36]} a={[1.36, 0.07, 0.92]} cor="#6E7480" b={0.14} r={[l * 0.64, 0, 0]} />)}{[-0.58, 0.58].map((x) => <mesh key={x} position={[x, 0.17, 0]} rotation={[0, 0, 0]}><boxGeometry args={[0.05, 0.34, 0.75]} /><Mt cor="#A3A8B2" b={0.14} /></mesh>)}</group>
  <Cb p={[-1.05, 0.34, 0.66]} a={[0.3, 0.62, 0.04]} cor="#2C3444" b={0.05} />
  {jan >= 0 ? <><Cb p={[-0.39, 0.64, 0]} a={[0.04, 0.68, 0.74]} cor={PAPEL} b={0.5} /><Cb p={[-0.375, 0.64, 0]} a={[0.05, 0.56, 0.62]} cor={jan > 0.5 ? A.hex : "#2C3444"} b={jan > 0.5 ? 1.0 : 0.05} /><Cb p={[-0.35, 0.64, 0]} a={[0.03, 0.56, 0.05]} cor={PAPEL} b={0.5} /></> : null}
  {gh ? [-0.33, 0.33].map((z) => <Cb key={z} p={[-0.38, 0.64, z]} a={[0.04, 0.6, 0.05]} cor={AL} b={0.9} />).concat([0.36, 0.92].map((y) => <Cb key={y} p={[-0.38, y, 0]} a={[0.04, 0.05, 0.7]} cor={AL} b={0.9} />)) : null}
  {Array.from({ length: 12 }, (_, i) => { const j = Math.floor(i / 3), q = Math.max(0, Math.min(1, tij * 12 - i)); return q < 0.05 ? null : <Cb key={i} p={[-0.31 + 0.5 * (1 - q), 0.42 + j * 0.15, -0.21 + (i % 3) * 0.21 + (j % 2 ? 0.03 : -0.03)]} a={[0.13, 0.135, 0.195]} cor={AL} b={0.6} />; })}
  <Cb p={[-0.4 + d, 0.36, 0]} a={[0.12, 0.72, 2.0]} cor={km} b={km === "#C9CDD4" ? 0.22 : 0.8} />
  {reg > 0.02 ? <group position={[-0.4, 0.05, 0.72]}><Cb p={[(d * reg) / 2, 0, 0]} a={[d * reg, 0.06, 0.2]} cor={kr} b={0.95} />{[0.25, 0.5, 0.75, 1, 1.25].filter((x) => x < d * reg - 0.05).map((x) => <Cb key={x} p={[x, 0.04, 0.04]} a={[0.03, 0.04, 0.12]} cor="#2C3444" />)}{[0, d * reg].map((x, i) => <Cb key={i} p={[x, 0.14, 0]} a={[0.05, 0.34, 0.05]} cor={kr} b={0.95} />)}</group> : null}
</group>;
/** Janela solta em pé, com X quando `x` acende. */
const Jan: React.FC<{ x: number }> = ({ x }) => <group><Cb p={[0, 0.75, 0]} a={[1.15, 1.3, 0.08]} cor={PAPEL} b={0.5} /><Cb p={[0, 0.75, 0.03]} a={[0.98, 1.12, 0.07]} cor="#2C3444" b={0.08} /><Cb p={[0, 0.75, 0.07]} a={[0.07, 1.12, 0.04]} cor={PAPEL} b={0.5} /><Cb p={[0, 0.75, 0.07]} a={[0.98, 0.07, 0.04]} cor={PAPEL} b={0.5} />{x > 0.05 ? [-0.86, 0.86].map((g) => <Cb key={g} p={[0, 0.75, 0.16]} a={[1.5 * x, 0.15, 0.07]} cor={AL} b={0.95} r={[0, 0, g]} />) : null}</group>;
/** Quarto claro: parede com janela acesa, cama e luz no chão. */
const Qrt: React.FC<{ on: number }> = ({ on }) => <group><Cb p={[0, 0.8, -0.55]} a={[1.9, 1.6, 0.08]} cor="#6E7480" b={0.14} /><Cb p={[0.35, 0.95, -0.49]} a={[0.8, 0.8, 0.05]} cor={on > 0.5 ? A.hex : "#8E9096"} b={on > 0.5 ? 1 : 0.15} /><Cb p={[0.35, 0.95, -0.45]} a={[0.05, 0.8, 0.04]} cor={PAPEL} b={0.5} /><Cb p={[0.35, 0.95, -0.45]} a={[0.8, 0.05, 0.04]} cor={PAPEL} b={0.5} /><Cb p={[-0.4, 0.2, 0.05]} a={[0.85, 0.28, 1.1]} cor={PAPEL} b={0.4} /><Cb p={[-0.4, 0.4, -0.35]} a={[0.7, 0.12, 0.26]} cor="#C9CDD4" b={0.35} /><Cb p={[-0.4, 0.36, 0.25]} a={[0.87, 0.06, 0.7]} cor="#8E9096" b={0.2} />{on > 0.5 ? <Cb p={[0.5, 0.02, 0.2]} a={[0.75, 0.02, 0.9]} cor={A.hex} b={0.6} /> : null}</group>;
/** Trena com a fita puxada: `p` 0–1. */
const Trn: React.FC<{ p: number; k: string }> = ({ p, k }) => <group><Cb p={[0, 0.4, 0]} a={[0.72, 0.72, 0.34]} cor="#59606E" b={0.14} /><mesh position={[0, 0.42, 0.18]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.24, 0.24, 0.05, 30]} /><Mt cor={k} b={0.9} /></mesh><Cb p={[0.36 + 0.5 * p, 0.12, 0]} a={[1.0 * p + 0.04, 0.05, 0.2]} cor={k} b={0.9} /><Cb p={[0.38 + 1.0 * p, 0.08, 0]} a={[0.05, 0.16, 0.24]} cor={PAPEL} b={0.6} /></group>;
/** Calendário de um ano: 12 meses que acendem e um dia a mais: `n` 0–13. */
const Ano: React.FC<{ n: number }> = ({ n }) => <group><Cb p={[-0.3, 0.86, 0]} a={[2.0, 1.55, 0.08]} cor={PAPEL} b={0.45} /><Cb p={[-0.3, 1.54, 0.05]} a={[2.0, 0.2, 0.04]} cor="#59606E" b={0.12} />{Array.from({ length: 12 }, (_, i) => <Cb key={i} p={[-1.02 + (i % 4) * 0.48, 1.16 - Math.floor(i / 4) * 0.41, 0.06]} a={[0.38, 0.31, 0.05]} cor={n > i ? A.hex : "#C9CDD4"} b={n > i ? 0.85 : 0.2} />)}<group position={[1.28, 0.4, 0.1]} scale={n > 12 ? 1.15 : 0.9}><Cb p={[0, 0.12, 0]} a={[0.62, 0.62, 0.1]} cor={n > 12 ? A.hex : "#8E9096"} b={n > 12 ? 0.95 : 0.15} /><Cb p={[0, 0.12, 0.07]} a={[0.1, 0.4, 0.03]} cor="#2C3444" /></group></group>;
/** Porta-retrato com a casa antiga. */
const Fto: React.FC<{ on: boolean }> = ({ on }) => <group><Cb p={[0, 0.58, 0]} a={[1.25, 1.05, 0.08]} cor={on ? A.hex : "#8E9096"} b={on ? 0.85 : 0.18} /><Cb p={[0, 0.58, 0.05]} a={[1.04, 0.84, 0.03]} cor={PAPEL} b={0.6} /><Cb p={[0, 0.46, 0.08]} a={[0.56, 0.4, 0.04]} cor="#59606E" b={0.12} /><mesh position={[0, 0.78, 0.08]} rotation={[0, 0, Math.PI / 4]}><boxGeometry args={[0.36, 0.36, 0.03]} /><Mt cor="#59606E" b={0.12} /></mesh><Cb p={[0.12, 0.48, 0.11]} a={[0.16, 0.18, 0.02]} cor={A.hex} b={0.9} /></group>;
/** Marreta. */
const Mrr: React.FC = () => <group rotation={[0, 0, -0.5]}><Cb p={[0, 0.45, 0]} a={[0.09, 0.95, 0.09]} cor="#C9CDD4" b={0.3} /><Cb p={[0, 0.95, 0]} a={[0.52, 0.26, 0.26]} cor="#59606E" b={0.14} /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iL = ini(tl, "lei") - 0.05, iT = ini(tl, "tribunal") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iN = c.a_ano - 1.6, iF = c.a_fica - 1.6, iP = c.a_provar - 0.8, iC = c.a_comprador - 1.15, iJ = c.a_nova - 2.1, iD = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const ac = (k: number) => t > k - 0.3;
  const GY = -0.62, GP: V3 = [0.12, 0.1, 0.1];
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iL ? <group position={GP} rotation={[0, GY, 0]}>
          <Lte d={0.85} jan={t < c.h_fechar - 0.2 ? 1 : 0} tij={prog(t, c.h_fechar - 0.6, 1.3, ease.linear)} />
          <Boneco pos={[1.15, 0, 0.35]} rot={-1.0} escala={1.12} surge={1} gravata={false} acende={0.8} mat="argila" pose={t < c.h_vendeu + 0.4 ? "aponta" : "pe"} />
        </group> : null}
        {t > iL && t < iT ? <group position={GP} rotation={[0, GY, 0]}>
          <Lte d={1.5} jan={1} reg={prog(t, c.t_metro - 1.1, 1.0, ease.inOut)} km={ac(c.t_divisa) ? A.hex : undefined} />
        </group> : null}
        {t > iT && t < iV ? <>
          <Instituicao pos={[-0.85, 0.1, -0.35]} escala={0.82} surge={1} acende={ac(c.p_regra) ? 1 : 0.4} />
          <group position={[1.05, 0.1, 0.45]} rotation={[0, -0.25, 0]} scale={1.05 + 0.1 * pula(c.p_incomoda)}><Jan x={prog(t, c.p_regra - 0.35, 0.3, ease.out)} /></group>
        </> : null}
        {t > iV && t < iA ? <>
          <group position={[-0.6, 0.1, 0]} rotation={[0, 0.18, 0]} scale={1.15}><Qrt on={ac(c.v_claro) ? 1 : 0} /></group>
          <group position={[1.0, 0.1, 0.6]} rotation={[0, -0.1, 0]} scale={0.9 + 0.15 * pula(c.v_distancia)}><Trn p={0.3} k={ac(c.v_distancia) ? AL : "#8E9096"} /></group>
        </> : null}
        {t > iA && t < iN ? <group position={GP} rotation={[0, GY, 0]}>
          <Lte d={0.85} jan={1} reg={prog(t, c.a_trena + 0.2, 1.3, ease.inOut)} kr={ac(c.a_menos) ? AL : A.hex} />
          <Boneco pos={[-0.05, 0, 1.2]} rot={0.7} escala={1.02} surge={1} acende={0.8} mat="aceso" pose="aponta" />
          {t > c.a_menos + 0.9 ? <Boneco pos={[-1.75, 0, 1.0]} rot={0.6} escala={1.02 * Math.max(0.01, prog(t, c.a_menos + 0.9, 0.3, ease.out))} surge={1} gravata={false} acende={0.6} mat="grafite" pose="pe" /> : null}
        </group> : null}
        {t > iN && t < iF ? <group position={[0, 0.1, 0]} rotation={[0, -0.12, 0]} scale={1.12}><Ano n={Math.floor(12 * prog(t, iN + 0.15, 1.3, ease.linear)) + (t > c.a_ano + 0.45 ? 1 : 0)} /></group> : null}
        {t > iF && t < iP ? <group position={GP} rotation={[0, GY, 0]}>
          <Lte d={0.85} jan={ac(c.a_fica) ? 1 : 0} />
          <Boneco pos={[1.15, 0, 0.35]} rot={0.9} escala={1.12} surge={1} gravata={false} acende={0.6} mat="grafite" pose="pe" />
        </group> : null}
        {t > iP && t < iC ? <>
          <group position={[-0.85, 0.1, 0]} rotation={[0, 0.2, 0]} scale={1.4 + 0.08 * pula(c.a_provar + 1.3)}><Flh k={ac(c.a_provar + 1.3) ? A.hex : undefined} /></group>
          <group position={[0.95, 0.1, 0.1]} rotation={[0, -0.2, 0]} scale={1.2 + 0.1 * pula(c.a_antiga)}><Fto on={ac(c.a_antiga)} /></group>
        </> : null}
        {t > iC && t < iJ ? <>
          <Casa pos={[1.1, 0.1, -0.5]} escala={1.15} rot={-0.3} surge={1} acende={0.4} mat="argila" />
          <Boneco pos={[-1.05, 0.1, 0.45]} rot={0.8} escala={1.25} surge={1} acende={0.8} mat="aceso" pose="aponta" />
          <Boneco pos={[0.1, 0.1, 0.55]} rot={-0.7} escala={1.2} surge={1} gravata={false} acende={0.8} mat="argila" pose={ac(c.a_comprador) ? "bracos" : "pe"} />
        </> : null}
        {t > iJ && t < iD ? <group position={GP} rotation={[0, GY, 0]}>
          <Lte d={0.85} jan={-1} gh={ac(c.a_nova - 0.5)} reg={prog(t, c.a_quebrar - 1.0, 0.7, ease.inOut)} />
          <group position={[-0.02, 0, 1.15]} scale={0.95}><Mrr /></group>
          <Boneco pos={[-0.55, 0, 1.25]} rot={0.7} escala={1.05} surge={1} gravata={false} acende={0.6} mat="argila" pose="pe" />
        </group> : null}
        {t > iD ? <group position={GP} rotation={[0, GY, 0]}>
          <Lte d={1.5} jan={ac(c.d_quarto) ? 1 : 0} reg={prog(t, c.d_segura - 1.1, 0.8, ease.inOut)} />
          <Boneco pos={[1.5, 0, -0.35]} rot={-0.6} escala={1.0} surge={1} gravata={false} acende={0.7} mat="argila" pose={ac(c.d_segura) ? "bracos" : "pe"} />
        </group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={(t > iL && t < iT) || (t > iA && t < iC) ? 0.5 : 0} />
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
    { id: "a1", pos: T, texto: "O VIZINHO MANDOU", tom: "neutra", p: ate(0.15, c.h_fechar - 0.35) },
    { id: "a2", pos: T, texto: "FECHAR A JANELA", tom: "alerta", p: ate(c.h_fechar + 0.05, c.h_vendeu - 0.75) },
    { id: "a3", pos: T, texto: "DA CASA VENDIDA", tom: "neutra", p: ate(c.h_vendeu - 0.35, c.h_vendeu + 0.6) },
    { id: "b1", pos: T, texto: "DA JANELA AO MURO", tom: "neutra", p: ate(c.h_vendeu + 1.2, c.t_metro - 0.8) },
    { id: "b2", pos: T, texto: "1,5 METRO", tom: "acento", p: ate(c.t_metro - 0.4, c.p_incomoda - 1.7) },
    { id: "p1", pos: T, texto: "NÃO INCOMODA?", tom: "neutra", p: ate(c.p_incomoda - 1.2, c.p_regra - 0.8) },
    { id: "p2", pos: T, texto: "FORA DA REGRA", tom: "alerta", p: ate(c.p_regra - 0.4, c.v_claro - 1.3) },
    { id: "v1", pos: T, texto: "QUARTO CLARO", tom: "acento", p: ate(c.v_claro - 0.35, c.v_distancia - 0.8) },
    { id: "v2", pos: T, texto: "E A DISTÂNCIA?", tom: "alerta", p: ate(c.v_distancia - 0.45, c.a_trena - 1.7) },
    { id: "d1", pos: T, texto: "MEÇA ATÉ O MURO", tom: "acento", p: ate(c.a_trena - 0.4, c.a_menos - 0.75) },
    { id: "d2", pos: T, texto: "DEU MENOS?", tom: "alerta", p: ate(c.a_menos - 0.35, c.a_menos + 0.7) },
    { id: "d3", pos: T, texto: "QUANDO FOI ABERTA?", tom: "neutra", p: ate(c.a_menos + 1.05, c.a_ano - 1.7) },
    { id: "d4", pos: T, texto: "1 ANO E 1 DIA", tom: "acento", p: ate(c.a_ano - 0.4, c.a_ano + 1.0) },
    { id: "d5", pos: T, texto: "DEPOIS DA OBRA", tom: "neutra", p: ate(c.a_ano + 1.4, c.a_fica - 1.75) },
    { id: "d6", pos: T, texto: "EM REGRA, FICA", tom: "acento", p: ate(c.a_fica - 1.0, c.a_provar - 0.95) },
    { id: "d7", pos: T, texto: "PROVE A DATA", tom: "neutra", p: ate(c.a_provar - 0.5, c.a_provar + 0.7) },
    { id: "d8", pos: T, texto: "PLANTA APROVADA", tom: "acento", p: ate(c.a_provar + 1.05, c.a_antiga - 0.75) },
    { id: "d9", pos: T, texto: "FOTO ANTIGA", tom: "acento", p: ate(c.a_antiga - 0.4, c.a_comprador - 1.2) },
    { id: "d10", pos: T, texto: "ANTES DA PROPOSTA", tom: "acento", p: ate(c.a_comprador - 0.5, c.a_nova - 2.2) },
    { id: "d11", pos: T, texto: "JANELA NOVA?", tom: "alerta", p: ate(c.a_nova - 1.1, c.a_quebrar - 0.85) },
    { id: "d12", pos: T, texto: "MEÇA ANTES", tom: "acento", p: ate(c.a_quebrar - 0.45, c.d_quarto - 1.35) },
    { id: "e1", pos: T, texto: "VENDE O QUARTO", tom: "acento", p: ate(c.d_quarto - 0.4, c.d_segura - 1.2) },
    { id: "e2", pos: T, texto: "SEGURA A VENDA", tom: "acento", p: ate(c.d_segura - 0.8, c.cta_quer - 0.1) },
  ];
};
