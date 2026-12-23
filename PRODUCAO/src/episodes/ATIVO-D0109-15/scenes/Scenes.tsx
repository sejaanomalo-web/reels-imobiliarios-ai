import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0109-15 — "A ponte que foi parar no deserto" (grade 09/01/2027 · 15h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: a ponte sobre o rio perde as pedras → travelling até o deserto com lotes vazios → as pedras chegam e a ponte se remonta → gente e
 * placas acesas → lote sozinho × ponte → a casa distante com cachoeira, feira e rio → primeiro o lugar, depois o preço.
 * Fonte: Wikipedia e History.com (London Bridge em Lake Havasu City). Maquete ilustrativa, proporções simplificadas.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const LOTE: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "LONDRES", titulo: <>Ele comprou <R>a ponte</R></> },
  { de: ini(tl, "deserto") + 0.1, atm: "tensao", chip: "ARIZONA", titulo: <>Terrenos <R>sem visita</R></> },
  { de: ini(tl, "ponte") + 0.1, atm: "dados", chip: "1968", titulo: <>Pedra por pedra, <G>até lá</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A VIRADA", titulo: <>O motivo <G>da viagem</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "NO SEU ANÚNCIO", titulo: <>Comece <G>pelo motivo</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A ORDEM", titulo: <>Primeiro <G>o lugar</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 11.8, 0.95), fov: 40 },
  { t: c.h_pedras, ...est(0, 12.6, 1.15), fov: 40, e: ease.inOut },
  { t: c.h_deserto - 0.4, ...est(0, 12.4, 1.15), fov: 40 },
  { t: c.t_terrenos - 0.4, ...est(LOTE[0], 12.9, 1.0), fov: 40, e: ease.inOut },
  { t: c.t_longe, ...est(LOTE[0], 12.0, 0.95), fov: 40, e: ease.inOut },
  { t: c.p_pagou, ...est(LOTE[0], 12.6, 1.1), fov: 40, e: ease.inOut },
  { t: c.p_viajou, ...est(LOTE[0], 11.9, 1.0), fov: 40, e: ease.inOut },
  { t: c.p_vendas, ...est(LOTE[0], 12.9, 1.0), fov: 40, e: ease.inOut },
  { t: c.v_ponte, ...est(LOTE[0], 12.0, 1.0), fov: 40, e: ease.inOut },
  { t: c.a_imovel, ...est(LOTE[0], 12.7, 1.05), fov: 40, e: ease.inOut },
  { t: c.a_motivo, ...est(LOTE[0], 12.0, 1.05), fov: 40, e: ease.inOut },
  { t: c.a_visita, ...est(LOTE[0], 12.9, 1.05), fov: 40, e: ease.inOut },
  { t: c.d_preco, ...est(LOTE[0], 12.1, 1.05), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(LOTE[0], 12.4, 1.05), fov: 40 },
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


