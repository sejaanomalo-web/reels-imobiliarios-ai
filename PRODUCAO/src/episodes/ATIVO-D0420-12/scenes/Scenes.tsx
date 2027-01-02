import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0420-12 — "E se o terreno fosse o da esquina?" (grade 20/04/2027 · 12h · E SE…? · Maquete 3D).
 * Quadra com o lote da esquina aceso → duas ruas e luz → casa encolhe → duas faixas vazias → recuo e metade na segunda rua → portaria do condomínio → regra escrita → riscar e pintar → a casa cabe no que sobra → muros, calçadas e gente → duas entradas → o que sobra, aceso.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>O lote <G>da esquina</G></> },
  { de: ini(tl, "frentes") + 0.1, atm: "explicacao", chip: "PARECE MAIS", titulo: <>Duas <G>frentes</G></> },
  { de: ini(tl, "encolhe") + 0.1, atm: "tensao", chip: "A REGRA DA CIDADE", titulo: <>A casa <G>encolhe</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "CADA FRENTE PEDE", titulo: <>Espaço <G>vazio</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "O NOME DISSO", titulo: <>É o <G>recuo</G></> },
  { de: c.a_condominio - 1.5, atm: "tensao", chip: "CONDOMÍNIO FECHADO", titulo: <>Pode pedir <G>mais</G></> },
  { de: c.a_escrito - 2.1, atm: "explicacao", chip: "1 · ANTES DA PROPOSTA", titulo: <>A regra <G>escrita</G></> },
  { de: c.a_risque - 0.1, atm: "solucao", chip: "2 · NO DESENHO", titulo: <>Risque <G>e pinte</G></> },
  { de: c.a_cabe - 0.8, atm: "solucao", chip: "3 · CONFIRA", titulo: <>A casa <G>cabe?</G></> },
  { de: c.a_muros - 1.2, atm: "explicacao", chip: "4 · MOSTRE O RESTO", titulo: <>Tudo <G>em dobro</G></> },
  { de: c.a_entradas - 1.0, atm: "solucao", chip: "O LADO BOM", titulo: <>Duas <G>entradas</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A LIÇÃO", titulo: <>Venda <G>o que sobra</G></> },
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
  { t: c.h_esquina, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_ruas, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_luz, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_terreno, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_arquiteto, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_encolhe, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_vazio, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_recuo, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_metade, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_condominio, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_escrito, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_pinte, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cabe, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_muros, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_gente, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_entradas, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_esquina, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_sobra, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Duas ruas em L com a faixa do meio. */
const Rua: React.FC<{ on?: boolean }> = ({ on = false }) => <group><Cb p={[0, 0.02, 1.1]} a={[4.1, 0.05, 0.52]} cor="#2C3444" b={0.3} /><Cb p={[1.72, 0.02, -0.28]} a={[0.52, 0.05, 2.24]} cor="#2C3444" b={0.3} />{[-1.7, -1.05, -0.4, 0.25, 0.9].map((x) => <Cb key={x} p={[x, 0.06, 1.1]} a={[0.34, 0.02, 0.06]} cor={on ? A.hex : PAPEL} b={0.7} />)}{[-1.1, -0.5, 0.1].map((z) => <Cb key={z} p={[1.72, 0.06, z]} a={[0.06, 0.02, 0.34]} cor={on ? A.hex : PAPEL} b={0.7} />)}</group>;
/** Quadra com quatro lotes; o da esquina aceso (base em 0, ~4 × 2,8). */
export const Qdr: React.FC<{ k: string; e?: number; p?: V3 }> = ({ k, e = 1, p = [0, 0, 0] }) => <group position={p} scale={e}><Rua />{[[-1.55, -0.85], [-0.55, -0.85], [-1.55, 0.25], [-0.55, 0.25]].map(([x, z]) => <group key={`${x}${z}`}><Cb p={[x, 0.04, z]} a={[0.92, 0.08, 0.98]} cor="#8E9096" b={0.3} /><Csa p={[x, 0.08, z]} e={0.44} k="#59606E" /></group>)}<Cb p={[0.65, 0.04, -0.85]} a={[1.3, 0.08, 0.98]} cor="#8E9096" b={0.3} /><Csa p={[0.65, 0.08, -0.85]} e={0.44} k="#59606E" /><Cb p={[0.65, 0.12, 0.25]} a={[1.3, 0.24, 0.98]} cor={k} b={0.7} /></group>;
/** Lote grande da esquina (x −1,8…1,3, z −1,3…0,7): faixas `f` (frente) e `l` (lado), cor `kf`. */
const Lte: React.FC<{ f?: number; l?: number; kf?: string; sb?: number; k?: string }> = ({ f = 0, l = 0, kf = AL, sb = 0, k = "#8E9096" }) => <group><Cb p={[-0.25, 0.05, -0.3]} a={[3.1, 0.1, 2.0]} cor={k} b={0.35} />{f > 0.01 ? <Cb p={[-0.25, 0.13, 0.7 - f / 2]} a={[3.1, 0.08, f]} cor={kf} b={0.7} /> : null}{l > 0.01 ? <Cb p={[1.3 - l / 2, 0.135, -0.3 - f / 2]} a={[l, 0.08, 2.0 - f]} cor={kf} b={0.7} /> : null}{sb > 0.01 ? <Cb p={[-0.25 - l / 2, 0.1 + 0.11 * sb, -0.3 - f / 2]} a={[3.1 - l, 0.22 * sb, 2.0 - f]} cor={A.hex} b={0.7} /> : null}</group>;
/** Folha em pé (base em 0, ~1 × 1,4). */
const Flh: React.FC<{ p: V3; e?: number; k: string; s?: boolean }> = ({ p, e = 1, k, s = false }) => <group position={p} scale={e}><group rotation={[-0.14, 0, 0]}><Cb p={[0, 0.74, 0]} a={[1.05, 1.42, 0.07]} cor={PAPEL} b={0.5} /><Cb p={[0, 1.3, 0.05]} a={[1.05, 0.28, 0.03]} cor={k} b={0.7} />{[0.96, 0.76, 0.56].map((y, i) => <Cb key={y} p={[i === 2 ? -0.14 : 0, y, 0.05]} a={[i === 2 ? 0.5 : 0.78, 0.07, 0.02]} cor="#8E9096" b={0.3} />)}{s ? <mesh position={[0.28, 0.34, 0.07]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.17, 0.17, 0.05, 32]} /><Mt cor={k} b={0.9} /></mesh> : null}</group></group>;
/** Portaria com cancela (base em 0). */
const Prt: React.FC<{ p: V3; k: string }> = ({ p, k }) => <group position={p}><Cb p={[-1.1, 0.6, 0]} a={[0.9, 1.2, 0.8]} cor={PAPEL} b={0.4} /><Cb p={[-1.1, 0.76, 0.41]} a={[0.6, 0.44, 0.04]} cor="#6E86B0" b={0.5} /><Cb p={[0.1, 1.38, 0]} a={[3.5, 0.18, 0.96]} cor={k} b={0.6} /><Cb p={[1.66, 0.64, 0]} a={[0.2, 1.3, 0.5]} cor={PAPEL} b={0.4} />{[0, 1, 2, 3, 4].map((i) => <Cb key={i} p={[-0.4 + i * 0.44, 0.62, 0.3]} a={[0.44, 0.12, 0.1]} cor={i % 2 ? PAPEL : AL} b={0.6} />)}</group>;
/** Muros dos dois lados do lote: `q` altura, `v` com duas passagens. */
const Mur: React.FC<{ q: number; v?: boolean; k: string }> = ({ q, v = false, k }) => q < 0.02 ? null : <group>{(v ? [[-1.43, 0.72], [0.42, 1.76]] : [[-0.25, 3.1]]).map(([x, w]) => <Cb key={x} p={[x, 0.1 + 0.28 * q, 0.68]} a={[w, 0.56 * q, 0.1]} cor={k} b={0.5} />)}{(v ? [[-1.02, 0.56], [0.33, 0.7]] : [[-0.3, 2.0]]).map(([z, w]) => <Cb key={z} p={[1.28, 0.1 + 0.28 * q, z]} a={[0.1, 0.56 * q, w]} cor={k} b={0.5} />)}</group>;
/** Carro simples (base em 0), de lado. */
const Cro: React.FC<{ p: V3; k: string }> = ({ p, k }) => <group position={p} rotation={[0, 0, 0]}><Cb p={[0, 0.2, 0]} a={[0.78, 0.2, 0.4]} cor={k} b={0.6} /><Cb p={[-0.04, 0.38, 0]} a={[0.42, 0.18, 0.36]} cor="#6E86B0" b={0.5} />{[-0.24, 0.24].map((x) => <mesh key={x} position={[x, 0.1, 0.2]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.1, 0.1, 0.06, 24]} /><Mt cor="#2C3444" b={0.3} /></mesh>)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iF = ini(tl, "frentes") - 0.05, iN = ini(tl, "encolhe") - 0.05, iV = ini(tl, "virada") - 0.05, iC = c.a_condominio - 1.6, iE = c.a_escrito - 2.2, iR = c.a_risque - 0.1, iM = c.a_muros - 1.3, iD = c.a_entradas - 1.1, iL = ini(tl, "desfecho") - 0.05;
  const ac = (k: number) => t > k - 0.3;
  const RT: V3 = [0, -0.2, 0];
  const G0: V3 = [0, 0.08, 0];
  const enc = prog(t, c.p_encolhe - 0.3, 0.9, ease.inOut);
  const f1 = 0.62 * prog(t, c.v_vazio - 0.7, 0.5), l1 = (t < c.a_recuo ? 0.62 : 0.62 - 0.31 * prog(t, c.a_metade - 0.2, 0.6, ease.inOut)) * prog(t, c.v_vazio - 0.3, 0.5);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iF ? <group position={G0} rotation={RT}><Qdr k={ac(c.h_esquina) ? A.hex : "#C9CDD4"} />{ac(c.h_esquina) ? <mesh position={[0.65, 1.15 + 0.08 * Math.sin(t * 4), 0.25]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.26, 0.56, 32]} /><Mt cor={A.hex} b={0.7} /></mesh> : null}</group> : null}
        {t > iF && t < iN ? <group position={G0} rotation={RT}><Rua on={ac(c.t_ruas)} /><Lte k={ac(c.t_terreno - 0.4) ? A.hex : "#8E9096"} />{ac(c.t_luz) ? [[-1.6, 2.3, 0.5], [1.35, 2.3, -0.4]].map(([x, y, z]) => <group key={x} position={[x, y, z]} scale={prog(t, c.t_luz - 0.3, 0.4) + 0.001}><mesh><sphereGeometry args={[0.22, 32, 32]} /><Mt cor={PAPEL} b={1} /></mesh>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <group key={i} rotation={[0, 0, (i * Math.PI) / 4]}><Cb p={[0, 0.42, 0]} a={[0.07, 0.2, 0.07]} cor={PAPEL} b={1} /></group>)}</group>) : null}<Boneco pos={[-0.4, 0.1, -0.2]} rot={0.1} escala={1.15} surge={1} acende={0.2} mat="argila" pose={ac(c.t_terreno - 0.6) ? "bracos" : "pe"} /></group> : null}
        {t > iN && t < iV ? <group position={G0} rotation={RT}><Rua /><Lte f={0.62 * enc} l={0.62 * enc} /><Csa p={[-0.2 - 0.3 * enc, 0.1, -0.35 - 0.25 * enc]} e={1.26 - 0.5 * enc} k={enc > 0.5 ? AL : "#59606E"} /><Boneco pos={[1.68, 0, 1.0]} rot={-0.5} escala={0.92} surge={1} gravata acende={0.2} mat="argila" pose="aponta" /></group> : null}
        {t > iV && t < iC ? <group position={G0} rotation={RT}><Rua on={t > c.a_recuo && ac(c.a_metade)} /><Lte f={f1} l={l1} kf={t > c.a_recuo - 0.3 ? A.hex : AL} /><Csa p={[-0.56, 0.1, -0.6]} e={0.8} k="#59606E" />{t > c.a_recuo + 1.2 && t < c.a_metade - 0.9 ? <group position={[-1.1, 0.46, 0.4]} rotation={[0, 0, Math.PI / 4]}><Cb p={[0, 0, 0]} a={[0.6, 0.12, 0.1]} cor={AL} b={0.8} /><Cb p={[0, 0, 0]} a={[0.12, 0.6, 0.1]} cor={AL} b={0.8} /></group> : null}</group> : null}
        {t > iC && t < iE ? <group position={G0} rotation={RT}><Prt p={[0, 0, 0.2]} k={ac(c.a_condominio) ? AL : "#59606E"} /></group> : null}
        {t > iE && t < iR ? <group position={G0} rotation={RT}><Flh p={[0.3, 0, 0]} e={1.5} k={t > c.a_escrito - 1 ? A.hex : "#8E9096"} s={t > c.a_escrito - 1} /><Boneco pos={[-1.3, 0, 0.3]} rot={0.5} escala={1.15} surge={1} gravata acende={0.2} mat="argila" pose="aponta" /></group> : null}
        {t > iR && t < iM ? <group position={G0} rotation={RT}><Rua /><Lte f={0.62 * prog(t, c.a_risque, 0.5)} l={0.31 * prog(t, c.a_risque + 0.5, 0.5)} sb={prog(t, c.a_pinte - 0.2, 0.6)} />{t > c.a_cabe - 0.9 ? <Csa p={[-0.4, 0.3, -0.6]} e={0.86 * prog(t, c.a_cabe - 0.8, 0.5) + 0.001} k="#59606E" /> : null}</group> : null}
        {t > iM && t < iD ? <group position={G0} rotation={RT}><Rua on={ac(c.a_calcadas) && t < c.a_gente - 0.5} /><Lte /><Csa p={[-0.5, 0.1, -0.6]} e={0.84} k="#59606E" /><Mur q={prog(t, c.a_muros - 0.4, 0.5)} k={t < c.a_calcadas - 0.3 ? A.hex : PAPEL} />{ac(c.a_gente) ? <group><Boneco pos={[-1.3 + 0.35 * (t - c.a_gente), 0.04, 1.1]} rot={0.9} escala={0.6} surge={1} acende={0.9} mat="aceso" pose="pe" /><Boneco pos={[0.5 - 0.3 * (t - c.a_gente), 0.04, 1.12]} rot={-0.9} escala={0.6} surge={1} acende={0.2} mat="argila" pose="pe" /><Boneco pos={[1.72, 0.04, -0.9 + 0.3 * (t - c.a_gente)]} rot={0} escala={0.6} surge={1} acende={0.9} mat="aceso" pose="pe" /></group> : null}</group> : null}
        {t > iD && t < iL ? <group position={G0} rotation={RT}><Rua /><Lte /><Csa p={[-0.5, 0.1, -0.6]} e={0.84} k={A.hex} /><Mur q={1} v k={PAPEL} /><Boneco pos={[-0.76, 0.05, 1.05]} rot={0.1} escala={0.62} surge={prog(t, c.a_entradas - 0.2, 0.3)} acende={0.9} mat="aceso" pose="pe" /><Boneco pos={[-0.4, 0.05, 1.1]} rot={-0.1} escala={0.46} surge={prog(t, c.a_entradas, 0.3)} acende={0.9} mat="aceso" pose="pe" />{t > c.a_entradas + 0.9 ? <Cro p={[1.72 - 0.25 * prog(t, c.a_entradas + 1.0, 0.8, ease.out), 0.04, -0.38]} k={A.hex} /> : null}</group> : null}
        {t > iL ? <group position={G0} rotation={RT}><Rua /><Lte f={0.62} l={0.31} kf="#59606E" sb={prog(t, c.d_sobra - 0.5, 0.5)} /><Csa p={[-0.4, 0.1 + 0.22 * prog(t, c.d_sobra - 0.5, 0.5), -0.6]} e={0.9} k={ac(c.d_sobra) ? A.hex : "#59606E"} /></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iL ? 0.5 : 0} />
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
    { id: "t1", pos: T, texto: "DUAS RUAS", tom: "acento", p: ate(c.t_ruas - 0.1, c.t_luz - 0.7) },
    { id: "t3", pos: T, texto: "MAIS TERRENO?", tom: "acento", p: ate(c.t_terreno - 0.8, c.p_arquiteto - 0.9) },
    { id: "p1", pos: T, texto: "DOS DOIS LADOS", tom: "alerta", p: ate(c.p_encolhe + 0.3, c.v_vazio - 1.6) },
    { id: "a1", pos: T, texto: "A CASA NÃO ENTRA", tom: "alerta", p: ate(c.a_recuo + 1.2, c.a_metade - 1.2) },
    { id: "a2", pos: T, texto: "2ª RUA: METADE", tom: "acento", p: ate(c.a_metade - 0.1, c.a_condominio - 1.9) },
    { id: "a3", pos: T, texto: "VERDE: O QUE SOBROU", tom: "acento", p: ate(c.a_pinte + 0.1, c.a_cabe - 0.9) },
    { id: "a4", pos: T, texto: "2 MUROS", tom: "acento", p: ate(c.a_muros - 0.1, c.a_calcadas - 0.3) },
    { id: "a5", pos: T, texto: "2 CALÇADAS", tom: "acento", p: ate(c.a_calcadas, c.a_gente - 0.4) },
    { id: "a6", pos: T, texto: "FAMÍLIA E CARRO", tom: "acento", p: ate(c.a_entradas + 0.6, c.d_esquina - 1.6) },
  ];
};
