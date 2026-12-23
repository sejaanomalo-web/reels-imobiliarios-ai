import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0110-18 — "O país que não existia" (grade 10/01/2027 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: a cidade prometida sobe das páginas de um livro → o navio atravessa → a cidade afunda e a mata toma o lugar → o livro sozinho →
 * travelling até hoje: o folder em pé e o lote distante → o corretor chega pela estrada e grava → pegadas verdes no terreno.
 * Fonte: Wikipedia, Gregor MacGregor (Poyais, 1822 e 1823). Maquete ilustrativa, proporções simplificadas.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const LOTE: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "1822", titulo: <>Um país <R>que não existia</R></> },
  { de: ini(tl, "livro") + 0.1, atm: "dados", chip: "POYAIS", titulo: <>O livro <G>contava tudo</G></> },
  { de: ini(tl, "mata") + 0.1, atm: "tensao", chip: "A CHEGADA", titulo: <>Só havia <R>mata</R></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A VIRADA", titulo: <>Quem já <G>esteve lá?</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "HOJE", titulo: <>Antes de oferecer, <G>vá</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A REGRA", titulo: <>Pise <G>no terreno</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.0, 1.1), fov: 40 },
  { t: c.h_existia, ...est(0, 12.8, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_bandeira, ...est(0, 12.1, 1.15), fov: 40, e: ease.inOut },
  { t: c.t_livro, ...est(0, 13.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_banco, ...est(0, 11.9, 1.15), fov: 40, e: ease.inOut },
  { t: c.p_pessoas, ...est(0, 13.0, 1.05), fov: 40, e: ease.inOut },
  { t: c.p_metade, ...est(0, 12.1, 1.05), fov: 40, e: ease.inOut },
  { t: c.v_alguem, ...est(0, 12.7, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_folder - 1.1, ...est(0, 12.6, 1.1), fov: 40 },
  { t: c.a_folder + 0.2, ...est(LOTE[0], 12.8, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_conhecer, ...est(LOTE[0], 12.1, 1.05), fov: 40, e: ease.inOut },
  { t: c.a_grave, ...est(LOTE[0], 12.8, 1.05), fov: 40, e: ease.inOut },
  { t: c.a_data, ...est(LOTE[0], 12.1, 1.05), fov: 40, e: ease.inOut },
  { t: c.d_pisou + 0.4, ...est(LOTE[0], 12.7, 1.05), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(LOTE[0], 12.2, 1.05), fov: 40 },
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


const AGUA = "#3A4A60", PAPEL = "#E9E5DB", COURO = "#5D4636";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.85} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: number }> = ({ p, a, cor, b = 0, r = 0 }) => <mesh position={p} rotation={[0, 0, r]} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
const Rio: React.FC<{ pos: V3; tam: [number, number]; t: number; p?: number }> = ({ pos, tam, t, p = 1 }) => p < 0.02 ? null : <group position={pos}><mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[tam[0] * p, tam[1]]} /><meshStandardMaterial color={AGUA} roughness={0.35} emissive={AGUA} emissiveIntensity={0.5} /></mesh>{Array.from({ length: 7 }, (_, i) => { const k = ((t * 0.12 + i * 0.17) % 1) - 0.5; return <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[k * tam[0] * p * 0.86, 0.01, (((i * 37) % 10) / 10 - 0.45) * tam[1] * 0.85]}><planeGeometry args={[0.42, 0.03]} /><meshBasicMaterial color="#8FA7B8" transparent opacity={0.8 * (1 - Math.abs(k) * 1.8)} /></mesh>; })}</group>;
/** Plaquinha de lote; `ok` 0→1 acende. */
const Lote: React.FC<{ pos: V3; s: number; ok?: number; ruim?: number }> = ({ pos, s, ok = 0, ruim = 0 }) => s < 0.02 ? null : <group position={pos} scale={s}>
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}><planeGeometry args={[1.12, 0.92]} /><meshBasicMaterial color={ok > 0.5 ? A.hex : "#C4C0B6"} transparent opacity={ok > 0.5 ? 0.35 : 0.16} /></mesh>
  <mesh position={[0, 0.28, 0]} castShadow><boxGeometry args={[0.06, 0.56, 0.06]} /><meshStandardMaterial color="#5D4636" roughness={1} /></mesh><mesh position={[0, 0.64, 0.02]} castShadow><boxGeometry args={[0.66, 0.36, 0.06]} /><meshStandardMaterial color={ok > 0.5 ? A.hex : ruim > 0.5 ? C.warn : "#E9E5DB"} roughness={0.8} emissive={ok > 0.5 ? A.hex : "#000000"} emissiveIntensity={0.4 * ok} /></mesh>{[0.7, 0.59].map((y) => <mesh key={y} position={[0, y, 0.055]}><planeGeometry args={[y > 0.65 ? 0.46 : 0.3, 0.05]} /><meshBasicMaterial color={ok > 0.5 ? "#01290B" : "#59606E"} /></mesh>)}</group>;