const PEDRA = ["#A9ADB6", "#8C939F", "#C4C8D0", "#9A9EA8"], AGUA = "#3A4A60", AREIA = "#8F8A80";
/** Pedras da ponte de três arcos: [x, y, coluna]; os vãos ficam vazios. */
const PEDRAS: [number, number, number][] = (() => { const out: [number, number, number][] = []; const dx = 0.26, dy = 0.2; for (let j = 0; j < 6; j++) for (let i = 0; i < 17; i++) { const x = (i - 8) * dx, y = 0.1 + j * dy; const vao = [-1.42, 0, 1.42].some((c) => Math.hypot(x - c, y - 0.06) < 0.6 && y < 0.72); if (!vao) out.push([x, y, i]); } return out; })();
/** Ponte de pedra; `p` 0→1 assenta as pedras da esquerda para a direita (1→0 desmonta, com as pedras subindo). `num` mostra a numeração. */
export const Ponte: React.FC<{ p: number; t: number; num?: number; luz?: number }> = ({ p, t, num = 0, luz = 0 }) => p < 0.005 ? null : (
  <group>{PEDRAS.map(([x, y, i], k) => { const q = Math.max(0, Math.min(1, p * 1.75 - (i / 17) * 0.6 - (y / 1.2) * 0.15)); if (q < 0.01) return null; const v = 1 - q; return (
    <group key={k} position={[x + 0.4 * v * Math.sin(k * 2.4), y + 2.6 * v * v + 0.05 * v * Math.sin(t * 3 + k), 0.7 * v * Math.cos(k * 1.7)]} rotation={[v * 1.4 * Math.sin(k), v * 1.2, v * Math.cos(k)]} scale={Math.min(1, q * 3)}>
      <mesh castShadow receiveShadow><boxGeometry args={[0.25, 0.19, 0.86]} /><meshStandardMaterial color={PEDRA[(k * 7) % 4]} roughness={0.85} emissive={A.hex} emissiveIntensity={0.18 * luz * ((k % 3) === 0 ? 1 : 0.3)} /></mesh>
      {num > 0.02 && k % 3 === 0 ? <mesh position={[0, 0, 0.436]}><planeGeometry args={[0.15 * num, 0.1 * num]} /><meshBasicMaterial color={A.hex} /></mesh> : null}</group>); })}
    {p > 0.9 ? [-0.44, 0.44].map((z) => <mesh key={z} position={[0, 1.26, z]} scale={[Math.min(1, (p - 0.9) * 10), 1, 1]} castShadow><boxGeometry args={[4.5, 0.12, 0.08]} /><meshStandardMaterial color="#C4C8D0" roughness={0.8} emissive={A.hex} emissiveIntensity={0.25 * luz} /></mesh>) : null}
    {p > 0.86 ? [-1.42, 0, 1.42].map((x) => <mesh key={x} position={[x, 0.1, 0.44]} scale={Math.min(1, (p - 0.86) * 8)} castShadow><torusGeometry args={[0.6, 0.075, 10, 30, Math.PI]} /><meshStandardMaterial color="#C4C8D0" roughness={0.8} emissive={A.hex} emissiveIntensity={0.25 * luz} /></mesh>) : null}</group>
);
const Rio: React.FC<{ pos: V3; tam: [number, number]; t: number; p?: number }> = ({ pos, tam, t, p = 1 }) => p < 0.02 ? null : <group position={pos}><mesh rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[tam[0] * p, tam[1]]} /><meshStandardMaterial color={AGUA} roughness={0.35} emissive={AGUA} emissiveIntensity={0.5} /></mesh>{Array.from({ length: 7 }, (_, i) => { const k = ((t * 0.12 + i * 0.17) % 1) - 0.5; return <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[k * tam[0] * p * 0.86, 0.01, (((i * 37) % 10) / 10 - 0.45) * tam[1] * 0.85]}><planeGeometry args={[0.42, 0.03]} /><meshBasicMaterial color="#8FA7B8" transparent opacity={0.8 * (1 - Math.abs(k) * 1.8)} /></mesh>; })}</group>;
/** Plaquinha de lote; `ok` 0→1 acende. */
const Lote: React.FC<{ pos: V3; s: number; ok?: number; ruim?: number }> = ({ pos, s, ok = 0, ruim = 0 }) => s < 0.02 ? null : <group position={pos} scale={s}>
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.012, 0]}><planeGeometry args={[1.12, 0.92]} /><meshBasicMaterial color={ok > 0.5 ? A.hex : "#C4C0B6"} transparent opacity={ok > 0.5 ? 0.35 : 0.16} /></mesh>
  <mesh position={[0, 0.28, 0]} castShadow><boxGeometry args={[0.06, 0.56, 0.06]} /><meshStandardMaterial color="#5D4636" roughness={1} /></mesh><mesh position={[0, 0.64, 0.02]} castShadow><boxGeometry args={[0.66, 0.36, 0.06]} /><meshStandardMaterial color={ok > 0.5 ? A.hex : ruim > 0.5 ? C.warn : "#E9E5DB"} roughness={0.8} emissive={ok > 0.5 ? A.hex : "#000000"} emissiveIntensity={0.4 * ok} /></mesh>{[0.7, 0.59].map((y) => <mesh key={y} position={[0, y, 0.055]}><planeGeometry args={[y > 0.65 ? 0.46 : 0.3, 0.05]} /><meshBasicMaterial color={ok > 0.5 ? "#01290B" : "#59606E"} /></mesh>)}</group>;
