import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0326-12 — "E se a casa já tivesse moradores?" (grade 26/03/2027 · 12h · E SE…? · Maquete 3D).
 * Casa com cupins passeando → porta com cupins subindo → porta inteira que abre e mostra as galerias → lupa no buraco e montinho no chão → grãos embaixo da porta → asas na janela → caminho de terra na parede → batida que soa oca → tesoura do telhado → técnico na casa → comprovante → casa com o balão da conversa.
 * Hipótese ilustrativa, insetos fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Já tem <G>gente aí</G></> },
  { de: ini(tl, "cupins") + 0.1, atm: "tensao", chip: "QUEM SÃO", titulo: <>Comem <G>por dentro</G></> },
  { de: ini(tl, "casca") + 0.1, atm: "tensao", chip: "A PORTA", titulo: <>Parece <G>inteira</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "ONDE OLHAR", titulo: <>O aviso está <G>no chão</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "solucao", chip: "PISTA 1", titulo: <>Montinho <G>de grãos</G></> },
  { de: c.a_asas - 0.35, atm: "explicacao", chip: "PISTA 2", titulo: <>Asas <G>soltas</G></> },
  { de: c.a_terra - 1.1, atm: "tensao", chip: "PISTA 3", titulo: <>Caminho <G>de terra</G></> },
  { de: c.a_oca - 1.9, atm: "explicacao", chip: "PISTA 4", titulo: <>O som <G>do vazio</G></> },
  { de: c.a_forro - 1.2, atm: "tensao", chip: "OLHE PARA CIMA", titulo: <>E o <G>forro?</G></> },
  { de: c.a_tecnico - 1.6, atm: "solucao", chip: "ACHOU?", titulo: <>Chame <G>um técnico</G></> },
  { de: c.a_comprovante - 2.3, atm: "solucao", chip: "DEPOIS", titulo: <>Guarde <G>a prova</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>Conte <G>na conversa</G></> },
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
  { t: c.h_casa, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_moradores, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_porta, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_cupins, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_inteira, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_casca, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_buraco, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_chao, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_pistas, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_graos, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_asas, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_terra, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_oca, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_forro, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_tecnico, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_comprovante, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_morador, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_conversa, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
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
/** Esfera achatada de argila. */
const Es: React.FC<{ p: V3; r: number; sc?: V3; k: string; b: number }> = ({ p, r, sc = [1, 1, 1], k, b }) => <mesh position={p} scale={sc}><sphereGeometry args={[r, 24, 20]} /><Mt cor={k} b={b} /></mesh>;
/** Cupim gigante (cabeça para +x, ~0,8 de comprimento, pés em 0): `t` mexe as pernas. */
export const Cup: React.FC<{ k?: string; t?: number }> = ({ k = PAPEL, t = 0 }) => { const b = k === PAPEL ? 0.55 : 0.9; return <group><Es p={[-0.2, 0.17, 0]} r={0.16} sc={[1.6, 0.9, 1]} k={k} b={b} /><Es p={[0.1, 0.17, 0]} r={0.11} k={k} b={b} /><Es p={[0.31, 0.19, 0]} r={0.13} k={k} b={b} />{[-0.1, 0.04, 0.18].map((x, i) => [-1, 1].map((z) => <Cb key={`${x}${z}`} p={[x + 0.04 * Math.sin(t * 9 + i * 2 + z), 0.08, z * 0.16]} a={[0.035, 0.2, 0.035]} cor="#59606E" b={0.1} r={[z * 0.6, 0, 0]} />))}{[-1, 1].map((z) => <Cb key={z} p={[0.47, 0.25, z * 0.07]} a={[0.2, 0.022, 0.022]} cor="#59606E" b={0.1} r={[0, -z * 0.35, 0.4]} />)}</group>; };
/** Porta com batente (base em 0, ~1,2 × 2,0): `k` folha; `corte` 0–1 abre a casca e mostra as galerias. */
const Pta: React.FC<{ k?: string; corte?: number }> = ({ k = PAPEL, corte = 0 }) => { const b = k === PAPEL ? 0.5 : 0.9; return <group>{[-0.6, 0.6].map((x) => <Cb key={x} p={[x, 1, 0]} a={[0.12, 2, 0.24]} cor="#8E9096" b={0.18} />)}<Cb p={[0, 1.96, 0]} a={[1.3, 0.12, 0.24]} cor="#8E9096" b={0.18} /><Cb p={[0, 0.95, -0.03]} a={[1.06, 1.86, 0.06]} cor="#2C3444" b={0.06} />{corte > 0.02 ? [[0.2, 1.62, 0.5, 0.3], [0.3, 1.36, 0.4, -0.5], [0.15, 1.1, 0.5, 0.45], [0.32, 0.84, 0.42, -0.35], [0.18, 0.58, 0.5, 0.35], [0.3, 0.32, 0.36, -0.5]].map(([x, y, w, r], i) => <Cb key={i} p={[x, y, 0.02]} a={[w, 0.07, 0.05]} cor={AL} b={0.85} r={[0, 0, r]} />) : null}<Cb p={[-0.27, 0.95, 0.05]} a={[0.52, 1.86, 0.07]} cor={k} b={b} /><group position={[0.53, 0.95, 0.05]} rotation={[0, 1.9 * corte, 0]}><Cb p={[-0.265, 0, 0]} a={[0.53, 1.86, 0.07]} cor={k} b={b} /></group><mesh position={[-0.42, 0.95, 0.13]}><sphereGeometry args={[0.05, 16, 16]} /><Mt cor="#59606E" b={0.2} /></mesh></group>; };
/** Montinho de grãos: `n` 0–1 tamanho. */
const Mnt: React.FC<{ n: number; k: string }> = ({ n, k }) => { const z = Math.max(0.05, n), b = k === "#C9CDD4" ? 0.4 : 0.95; return <group><mesh position={[0, 0.14 * z, 0]}><coneGeometry args={[0.36 * z, 0.28 * z, 30]} /><Mt cor={k} b={b} /></mesh>{Array.from({ length: 16 }, (_, i) => { const a = i * 2.4, r = (0.3 + 0.022 * i) * z; return <Es key={i} p={[Math.cos(a) * r, 0.03, Math.sin(a) * r]} r={0.032} k={k} b={b} />; })}</group>; };
/** Par de asas soltas. */
const Asa: React.FC<{ p: V3; r: number; k: string }> = ({ p, r, k }) => <group position={p} rotation={[0, r, 0]}>{[-0.35, 0.35].map((q) => <group key={q} rotation={[0, q, 0]}><Es p={[0.18, 0, 0]} r={0.17} sc={[1, 0.09, 0.36]} k={k} b={k === PAPEL ? 0.7 : 0.95} /></group>)}</group>;
/** Janela com peitoril (base em 0): vidro escuro. */
const Jan: React.FC = () => <group><Cb p={[0, 1.15, 0]} a={[2.3, 1.5, 0.06]} cor="#2C3444" b={0.12} />{[-1.15, 0, 1.15].map((x) => <Cb key={x} p={[x, 1.15, 0.03]} a={[0.1, 1.6, 0.14]} cor={PAPEL} b={0.5} />)}{[0.4, 1.9].map((y) => <Cb key={y} p={[0, y, 0.03]} a={[2.4, 0.1, 0.14]} cor={PAPEL} b={0.5} />)}<Cb p={[0, 0.3, 0.3]} a={[2.6, 0.1, 0.75]} cor="#8E9096" b={0.2} /></group>;
/** Parede com caminho de terra que sobe: `p` 0–1. */
const Cam3: React.FC<{ p: number; k: string }> = ({ p, k }) => <group><Cb p={[0, 0.95, 0]} a={[2.5, 1.9, 0.12]} cor={PAPEL} b={0.45} /><Cb p={[0, 0.1, 0.09]} a={[2.5, 0.2, 0.06]} cor="#8E9096" b={0.2} />{Array.from({ length: 13 }, (_, i) => p * 13 > i ? <Cb key={i} p={[-0.25 + 0.2 * Math.sin(i * 0.75), 0.08 + i * 0.14, 0.1]} a={[0.12, 0.18, 0.09]} cor={k} b={k === "#8E9096" ? 0.2 : 0.9} r={[0, 0, -0.45 * Math.cos(i * 0.75)]} /> : null)}</group>;
/** Lupa (aro em 0): `k` cor. */
export const Lup: React.FC<{ k: string }> = ({ k }) => { const b = k === "#C9CDD4" ? 0.4 : 0.95; return <group><mesh><torusGeometry args={[0.32, 0.055, 14, 44]} /><Mt cor={k} b={b} /></mesh><Cb p={[0.38, -0.38, 0]} a={[0.52, 0.11, 0.11]} cor="#59606E" b={0.12} r={[0, 0, -0.785]} /></group>; };
/** Tesoura de telhado (base em 0, 2,8 de largura): `n` peças marcadas. */
const Tes: React.FC<{ n: number }> = ({ n }) => { const ps: [number, number, number, number][] = [[0, 0.5, 2.8, 0], [-0.7, 1.1, 1.85, 0.7], [0.7, 1.1, 1.85, -0.7], [0, 1.08, 1.16, 1.5708], [-0.42, 0.78, 0.8, -0.72], [0.42, 0.78, 0.8, 0.72]]; return <group>{[-1.25, 1.25].map((x) => <Cb key={x} p={[x, 0.22, 0]} a={[0.22, 0.44, 0.3]} cor="#8E9096" b={0.18} />)}{ps.map(([x, y, w, r], i) => { const al = i >= 4 && n > i - 4; return <Cb key={i} p={[x, y, i * 0.012]} a={[w, 0.13, 0.16]} cor={al ? AL : PAPEL} b={al ? 0.85 : 0.5} r={[0, 0, r]} />; })}</group>; };
/** Folha em pé (0,95 × 1,3) com carimbo: `c` 0–1. */
const Fol: React.FC<{ c: number }> = ({ c }) => <group><Cb p={[0, 0.68, 0]} a={[0.95, 1.3, 0.06]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.2, 0.04]} a={[0.95, 0.24, 0.03]} cor={c > 0.5 ? A.hex : "#8E9096"} b={c > 0.5 ? 0.9 : 0.2} />{[0.95, 0.78, 0.61].map((y) => <Cb key={y} p={[0, y, 0.04]} a={[0.66, 0.06, 0.02]} cor="#8E9096" b={0.2} />)}{c > 0.02 ? <group position={[0.14, 0.3, 0.06]} scale={0.6 + 0.4 * c}><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.19, 0.19, 0.05, 32]} /><Mt cor={A.hex} b={0.95} /></mesh><Cb p={[-0.05, -0.02, 0.05]} a={[0.05, 0.13, 0.03]} cor="#2C3444" b={0.05} r={[0, 0, 0.7]} /><Cb p={[0.045, 0.02, 0.05]} a={[0.05, 0.22, 0.03]} cor="#2C3444" b={0.05} r={[0, 0, -0.7]} /></group> : null}</group>;
/** Balão de conversa (base da ponta em 0). */
export const Bal: React.FC<{ k: string }> = ({ k }) => { const b = k === "#C9CDD4" ? 0.35 : 0.9; return <group><Cb p={[0, 0.62, 0]} a={[1.35, 0.85, 0.16]} cor={k} b={b} /><Cb p={[-0.38, 0.16, 0]} a={[0.26, 0.26, 0.15]} cor={k} b={b} r={[0, 0, 0.785]} /></group>; };

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iC = ini(tl, "cupins") - 0.05, iK = ini(tl, "casca") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iS = c.a_asas - 0.4, iT = c.a_terra - 1.15, iO = c.a_oca - 1.95, iF = c.a_forro - 1.25, iE = c.a_tecnico - 1.65, iP = c.a_comprovante - 2.35, iD = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const ac = (k: number) => t > k - 0.3;
  const kk = (k: number) => (ac(k) ? A.hex : "#C9CDD4");
  const RT: V3 = [0, -0.22, 0];
  const bate = Math.max(0, Math.sin((t - iO) * 7));
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iC ? <>
          <Casa pos={[0, 0.1, -0.35]} escala={1.12} rot={-0.22} surge={1} acende={ac(c.h_casa) ? 0.8 : 0.4} mat="argila" />
          {Array.from({ length: ac(c.h_moradores) ? 6 : 3 }, (_, i) => <group key={i} position={[-1.65 + ((t * 0.5 + i * 0.56) % 3.3), 0.08, i % 2 ? 1.12 : 0.72]} scale={0.62}><Cup k={ac(c.h_moradores) ? A.hex : PAPEL} t={t + i} /></group>)}
        </> : null}
        {t > iC && t < iK ? <group position={[0, 0.08, -0.1]} rotation={RT}><Pta k={ac(c.t_porta) && !ac(c.t_cupins) ? A.hex : PAPEL} />{[0, 1, 2, 3].map((i) => <group key={i} position={[-0.32 + i * 0.21, 0.25 + ((t * 0.22 + i * 0.47) % 1.35), 0.12]} rotation={[0, 0, Math.PI / 2]} scale={0.55}><group rotation={[Math.PI / 2, 0, 0]}><Cup k={ac(c.t_cupins) ? AL : PAPEL} t={t + i} /></group></group>)}{[-1.35, 1.3].map((x, i) => <group key={x} position={[x + 0.1 * Math.sin(t * 1.5 + i), 0, 0.6]} rotation={[0, i ? Math.PI : 0, 0]} scale={0.85}><Cup k={ac(c.t_cupins) ? AL : PAPEL} t={t + i} /></group>)}</group> : null}
        {t > iK && t < iV ? <group position={[0, 0.08, -0.1]} rotation={RT}><Pta k={ac(c.p_inteira) && !ac(c.p_casca - 0.3) ? A.hex : PAPEL} corte={prog(t, c.p_casca - 1.0, 0.8, ease.inOut)} /></group> : null}
        {t > iV && t < iA ? <group position={[0, 0.08, -0.1]} rotation={RT}><Pta /><Es p={[0.25, 1.25, 0.12]} r={0.05} k="#2C3444" b={0.05} /><group position={[0.28 + 0.3 * prog(t, c.v_chao - 0.9, 0.8, ease.inOut), 1.25 - 0.82 * prog(t, c.v_chao - 0.9, 0.8, ease.inOut), 0.62]}><Lup k={ac(c.v_buraco) ? A.hex : "#C9CDD4"} /></group><group position={[0.5, 0, 0.5]}><Mnt n={0.8} k={kk(c.v_chao)} /></group></group> : null}
        {t > iA && t < iS ? <group position={[0, 0.08, -0.1]} rotation={RT}><Pta /><group position={[0.1, 0, 0.72]} scale={1.35}><Mnt n={0.45 + 0.55 * prog(t, c.a_graos - 0.6, 0.8, ease.out)} k={kk(c.a_graos)} /></group>{[0, 1, 2, 3].map((i) => <Es key={i} p={[0.05 + 0.06 * i, 0.85 - ((t * 0.9 + i * 0.25) % 0.75), 0.42]} r={0.03} k={kk(c.a_graos)} b={0.8} />)}</group> : null}
        {t > iS && t < iT ? <group position={[0, 0.08, -0.35]} rotation={RT}><Jan />{[0, 1, 2, 3, 4, 5, 6].map((i) => <Asa key={i} p={[-0.95 + i * 0.32, 0.4 + 0.9 * (1 - prog(t, iS + 0.05 + i * 0.09, 0.5, ease.in)), 0.32 + 0.14 * (i % 3)]} r={i * 1.7} k={ac(c.a_asas + 0.15) ? A.hex : PAPEL} />)}</group> : null}
        {t > iT && t < iO ? <group position={[0, 0.08, -0.3]} rotation={RT}><Cam3 p={0.12 + 0.88 * prog(t, c.a_terra - 0.6, 2.6, ease.linear)} k={ac(c.a_terra) ? AL : "#8E9096"} />{ac(c.a_terra + 2.4) ? <group position={[0.75, 0, 0.6]} rotation={[0, Math.PI, 0]} scale={0.95}><Cup k={AL} t={t} /></group> : null}</group> : null}
        {t > iO && t < iF ? <group position={[0.35, 0.08, -0.2]} rotation={RT}><Pta k={ac(c.a_oca) ? A.hex : PAPEL} />{ac(c.a_oca - 0.2) ? [0, 1, 2].map((i) => <mesh key={i} position={[-0.25, 1.15, 0.2 + 0.05 * i]}><torusGeometry args={[0.14 + 0.15 * i + 0.05 * bate, 0.022, 10, 40]} /><Mt cor={AL} b={0.95} /></mesh>) : null}<Boneco pos={[-1.35, 0, 0.35]} rot={0.9} escala={1.1} surge={1} gravata={false} acende={0.8} mat="argila" pose="aponta" /></group> : null}
        {t > iF && t < iE ? <group position={[0, 0.08, 0]} rotation={RT}><Tes n={ac(c.a_forro) ? 2 : 0} />{ac(c.a_forro) ? [-0.55, 0.45].map((x, i) => <group key={x} position={[x + 0.12 * Math.sin(t * 1.4 + i), 0.57, 0.02]} scale={0.6}><Cup k={AL} t={t + i} /></group>) : null}</group> : null}
        {t > iE && t < iP ? <>
          <Casa pos={[0.6, 0.1, -0.3]} escala={1.02} rot={-0.25} surge={1} acende={ac(c.a_tecnico) ? 1 : 0.4} mat="argila" />
          <Boneco pos={[-0.95, 0.1, 0.45]} rot={0.5} escala={1.15} surge={1} acende={0.9} mat="aceso" pose="aponta" />
          <group position={[-0.12, 1.25 + 0.05 * Math.sin(t * 2.4), 0.75]} scale={0.8}><Lup k={kk(c.a_tecnico)} /></group>
        </> : null}
        {t > iP && t < iD ? <>
          <Casa pos={[-0.85, 0.1, -0.25]} escala={0.9} rot={0.2} surge={1} acende={0.8} mat="argila" />
          <group position={[0.8, 0.1, 0.35]} rotation={[0, -0.15, 0]} scale={1.15}><Fol c={pula(c.a_comprovante)} /></group>
        </> : null}
        {t > iD ? <>
          <Casa pos={[-0.7, 0.1, -0.2]} escala={0.95} rot={0.2} surge={1} acende={0.8} mat="argila" />
          <group position={[0.85, 0.75, 0.3]} scale={1.05 + 0.1 * pula(c.d_conversa)}><Bal k={kk(c.d_conversa)} /></group>
          <group position={[0.8, 1.2 - 1.12 * (1 - prog(t, c.d_conversa - 0.8, 0.6, ease.inOut)), 0.5]} scale={0.95}><Cup k={ac(c.d_morador) && !ac(c.d_conversa - 0.2) ? AL : ac(c.d_conversa - 0.2) ? "#2C3444" : PAPEL} t={t} /></group>
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={(t > iA && t < iS) || t > iE ? 0.5 : 0} />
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
    { id: "a1", pos: T, texto: "A CASA ESTÁ VAZIA?", tom: "neutra", p: ate(0.15, c.h_moradores - 0.8) },
    { id: "a2", pos: T, texto: "MILHARES", tom: "acento", p: ate(c.h_moradores - 0.5, c.h_moradores + 0.8) },
    { id: "b1", pos: T, texto: "SEM BARULHO", tom: "neutra", p: ate(c.t_porta - 1.6, c.t_cupins - 0.7) },
    { id: "b2", pos: T, texto: "SÃO CUPINS", tom: "alerta", p: ate(c.t_cupins - 0.3, c.t_cupins + 0.9) },
    { id: "p1", pos: T, texto: "POR FORA, NADA", tom: "neutra", p: ate(c.p_inteira - 0.7, c.p_casca - 1.3) },
    { id: "p2", pos: T, texto: "SOBROU A CASCA", tom: "alerta", p: ate(c.p_casca - 0.5, c.v_buraco - 1.3) },
    { id: "v1", pos: T, texto: "CADÊ O FURO?", tom: "neutra", p: ate(c.v_buraco - 0.4, c.v_chao - 1.0) },
    { id: "v2", pos: T, texto: "OLHE PARA BAIXO", tom: "acento", p: ate(c.v_chao - 0.4, c.v_chao + 0.8) },
    { id: "d1", pos: T, texto: "PARECE AREIA", tom: "acento", p: ate(c.a_graos + 0.7, c.a_asas - 0.5) },
    { id: "d2", pos: T, texto: "PERTO DA JANELA", tom: "acento", p: ate(c.a_asas + 0.3, c.a_terra - 1.25) },
    { id: "d3", pos: T, texto: "ELE VEM DO SOLO", tom: "alerta", p: ate(c.a_terra + 1.6, c.a_oca - 2.05) },
    { id: "d4", pos: T, texto: "BATA DE LEVE", tom: "acento", p: ate(c.a_oca - 0.4, c.a_forro - 1.35) },
    { id: "d5", pos: T, texto: "NÃO PASSE VENENO", tom: "alerta", p: ate(c.a_forro + 0.9, c.a_tecnico - 1.75) },
    { id: "d6", pos: T, texto: "ARMÁRIO OU TELHADO?", tom: "acento", p: ate(c.a_tecnico + 0.4, c.a_comprovante - 2.45) },
    { id: "d7", pos: T, texto: "COM A DATA", tom: "acento", p: ate(c.a_comprovante - 0.1, c.d_morador - 0.6) },
    { id: "e1", pos: T, texto: "FORA DO ANÚNCIO?", tom: "alerta", p: ate(c.d_morador + 0.3, c.d_conversa - 0.9) },
    { id: "e2", pos: T, texto: "DIGA ANTES", tom: "acento", p: ate(c.d_conversa - 0.4, c.cta_quer - 0.1) },
  ];
};