/** Livro aberto deitado no chão: capa de couro, duas páginas e linhas. */
export const Livro: React.FC<{ s: number }> = ({ s }) => s < 0.02 ? null : <group scale={[s, 1, s]}><Cb p={[0, 0.04, 0]} a={[4.7, 0.08, 2.9]} cor={COURO} />{[-1, 1].map((l) => <group key={l} position={[l * 1.13, 0.13, 0]} rotation={[0, 0, l * 0.035]}><Cb p={[0, 0, 0]} a={[2.2, 0.1, 2.7]} cor={PAPEL} />{[0, 1, 2, 3].map((i) => <mesh key={i} position={[0, 0.056, 0.62 + i * 0.17]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[1.7 - (i === 3 ? 0.7 : 0), 0.045]} /><meshBasicMaterial color="#8C939F" /></mesh>)}</group>)}</group>;
/** Prédios prometidos: teatro com frontão, banco com colunas, ópera com cúpula. */
export const Cidade: React.FC<{ a: number; b: number; d: number; luz: number }> = ({ a, b, d, luz }) => <group>
  {a > 0.02 ? <group position={[-1.45, 0.16, -0.45]} scale={[1, a, 1]}><Cb p={[0, 0.5, 0]} a={[1.05, 1.0, 0.8]} cor="#C4C8D0" b={0.25 * luz} />{[-0.36, -0.12, 0.12, 0.36].map((x) => <mesh key={x} position={[x, 0.45, 0.48]} castShadow><cylinderGeometry args={[0.055, 0.065, 0.9, 14]} /><Mt cor="#F4F4F2" b={0.2 * luz} /></mesh>)}<mesh position={[0, 1.16, 0.12]} rotation={[Math.PI / 2, Math.PI, 0]} scale={[1, 1, 0.55]} castShadow><cylinderGeometry args={[0.66, 0.66, 1.0, 3]} /><Mt cor="#8C939F" b={0.15 * luz} /></mesh></group> : null}
  {b > 0.02 ? <group position={[0, 0.16, -0.6]} scale={[1, b, 1]}><Cb p={[0, 0.62, 0]} a={[1.0, 1.24, 0.75]} cor="#A9ADB6" b={0.22 * luz} />{[-0.3, 0, 0.3].map((x) => [0.35, 0.8].map((y) => <Cb key={`${x}${y}`} p={[x, y, 0.385]} a={[0.16, 0.26, 0.02]} cor="#22252C" />))}<Cb p={[0, 1.3, 0]} a={[1.14, 0.12, 0.88]} cor="#F4F4F2" b={0.2 * luz} /></group> : null}
  {d > 0.02 ? <group position={[1.45, 0.16, -0.45]} scale={[1, d, 1]}><mesh position={[0, 0.4, 0]} castShadow><cylinderGeometry args={[0.56, 0.6, 0.8, 26]} /><Mt cor="#C4C8D0" b={0.25 * luz} /></mesh><mesh position={[0, 0.8, 0]} castShadow><sphereGeometry args={[0.53, 26, 14, 0, Math.PI * 2, 0, Math.PI / 2]} /><Mt cor="#8C939F" b={0.2 * luz} /></mesh><mesh position={[0, 1.42, 0]}><cylinderGeometry args={[0.03, 0.05, 0.24, 8]} /><Mt cor="#F4F4F2" /></mesh></group> : null}</group>;
