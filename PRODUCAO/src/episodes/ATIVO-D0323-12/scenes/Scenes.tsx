import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, Instituicao, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0323-12 — "E se o terreno já foi posto?" (grade 23/03/2027 · 12h · E SE…? · Maquete 3D).
 * Terreno com mato em que surge um posto → corte da terra com o tanque e a mancha → lista do órgão ambiental → mato por cima → bomba, calendário e tanque → vizinho, foto antiga e órgão → posto, oficina e fábrica → conversa com o comprador → sonda no solo → tanque retirado e obra parada → laudo → terreno com o contorno do posto e a obra que encontra o tanque.
 * Hipótese ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>E se já <G>foi posto?</G></> },
  { de: ini(tl, "baixo") + 0.1, atm: "tensao", chip: "EMBAIXO DA TERRA", titulo: <>O que <G>ficou lá</G></> },
  { de: ini(tl, "lista") + 0.1, atm: "explicacao", chip: "SÃO PAULO", titulo: <>Existe <G>uma lista</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "NA VISITA", titulo: <>O mato <G>não conta</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "solucao", chip: "AO DONO", titulo: <>Três <G>perguntas</G></> },
  { de: c.a_vizinho - 1.85, atm: "explicacao", chip: "FORA DA VENDA", titulo: <>Confira <G>com eles</G></> },
  { de: c.a_estado + 0.6, atm: "tensao", chip: "O PASSADO", titulo: <>Era um <G>destes?</G></> },
  { de: c.a_solo - 2.9, atm: "solucao", chip: "SE ERA", titulo: <>Conte <G>antes</G></> },
  { de: c.a_solo + 0.6, atm: "tensao", chip: "DEU PROBLEMA", titulo: <>A obra <G>para</G></> },
  { de: c.a_laudo - 1.85, atm: "solucao", chip: "NÃO DEU?", titulo: <>Virou <G>argumento</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>Pergunte <G>antes</G></> },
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
  { t: c.h_terreno, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_posto, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_mato, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_tanque, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_vazou, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_lista, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_postos, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_mato, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_antes, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_funcionava, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_ano, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_tanques, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_vizinho, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_mapa, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_estado, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_oficina, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_solo, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_limpeza, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_laudo, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_passado, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_obra, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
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
const Flh: React.FC<{ k?: string }> = ({ k = "#8E9096" }) => <group><Cb p={[0, 0.6, 0]} a={[0.85, 1.15, 0.06]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.06, 0.04]} a={[0.85, 0.22, 0.03]} cor={k} b={k === "#8E9096" ? 0.2 : 0.9} />{[0.78, 0.6, 0.42, 0.24].map((y) => <Cb key={y} p={[0, y, 0.04]} a={[0.6, 0.06, 0.02]} cor="#8E9096" b={0.2} />)}</group>;
/** Cilindro deitado no eixo x. */
const Tnq: React.FC<{ k: string; b?: number; w?: number; r?: number }> = ({ k, b = 0.3, w = 1.15, r = 0.24 }) => <group><mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[r, r, w, 30]} /><Mt cor={k} b={b} /></mesh>{[-0.34, 0, 0.34].map((x) => <mesh key={x} position={[x * w, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[r + 0.02, r + 0.02, 0.05, 30]} /><Mt cor="#59606E" b={0.12} /></mesh>)}<Cb p={[0.2 * w, r + 0.07, 0]} a={[0.12, 0.16, 0.12]} cor={k} b={b} /></group>;
/** Bomba de combustível (base em 0, ~0,75 de altura). */
const Bmb: React.FC<{ k: string }> = ({ k }) => <group><Cb p={[0, 0.36, 0]} a={[0.36, 0.72, 0.26]} cor={k} b={k === "#C9CDD4" ? 0.28 : 0.9} /><Cb p={[0, 0.54, 0.14]} a={[0.25, 0.18, 0.02]} cor="#2C3444" b={0.08} /><Cb p={[0.24, 0.42, 0]} a={[0.05, 0.42, 0.05]} cor="#59606E" b={0.14} /><Cb p={[0.24, 0.62, 0.08]} a={[0.06, 0.07, 0.2]} cor="#59606E" b={0.14} /></group>;
/** Posto: cobertura em dois pilares com duas bombas; `fan` só o contorno aceso. */
const Pst: React.FC<{ k: string; fan?: boolean }> = ({ k, fan }) => fan ? <group>{[-0.62, 0.62].map((x) => <Cb key={x} p={[x, 0.46, 0]} a={[0.04, 0.92, 0.04]} cor={k} b={0.9} />)}{[-0.35, 0.35].map((z) => <Cb key={z} p={[0, 0.98, z]} a={[1.75, 0.04, 0.04]} cor={k} b={0.9} />)}{[-0.86, 0.86].map((x) => <Cb key={x} p={[x, 0.98, 0]} a={[0.04, 0.04, 0.72]} cor={k} b={0.9} />)}</group> : <group>{[-0.62, 0.62].map((x) => <Cb key={x} p={[x, 0.46, 0]} a={[0.09, 0.92, 0.09]} cor={PAPEL} b={0.4} />)}<Cb p={[0, 0.98, 0]} a={[1.75, 0.16, 0.8]} cor={PAPEL} b={0.45} /><Cb p={[0, 0.98, 0.41]} a={[1.75, 0.1, 0.03]} cor={k} b={0.95} />{[-0.26, 0.26].map((x) => <group key={x} position={[x, 0, 0.05]} scale={0.8}><Bmb k={k} /></group>)}</group>;
/** Tufos de mato (cinza, sem verde de planta). */
const Mto: React.FC<{ n?: number }> = ({ n = 16 }) => <group>{Array.from({ length: n }, (_, i) => { const x = -1.15 + ((i * 0.61) % 2.3), z = -0.6 + ((i * 0.37) % 1.2); return <group key={i} position={[x, 0, z]}>{[-0.35, 0, 0.35].map((g) => <Cb key={g} p={[g * 0.16, 0.12, 0]} a={[0.035, 0.26, 0.035]} cor="#8E9096" b={0.2} r={[0, 0, -g]} />)}</group>; })}</group>;
/** Terreno em bloco com a frente cortada (2,7 × 1,6, topo em y 0,95): `tan` cor do tanque; `vaz` 0–1 vazamento; `mato`; `son` 0–1 sonda. */
export const Ter: React.FC<{ tan?: string; vaz?: number; mato?: boolean; son?: number; children?: React.ReactNode }> = ({ tan, vaz = 0, mato = true, son = 0, children }) => <group>
  <Cb p={[0, 0.45, 0]} a={[2.7, 0.9, 1.6]} cor="#59606E" b={0.1} />
  <Cb p={[0, 0.92, 0]} a={[2.7, 0.07, 1.6]} cor="#A3A8B2" b={0.2} />
  <Cb p={[0, 0.1, 0.81]} a={[2.7, 0.14, 0.02]} cor={vaz > 0.6 ? AL : "#C9CDD4"} b={vaz > 0.6 ? 0.8 : 0.35} />
  {[[-1.1, 0.7], [-0.9, 0.32], [1.05, 0.62], [0.9, 0.3], [1.2, 0.36]].map(([x, y]) => <Cb key={`${x}${y}`} p={[x, y, 0.81]} a={[0.12, 0.06, 0.02]} cor="#8E9096" b={0.16} />)}
  {tan ? <group position={[0, 0.58, 0.8]}><Tnq k={tan} b={tan === AL || tan === A.hex ? 0.9 : 0.3} /></group> : null}
  {vaz > 0.03 ? [[-0.36, 0.26, 0.3], [-0.12, 0.2, 0.42], [0.14, 0.24, 0.34], [-0.24, 0.12, 0.5]].map(([x, y, q], i) => <Cb key={i} p={[x, y, 0.82]} a={[q * vaz, 0.13, 0.05]} cor={AL} b={0.95} />) : null}
  {son > 0.02 ? <group position={[0.5, 0.95, 0.9]}><Cb p={[0, 0.5 - 0.35 * son, 0]} a={[0.09, 1.1, 0.09]} cor={A.hex} b={0.95} /><Cb p={[0, 1.0 - 0.35 * son, 0]} a={[0.44, 0.09, 0.09]} cor={A.hex} b={0.95} /><Cb p={[0, -0.12 - 0.35 * son, 0]} a={[0.16, 0.2, 0.12]} cor={PAPEL} b={0.5} /></group> : null}
  <group position={[0, 0.96, 0]}>{mato ? <Mto /> : null}{children}</group>
</group>;
/** Folhinha de calendário com o ano em branco. */
const Cln: React.FC<{ k: string }> = ({ k }) => <group><Cb p={[0, 0.42, 0]} a={[0.76, 0.76, 0.08]} cor={PAPEL} b={0.5} /><Cb p={[0, 0.72, 0.05]} a={[0.76, 0.18, 0.04]} cor={k} b={k === "#C9CDD4" ? 0.2 : 0.95} />{Array.from({ length: 9 }, (_, i) => <Cb key={i} p={[-0.22 + (i % 3) * 0.22, 0.5 - Math.floor(i / 3) * 0.16, 0.05]} a={[0.14, 0.09, 0.03]} cor={i === 4 ? k : "#8E9096"} b={i === 4 ? 0.9 : 0.15} />)}</group>;
/** Quadro com a foto do terreno visto de cima. */
const Fto: React.FC<{ k: string }> = ({ k }) => <group><Cb p={[0, 0.5, 0]} a={[1.0, 0.95, 0.08]} cor={k} b={k === "#C9CDD4" ? 0.2 : 0.9} /><Cb p={[0, 0.5, 0.05]} a={[0.84, 0.79, 0.03]} cor="#2C3444" b={0.08} /><Cb p={[0, 0.5, 0.07]} a={[0.14, 0.79, 0.02]} cor="#8E9096" b={0.2} /><Cb p={[0, 0.36, 0.07]} a={[0.84, 0.12, 0.02]} cor="#8E9096" b={0.2} /><Cb p={[0.24, 0.66, 0.08]} a={[0.26, 0.24, 0.03]} cor={PAPEL} b={0.6} /><Cb p={[-0.24, 0.66, 0.08]} a={[0.2, 0.18, 0.03]} cor="#A3A8B2" b={0.3} /></group>;
/** Oficina: galpão com portão e pneus. */
const Ofi: React.FC<{ k: string }> = ({ k }) => <group><Cb p={[0, 0.38, 0]} a={[0.95, 0.76, 0.7]} cor="#A3A8B2" b={0.18} /><Cb p={[0, 0.8, 0]} a={[1.05, 0.1, 0.8]} cor={k} b={k === "#C9CDD4" ? 0.25 : 0.9} /><Cb p={[0, 0.28, 0.36]} a={[0.6, 0.55, 0.03]} cor="#2C3444" b={0.06} />{[0, 0.13].map((y) => <mesh key={y} position={[0.36, 0.08 + y, 0.55]}><cylinderGeometry args={[0.15, 0.15, 0.11, 24]} /><Mt cor="#59606E" b={0.12} /></mesh>)}</group>;
/** Fábrica: galpão dente de serra com chaminé. */
const Fab: React.FC<{ k: string }> = ({ k }) => <group><Cb p={[0, 0.3, 0]} a={[1.05, 0.6, 0.7]} cor="#A3A8B2" b={0.18} />{[-0.34, 0, 0.34].map((x) => <Cb key={x} p={[x, 0.67, 0]} a={[0.3, 0.1, 0.7]} cor="#6E7480" b={0.14} r={[0, 0, 0.5]} />)}<Cb p={[0.36, 0.85, -0.2]} a={[0.16, 0.95, 0.16]} cor={k} b={k === "#C9CDD4" ? 0.25 : 0.9} /><Cb p={[-0.2, 0.22, 0.36]} a={[0.24, 0.42, 0.03]} cor="#2C3444" b={0.06} /></group>;
/** Pilha de moedas: `n` 0–5. */
const Moe: React.FC<{ n: number }> = ({ n }) => <group>{Array.from({ length: n }, (_, i) => <mesh key={i} position={[0.02 * (i % 2), 0.08 + i * 0.16, 0]}><cylinderGeometry args={[0.3, 0.3, 0.13, 30]} /><Mt cor={AL} b={0.85} /></mesh>)}</group>;
/** Cavalete de obra parada. */
const Cav: React.FC = () => <group>{[-0.42, 0.42].map((x) => <Cb key={x} p={[x, 0.32, 0]} a={[0.07, 0.64, 0.07]} cor="#8E9096" b={0.2} />)}<Cb p={[0, 0.5, 0.05]} a={[1.05, 0.2, 0.05]} cor={AL} b={0.9} />{[-0.3, 0, 0.3].map((x) => <Cb key={x} p={[x, 0.5, 0.085]} a={[0.12, 0.2, 0.02]} cor={PAPEL} b={0.6} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iB = ini(tl, "baixo") - 0.05, iL = ini(tl, "lista") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iZ = c.a_vizinho - 1.9, iO = c.a_estado + 0.55, iC = c.a_solo - 2.95, iS = c.a_solo - 1.3, iM = c.a_solo + 0.55, iU = c.a_laudo - 1.9, iD = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const ac = (k: number) => t > k - 0.3;
  const kk = (k: number) => (ac(k) ? A.hex : "#C9CDD4");
  const RT: V3 = [0, -0.24, 0];
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iB ? <group position={[0, 0.08, 0]} rotation={RT}><Ter mato={!ac(c.h_posto)}>{ac(c.h_posto - 0.15) ? <group scale={[1, Math.max(0.02, prog(t, c.h_posto - 0.45, 0.45, ease.out)), 1]}><Pst k={A.hex} /></group> : null}</Ter></group> : null}
        {t > iB && t < iL ? <group position={[0, 0.08, 0]} rotation={RT}><Ter tan={ac(c.t_tanque) ? AL : "#6E7480"} vaz={prog(t, c.t_vazou - 0.3, 1.6, ease.linear)} /></group> : null}
        {t > iL && t < iV ? <>
          <Instituicao pos={[-0.85, 0.1, -0.35]} escala={0.8} surge={1} acende={ac(c.p_lista - 1.2) ? 1 : 0.4} />
          <group position={[1.0, 0.1, 0.45]} rotation={[0, -0.25, 0]} scale={1.35 + 0.1 * pula(c.p_lista)}><Flh k={ac(c.p_lista) ? A.hex : undefined} /></group>
          {ac(c.p_postos - 0.1) ? <group position={[-0.1, 0.1, 1.0]} scale={0.75 * Math.max(0.02, pula(c.p_postos))}><Bmb k={AL} /></group> : null}
        </> : null}
        {t > iV && t < iA ? <group position={[0, 0.08, 0]} rotation={RT}><Ter>{ac(c.v_antes - 0.4) ? <group scale={[1, Math.max(0.02, prog(t, c.v_antes - 0.7, 0.5, ease.out)), 1]}><Pst k={A.hex} fan /></group> : null}</Ter></group> : null}
        {t > iA && t < iZ ? <>
          <Boneco pos={[-1.55, 0.1, 0.75]} rot={0.7} escala={1.02} surge={1} acende={0.8} mat="aceso" pose="aponta" />
          <group position={[-0.72, 0.1, -0.1]} scale={1.3 + 0.12 * pula(c.a_funcionava)}><Bmb k={kk(c.a_funcionava)} /></group>
          <group position={[0.32, 0.1, 0.05]} rotation={[0, -0.12, 0]} scale={1.15 + 0.12 * pula(c.a_ano)}><Cln k={kk(c.a_ano)} /></group>
          <group position={[1.36, 0.36, 0.1]} rotation={[0, -0.25, 0]} scale={0.88 + 0.12 * pula(c.a_tanques)}><Tnq k={kk(c.a_tanques)} b={ac(c.a_tanques) ? 0.9 : 0.25} w={0.95} /></group>
        </> : null}
        {t > iZ && t < iO ? <>
          <Casa pos={[-1.35, 0.1, -0.5]} escala={0.78} rot={0.25} surge={1} acende={0.4} mat="argila" />
          <Boneco pos={[-0.95, 0.1, 0.55]} rot={0.3} escala={1.05} surge={1} gravata={false} acende={0.8} mat={ac(c.a_vizinho) ? "aceso" : "argila"} pose={ac(c.a_vizinho) ? "aponta" : "pe"} />
          <group position={[0.12, 0.1, 0.35]} rotation={[0, -0.05, 0]} scale={1.05 + 0.12 * pula(c.a_mapa)}><Fto k={kk(c.a_mapa)} /></group>
          <Instituicao pos={[1.25, 0.1, -0.35]} escala={0.52 + 0.06 * pula(c.a_estado)} surge={1} acende={ac(c.a_estado) ? 1 : 0.2} />
        </> : null}
        {t > iO && t < iC ? <>
          <group position={[-1.12, 0.1, 0.1]} rotation={[0, 0.15, 0]} scale={0.66}><Pst k={A.hex} /></group>
          <group position={[0.1, 0.1, 0.15]} scale={0.95 + 0.1 * pula(c.a_oficina)}><Ofi k={kk(c.a_oficina)} /></group>
          <group position={[1.28, 0.1, 0]} rotation={[0, -0.15, 0]} scale={0.9 + 0.1 * pula(c.a_oficina + 0.6)}><Fab k={kk(c.a_oficina + 0.6)} /></group>
        </> : null}
        {t > iC && t < iS ? <>
          <group position={[0.9, 0.08, -0.55]} rotation={RT} scale={0.62}><Ter tan={A.hex} /></group>
          <Boneco pos={[-0.95, 0.1, 0.55]} rot={0.8} escala={1.25} surge={1} acende={0.8} mat="aceso" pose="aponta" />
          <Boneco pos={[0.1, 0.1, 0.75]} rot={-0.7} escala={1.2} surge={1} gravata={false} acende={0.8} mat="argila" pose="pe" />
        </> : null}
        {t > iS && t < iM ? <group position={[0, 0.08, 0]} rotation={RT}><Ter son={prog(t, iS + 0.1, 1.4, ease.inOut)} mato={false} /></group> : null}
        {t > iM && t < iU ? <>
          <group position={[-0.45, 0.08, -0.25]} rotation={RT} scale={0.78}><Ter mato={false} vaz={1}><group position={[-0.2, 0.32, 0.1]} rotation={[0, 0.3, 0.12]}><Tnq k="#8E9096" /></group></Ter></group>
          <group position={[1.35, 0.1, 0.15]}><Moe n={Math.max(1, Math.floor(6 * prog(t, c.a_limpeza - 0.2, 1.1, ease.linear)))} /></group>
          {t > c.a_limpeza + 1.2 ? <group position={[0.35, 0.1, 1.05]} scale={Math.max(0.02, prog(t, c.a_limpeza + 1.2, 0.3, ease.out))}><Cav /></group> : null}
        </> : null}
        {t > iU && t < iD ? <>
          <group position={[-0.5, 0.08, -0.2]} rotation={RT} scale={0.8}><Ter mato={false} /></group>
          <group position={[1.1, 0.1, 0.55]} rotation={[0, -0.22, 0]} scale={1.15 + 0.15 * pula(c.a_laudo)}><Flh k={ac(c.a_laudo) ? A.hex : undefined} /></group>
        </> : null}
        {t > iD ? <group position={[0, 0.08, 0]} rotation={RT}><Ter mato={!ac(c.d_obra - 0.6)} tan={ac(c.d_obra - 0.6) ? AL : undefined}>{ac(c.d_passado) && !ac(c.d_obra - 0.6) ? <Pst k={A.hex} fan /> : null}{ac(c.d_obra - 0.6) ? <><group position={[-0.7, 0, 0.35]} scale={0.8}><Cav /></group><Boneco pos={[0.7, 0, 0.1]} rot={-0.4} escala={0.85} surge={1} gravata={false} acende={0.7} mat="argila" pose="bracos" /></> : null}</Ter></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={(t > iL && t < iV) || (t > iA && t < iO) ? 0.5 : 0} />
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
  const T: V3 = [0.0, 2.8, -0.4];
  return [
    { id: "a1", pos: T, texto: "TERRENO À VENDA", tom: "neutra", p: ate(0.15, c.h_posto - 0.75) },
    { id: "a2", pos: T, texto: "ERA UM POSTO", tom: "acento", p: ate(c.h_posto - 0.35, c.h_posto + 0.7) },
    { id: "b1", pos: T, texto: "POR CIMA, MATO", tom: "neutra", p: ate(c.t_mato - 0.35, c.t_tanque - 0.8) },
    { id: "b2", pos: T, texto: "POR BAIXO, TANQUE", tom: "alerta", p: ate(c.t_tanque - 0.4, c.t_vazou + 0.3) },
    { id: "b3", pos: T, texto: "NA TERRA E NA ÁGUA", tom: "alerta", p: ate(c.t_vazou + 0.7, c.p_lista - 2.3) },
    { id: "p1", pos: T, texto: "LISTA PÚBLICA", tom: "acento", p: ate(c.p_lista - 0.4, c.p_postos - 0.8) },
    { id: "p2", pos: T, texto: "A MAIORIA: POSTOS", tom: "alerta", p: ate(c.p_postos - 0.4, c.v_mato - 0.35) },
    { id: "v1", pos: T, texto: "SÓ MATO", tom: "neutra", p: ate(c.v_mato + 0.05, c.v_antes - 1.0) },
    { id: "v2", pos: T, texto: "E ANTES?", tom: "acento", p: ate(c.v_antes - 0.6, c.a_funcionava - 1.9) },
    { id: "d1", pos: T, texto: "O QUE FUNCIONAVA?", tom: "acento", p: ate(c.a_funcionava - 0.8, c.a_ano - 0.55) },
    { id: "d2", pos: T, texto: "ATÉ QUE ANO?", tom: "acento", p: ate(c.a_ano - 0.2, c.a_tanques - 0.7) },
    { id: "d3", pos: T, texto: "E OS TANQUES?", tom: "acento", p: ate(c.a_tanques - 0.35, c.a_vizinho - 2.0) },
    { id: "d4", pos: T, texto: "VIZINHO ANTIGO", tom: "acento", p: ate(c.a_vizinho - 0.4, c.a_mapa - 0.75) },
    { id: "d5", pos: T, texto: "FOTO DE ANTES", tom: "acento", p: ate(c.a_mapa - 0.4, c.a_estado - 1.0) },
    { id: "d6", pos: T, texto: "ÓRGÃO AMBIENTAL", tom: "acento", p: ate(c.a_estado - 0.65, c.a_estado + 0.45) },
    { id: "d7", pos: T, texto: "POSTO? OFICINA?", tom: "neutra", p: ate(c.a_oficina - 0.15, c.a_solo - 3.0) },
    { id: "d8", pos: T, texto: "FALE COM ELE", tom: "acento", p: ate(c.a_solo - 2.6, c.a_solo - 1.4) },
    { id: "d9", pos: T, texto: "AVALIE O SOLO", tom: "acento", p: ate(c.a_solo - 0.95, c.a_solo + 0.45) },
    { id: "d10", pos: T, texto: "A LIMPEZA CUSTA", tom: "alerta", p: ate(c.a_limpeza - 0.4, c.a_limpeza + 1.0) },
    { id: "d11", pos: T, texto: "E A OBRA ESPERA", tom: "alerta", p: ate(c.a_limpeza + 1.35, c.a_laudo - 2.0) },
    { id: "d12", pos: T, texto: "UM LAUDO NA MÃO", tom: "acento", p: ate(c.a_laudo - 0.4, c.d_passado - 1.9) },
    { id: "e1", pos: T, texto: "TEM PASSADO", tom: "acento", p: ate(c.d_passado - 0.4, c.d_obra - 1.1) },
    { id: "e2", pos: T, texto: "A OBRA RESPONDE", tom: "alerta", p: ate(c.d_obra - 0.65, c.cta_quer - 0.1) },
  ];
};
