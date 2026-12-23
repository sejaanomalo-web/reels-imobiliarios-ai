import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  ARGILA, Bloco, Boneco, Casa, ConeLuz, GRAFITE, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D1231-18 — "A festa do prédio novo" (grade 31/12/2026 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: a praça com casario baixo → a torre fina cresce no meio e a multidão chega → fogos no telhado → proibidos, dão
 * lugar à esfera acesa que desce o mastro → quatro marcos no chão acendem, um por ano → travelling até a casa: a família, a
 * chave e a data → os marcos do cliente acendem também. Fontes: Times Square Alliance; Wikipedia ("Times Square Ball").
 * Maquete ilustrativa, fora de escala.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const CTA_BASE: V3 = [30, 0, -12];
const CASA: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "memoria", chip: "HISTÓRIA", titulo: <>A festa do <G>prédio novo</G></> },
  { de: ini(tl, "torre") + 0.1, atm: "memoria", chip: "NOVA YORK, 1904", titulo: <>Uma festa <G>na rua</G></> },
  { de: c.p_proibiu - 0.7, atm: "dilema", chip: "A PROIBIÇÃO", titulo: <>Os fogos <R>saíram</R></> },
  { de: c.p_bola - 0.25, atm: "neutra", chip: "A SOLUÇÃO", titulo: <>Entrou <G>a bola de luz</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A LIÇÃO", titulo: <>A mesma data, <G>todo ano</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "O MÉTODO", titulo: <>O dia <G>das chaves</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O RESULTADO", titulo: <>Você lembrou <G>do dia dele</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, y: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, y, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 6.63, 11.65, 1.4), fov: 40 },
  { t: c.h_predio, ...est(0, 7.24, 12.58, 1.6), fov: 40, e: ease.inOut },
  { t: c.t_torre, ...est(0, 7.59, 13.13, 1.7), fov: 40, e: ease.inOut },
  { t: c.t_fogos, ...est(0, 7.53, 12.77, 1.8), fov: 40, e: ease.inOut },
  { t: c.p_proibiu, ...est(0, 7.68, 13.32, 1.7), fov: 40, e: ease.inOut },
  { t: c.p_desce, ...est(0, 7.36, 12.4, 1.8), fov: 40, e: ease.inOut },
  { t: c.v_data, ...est(0, 7.13, 12.77, 1.4), fov: 40, e: ease.inOut },
  { t: c.a_comprou - 1.1, ...est(0, 7.13, 12.77, 1.4), fov: 40 },
  { t: c.a_comprou + 0.2, ...est(CASA[0], 5.63, 10.55, 0.9), fov: 40, e: ease.inOut },
  { t: c.a_mensagem, ...est(CASA[0], 5.28, 9.99, 0.8), fov: 40, e: ease.inOut },
  { t: c.d_dia, ...est(CASA[0], 5.71, 10.73, 0.9), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(CASA[0], 5.76, 10.82, 0.9), fov: 40 },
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