const Bandeira: React.FC<{ s: number; t: number }> = ({ s, t }) => s < 0.02 ? null : <group position={[-2.25, 0.05, 0.9]} scale={[1, s, 1]}><mesh position={[0, 0.95, 0]} castShadow><cylinderGeometry args={[0.03, 0.03, 1.9, 8]} /><Mt cor="#C4C8D0" /></mesh>{[0, 1, 2, 3].map((i) => <group key={i} position={[0.1 + i * 0.16, 1.62, 0.05 * Math.sin(t * 5 - i)]}><Cb p={[0, 0, 0]} a={[0.165, 0.48, 0.02]} cor="#F4F4F2" b={0.15} /><Cb p={[0, 0, 0.004]} a={[0.165, 0.13, 0.022]} cor={A.hex} b={0.3} /></group>)}</group>;
const Arvore: React.FC<{ pos: V3; s: number; e?: number }> = ({ pos, s, e = 1 }) => s < 0.02 ? null : <group position={pos} scale={[e, e * s, e]}><mesh position={[0, 0.2, 0]} castShadow><cylinderGeometry args={[0.07, 0.09, 0.4, 8]} /><Mt cor="#3A2E26" /></mesh>{[0.62, 1.0, 1.34].map((y, i) => <mesh key={y} position={[0, y, 0]} castShadow receiveShadow><coneGeometry args={[0.5 - i * 0.11, 0.62, 9]} /><Mt cor={i % 2 ? "#4A515E" : "#3C424D"} /></mesh>)}</group>;
const Navio: React.FC<{ x: number; t: number; s: number }> = ({ x, t, s }) => s < 0.02 ? null : <group position={[x, 0.08 + 0.03 * Math.sin(t * 2.4), 1.95]} rotation={[0.03 * Math.sin(t * 2), 0, 0.05 * Math.sin(t * 1.8)]} scale={s}><Cb p={[0, 0.16, 0]} a={[1.15, 0.26, 0.42]} cor={COURO} /><Cb p={[0.62, 0.26, 0]} a={[0.34, 0.14, 0.26]} cor={COURO} r={0.35} />{[-0.28, 0.2].map((m, i) => <group key={m}><mesh position={[m, 0.72, 0]} castShadow><cylinderGeometry args={[0.022, 0.026, 1.0, 8]} /><Mt cor="#8F8A80" /></mesh><Cb p={[m + 0.03, 0.78, 0]} a={[0.05, 0.62 - i * 0.08, 0.66]} cor="#F4F4F2" b={0.12} /></group>)}{[-0.3, -0.05, 0.22].map((m) => <mesh key={m} position={[m, 0.38, 0.12]}><sphereGeometry args={[0.07, 12, 10]} /><Mt cor="#C4C8D0" /></mesh>)}</group>;
/** Folder em pé com imagem de praia e linhas. */
const Folder: React.FC<{ s: number; apaga: number }> = ({ s, apaga }) => s < 0.02 ? null : <group position={[-1.75, 0.05, -0.3]} rotation={[0, 0.3, 0]} scale={[s, s, s]}>{[-1, 1].map((l) => <group key={l} position={[l * 0.42, 0.72, 0]} rotation={[0, l * -0.35, 0]}><Cb p={[0, 0, 0]} a={[0.84, 1.36, 0.04]} cor={PAPEL} b={0.12 * (1 - apaga)} /><Cb p={[0, 0.3, 0.025]} a={[0.7, 0.56, 0.02]} cor={l < 0 ? "#8FA7B8" : "#3A4A60"} b={0.2 * (1 - apaga)} />{l < 0 ? <mesh position={[0.12, 0.4, 0.04]}><circleGeometry args={[0.1, 20]} /><meshBasicMaterial color="#F4F4F2" /></mesh> : <Cb p={[0, 0.18, 0.04]} a={[0.3, 0.26, 0.02]} cor="#F4F4F2" b={0.1} />}{[0, 1, 2].map((i) => <mesh key={i} position={[0, -0.16 - i * 0.15, 0.025]}><planeGeometry args={[0.62 - (i === 2 ? 0.24 : 0), 0.055]} /><meshBasicMaterial color="#8C939F" /></mesh>)}</group>)}</group>;
/** Pegadas que acendem no terreno. */
const Pegadas: React.FC<{ p: number }> = ({ p }) => <group>{Array.from({ length: 9 }).map((_, i) => { const k = Math.max(0, Math.min(1, p * 9 - i)); return k > 0.02 ? <mesh key={i} position={[-0.55 + i * 0.21, 0.035, 1.72 - i * 0.15 + (i % 2 ? 0.1 : -0.1)]} rotation={[-Math.PI / 2, 0, -0.95]} scale={k}><circleGeometry args={[0.095, 18]} /><meshBasicMaterial color={A.hex} /></mesh> : null; })}</group>;

