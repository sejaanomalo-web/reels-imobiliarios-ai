import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, Instituicao, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0318-12 — "E se tiver um córrego no fundo?" (grade 18/03/2027 · 12h · E SE…? · Maquete 3D).
 * Terreno com água no fundo → casa com varanda sobre a água → faixa livre dos dois lados → quarenta metros, sobram dez → até o fundo, mato e cano → prefeitura → risco na planta → anúncio com duas áreas → projeto sem susto → foto bonita → a água manda.
 * Hipótese ilustrativa, medidas de exemplo. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>E se tiver <G>um córrego?</G></> },
  { de: ini(tl, "varanda") + 0.1, atm: "explicacao", chip: "O COMPRADOR", titulo: <>Já desenhou <G>a casa</G></> },
  { de: ini(tl, "regra") + 0.1, atm: "tensao", chip: "A REGRA GERAL", titulo: <>A beira é <G>protegida</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "A CONTA", titulo: <>Quanto <G>sobra?</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "solucao", chip: "PASSO 1", titulo: <>Vá até <G>o fundo</G></> },
  { de: c.a_prefeitura - 1.35, atm: "explicacao", chip: "PASSO 2", titulo: <>Pergunte na <G>prefeitura</G></> },
  { de: c.a_risque - 0.75, atm: "solucao", chip: "PASSO 3", titulo: <>Risque <G>a faixa</G></> },
  { de: c.a_anuncio - 0.95, atm: "solucao", chip: "NO ANÚNCIO", titulo: <>Dois <G>números</G></> },
  { de: c.a_projeto - 1.35, atm: "solucao", chip: "O COMPRADOR", titulo: <>Sem <G>susto</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "explicacao", chip: "NO FIM", titulo: <>Linda <G>na foto</G></> },
  { de: c.d_manda - 0.75, atm: "solucao", chip: "NO FIM", titulo: <>Quem manda <G>é ela</G></> },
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
  { t: c.h_corrego, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_preco, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_problema, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_casa, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_varanda, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_lei, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_trinta, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_cidades, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_quarenta, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_dez, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_fundo, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_mato, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cano, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_prefeitura, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_risque, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_anuncio, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_projeto, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_linda, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_manda, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Folha em pé (0,85 × 1,15): `k` cor do cabeçalho; `se` selo. */
const Flh: React.FC<{ k?: string; se?: boolean }> = ({ k = "#8E9096", se }) => <group><Cb p={[0, 0.6, 0]} a={[0.85, 1.15, 0.06]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.06, 0.04]} a={[0.85, 0.22, 0.03]} cor={k} b={k === "#8E9096" ? 0.2 : 0.9} />{[0.8, 0.64, 0.48, 0.34].map((y) => <Cb key={y} p={[0, y, 0.04]} a={[0.62, 0.05, 0.02]} cor="#8E9096" b={0.2} />)}{se ? <mesh position={[0.24, 0.17, 0.06]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.12, 0.12, 0.05, 24]} /><Mt cor={A.hex} b={1} /></mesh> : null}</group>;
/** Cilindro com raio `r`, altura `h` e base em `p`. */
const Cil: React.FC<{ p: V3; r: number; h: number; cor: string; b?: number; r2?: number }> = ({ p, r, h, cor, b = 0.2, r2 }) => <mesh position={[p[0], p[1] + h / 2, p[2]]}><cylinderGeometry args={[r2 ?? r, r, h, 36]} /><Mt cor={cor} b={b} /></mesh>;
/** Bolinha. */
const Bol: React.FC<{ p: V3; r: number; cor: string; b?: number }> = ({ p, r, cor, b = 0.8 }) => <mesh position={p}><sphereGeometry args={[r, 20, 16]} /><Mt cor={cor} b={b} /></mesh>;
/** Canal de água ao longo da profundidade (centro em x): `on` 0–1 acende. */
export const Agu: React.FC<{ x: number; t: number; w?: number; on?: number }> = ({ x, t, w = 0.46, on = 1 }) => <group position={[x, 0, 0]}><Cb p={[0, 0.08, 0]} a={[w + 0.14, 0.12, 1.9]} cor="#59606E" b={0.1} /><Cb p={[0, 0.13, 0]} a={[w, 0.07, 1.9]} cor={on > 0.3 ? A.hex : "#8E9096"} b={0.15 + 0.8 * on} />{[0, 1, 2, 3, 4].map((i) => <Cb key={i} p={[(i % 2 ? 0.24 : -0.24) * w, 0.175, -0.8 + ((t * 0.55 + i * 0.36) % 1.6)]} a={[0.045, 0.015, 0.24]} cor={PAPEL} b={0.75} />)}</group>;
/** Terreno comprido (rua à esquerda, água à direita): `f` 0–1 faixa livre; `m` 0–1 régua; `z` 0–1 acende o que sobra. */
export const Ter: React.FC<{ t: number; f?: number; m?: number; z?: number; on?: number }> = ({ t, f = 0, m = 0, z = 0, on = 1 }) => <group><Cb p={[0, 0.05, 0]} a={[3.75, 0.1, 1.9]} cor="#8E9096" b={0.12} /><Agu x={1.42} t={t} on={on} />{f > 0.02 ? <Cb p={[1.1 - 1.1 * f, 0.12, 0]} a={[2.2 * f, 0.05, 1.86]} cor={AL} b={0.75} /> : null}{z > 0.02 ? <Cb p={[-1.47, 0.12, 0]} a={[0.72, 0.05, 1.86]} cor={PAPEL} b={0.3 + 0.6 * z} /> : null}{m > 0.02 ? <group position={[-1.84, 0, 1.02]}><Cb p={[1.47 * m, 0.16, 0]} a={[2.94 * m, 0.07, 0.07]} cor={PAPEL} b={0.9} />{[0, 1, 2, 3, 4].map((i) => (m >= i / 4 - 0.01 ? <Cb key={i} p={[i * 0.735, 0.26, 0]} a={[0.06, 0.28, 0.07]} cor={PAPEL} b={0.9} /> : null))}</group> : null}</group>;
/** Água no meio e a faixa livre dos dois lados (`p` 0–1). */
const Dls: React.FC<{ t: number; p: number }> = ({ t, p }) => <group><Cb p={[0, 0.05, 0]} a={[3.75, 0.1, 1.9]} cor="#8E9096" b={0.12} /><Agu x={0} t={t} w={0.6} />{[-1, 1].map((l) => <group key={l}>{p > 0.02 ? <Cb p={[l * (0.42 + 0.62 * p), 0.12, 0]} a={[1.24 * p, 0.05, 1.86]} cor={AL} b={0.75} /> : null}{[-0.7, 0, 0.7].map((z) => <Cb key={z} p={[l * (0.45 + 1.24 * p), 0.36, z]} a={[0.08, 0.5, 0.08]} cor={PAPEL} b={0.8} />)}<Cb p={[l * (0.45 + 1.24 * p), 0.5, 0]} a={[0.04, 0.06, 1.5]} cor={PAPEL} b={0.7} /></group>)}</group>;
/** Árvore cinza (~1,1 de altura). */
const Arv: React.FC<{ s?: number }> = ({ s = 1 }) => <group scale={s}><Cil p={[0, 0, 0]} r={0.07} h={0.45} cor="#59606E" /><Bol p={[0, 0.72, 0]} r={0.36} cor="#8E9096" b={0.18} /><Bol p={[0.2, 0.56, 0.12]} r={0.22} cor="#C9CDD4" b={0.18} /></group>;
/** Moita que esconde a água. */
const Moi: React.FC = () => <group>{([[-0.42, 0.26, 0.1, 0.32], [0.05, 0.34, 0, 0.4], [0.5, 0.25, 0.12, 0.3], [-0.15, 0.2, 0.38, 0.26], [0.32, 0.2, 0.4, 0.24]] as [number, number, number, number][]).map(([x, y, z, r], i) => <Bol key={i} p={[x, y, z]} r={r} cor={i % 2 ? "#8E9096" : "#6E7480"} b={0.15} />)}</group>;
/** Boca de cano com a água saindo: `on` 0–1. */
const Can: React.FC<{ t: number; on: number }> = ({ t, on }) => <group><Cb p={[0, 0.55, -0.25]} a={[1.5, 1.1, 0.4]} cor="#59606E" b={0.12} /><mesh position={[0, 0.6, 0.08]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.4, 0.4, 0.42, 40]} /><Mt cor="#C9CDD4" b={0.35} /></mesh><mesh position={[0, 0.6, 0.3]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.31, 0.31, 0.02, 40]} /><Mt cor={DS.cor.fundo.preto} b={0} /></mesh>{on > 0.03 ? <><Cb p={[0, 0.42, 0.34]} a={[0.44 * on, 0.1, 0.1]} cor={A.hex} b={0.9} /><Cb p={[0, 0.22, 0.4]} a={[0.42 * on, 0.4, 0.07]} cor={A.hex} b={0.85} /><Cb p={[0, 0.03, 0.62]} a={[0.9 * on, 0.05, 0.55]} cor={A.hex} b={0.8} />{[0, 1, 2].map((i) => <Cb key={i} p={[-0.12 + i * 0.12, 0.36 - ((t * 0.6 + i * 0.13) % 0.34), 0.45]} a={[0.03, 0.12, 0.02]} cor={PAPEL} b={0.9} />)}</> : null}</group>;
/** Deque da varanda sobre a água: `p` 0–1. */
const Vrn: React.FC<{ p: number }> = ({ p }) => <group>{[0, 1, 2, 3, 4].map((i) => (p > i / 5 ? <Cb key={i} p={[0.09 + i * 0.18, 0.36, 0]} a={[0.15, 0.06, 1.05]} cor={PAPEL} b={0.55} /> : null))}{p > 0.8 ? <><Cb p={[0.85, 0.72, 0]} a={[0.05, 0.05, 1.05]} cor={PAPEL} b={0.7} />{[-0.48, 0, 0.48].map((z) => <Cb key={z} p={[0.85, 0.54, z]} a={[0.05, 0.34, 0.05]} cor={PAPEL} b={0.6} />)}</> : null}</group>;
/** Planta do terreno deitada (2,9 × 1,9): `p` 0–1 risca; `z` 0–1 acende o que sobra. */
const Plt: React.FC<{ p: number; z: number }> = ({ p, z }) => <group><Cb p={[0, 0, 0]} a={[2.9, 0.06, 1.95]} cor={PAPEL} b={0.5} />{[-0.75, 0.75].map((k) => <Cb key={k} p={[0, 0.05, k]} a={[2.6, 0.04, 0.05]} cor="#59606E" />)}{[-1.3, 1.3].map((k) => <Cb key={k} p={[k, 0.05, 0]} a={[0.05, 0.04, 1.55]} cor="#59606E" />)}<Cb p={[1.02, 0.05, 0]} a={[0.3, 0.04, 1.45]} cor={A.hex} b={0.9} />{p > 0.02 ? <Cb p={[-0.62, 0.07, -0.75 + 0.75 * p]} a={[0.08, 0.05, 1.5 * p]} cor={AL} b={1} /> : null}{p > 0.95 ? [0, 1, 2, 3, 4].map((i) => <Cb key={i} p={[-0.38 + i * 0.29, 0.05, 0]} a={[0.05, 0.03, 1.2]} cor={AL} b={0.7} r={[0, 0.5, 0]} />) : null}<group position={[-0.96, 0.1, 0]} scale={0.5 + 0.5 * z}><Cb p={[0, 0, 0]} a={[0.42, 0.1 + 0.12 * z, 0.62]} cor={z > 0.4 ? "#59606E" : "#C9CDD4"} b={0.2} /></group>{p > 0.02 && p < 0.99 ? <group position={[-0.62, 0.08, -0.75 + 1.5 * p]} rotation={[0.5, 0, -0.5]}><Cil p={[0, 0.1, 0]} r={0.055} h={0.7} cor={A.hex} b={0.8} /><Cil p={[0, 0, 0]} r={0.01} r2={0.055} h={0.1} cor="#59606E" /></group> : null}</group>;
/** Placa de anúncio em dois pés (1,75 × 1,15): barra inteira e barra menor (`n` 0–2). */
const Anu: React.FC<{ n: number }> = ({ n }) => <group>{[-0.62, 0.62].map((x) => <Cb key={x} p={[x, 0.4, -0.04]} a={[0.1, 0.8, 0.1]} cor="#8E9096" b={0.2} />)}<Cb p={[0, 1.15, 0]} a={[1.85, 1.2, 0.08]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.64, 0.05]} a={[1.85, 0.22, 0.03]} cor={A.hex} b={0.9} /><Cb p={[0, 1.27, 0.06]} a={[1.55, 0.3, 0.04]} cor={n > 0 ? "#59606E" : "#C9CDD4"} b={0.15} /><Cb p={[-0.5, 0.84, 0.06]} a={[0.55, 0.3, 0.04]} cor={n > 1 ? A.hex : "#C9CDD4"} b={n > 1 ? 1 : 0.15} /><Cb p={[0.3, 0.84, 0.055]} a={[0.95, 0.04, 0.03]} cor="#C9CDD4" b={0.15} /></group>;
/** Foto emoldurada (2,5 × 1,7) com casa e água: `p` 0–1 acende a água. */
const Fto: React.FC<{ t: number; p: number }> = ({ t, p }) => <group><Cb p={[0, 0.9, 0]} a={[2.6, 1.75, 0.08]} cor={PAPEL} b={0.6} /><Cb p={[0, 0.98, 0.05]} a={[2.34, 1.36, 0.03]} cor="#2C3444" b={0.3} /><Bol p={[0.75, 1.42, 0.06]} r={0.14} cor={PAPEL} b={0.9} /><Cb p={[-0.45, 0.88, 0.09]} a={[0.75, 0.5, 0.05]} cor="#C9CDD4" b={0.4} /><Cb p={[-0.66, 1.22, 0.09]} a={[0.56, 0.09, 0.05]} cor="#8E9096" b={0.3} r={[0, 0, 0.55]} /><Cb p={[-0.24, 1.22, 0.09]} a={[0.56, 0.09, 0.05]} cor="#8E9096" b={0.3} r={[0, 0, -0.55]} /><Cb p={[0, 0.48, 0.09]} a={[2.34, 0.36, 0.05]} cor={A.hex} b={0.25 + 0.75 * p} />{[0, 1, 2, 3].map((i) => <Cb key={i} p={[-1.0 + ((t * 0.4 + i * 0.52) % 2.0), 0.42 + (i % 2) * 0.12, 0.125]} a={[0.26, 0.03, 0.02]} cor={PAPEL} b={0.8} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iV = ini(tl, "varanda") - 0.05, iR = ini(tl, "regra") - 0.05, iQ = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iM = c.a_mato - 0.8, iC = c.a_prefeitura - 1.4, iK = c.a_risque - 0.8, iN = c.a_anuncio - 1.0, iP = c.a_projeto - 1.4, iD = ini(tl, "desfecho") - 0.05, iW = c.d_manda - 0.8;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const vai = prog(t, c.a_fundo - 1.3, 1.6, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iV ? <>
          <group position={[0, 0.08, 0]}><Ter t={t} on={0.3 + 0.7 * pula(c.h_corrego)} /></group>
          <group position={[0.65, 0.18, -0.55]}><Arv s={1.25} /></group>
          <group position={[0.1, 0.18, -0.7]}><Arv s={0.95} /></group>
          {pula(c.h_preco) > 0.03 ? <group position={[-1.05, 0.18, 0.35]} scale={1.05 * pula(c.h_preco)}><Flh k={t > c.h_problema - 0.3 ? AL : A.hex} /></group> : null}
        </> : null}
        {t > iV && t < iR ? <>
          <group position={[0, 0.08, 0]}><Ter t={t} /></group>
          <group position={[0.18, 0.18, -0.15]} scale={0.35 + 0.65 * pula(c.t_casa)}><Casa pos={[0, 0, 0]} escala={1.12} surge={1} acende={0.7} mat="argila" duasAguas /></group>
          {pula(c.t_varanda - 0.1) > 0.02 ? <group position={[0.86, 0.12, -0.1]} scale={1.1}><Vrn p={prog(t, c.t_varanda - 0.5, 0.5)} /></group> : null}
          <Boneco pos={[-1.2, 0.18, 0.4]} rot={0.5} escala={1.15} surge={1} gravata={false} acende={0.6} mat="argila" pose={t > c.t_varanda - 0.4 ? "bracos" : "aponta"} />
        </> : null}
        {t > iR && t < iQ ? <group position={[0, 0.08, 0.1]} scale={1.02}><Dls t={t} p={0.15 + 0.15 * pula(c.p_lei) + 0.7 * prog(t, c.p_trinta - 0.6, 0.6, ease.inOut)} /></group> : null}
        {t > iQ && t < iA ? <>
          <group position={[0, 0.08, 0.1]}><Ter t={t} m={prog(t, c.v_quarenta - 0.6, 0.7, ease.inOut)} f={prog(t, c.v_dez - 0.9, 0.7, ease.inOut)} z={pula(c.v_dez)} /></group>
          {pula(c.v_dez) > 0.03 ? <Casa pos={[-1.47, 0.24, 0]} escala={0.56 * pula(c.v_dez)} surge={1} acende={0.6} mat="argila" duasAguas /> : null}
        </> : null}
        {t > iA && t < iM ? <>
          <group position={[0, 0.08, 0]}><Ter t={t} on={0.2 + 0.8 * pula(c.a_fundo)} /></group>
          <group position={[-0.45, 0.18, -0.65]}><Arv s={1.1} /></group>
          <Boneco pos={[-1.35 + 1.95 * vai, 0.18, 0.35]} rot={vai > 0.9 ? 0.9 : 1.2} escala={1.25} surge={1} acende={0.8} mat="aceso" pose={vai > 0.9 ? "aponta" : "pe"} />
        </> : null}
        {t > iM && t < iC ? <>
          <group position={[-0.95, 0.08, 0.1]}><group rotation={[0, 0.2, 0]} scale={[0.95, 1, 0.8]}><Agu x={0} t={t} w={0.6} /></group><group position={[0, 0.06, 0.1]} scale={0.85 + 0.3 * pula(c.a_mato)}><Moi /></group></group>
          <group position={[1.0, 0.08, 0.05]} scale={0.85 + 0.25 * pula(c.a_cano)}><Can t={t} on={pula(c.a_cano)} /></group>
        </> : null}
        {t > iC && t < iK ? <>
          <Instituicao pos={[-0.65, 0.08, -0.55]} escala={0.98} surge={1} acende={0.3 + 0.6 * pula(c.a_prefeitura)} />
          <Boneco pos={[0.95, 0.08, 0.5]} rot={-0.6} escala={1.2} surge={1} acende={0.8} mat="aceso" pose="aponta" />
          <group position={[1.6, 0.08, 0.35]} scale={0.9}><Flh k={AL} /></group>
        </> : null}
        {t > iK && t < iN ? <group position={[0, 1.0, 0.2]} rotation={[0.85, 0, 0]} scale={1.18}><Plt p={prog(t, c.a_risque - 0.4, 0.8, ease.inOut)} z={pula(c.a_risque + 2.3)} /></group> : null}
        {t > iN && t < iP ? <>
          <group position={[0.1, 0.08, 0]} scale={1.18}><Anu n={(t > c.a_anuncio + 0.15 ? 1 : 0) + (t > c.a_anuncio + 1.35 ? 1 : 0)} /></group>
          <Boneco pos={[-1.5, 0.08, 0.6]} rot={0.5} escala={1.05} surge={1} acende={0.8} mat="aceso" pose="aponta" />
        </> : null}
        {t > iP && t < iD ? <>
          <group position={[0, 0.08, 0]}><Ter t={t} z={1} /></group>
          <Casa pos={[-1.42, 0.24, -0.3]} escala={0.68} surge={1} acende={0.9} mat="argila" duasAguas />
          <Boneco pos={[-0.35, 0.18, 0.45]} rot={0.2} escala={1.15} surge={1} gravata={false} acende={0.6} mat="argila" pose={t > c.a_projeto - 0.4 ? "bracos" : "pe"} />
          <group position={[0.45, 0.18, 0.45]} scale={0.95}><Flh k={A.hex} se /></group>
        </> : null}
        {t > iD && t < iW ? <group position={[0, 0.1, 0]} scale={1.12}><Fto t={t} p={pula(c.d_linda)} /></group> : null}
        {t > iW ? <>
          <group position={[0, 0.08, 0]}><Ter t={t} f={1} z={1} /></group>
          <Casa pos={[-1.47, 0.24, 0]} escala={0.62} surge={1} acende={0.7} mat="argila" duasAguas />
          <group position={[1.42, 0.28, 0]} scale={0.6 + 0.4 * pula(c.d_manda)}>{[0, 1, 2].map((i) => <mesh key={i} position={[0, 0.35 + i * 0.42 + 0.05 * Math.sin(t * 3 + i), 0]} rotation={[0, 0, Math.PI]}><coneGeometry args={[0.26 - i * 0.03, 0.26, 4]} /><Mt cor={A.hex} b={1 - i * 0.2} /></mesh>)}</group>
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={(t > iA && t < iM) || t > iN ? 0.5 : 0} />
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
    { id: "a1", pos: T, texto: "ÁGUA NO FUNDO", tom: "neutra", p: ate(0.2, c.h_preco - 0.9) },
    { id: "a2", pos: T, texto: "E PREÇO BOM", tom: "acento", p: ate(c.h_preco - 0.4, c.h_problema - 0.55) },
    { id: "a3", pos: T, texto: "CADÊ O PROBLEMA?", tom: "alerta", p: ate(c.h_problema - 0.1, c.t_casa - 1.5) },
    { id: "b1", pos: T, texto: "VARANDA SOBRE A ÁGUA", tom: "neutra", p: ate(c.t_varanda - 0.5, c.p_lei - 2.0) },
    { id: "p1", pos: T, texto: "A LEI PROTEGE", tom: "alerta", p: ate(c.p_lei - 0.4, c.p_trinta - 0.9) },
    { id: "p2", pos: T, texto: "30 METROS DE CADA LADO", tom: "alerta", p: ate(c.p_trinta - 0.4, c.p_cidades - 0.7) },
    { id: "p3", pos: T, texto: "EM ALGUMAS CIDADES, OUTRA", tom: "neutra", p: ate(c.p_cidades - 0.2, c.v_quarenta - 0.9) },
    { id: "v1", pos: T, texto: "40 METROS DE FUNDO", tom: "neutra", p: ate(c.v_quarenta - 0.35, c.v_dez - 0.7) },
    { id: "v2", pos: T, texto: "SOBRAM 10", tom: "alerta", p: ate(c.v_dez - 0.2, c.a_fundo - 2.7) },
    { id: "d1", pos: T, texto: "ANDE ATÉ LÁ", tom: "acento", p: ate(c.a_fundo - 1.2, c.a_mato - 0.85) },
    { id: "d2", pos: T, texto: "ESCONDIDA NO MATO", tom: "neutra", p: ate(c.a_mato - 0.3, c.a_cano - 0.65) },
    { id: "d3", pos: T, texto: "OU DENTRO DE UM CANO", tom: "alerta", p: ate(c.a_cano - 0.2, c.a_prefeitura - 1.45) },
    { id: "d4", pos: T, texto: "QUANTOS METROS?", tom: "acento", p: ate(c.a_prefeitura - 0.1, c.a_risque - 0.9) },
    { id: "d5", pos: T, texto: "A FAIXA NA PLANTA", tom: "alerta", p: ate(c.a_risque - 0.3, c.a_risque + 1.6) },
    { id: "d6", pos: T, texto: "O QUE DÁ PARA USAR", tom: "acento", p: ate(c.a_risque + 2.1, c.a_anuncio - 1.1) },
    { id: "d7", pos: T, texto: "A ÁREA TODA", tom: "neutra", p: ate(c.a_anuncio + 0.1, c.a_anuncio + 0.95) },
    { id: "d8", pos: T, texto: "A ÁREA PARA CONSTRUIR", tom: "acento", p: ate(c.a_anuncio + 1.3, c.a_projeto - 1.5) },
    { id: "d9", pos: T, texto: "ANTES DO PROJETO", tom: "acento", p: ate(c.a_projeto - 0.6, c.d_linda - 0.95) },
    { id: "e1", pos: T, texto: "BONITA NA FOTO", tom: "neutra", p: ate(c.d_linda - 0.3, c.d_manda - 0.85) },
    { id: "e2", pos: T, texto: "MANDA NO FUNDO", tom: "acento", p: ate(c.d_manda - 0.3, c.cta_quer - 0.1) },
  ];
};