/** Esfera de luz (a bola do mastro) e pontos de fogos. */
export const Esfera: React.FC<{ pos: V3; r: number; cor?: string; brilho?: number }> = ({ pos, r, cor = A.hex, brilho = 0.9 }) => (
  <mesh position={pos} castShadow><sphereGeometry args={[r, 24, 16]} /><meshStandardMaterial color={cor} emissive={cor} emissiveIntensity={brilho} roughness={0.5} /></mesh>
);
/** Uma explosão de fogos: pontos em casca esférica, com queda leve. */
const Fogos: React.FC<{ t: number; at: number; centro: V3; r?: number; cor?: string }> = ({ t, at, centro, r = 0.85, cor = ARGILA }) => {
  const u = (t - at) / 1.15;
  if (u <= 0 || u >= 1) return null;
  const k = 1 - Math.pow(1 - u, 3);
  return (
    <group>
      {Array.from({ length: 22 }, (_, i) => {
        const a = i * 2.39996; const h = 1 - (2 * (i + 0.5)) / 22; const q = Math.sqrt(1 - h * h);
        return <Esfera key={i} pos={[centro[0] + Math.cos(a) * q * r * k, centro[1] + h * r * k - 0.35 * u * u, centro[2] + Math.sin(a) * q * r * k]} r={0.055 * (1 - u)} cor={cor} brilho={0.8} />;
      })}
    </group>
  );
};
/** Chave de argila em pé. */
export const Chave3D: React.FC<{ pos: V3; s: number; escala?: number }> = ({ pos, s, escala = 1 }) => (
  <group position={pos} scale={[escala * s, escala * s, escala * s]} visible={s > 0.01}>
    <mesh position={[0, 0.62, 0]} castShadow><torusGeometry args={[0.2, 0.07, 12, 32]} /><meshStandardMaterial color={A.hex} emissive={A.hex} emissiveIntensity={0.5} /></mesh>
    <mesh position={[0, 0.16, 0]} castShadow><boxGeometry args={[0.11, 0.56, 0.1]} /><meshStandardMaterial color={A.hex} emissive={A.hex} emissiveIntensity={0.5} /></mesh>
    {[0.0, 0.16].map((y) => <mesh key={y} position={[0.12, y, 0]} castShadow><boxGeometry args={[0.16, 0.08, 0.1]} /><meshStandardMaterial color={A.hex} emissive={A.hex} emissiveIntensity={0.5} /></mesh>)}
  </group>
);

