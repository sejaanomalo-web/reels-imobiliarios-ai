import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, Instituicao, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0325-12 — "E se o avião decidisse a altura?" (grade 25/03/2027 · 12h · E SE…? · Maquete 3D).
 * Avião em cima do prédio com régua → pista com a tigela de anéis → quinze andares que viram oito → chão igual e céu mais baixo → prefeitura e régua → morro que encosta no limite → guindaste acima do prédio → portal com o mapa e folha com data → casa pronta e avião passando → terreno com teto aceso.
 * Hipótese ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Quem decide <G>a altura?</G></> },
  { de: ini(tl, "tigela") + 0.1, atm: "explicacao", chip: "PERTO DE AEROPORTO", titulo: <>Uma tigela <G>no ar</G></> },
  { de: ini(tl, "andares") + 0.1, atm: "tensao", chip: "DEPOIS DA COMPRA", titulo: <>Pensou <G>em 15</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "O MESMO TERRENO", titulo: <>O céu <G>mudou</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "solucao", chip: "PERGUNTA 1", titulo: <>Até onde <G>sobe?</G></> },
  { de: c.a_morro - 0.9, atm: "explicacao", chip: "PERGUNTA 2", titulo: <>Fica num <G>morro?</G></> },
  { de: c.a_guindaste - 0.9, atm: "tensao", chip: "PERGUNTA 3", titulo: <>E o <G>guindaste?</G></> },
  { de: c.a_portal - 1.5, atm: "solucao", chip: "CONSULTE", titulo: <>Existe <G>um mapa</G></> },
  { de: c.a_casa - 0.55, atm: "explicacao", chip: "CASA PRONTA", titulo: <>Escute <G>na hora certa</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>Terreno <G>tem teto</G></> },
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
  { t: c.h_aviao, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_altura, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_pista, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_tigela, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_aeronautica, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_quinze, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_oito, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_chao, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_ceu, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_perguntas, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_prefeitura, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_morro, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_guindaste, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_portal, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_data, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_casa, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_passam, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_teto, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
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
/** Avião de argila (nariz para +x, ~1,2 de comprimento). */
export const Avi: React.FC<{ k?: string }> = ({ k = PAPEL }) => { const b = k === PAPEL ? 0.55 : 0.9; return <group><mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.12, 0.12, 0.95, 26]} /><Mt cor={k} b={b} /></mesh><mesh position={[0.48, 0, 0]}><sphereGeometry args={[0.12, 24, 24]} /><Mt cor={k} b={b} /></mesh><Cb p={[0.02, -0.02, 0]} a={[0.3, 0.05, 1.35]} cor={k} b={b} /><Cb p={[-0.42, 0.02, 0]} a={[0.17, 0.04, 0.5]} cor={k} b={b} /><Cb p={[-0.42, 0.18, 0]} a={[0.17, 0.32, 0.05]} cor={A.hex} b={0.9} />{[-0.38, 0.38].map((z) => <mesh key={z} position={[0.1, -0.1, z]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.06, 0.06, 0.24, 18]} /><Mt cor="#8E9096" b={0.2} /></mesh>)}</group>; };
/** Pista de pouso com faixas (2,6 × 0,55). */
const Pis: React.FC<{ k: string }> = ({ k }) => <group><Cb p={[0, 0.03, 0]} a={[2.6, 0.05, 0.55]} cor="#2C3444" b={0.08} />{[-1.0, -0.6, -0.2, 0.2, 0.6, 1.0].map((x) => <Cb key={x} p={[x, 0.065, 0]} a={[0.22, 0.02, 0.06]} cor={k} b={k === "#C9CDD4" ? 0.4 : 0.95} />)}</group>;
/** Tigela: anéis que abrem e sobem; `n` 0–4 anéis, `k` cor. */
const Tig: React.FC<{ n: number; k: string }> = ({ n, k }) => <group>{[[0.75, 0.3], [1.1, 0.62], [1.45, 0.98], [1.75, 1.4]].map(([r, y], i) => { const z = Math.max(0, Math.min(1, n - i)); return z > 0.02 ? <mesh key={i} position={[0, y * z, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[z, 0.62 * z, 1]}><torusGeometry args={[r, 0.028, 12, 72]} /><Mt cor={k} b={k === "#C9CDD4" ? 0.4 : 0.95} /></mesh> : null; })}</group>;
/** Prédio em lajes (0,125 por andar): `n` andares, `corta` a partir de qual fica em alerta; `som` andares apagados acima do corte. */
export const Prd: React.FC<{ n: number; corta?: number; k?: string; x?: number; z?: number; y?: number; w?: number }> = ({ n, corta = 99, k = PAPEL, x = 0, z = 0, y = 0, w = 0.9 }) => <group position={[x, y, z]}>{Array.from({ length: n }, (_, i) => { const al = i >= corta; return <group key={i}><Cb p={[0, 0.06 + i * 0.125, 0]} a={[w, 0.085, w * 0.8]} cor={al ? AL : k} b={al ? 0.7 : k === PAPEL ? 0.5 : 0.9} /><Cb p={[0, 0.115 + i * 0.125, 0]} a={[w * 0.86, 0.04, w * 0.68]} cor="#2C3444" b={0.08} /></group>; })}</group>;
/** Limite no ar: moldura fina em `y`. */
export const Lim: React.FC<{ y: number; k?: string; w?: number; d?: number }> = ({ y, k = A.hex, w = 2.9, d = 1.7 }) => <group position={[0, y, 0]}>{[-d / 2, d / 2].map((z) => <Cb key={z} p={[0, 0, z]} a={[w, 0.05, 0.05]} cor={k} b={0.95} />)}{[-w / 2, w / 2].map((x) => <Cb key={x} p={[x, 0, 0]} a={[0.05, 0.05, d]} cor={k} b={0.95} />)}{[-0.5, 0, 0.5].map((q) => <Cb key={q} p={[q * w * 0.5, 0, 0]} a={[0.02, 0.02, d]} cor={k} b={0.5} />)}</group>;
/** Régua em pé: `h` altura. */
const Reg: React.FC<{ h: number; k: string }> = ({ h, k }) => <group><Cb p={[0, h / 2, 0]} a={[0.09, h, 0.05]} cor={k} b={k === "#C9CDD4" ? 0.3 : 0.95} />{Array.from({ length: Math.floor(h / 0.25) + 1 }, (_, i) => <Cb key={i} p={[0.1, i * 0.25, 0]} a={[i % 2 ? 0.12 : 0.2, 0.035, 0.05]} cor={k} b={k === "#C9CDD4" ? 0.3 : 0.95} />)}</group>;
/** Morro em degraus arredondados (topo em y 0,75). */
const Mor: React.FC = () => <group>{[[0.98, 0.15, 0.3], [0.78, 0.4, 0.24], [0.6, 0.62, 0.26]].map(([r, y, h]) => <mesh key={y} position={[0, y, 0]} scale={[1, 1, 0.85]}><cylinderGeometry args={[r * 0.9, r, h, 40]} /><Mt cor="#8E9096" b={0.16} /></mesh>)}</group>;
/** Guindaste: torre e lança; `h` altura. */
const Gui: React.FC<{ h: number; k: string }> = ({ h, k }) => { const b = k === "#C9CDD4" ? 0.3 : 0.9; return <group><Cb p={[0, h / 2, 0]} a={[0.09, h, 0.09]} cor={k} b={b} />{Array.from({ length: Math.floor(h / 0.2) }, (_, i) => <Cb key={i} p={[0, 0.1 + i * 0.2, 0.05]} a={[0.15, 0.025, 0.03]} cor={k} b={b} r={[0, 0, i % 2 ? 0.7 : -0.7]} />)}<Cb p={[-0.42, h - 0.05, 0]} a={[1.45, 0.07, 0.07]} cor={k} b={b} /><Cb p={[0.26, h - 0.14, 0]} a={[0.2, 0.18, 0.16]} cor="#59606E" b={0.14} /><Cb p={[-0.95, h - 0.3, 0]} a={[0.02, 0.45, 0.02]} cor="#C9CDD4" b={0.4} /></group>; };
/** Mapa em painel inclinado com anéis e pista. */
const Map: React.FC<{ k: string }> = ({ k }) => { const b = k === "#C9CDD4" ? 0.35 : 0.95; return <group><Cb p={[0, 0.72, 0]} a={[1.75, 1.3, 0.08]} cor="#2C3444" b={0.1} />{[-0.68, 0.68].map((y) => <Cb key={y} p={[0, 0.72 + y, 0.02]} a={[1.85, 0.07, 0.12]} cor={PAPEL} b={0.5} />)}{[-0.9, 0.9].map((x) => <Cb key={x} p={[x, 0.72, 0.02]} a={[0.07, 1.42, 0.12]} cor={PAPEL} b={0.5} />)}{[0.2, 0.36, 0.52].map((r) => <mesh key={r} position={[0, 0.72, 0.06]} scale={[1.3, 1, 1]}><torusGeometry args={[r, 0.02, 10, 60]} /><Mt cor={k} b={b} /></mesh>)}<Cb p={[0, 0.72, 0.07]} a={[0.5, 0.06, 0.02]} cor={PAPEL} b={0.7} r={[0, 0, 0.35]} /><Cb p={[0.42, 0.98, 0.08]} a={[0.1, 0.1, 0.04]} cor={AL} b={0.95} /></group>; };
/** Folha em pé (0,85 × 1,15): `k` cor do cabeçalho. */
const Flh: React.FC<{ k?: string }> = ({ k = "#8E9096" }) => <group><Cb p={[0, 0.6, 0]} a={[0.85, 1.15, 0.06]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.06, 0.04]} a={[0.85, 0.22, 0.03]} cor={k} b={k === "#8E9096" ? 0.2 : 0.9} />{[0.78, 0.6, 0.42, 0.24].map((y) => <Cb key={y} p={[0, y, 0.04]} a={[0.6, 0.06, 0.02]} cor="#8E9096" b={0.2} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iT = ini(tl, "tigela") - 0.05, iQ = ini(tl, "andares") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iM = c.a_morro - 0.95, iG = c.a_guindaste - 0.95, iO = c.a_portal - 1.55, iC = c.a_casa - 0.6, iD = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const ac = (k: number) => t > k - 0.3;
  const kk = (k: number) => (ac(k) ? A.hex : "#C9CDD4");
  const RT: V3 = [0, -0.3, 0];
  const voa = (a: number, v = 0.55) => -1.5 + (((t - a) * v) % 3.2);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iT ? <group position={[0, 0.08, 0]} rotation={RT}><Prd n={9} k={PAPEL} /><group position={[0.8, 0, 0.3]}><Reg h={1.25 * Math.max(0.1, pula(c.h_altura))} k={kk(c.h_altura)} /></group><group position={[-0.5 + 0.28 * t, 1.75 + 0.03 * Math.sin(t * 3), 0.1]} rotation={[0.1, 0.1, 0]} scale={1.15 + 0.1 * pula(c.h_aviao)}><Avi k={ac(c.h_aviao) ? A.hex : PAPEL} /></group></group> : null}
        {t > iT && t < iQ ? <group position={[0, 0.08, 0]} rotation={[0, -0.18, 0]}><Pis k={kk(c.t_pista)} /><Tig n={4 * prog(t, c.t_tigela - 1.6, 1.7, ease.out)} k={ac(c.t_aeronautica) ? A.hex : ac(c.t_tigela) ? A.hex : "#C9CDD4"} /><group position={[Math.min(1.2, -1.2 + 0.3 * (t - iT)), 0.35 + Math.min(1.35, 0.2 * (t - iT)), 0]} rotation={[0, 0, 0.18]} scale={0.75}><Avi /></group>{ac(c.t_aeronautica) ? <group position={[1.35, 0, 0.6]} scale={[1, Math.max(0.05, pula(c.t_aeronautica)), 1]}><Prd n={7} corta={4} w={0.42} /></group> : null}</group> : null}
        {t > iQ && t < iV ? <group position={[0, 0.08, 0]} rotation={RT}><Prd n={Math.max(1, Math.floor(15.9 * prog(t, c.p_quinze - 1.5, 1.4, ease.linear)))} corta={ac(c.p_oito) ? 8 : 99} k={PAPEL} />{ac(c.p_oito) ? <Lim y={1.02 + 0.9 * (1 - pula(c.p_oito))} k={AL} w={2.2} d={1.5} /> : null}</group> : null}
        {t > iV && t < iA ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.04, 0]} a={[2.5, 0.08, 1.6]} cor={kk(c.v_chao)} b={ac(c.v_chao) ? 0.85 : 0.2} /><Lim y={1.95 - 0.95 * prog(t, c.v_ceu - 0.6, 0.6, ease.inOut)} k={ac(c.v_ceu) ? AL : "#C9CDD4"} w={2.5} d={1.6} /><Boneco pos={[0, 0.08, 0.1]} rot={-0.2} escala={0.95} surge={1} gravata={false} acende={0.8} mat="argila" pose="bracos" /></group> : null}
        {t > iA && t < iM ? <>
          <group position={[-0.95, 0.08, 0.25]} rotation={[0, 0.15, 0]}><Prd n={9} w={0.8} /><group position={[0.62, 0, 0.3]}><Reg h={1.7} k={kk(c.a_perguntas + 0.8)} /></group></group>
          <Instituicao pos={[0.95, 0.1, -0.2]} escala={0.74 + 0.06 * pula(c.a_prefeitura)} surge={1} acende={ac(c.a_prefeitura) ? 1 : 0.2} />
        </> : null}
        {t > iM && t < iG ? <group position={[0, 0.08, 0]} rotation={[0, -0.12, 0]}>
          <Prd n={12} x={-1.05} w={0.72} k={ac(c.a_morro + 2.2) ? A.hex : PAPEL} />
          <group position={[0.8, 0, 0]}><Mor /><Prd n={Math.round(12 - 6 * prog(t, c.a_morro + 3.0, 0.5, ease.linear))} y={0.75} w={0.72} corta={6} /></group>
          <Lim y={1.56} k={ac(c.a_morro + 2.0) ? A.hex : "#C9CDD4"} w={3.6} d={1.5} />
        </group> : null}
        {t > iG && t < iO ? <group position={[0, 0.08, 0]} rotation={RT}><Prd n={9} x={0.15} /><group position={[0.95, 0, 0.1]}><Gui h={1.25 + 0.65 * prog(t, c.a_guindaste - 0.3, 0.8, ease.out)} k={ac(c.a_guindaste + 0.7) ? AL : "#C9CDD4"} /></group><Lim y={1.38} k={A.hex} w={2.9} d={1.4} /></group> : null}
        {t > iO && t < iC ? <>
          <group position={[-0.5, 0.1, -0.1]} rotation={[0, 0.12, 0]} scale={1.12 + 0.06 * pula(c.a_portal)}><Map k={kk(c.a_portal)} /></group>
          <group position={[1.25, 0.1, 0.55]} rotation={[0, -0.25, 0]} scale={1.0 + 0.15 * pula(c.a_data)}><Flh k={ac(c.a_data) ? A.hex : undefined} /></group>
        </> : null}
        {t > iC && t < iD ? <>
          <Casa pos={[0.35, 0.1, -0.35]} escala={1.0} rot={-0.2} surge={1} acende={0.5} mat="argila" />
          <Boneco pos={[-1.1, 0.1, 0.5]} rot={0.3} escala={0.92} surge={1} acende={0.8} mat="aceso" pose={ac(c.a_passam) ? "aponta" : "pe"} />
          <group position={[voa(iC + 0.4, 0.8), 2.3, -0.6]} rotation={[0.12, 0, 0]} scale={0.95}><Avi k={ac(c.a_passam) ? AL : PAPEL} /></group>
        </> : null}
        {t > iD ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.04, 0]} a={[2.5, 0.08, 1.6]} cor={PAPEL} b={0.4} /><Prd n={8} y={0.08} k={ac(c.d_teto + 0.6) ? A.hex : PAPEL} /><Lim y={1.22 + 0.5 * (1 - pula(c.d_teto))} k={A.hex} w={2.5} d={1.6} />{[[-1.25, -0.8], [1.25, -0.8], [-1.25, 0.8], [1.25, 0.8]].map(([x, z]) => <Cb key={`${x}${z}`} p={[x, 0.62, z]} a={[0.03, 1.2, 0.03]} cor={A.hex} b={0.8} />)}</group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={(t > iT && t < iQ) || (t > iA && t < iM) || (t > iO && t < iC) ? 0.5 : 0} />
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
    { id: "a1", pos: T, texto: "O AVIÃO DECIDE?", tom: "acento", p: ate(0.15, c.h_altura - 0.35) },
    { id: "a2", pos: T, texto: "ATÉ ONDE SOBE", tom: "acento", p: ate(c.h_altura - 0.05, c.h_altura + 1.0) },
    { id: "b1", pos: T, texto: "EM VOLTA DA PISTA", tom: "neutra", p: ate(c.t_pista - 0.4, c.t_tigela - 0.7) },
    { id: "b2", pos: T, texto: "FORMA DE TIGELA", tom: "acento", p: ate(c.t_tigela - 0.35, c.t_aeronautica - 1.3) },
    { id: "b3", pos: T, texto: "PASSOU? TEM ANÁLISE", tom: "alerta", p: ate(c.t_aeronautica - 0.6, c.p_quinze - 2.4) },
    { id: "p1", pos: T, texto: "PLANO: 15 ANDARES", tom: "neutra", p: ate(c.p_quinze - 0.5, c.p_oito - 0.8) },
    { id: "p2", pos: T, texto: "CABEM 8", tom: "alerta", p: ate(c.p_oito - 0.4, c.v_chao - 0.4) },
    { id: "v1", pos: T, texto: "MESMO CHÃO", tom: "acento", p: ate(c.v_chao - 0.05, c.v_ceu - 0.4) },
    { id: "v2", pos: T, texto: "CÉU MAIS BAIXO", tom: "alerta", p: ate(c.v_ceu - 0.05, c.a_perguntas - 2.6) },
    { id: "d1", pos: T, texto: "QUAL A ALTURA?", tom: "acento", p: ate(c.a_perguntas - 0.4, c.a_prefeitura - 0.9) },
    { id: "d2", pos: T, texto: "A PREFEITURA DIZ", tom: "acento", p: ate(c.a_prefeitura - 0.5, c.a_morro - 1.05) },
    { id: "d3", pos: T, texto: "CONTA DA PISTA", tom: "neutra", p: ate(c.a_morro + 0.5, c.a_morro + 2.4) },
    { id: "d4", pos: T, texto: "NO ALTO, PERDE", tom: "alerta", p: ate(c.a_morro + 2.8, c.a_guindaste - 1.05) },
    { id: "d5", pos: T, texto: "SOBE MAIS QUE ELE", tom: "alerta", p: ate(c.a_guindaste + 0.5, c.a_portal - 1.65) },
    { id: "d6", pos: T, texto: "PORTAL AERONÁUTICO", tom: "acento", p: ate(c.a_portal - 0.5, c.a_data - 0.8) },
    { id: "d7", pos: T, texto: "DATA AO LADO DO PREÇO", tom: "acento", p: ate(c.a_data - 0.4, c.a_casa - 0.7) },
    { id: "d8", pos: T, texto: "VISITE NESSA HORA", tom: "alerta", p: ate(c.a_passam - 1.1, c.d_teto - 1.4) },
    { id: "e1", pos: T, texto: "O TETO DO TERRENO", tom: "acento", p: ate(c.d_teto - 0.4, c.cta_quer - 0.1) },
  ];
};