const Cacto: React.FC<{ pos: V3; s: number }> = ({ pos, s }) => s < 0.02 ? null : <group position={pos} scale={s}>{([[0, 0.38, 0.11, 0.76], [-0.2, 0.5, 0.07, 0.3], [0.2, 0.62, 0.07, 0.26]] as number[][]).map(([x, y, r, h], i) => <mesh key={i} position={[x, y, 0]} castShadow><capsuleGeometry args={[r, h, 6, 12]} /><meshStandardMaterial color="#59606E" roughness={1} /></mesh>)}{[-0.11, 0.11].map((x) => <mesh key={x} position={[x, x < 0 ? 0.34 : 0.48, 0]} rotation={[0, 0, Math.PI / 2]}><capsuleGeometry args={[0.055, 0.14, 4, 10]} /><meshStandardMaterial color="#59606E" roughness={1} /></mesh>)}</group>;
/** Morro com cachoeira. */
const Cachoeira: React.FC<{ pos: V3; s: number; t: number; on: number }> = ({ pos, s, t, on }) => s < 0.02 ? null : <group position={pos} scale={[s, s, s]}>{([[-0.52, 0.55, 0.66, 1.1], [0.52, 0.62, 0.62, 1.24], [0, 0.5, 0.5, 1.0]] as number[][]).map(([x, y, w, h], i) => <mesh key={i} position={[x, y, i === 2 ? -0.15 : 0]} castShadow receiveShadow><boxGeometry args={[w, h, 0.8]} /><meshStandardMaterial color={i === 1 ? "#6E7480" : "#59606E"} roughness={1} /></mesh>)}<mesh position={[0, 0.52, 0.29]}><planeGeometry args={[0.42, 1.0]} /><meshBasicMaterial color={on > 0.5 ? "#C9DBE8" : "#8FA7B8"} /></mesh>{[0, 1, 2, 3].map((i) => { const k = (t * 0.9 + i / 4) % 1; return <mesh key={i} position={[((i % 2) - 0.5) * 0.2, 1.0 - k * 0.95, 0.3]}><planeGeometry args={[0.05, 0.2]} /><meshBasicMaterial color="#F4F4F2" transparent opacity={0.9 * (1 - k * 0.5)} /></mesh>; })}<mesh position={[0, 0.02, 0.62]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.46, 28]} /><meshStandardMaterial color={AGUA} emissive={AGUA} emissiveIntensity={0.6} /></mesh></group>;
/** Barraca de feira com toldo listrado. */
const Feira: React.FC<{ pos: V3; s: number; on: number }> = ({ pos, s, on }) => s < 0.02 ? null : <group position={pos} scale={s}>{[-0.5, 0.5].map((x) => <mesh key={x} position={[x, 0.45, 0]} castShadow><boxGeometry args={[0.05, 0.9, 0.05]} /><meshStandardMaterial color="#5D4636" /></mesh>)}<mesh position={[0, 0.3, 0.1]} castShadow><boxGeometry args={[1.0, 0.3, 0.42]} /><meshStandardMaterial color="#5D4636" roughness={1} /></mesh>{[0, 1, 2, 3, 4, 5].map((i) => <mesh key={i} position={[-0.5 + i * 0.2, 0.95, 0.12]} rotation={[0.35, 0, 0]} castShadow><boxGeometry args={[0.2, 0.05, 0.7]} /><meshStandardMaterial color={i % 2 ? "#F4F4F2" : on > 0.5 ? A.hex : "#8C939F"} roughness={0.8} /></mesh>)}{[-0.34, -0.12, 0.1, 0.32].map((x, i) => <mesh key={x} position={[x, 0.51, 0.12]} castShadow><sphereGeometry args={[0.075, 14, 10]} /><meshStandardMaterial color={i % 2 ? "#C98B5C" : "#B5483A"} /></mesh>)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const X = LOTE[0];
  const londres = 1 - prog(t, c.t_terrenos + 0.1, 0.4), desmonta = 1 - prog(t, c.h_pedras - 0.7, 2.1, ease.inOut);
  const fimPonte = 1 - prog(t, c.a_imovel - 0.45, 0.45), cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const monta = prog(t, c.p_viajou - 1.6, 2.7, ease.inOut) * fimPonte;
  const lote = (i: number) => s(c.t_terrenos - 0.2 + i * 0.12, 0.35) * fimPonte;
  const gente = (i: number) => s(c.p_chegava + 0.1 + i * 0.22, 0.35) * fimPonte * (1 - prog(t, c.v_lote - 0.7, 0.35)) + s(c.v_ponte - 0.35 + i * 0.1, 0.3) * fimPonte * (t > c.v_ponte - 0.7 ? 1 : 0);
  const andaX = prog(t, c.p_passeava - 0.4, 1.3, ease.inOut) * (1 - prog(t, c.v_lote - 0.5, 0.1));
  const casa = s(c.a_imovel, 0.4), mot = prog(t, c.a_motivo - 0.3, 0.3);
  const cach = s(c.a_cachoeira, 0.4), feira = s(c.a_feira, 0.4), rio = prog(t, c.a_rio - 0.4, 0.6, ease.inOut);
  const vis = prog(t, c.a_visita - 0.3, 1.6, ease.inOut), des = prog(t, c.d_lugar - 0.4, 0.4);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={18} />
      {londres > 0.001 ? (
        <group scale={[1, Math.max(0.001, londres), 1]}>
          <Bloco pos={[0, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={s(0.02, 0.3)} mat="grafite" />
          <Rio pos={[0, 0.05, 0.45]} tam={[5.4, 2.6]} t={t} />
          <group position={[0, 0.06, 0.1]}><Ponte p={desmonta} t={t} num={prog(t, c.h_pedras - 0.9, 0.4)} /></group>
          {([[-2.1, -1.55, 1.1], [-1.2, -1.6, 0.7], [1.15, -1.6, 0.85], [2.1, -1.5, 1.3]] as V3[]).map(([x, z, h], i) => <Bloco key={i} pos={[x, 0.04, z]} tam={[0.72, h, 0.6]} surge={s(0.1 + i * 0.06, 0.4)} mat="grafite" />)}
          <Boneco pos={[-1.75, 0.04, 2.1]} rot={0.5} escala={0.9} gravata surge={s(c.h_homem, 0.4)} acende={0.35} pose={t > c.h_ponte - 0.3 ? "aponta" : "pe"} />
          <ConeLuz pos={[0, 0, 0.2]} alt={6.5} raio={1.9} p={0.6 * prog(t, 0, 0.4)} />
        </group>
      ) : null}
      {t > c.h_deserto - 0.6 ? (
        <>
          <group scale={[1, Math.max(0.001, cena), 1]}><mesh position={[X, 0.02, 0.35]} receiveShadow><boxGeometry args={[5.5, 0.05, 4.9]} /><meshStandardMaterial color={t > c.a_imovel - 0.3 ? "#59606E" : AREIA} roughness={1} /></mesh></group>
          <group position={[X, 0.045, 0]}>
            <Cacto pos={[-2.2, 0, -1.4]} s={1.1 * lote(0)} /><Cacto pos={[2.25, 0, -1.2]} s={0.9 * lote(1)} /><Cacto pos={[0.25, 0, -1.75]} s={0.75 * lote(2)} />
            {([[-1.75, 1.75], [-0.55, 2.05], [0.7, 2.05], [1.9, 1.75]] as [number, number][]).map(([x, z], i) => <Lote key={i} pos={[x, 0, z]} s={0.95 * lote(i)} ok={t < c.v_lote - 0.6 ? prog(t, c.p_vendas - 0.3 + i * 0.16, 0.2) : 0} ruim={t > c.v_lote - 0.6 ? prog(t, c.v_lote - 0.3, 0.25) * (1 - prog(t, c.v_ponte - 0.5, 0.3)) : prog(t, c.t_compradores - 0.3, 0.3) * (1 - prog(t, c.p_pagou - 0.8, 0.3))} />)}
            <Rio pos={[0, 0.012, 0.05]} tam={[5.4, 1.5]} t={t} p={prog(t, c.p_viajou - 1.7, 0.8, ease.inOut) * (fimPonte > 0.5 ? 1 : 0)} />
            <group position={[0, 0.02, 0]}><Ponte p={monta} t={t} num={1 - prog(t, c.p_chegava - 0.2, 0.4)} luz={prog(t, c.v_ponte - 0.4, 0.3)} /></group>
          </group>
          {/* o dono dos terrenos */}
          <Boneco pos={[X - 0.1, 0.05, 1.05]} rot={0.3 * Math.sin(t * 1.3)} escala={0.85} gravata surge={s(c.t_terrenos + 0.2, 0.4) * (1 - prog(t, c.p_viajou - 1.9, 0.35))} acende={0.35} pose={t > c.t_compradores - 0.4 && t < c.p_pagou - 0.6 ? "bracos" : t > c.p_pagou - 0.4 ? "aponta" : "pe"} />
          {/* gente na ponte e nos lotes */}
          {[0, 1, 2, 3, 4].map((i) => { const v = Math.min(1, gente(i)); const naPonte = i % 2 === 0; const x = -1.7 + i * 0.85, z = naPonte ? 0 : 1.25; return v > 0.02 ? <Boneco key={i} pos={[X + x + (naPonte ? 0.25 * Math.sin(t * 0.8 + i) : 0.35 * andaX), naPonte ? 1.28 : 0.05, z + (naPonte ? 0 : 0.2 * andaX)]} rot={0.5 * Math.sin(i * 2 + t * 0.4)} escala={0.5} surge={v} acende={naPonte && t > c.v_ponte - 0.5 ? 0.6 : 0} pose={i === 2 ? "aponta" : "pe"} /> : null; })}
          <ConeLuz pos={[X, 0, 0]} alt={6.5} raio={1.9} p={0.75 * prog(t, c.v_ponte - 0.5, 0.4) * fimPonte} verde={1} />
          {/* a casa distante e os motivos de ir */}
          <group scale={[1, Math.max(0.001, cena), 1]}>
            <Casa pos={[X + 0.05, 0.05, -0.95]} escala={1.05} rot={-0.35} duasAguas surge={casa} acende={0.1 + 0.4 * prog(t, c.d_preco - 0.4, 0.4)} />
            <group position={[X, 0.05, 0]}>
              {(() => { const k = prog(t, c.a_tamanho - 0.6, 0.4) * (1 - mot); return k > 0.02 ? <group position={[0.05, 0.03, 0.35]}>{([[0, -0.75, 2.4, 0.05], [0, 0.75, 2.4, 0.05], [-1.2, 0, 0.05, 1.5], [1.2, 0, 0.05, 1.5]] as number[][]).map(([x, z, w, d], i) => <mesh key={i} position={[x, 0.03, z]} scale={[k, 1, k]}><boxGeometry args={[w, 0.05, d]} /><meshBasicMaterial color={C.warn} /></mesh>)}</group> : null; })()}
              <Cachoeira pos={[-1.85, 0, -0.75]} s={1.05 * cach} t={t} on={cach} /><Feira pos={[1.8, 0, -0.5]} s={1.0 * feira} on={feira} />
              <Rio pos={[0, 0.01, 1.75]} tam={[5.4, 0.85]} t={t} p={rio} />
              {/* pescador */}
              {rio > 0.5 ? <group position={[-2.0, 0, 1.15]}><Boneco pos={[0, 0, 0]} rot={0.5} escala={0.58} surge={s(c.a_rio + 0.2, 0.3)} pose="aponta" /><mesh position={[0.36, 0.72, 0.32]} rotation={[0.75, 0, -0.75]}><cylinderGeometry args={[0.014, 0.014, 0.85, 8]} /><meshBasicMaterial color="#F4F4F2" /></mesh></group> : null}
              {/* família chega pela estrada: primeiro passeia, depois olha a casa */}
              {[0, 1, 2].map((i) => { const p = vis; const x = 2.5 - 1.55 * p - i * 0.02 + (i - 1) * 0.36, z = 1.0 - 0.45 * p; return p > 0.01 ? <Boneco key={i} pos={[x - 0.25 * des, 0, z]} rot={-0.8 + 0.5 * des} escala={[0.72, 0.68, 0.48][i]} surge={Math.min(1, p * 4)} acende={0.5 * des} pose={i === 0 && t > c.d_preco - 0.4 ? "aponta" : t > c.d_lugar - 0.3 && i ? "bracos" : "pe"} /> : null; })}
              <Boneco pos={[-0.62, 0, 0.62]} rot={0.6} escala={0.85} gravata surge={s(c.a_imovel + 0.5, 0.4)} acende={0.4} pose={t > c.a_motivo - 0.3 && t < c.a_visita - 0.4 ? "aponta" : "pe"} />
              <Lote pos={[1.15, 0, -0.05]} s={0.8 * s(c.d_preco - 0.2, 0.35)} ok={1} />
            </group>
          </group>
          <ConeLuz pos={[X, 0, 0.3]} alt={6} raio={1.8} p={0.75 * des * cena} verde={prog(t, c.d_preco - 0.4, 0.4)} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.t_terrenos - 0.9) return { pos: [LOTE[0], 8, 5] as V3, alvo: LOTE, intensidade: 0.4 * prog(t, c.t_terrenos - 0.9, 0.6) };
  return { pos: [0.6, 9, 6] as V3, alvo: [0, 0.8, 0] as V3, intensidade: 0.55 * prog(t, 0.0, 0.4) * (1 - prog(t, c.h_deserto + 0.2, 0.4)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = LOTE[0]; const T: V3 = [0, 2.6, 0], U: V3 = [X, 2.62, -0.5];
  return [
    { id: "po", pos: T, texto: "PONTE DE LONDRES", tom: "neutra", p: ate(0.1, c.h_pedras - 0.55) },
    { id: "pe", pos: T, texto: "PEDRAS NUMERADAS", tom: "acento", p: ate(c.h_pedras - 0.2, c.h_deserto - 0.1) },
    { id: "te", pos: U, texto: "TERRENOS À VENDA", tom: "neutra", p: ate(c.t_terrenos - 0.1, c.t_quente - 0.45) },
    { id: "lo", pos: U, texto: "QUENTE E LONGE", tom: "alerta", p: ate(c.t_quente - 0.1, c.t_compradores - 0.6) },
    { id: "cp", pos: U, texto: "NENHUM COMPRADOR", tom: "alerta", p: ate(c.t_compradores - 0.25, c.p_pagou - 0.7) },
    { id: "pg", pos: U, texto: "US$ 2,46 MILHÕES", tom: "neutra", p: ate(c.p_pagou - 0.2, c.p_viajou - 0.85) },
    { id: "nu", pos: U, texto: "CADA PEDRA COM NÚMERO", tom: "acento", p: ate(c.p_viajou - 0.5, c.p_chegava - 0.4) },
    { id: "ch", pos: U, texto: "VEM VER A PONTE", tom: "neutra", p: ate(c.p_chegava, c.p_passeava - 0.45) },
    { id: "pa", pos: U, texto: "PASSEIA PELOS LOTES", tom: "neutra", p: ate(c.p_passeava - 0.1, c.p_vendas - 0.55) },
    { id: "ve", pos: U, texto: "VENDAS MELHORAM", tom: "acento", p: ate(c.p_vendas - 0.2, c.v_lote - 1.0) },
    { id: "vl", pos: U, texto: "SÓ UM LOTE? NÃO", tom: "alerta", p: ate(c.v_lote - 0.4, c.v_ponte - 0.6) },
    { id: "vp", pos: U, texto: "UMA PONTE? SIM", tom: "acento", p: ate(c.v_ponte - 0.3, c.a_imovel - 0.75) },
    { id: "im", pos: U, texto: "IMÓVEL LONGE", tom: "neutra", p: ate(c.a_imovel, c.a_tamanho - 0.9) },
    { id: "ta", pos: U, texto: "TAMANHO DO TERRENO", tom: "alerta", p: ate(c.a_tamanho - 0.55, c.a_motivo - 0.55) },
    { id: "mo", pos: U, texto: "O MOTIVO DE IR", tom: "acento", p: ate(c.a_motivo - 0.2, c.a_cachoeira - 0.45) },
    { id: "ca", pos: U, texto: "CACHOEIRA", tom: "acento", p: ate(c.a_cachoeira - 0.15, c.a_feira - 0.35) },
    { id: "fe", pos: U, texto: "FEIRA DE DOMINGO", tom: "acento", p: ate(c.a_feira - 0.05, c.a_rio - 0.4) },
    { id: "ri", pos: U, texto: "RIO PARA PESCAR", tom: "acento", p: ate(c.a_rio - 0.1, c.a_visita - 0.6) },
    { id: "vi", pos: U, texto: "VISITA + PASSEIO", tom: "acento", p: ate(c.a_visita - 0.25, c.d_lugar - 0.75) },
    { id: "dl", pos: U, texto: "GOSTA DO LUGAR", tom: "neutra", p: ate(c.d_lugar - 0.4, c.d_preco - 0.55) },
    { id: "dp", pos: U, texto: "PERGUNTA O PREÇO", tom: "acento", p: ate(c.d_preco - 0.2, c.cta_quer - 0.4) },
  ];
};