export const TOPO = 2.9;
/** casario baixo da praça: x, z, largura, altura */
const BAIXOS: [number, number, number, number][] = [
  [-2.05, -0.9, 0.95, 0.95], [-1.15, -1.3, 0.8, 1.25], [1.2, -1.3, 0.8, 1.1], [2.05, -0.9, 0.95, 0.85],
];
const GENTE: [number, number][] = [[-1.75, 1.1], [-1.3, 1.5], [-0.85, 1.05], [-0.45, 1.6], [0, 1.2], [0.42, 1.65], [0.85, 1.1], [1.3, 1.5], [1.75, 1.05], [-1.05, 2.0], [0.05, 2.1], [1.0, 2.05]];

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const praca = 1 - prog(t, c.a_comprou - 0.3, 0.5);
  const torre0 = prog(t, c.h_inauguracao - 0.4, 0.9, ease.out) * 0.55;
  const torre = Math.max(torre0, 0.55 + 0.45 * prog(t, c.t_torre - 0.7, 0.9, ease.out));
  const alt = TOPO * (t < c.t_torre - 0.7 ? torre0 : torre);
  const festa = prog(t, c.t_festa - 0.3, 0.6);
  const bola = prog(t, c.p_bola - 0.3, 0.4);
  const desce = prog(t, c.p_desce - 0.15, 1.4, ease.inOut);
  const yB = TOPO + 1.0 - 0.72 * desce;
  const casa = 1 - prog(t, c.cta_quer + 0.4, 0.5);
  const lem = prog(t, c.d_lembra - 0.3, 0.5);
  const marco = (at: number, i: number) => prog(t, at + i * 0.22, 0.3);
  const fogo = c.t_fogos - 0.15;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={22} />
      {/* a praça */}
      {praca > 0.001 ? (
        <>
          <Bloco pos={[0, 0, 0.3]} tam={[5.3, 0.03, 4.6]} surge={s(0.05, 0.2) * praca} mat="grafite" />
          {BAIXOS.map(([x, z, w, h], i) => (
            <React.Fragment key={i}>
              <Bloco pos={[x, 0.03, z]} tam={[w, h, 0.9]} surge={s(0.1 + i * 0.07, 0.2) * praca} mat="argila" />
              {[0.3, 0.62].map((y) => (y < h - 0.2 ? <Bloco key={y} pos={[x, 0.03 + y, z + 0.455]} tam={[w * 0.74, 0.12, 0.02]} surge={s(0.2 + i * 0.07, 0.2) * praca} mat="grafite" /> : null))}
            </React.Fragment>
          ))}
          {/* a torre que cresce */}
          {alt > 0.02 ? (
            <>
              <Bloco pos={[0, 0.03, -0.55]} tam={[0.95, alt, 0.95]} surge={praca} mat="argila" acende={0.25 * festa * (1 - prog(t, c.p_proibiu - 0.2, 0.5))} />
              {Array.from({ length: 7 }, (_, i) => { const y = 0.3 + i * 0.37; return y < alt - 0.2 ? <Bloco key={i} pos={[0, y, -0.065]} tam={[0.7, 0.14, 0.02]} surge={praca} mat="grafite" /> : null; })}
              <Bloco pos={[0, alt + 0.03, -0.55]} tam={[1.08, 0.09, 1.08]} surge={praca} mat="grafite" />
            </>
          ) : null}
          {/* mastro e bola */}
          <mesh position={[0, TOPO + 0.12 + 0.5 * bola, -0.55]} visible={bola > 0.01 && praca > 0.5}><cylinderGeometry args={[0.03, 0.03, 1.05 * Math.max(0.01, bola), 10]} /><meshStandardMaterial color={GRAFITE} /></mesh>
          {bola > 0.01 && praca > 0.5 ? <Esfera pos={[0, yB, -0.5]} r={0.27 * bola} brilho={0.7 + 0.4 * desce} /> : null}
          {/* fogos no telhado */}
          <Fogos t={t} at={fogo - 0.35} centro={[0, 3.75, -0.5]} r={0.9} cor={A.hex} />
          <Fogos t={t} at={fogo + 0.15} centro={[-1.35, 3.2, -0.6]} />
          <Fogos t={t} at={fogo + 0.55} centro={[1.35, 3.35, -0.6]} />
          <Fogos t={t} at={fogo + 1.05} centro={[0.1, 3.8, -0.5]} r={0.95} cor={A.hex} />
          <Fogos t={t} at={fogo + 1.6} centro={[-1.2, 3.35, -0.6]} r={0.8} cor={A.hex} />
          <Fogos t={t} at={fogo + 2.1} centro={[1.2, 3.25, -0.6]} />
          <Fogos t={t} at={c.p_costume - 0.5} centro={[0, 3.75, -0.5]} r={0.9} cor={A.hex} />
          <Fogos t={t} at={c.h_famosas - 0.5} centro={[-1.0, 2.9, -0.5]} r={0.85} cor={A.hex} />
          <Fogos t={t} at={c.h_famosas + 0.1} centro={[1.0, 3.2, -0.5]} r={0.85} />
          <Fogos t={t} at={0.1} centro={[0, 3.0, -0.5]} r={0.95} cor={A.hex} />
          {/* a multidão */}
          {GENTE.map(([x, z], i) => {
            const p = Math.max(s(0.05 + i * 0.03, 0.2) * (1 - prog(t, c.t_quatro - 0.5, 0.4)), s(c.t_festa + i * 0.07, 0.35));
            return <Boneco key={i} pos={[x, 0.03 + 0.05 * Math.abs(Math.sin(t * 5 + i * 1.7)) * festa, z]} rot={Math.PI + (i % 3 - 1) * 0.25} escala={0.36} surge={p * praca * (1 - prog(t, c.v_data - 0.6, 0.4))} pose={i % 2 ? "bracos" : "pe"} acende={0.5 * desce} />;
          })}
          {/* quatro marcos no chão: a mesma data, todo ano */}
          {[0, 1, 2, 3].map((i) => <Bloco key={i} pos={[-1.65 + i * 1.1, 0.03, 1.5]} tam={[0.72, 0.5, 0.2]} surge={s(c.v_data + i * 0.12, 0.35) * praca} mat="argila" acende={marco(c.v_data + 0.15, i)} />)}
          <ConeLuz pos={[0, 0, -0.5]} alt={6} raio={1.5} p={Math.max(0.7 * desce, 0.5 * festa) * praca} verde={desce} />
        </>
      ) : null}
      {/* a casa do cliente */}
      {t > c.a_comprou - 1.6 ? (
        <>
          <Bloco pos={[CASA[0], 0, 0.3]} tam={[4.6, 0.03, 4.2]} surge={casa} mat="grafite" />
          <Casa pos={[CASA[0] - 0.55, 0.03, -0.7]} escala={1.3} rot={0.35} duasAguas surge={s(c.a_comprou - 0.7, 0.3) * casa} acende={0.35 * lem} />
          <Boneco pos={[CASA[0] - 1.25, 0.03, 1.1]} rot={0.6} escala={0.62} surge={s(c.a_comprou, 0.3) * casa} acende={lem * 0.7} pose={lem > 0.5 ? "bracos" : "pe"} />
          <Boneco pos={[CASA[0] - 0.65, 0.03, 1.2]} rot={0.6} escala={0.58} surge={s(c.a_comprou + 0.12, 0.3) * casa} acende={lem * 0.7} />
          <Boneco pos={[CASA[0] + 1.35, 0.03, 1.1]} rot={-0.6} escala={0.66} gravata surge={s(c.a_comprou + 0.25, 0.3) * casa} pose={t > c.a_mensagem - 0.2 ? "aponta" : "pe"} acende={0.3 + 0.4 * lem} />
          <Chave3D pos={[CASA[0] + 0.35, 0.35 + 0.05 * Math.sin(t * 2.2), 1.2]} s={s(c.a_chaves, 0.3) * casa} escala={1.05} />
          {[0, 1, 2, 3].map((i) => <Bloco key={i} pos={[CASA[0] - 1.35 + i * 0.9, 0.03, 2.05]} tam={[0.6, 0.38, 0.16]} surge={s(c.a_ano + i * 0.1, 0.35) * casa} mat="argila" acende={marco(c.a_ano, i)} />)}
          <ConeLuz pos={[CASA[0] - 0.6, 0, 0.6]} alt={5.5} raio={1.9} p={lem * 0.7 * casa} verde={lem} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.a_comprou - 0.6) return { pos: [CASA[0], 8, 5] as V3, alvo: CASA, intensidade: 0.7 * prog(t, c.a_comprou - 0.6, 0.6) };
  return { pos: [0, 9, 6] as V3, alvo: [0, 1, 0] as V3, intensidade: 0.7 * prog(t, 0.1, 0.5) * (1 - prog(t, c.a_comprou - 1.0, 0.4)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  return [
    { id: "ano", pos: [-1.45, 2.1, 0], texto: "1904", tom: "neutra", p: ate(c.t_quatro - 0.1, c.t_festa - 0.3) },
    { id: "torre", pos: [1.35, 2.3, 0], texto: "TORRE NOVA", tom: "acento", p: ate(c.t_torre - 0.1, c.t_festa - 0.2) },
    { id: "dez", pos: [0, 1.15, 1.2], texto: "31 DE DEZEMBRO", tom: "acento", p: ate(c.t_dezembro - 0.6, c.p_proibiu - 0.4) },
    { id: "proib", pos: [0, 3.75, 0], texto: "FOGOS PROIBIDOS", tom: "alerta", p: ate(c.p_proibiu - 0.1, c.p_bola - 0.35) },
    { id: "bola", pos: [1.35, 3.1, 0], texto: "1907", tom: "acento", p: ate(c.p_bola, c.v_festa - 0.3) },
    { id: "hoje", pos: [0, 1.15, 1.2], texto: "ATÉ HOJE", tom: "acento", p: ate(c.p_hoje - 0.3, c.v_data - 0.5) },
    { id: "todo", pos: [0, 1.15, 1.5], texto: "TODO ANO, NO MESMO DIA", tom: "acento", p: ate(c.v_tradicao - 0.6, c.a_comprou - 0.9) },
    { id: "chaves", pos: [CASA[0] + 0.45, 2.15, 1.0], texto: "DIA DAS CHAVES", tom: "acento", p: ate(c.a_chaves - 0.1, c.a_mensagem - 0.2) },
    { id: "msg", pos: [CASA[0] + 0.45, 2.15, 1.0], texto: "“HOJE FAZ UM ANO!”", tom: "acento", p: ate(c.a_mensagem - 0.05, c.d_esquece - 0.2) },
    { id: "dia", pos: [CASA[0], 2.35, 0.6], texto: "ELE LEMBRA DE VOCÊ", tom: "acento", p: ate(c.d_lembra - 0.1, c.cta_quer) },
  ];
};