const MATA: [number, number, number][] = [[-2.2, -1.3, 1.05], [-1.35, -1.55, 1.2], [-0.45, -1.35, 1.0], [0.5, -1.6, 1.25], [1.4, -1.35, 1.1], [2.2, -1.5, 1.0], [-1.85, -0.45, 0.95], [-0.85, -0.5, 1.1], [0.15, -0.55, 0.9], [1.05, -0.4, 1.12], [2.0, -0.5, 0.95]];
export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const X = LOTE[0];
  const mundo = 1 - prog(t, c.a_folder - 0.1, 0.4), cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  /* no gancho a cidade aparece fantasma e some em "não existia"; em Poyais ela sobe do livro */
  const falsa = 1 - prog(t, c.h_existia - 0.25, 0.45), afunda = 1 - prog(t, c.p_mata - 0.9, 0.6, ease.inOut);
  const p1 = Math.max(falsa * s(0.02, 0.4), s(c.t_teatro, 0.4)) * afunda, p2 = Math.max(falsa * s(0.12, 0.4), s(c.t_banco, 0.4)) * afunda, p3 = Math.max(falsa * s(0.22, 0.4), s(c.t_banco + 0.75, 0.4)) * afunda;
  const livro = s(c.t_livro, 0.45) * afunda + s(c.v_livro, 0.45), mata = (i: number) => s(c.p_mata - 0.35 + i * 0.05, 0.35) * (1 - prog(t, c.v_livro - 0.6, 0.35));
  const nav = prog(t, c.p_pessoas - 1.3, 2.6, ease.inOut), chegou = prog(t, c.p_mata - 0.3, 0.35) * (1 - prog(t, c.v_livro - 0.6, 0.35)), metade = prog(t, c.p_metade - 0.2, 0.3);
  const anda = prog(t, c.a_conhecer - 0.6, 2.2, ease.inOut), noLote = prog(t, c.a_lote - 0.5, 0.9, ease.inOut), pis = prog(t, c.d_pisou - 0.5, 1.1);
  const vai: V3 = [2.35 - 3.0 * anda + 1.35 * noLote, 0.05, 1.95 - 0.1 * anda - 1.15 * noLote];
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={18} />
      {mundo > 0.001 ? (
        <group scale={[1, Math.max(0.001, mundo), 1]}>
          <Bloco pos={[0, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={s(0.02, 0.3)} mat="grafite" />
          <Cidade a={p1} b={p2} d={p3} luz={t < c.h_existia ? 0.9 : prog(t, c.t_teatro, 0.6)} />
          <group position={[0, 0.03, 0.15]}><Livro s={Math.min(1.05, livro)} /></group>
          {(() => { const k = s(c.t_bandeira + 0.7, 0.35) * (1 - prog(t, c.t_livro - 0.5, 0.3)); return k > 0.02 ? <group position={[-0.2, 0.05, 0.5]} rotation={[0, 0.35, 0]} scale={k * 1.5}>{[0, 1, 2, 3, 4].map((i) => <group key={i} position={[0.05 * Math.sin(i * 3), 0.06 + i * 0.1, 0]} rotation={[0, 0.12 * Math.sin(i * 2), 0]}><Cb p={[0, 0, 0]} a={[1.0, 0.085, 0.5]} cor={PAPEL} b={0.1} /><Cb p={[0, 0, 0]} a={[0.2, 0.09, 0.51]} cor={A.hex} b={0.25} /></group>)}</group> : null; })()}
          <Bandeira s={s(c.t_bandeira, 0.35) * afunda} t={t} />
          <Boneco pos={[1.8, 0.04, 1.75]} rot={-0.5} escala={0.95} gravata surge={s(0.1, 0.4) * (1 - prog(t, c.p_pessoas - 1.5, 0.35))} acende={0.3} pose={(t > c.h_terrenos - 0.4 && t < c.h_existia) || t > c.t_livro - 0.4 ? "aponta" : "pe"} />
          <Rio pos={[0, 0.05, 2.1]} tam={[5.4, 1.15]} t={t} p={prog(t, c.p_pessoas - 1.4, 0.5, ease.inOut) * (1 - prog(t, c.v_livro - 0.6, 0.35))} />
          <Navio x={-2.9 + 2.7 * nav} t={t} s={1.15 * s(c.p_pessoas - 1.1, 0.35) * (1 - prog(t, c.v_livro - 0.6, 0.35))} />
          {MATA.map(([x, z, e], i) => <Arvore key={i} pos={[x, 0.04, z]} s={mata(i)} e={e} />)}
          {/* quem desembarcou; metade se apaga */}
          {[0, 1, 2, 3, 4, 5].map((i) => { const k = i % 2 ? 1 : 1 - metade; return k > 0.03 ? <group key={i} position={[-1.6 + i * 0.64, 0.05, 0.55 + (i % 2) * 0.32]} scale={k * Math.max(0.001, chegou)}><Boneco pos={[0, 0, 0]} rot={0.3 * Math.sin(i * 2)} escala={0.62} surge={1} /></group> : null; })}
          {/* a vaga de quem já foi até lá */}
          {t > c.v_alguem - 0.7 ? <group position={[0, 0.2, 0.15]}><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.03, 0]} scale={s(c.v_alguem, 0.4)}><ringGeometry args={[0.42, 0.52, 40]} /><meshBasicMaterial color={A.hex} /></mesh><Boneco pos={[0, 0, 0]} escala={1.05} surge={s(c.v_alguem + 0.75, 0.4)} acende={0.9} pose="bracos" /></group> : null}
          <ConeLuz pos={[0, 0, 0]} alt={6.5} raio={1.9} p={0.55 * prog(t, 0, 0.4) * falsa + 0.8 * prog(t, c.v_alguem - 0.3, 0.4)} verde={prog(t, c.v_alguem - 0.3, 0.4)} />
        </group>
      ) : null}
      {t > c.a_folder - 1.6 ? (
        <>
          <group scale={[1, Math.max(0.001, cena), 1]}>
            <mesh position={[X, 0.02, 0.35]} receiveShadow><boxGeometry args={[5.5, 0.05, 4.9]} /><Mt cor="#59606E" /></mesh>
            <group position={[X, 0, 0]}>
              <Folder s={1.25 * s(c.a_folder - 0.3, 0.4)} apaga={prog(t, c.a_conhecer - 0.4, 0.5)} />
              {/* estrada, rua e lote */}
              <mesh position={[0, 0.05, 1.95]} rotation={[-Math.PI / 2, 0, 0]} scale={[s(c.a_folder + 0.2, 0.4), 1, 1]}><planeGeometry args={[5.4, 0.7]} /><meshBasicMaterial color="#2A2E36" /></mesh>{[-2, -1, 0, 1, 2].map((i) => <mesh key={i} position={[i * 1.05, 0.056, 1.95]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[0.5, 0.05]} /><meshBasicMaterial color={t > c.a_estrada - 0.3 ? A.hex : "#C4C8D0"} /></mesh>)}
              <mesh position={[1.1, 0.052, 0.15]} rotation={[-Math.PI / 2, 0, 0]} scale={s(c.a_folder + 0.4, 0.4)}><planeGeometry args={[2.2, 2.0]} /><meshBasicMaterial color={noLote > 0.5 ? A.hex : "#C4C0B6"} transparent opacity={noLote > 0.5 ? 0.24 + 0.16 * pis : 0.15} /></mesh>
              <group position={[2.0, 0.03, -0.55]}><Lote pos={[0, 0, 0]} s={0.95 * s(c.a_folder + 0.5, 0.4)} ok={noLote > 0.5 ? 1 : 0} /></group>
              {[[0.2, -1.3, 0.8], [1.2, -1.5, 0.95], [2.3, -1.45, 0.75]].map(([x, z, e], i) => <Arvore key={i} pos={[x, 0.05, z]} s={s(c.a_folder + 0.5 + i * 0.08, 0.4)} e={e} />)}
              <Boneco pos={vai} rot={-0.9 + 1.2 * noLote} escala={0.92} gravata surge={s(c.a_conhecer - 0.4, 0.4)} acende={0.45} pose={t > c.a_grave - 0.3 && t < c.d_pisou - 0.5 ? "aponta" : t > c.d_mostrar - 0.4 ? "bracos" : "pe"} />
              {/* colega da região */}
              <Boneco pos={[-0.55, 0.05, 0.75]} rot={0.5} escala={0.85} surge={s(c.a_regiao - 0.5, 0.4)} acende={0.15} pose={t < c.a_grave ? "aponta" : "pe"} />
              {/* celular gravando */}
              {(() => { const k = s(c.a_grave, 0.35) * (1 - prog(t, c.d_pisou - 0.6, 0.3)); return k > 0.02 ? <group position={[vai[0] + 0.45, 1.35, vai[2] + 0.35]} rotation={[0, -0.2, 0.06]} scale={k}><Cb p={[0, 0, 0]} a={[0.42, 0.74, 0.05]} cor="#22252C" /><mesh position={[0, 0, 0.03]}><planeGeometry args={[0.34, 0.62]} /><meshBasicMaterial color="#8FA7B8" /></mesh><mesh position={[0.1, 0.22, 0.035]}><circleGeometry args={[0.045, 16]} /><meshBasicMaterial color={Math.sin(t * 7) > -0.2 ? C.warn : "#59606E"} /></mesh></group> : null; })()}
              <Pegadas p={pis} />
            </group>
          </group>
          <ConeLuz pos={[X + 1.1, 0, 0.2]} alt={6} raio={1.5} p={0.75 * prog(t, c.d_pisou - 0.4, 0.4) * cena} verde={1} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.a_folder - 0.9) return { pos: [LOTE[0], 8, 5] as V3, alvo: LOTE, intensidade: 0.45 * prog(t, c.a_folder - 0.9, 0.6) };
  return { pos: [0.6, 9, 6] as V3, alvo: [0, 0.5, 0] as V3, intensidade: 0.55 * prog(t, 0.0, 0.4) * (1 - prog(t, c.a_folder - 1.3, 0.35)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = LOTE[0]; const T: V3 = [0, 2.6, 0], U: V3 = [X, 2.62, -0.5];
  return [
    { id: "te", pos: T, texto: "TERRENOS À VENDA", tom: "neutra", p: ate(c.h_terrenos - 0.2, c.h_existia - 0.55) },
    { id: "ne", pos: T, texto: "NÃO EXISTIA", tom: "alerta", p: ate(c.h_existia - 0.2, c.t_poyais - 0.75) },
    { id: "po", pos: T, texto: "POYAIS", tom: "neutra", p: ate(c.t_poyais - 0.2, c.t_bandeira - 0.35) },
    { id: "ba", pos: T, texto: "BANDEIRA E DINHEIRO", tom: "neutra", p: ate(c.t_bandeira - 0.05, c.t_livro - 0.45) },
    { id: "li", pos: T, texto: "MAIS DE 300 PÁGINAS", tom: "neutra", p: ate(c.t_livro - 0.1, c.t_teatro - 0.5) },
    { id: "tt", pos: T, texto: "TEATRO, BANCO, ÓPERA", tom: "neutra", p: ate(c.t_teatro - 0.15, c.p_pessoas - 1.7) },
    { id: "pe", pos: T, texto: "CERCA DE 250 PESSOAS", tom: "neutra", p: ate(c.p_pessoas - 1.0, c.p_mata - 0.75) },
    { id: "ma", pos: T, texto: "MATA FECHADA", tom: "alerta", p: ate(c.p_mata - 0.3, c.p_metade - 0.55) },
    { id: "me", pos: T, texto: "MAIS DA METADE MORREU", tom: "alerta", p: ate(c.p_metade - 0.2, c.v_livro - 1.0) },
    { id: "vl", pos: T, texto: "RESPOSTA PARA TUDO", tom: "neutra", p: ate(c.v_livro - 0.2, c.v_alguem - 1.0) },
    { id: "va", pos: T, texto: "QUEM JÁ FOI LÁ?", tom: "acento", p: ate(c.v_alguem - 0.4, c.a_folder - 1.6) },
    { id: "fo", pos: U, texto: "FOLDER BONITO", tom: "neutra", p: ate(c.a_folder - 0.2, c.a_conhecer - 0.75) },
    { id: "co", pos: U, texto: "VÁ CONHECER", tom: "acento", p: ate(c.a_conhecer - 0.4, c.a_regiao - 1.15) },
    { id: "re", pos: U, texto: "OU FALE COM QUEM FOI", tom: "acento", p: ate(c.a_regiao - 0.8, c.a_grave - 0.5) },
    { id: "gr", pos: U, texto: "GRAVE A CHEGADA", tom: "acento", p: ate(c.a_grave - 0.15, c.a_estrada - 0.45) },
    { id: "es", pos: U, texto: "ESTRADA, RUA, LOTE", tom: "acento", p: ate(c.a_estrada - 0.1, c.a_data - 0.5) },
    { id: "da", pos: U, texto: "DIGA A DATA", tom: "acento", p: ate(c.a_data - 0.15, c.d_pisou - 1.0) },
    { id: "di", pos: U, texto: "PISOU NO TERRENO", tom: "acento", p: ate(c.d_pisou - 0.3, c.d_mostrar - 0.75) },
    { id: "dm", pos: U, texto: "AGORA PODE MOSTRAR", tom: "acento", p: ate(c.d_mostrar - 0.4, c.cta_quer - 0.4) },
  ];
};
