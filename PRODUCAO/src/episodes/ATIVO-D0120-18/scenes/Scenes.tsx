import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0120-18 — "A cidade de mentira" (grade 20/01/2027 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: as casas de fachada com escora atrás e a carruagem → longe dali, alguém escreve o que ouviu → as fachadas ganham corpo,
 * flores e arco → travelling até hoje: o que o corretor viu × o que o dono contou → ele abre a janela e confere.
 * O tamanho do enfeite é disputado por historiadores. Fontes: Wikipedia e Russia Beyond.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const HOJE: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "memoria", chip: "DIZ A LENDA", titulo: <>Só a <G>fachada</G></> },
  { de: ini(tl, "russia") + 0.1, atm: "memoria", chip: "RÚSSIA, 1787", titulo: <>A <G>viagem</G></> },
  { de: ini(tl, "autor") + 0.1, atm: "dilema", chip: "QUEM CONTOU", titulo: <>Ele <G>não estava</G> lá</> },
  { de: ini(tl, "virada") + 0.1, atm: "dados", chip: "HISTORIADORES", titulo: <>Mais <G>enfeite</G> que farsa</> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "HOJE", titulo: <>E na sua <G>visita</G>?</> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NA VISITA", titulo: <>Diga o que <G>viu</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.4, 1.15), fov: 40 },
  { t: c.h_fachada, ...est(-0.2, 11.8, 1.15), fov: 40, e: ease.inOut },
  { t: c.t_russia, ...est(0.1, 12.4, 1.15), fov: 40, e: ease.inOut },
  { t: c.t_impressionar, ...est(-0.1, 11.9, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_mundo, ...est(0.1, 12.4, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_viagem, ...est(0.4, 11.9, 1.15), fov: 40, e: ease.inOut },
  { t: c.p_ouviu, ...est(0.2, 12.3, 1.2), fov: 40, e: ease.inOut },
  { t: c.v_enfeite, ...est(-0.2, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.v_versao, ...est(0.3, 12.3, 1.15), fov: 40, e: ease.inOut },
  { t: c.a_visita, ...est(HOJE[0], 12.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_sol, ...est(HOJE[0], 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_separe, ...est(HOJE[0], 12.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_conferir, ...est(HOJE[0], 12.1, 1.25), fov: 40, e: ease.inOut },
  { t: c.d_primeira, ...est(HOJE[0], 12.5, 1.2), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(HOJE[0], 12.2, 1.1), fov: 40 },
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


const PAPEL = "#E9E5DB", ACO = "#7A8390", MESA = "#3A4152", MADEIRA = "#8A6448";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
const Cl: React.FC<{ p: V3; r: number; h: number; cor: string; b?: number; r2?: number }> = ({ p, r, h, cor, b = 0, r2 }) => <mesh position={p} castShadow receiveShadow><cylinderGeometry args={[r2 ?? r, r, h, 32]} /><Mt cor={cor} b={b} /></mesh>;
/** Casa de fachada; `v` = corpo (0 = só a parede da frente com escora, 1 = casa inteira com flores). */
export const Fachada: React.FC<{ v?: number; cor?: string }> = ({ v = 0, cor = PAPEL }) => { const d = 0.07 + 0.85 * v; return <group>
  <Cb p={[0, 0.55, -d / 2]} a={[1.0, 1.1, d]} cor={cor} b={0.12} />
  <group position={[0, 1.1, -d / 2]} rotation={[0, 0, Math.PI / 4]}><Cb p={[0, 0, 0]} a={[0.78, 0.78, d]} cor={MADEIRA} b={0.12} /></group>
  <Cb p={[0, 0.55, 0.005 - 0.0]} a={[1.02, 1.12, 0.02]} cor={cor} b={0.14} />
  <Cb p={[0, 0.27, 0.03]} a={[0.26, 0.54, 0.04]} cor={MADEIRA} b={0.1} />
  {[-0.3, 0.3].map((x) => <Cb key={x} p={[x, 0.72, 0.03]} a={[0.22, 0.26, 0.04]} cor={MESA} b={0.1} />)}
  {v < 0.6 ? [-0.34, 0.34].map((x) => <Cb key={x} p={[x, 0.5, -0.42]} a={[0.07, 1.25, 0.07]} cor={MADEIRA} b={0.2} r={[0.68, 0, 0]} />) : null}
  {v > 0.05 ? [-0.42, -0.2, 0.2, 0.42].map((x, i) => <group key={x} position={[x, 0, 0.18]} scale={v}><Cl p={[0, 0.09, 0]} r={0.02} h={0.18} cor={ACO} b={0.1} /><mesh position={[0, 0.21, 0]}><sphereGeometry args={[0.07, 16, 16]} /><Mt cor={i % 2 ? "#C96B5A" : PAPEL} b={0.3} /></mesh></group>) : null}
</group>; };
/** Carruagem de argila (origem no chão, anda para +x). */
export const Carruagem: React.FC<{ t: number }> = ({ t }) => <group>
  {[-0.36, 0.36].map((x) => [-0.26, 0.26].map((z) => <group key={`${x}${z}`} position={[x, 0.2, z]} rotation={[Math.PI / 2, 0, 0]}><Cl p={[0, 0, 0]} r={0.2} h={0.06} cor={MADEIRA} b={0.15} /><group rotation={[0, t * 2.4, 0]}><Cb p={[0, z > 0 ? 0.04 : -0.04, 0]} a={[0.34, 0.02, 0.05]} cor={PAPEL} b={0.2} /></group></group>))}
  <Cb p={[0, 0.42, 0]} a={[0.95, 0.12, 0.5]} cor="#8E2A24" b={0.18} /><Cb p={[-0.4, 0.66, 0]} a={[0.1, 0.45, 0.5]} cor="#8E2A24" b={0.18} />
  <Cb p={[0.62, 0.4, 0]} a={[0.45, 0.05, 0.06]} cor={MADEIRA} b={0.1} />
  <group position={[-0.05, 0.48, 0]}><Boneco pos={[0, 0, 0]} rot={0.7} escala={0.62} surge={1} acende={0.25} pose="pe" /><Cl p={[0, 0.66, 0]} r={0.09} r2={0.12} h={0.09} cor={PAPEL} b={0.45} /></group>
</group>;
const Mesinha: React.FC<{ t: number }> = ({ t }) => <group><Cb p={[0, 0.5, 0]} a={[0.95, 0.07, 0.55]} cor={MADEIRA} b={0.15} />{[-0.4, 0.4].map((x) => <Cb key={x} p={[x, 0.25, 0]} a={[0.07, 0.5, 0.45]} cor={MADEIRA} b={0.1} />)}<Cb p={[0.02, 0.55, 0.05]} a={[0.46, 0.03, 0.34]} cor={PAPEL} b={0.35} /><group position={[0.08 + 0.1 * Math.sin(t * 6), 0.66, 0.05]} rotation={[0, 0, -0.5]}><Cl p={[0, 0, 0]} r={0.015} r2={0.04} h={0.28} cor={PAPEL} b={0.4} /></group></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const X = HOJE[0];
  const mundo = 1 - prog(t, c.a_visita - 0.95, 0.25), cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const corpo = prog(t, c.v_enfeite - 0.5, 0.7, ease.out), escr = s(c.p_viagem - 0.9, 0.4), ver = prog(t, c.v_versao - 0.4, 0.4);
  const cx = -2.5 + 4.9 * prog(t, -0.6, c.p_viagem - 1.4, ease.linear), carro = 1 - prog(t, c.p_viagem - 1.3, 0.3);
  const CASAS: [number, number, string][] = [[-1.35, -0.7, PAPEL], [-0.05, -1.0, "#C9CDD4"], [1.25, -0.7, PAPEL]];
  // hoje: dois blocos, o que eu vi × o que o dono contou
  const fala = prog(t, c.a_silencioso - 0.5, 0.3) * (1 - prog(t, c.a_separe - 0.4, 0.3)), sep = s(c.a_separe - 0.1, 0.4), vi = prog(t, c.a_vi - 0.25, 0.3), con = prog(t, c.a_contou - 0.3, 0.3), conf = prog(t, c.a_conferir - 0.5, 0.9, ease.inOut), fim = prog(t, c.d_primeira - 0.4, 0.4);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      {mundo > 0.001 ? (
        <group scale={[1, Math.max(0.001, mundo), 1]}>
          <mesh position={[0, 0.0, 0]} receiveShadow><boxGeometry args={[6.0, 0.05, 4.4]} /><Mt cor="#59606E" /></mesh>
          <Cb p={[0, 0.03, 0.75]} a={[6.0, 0.03, 0.95]} cor={MADEIRA} b={0.06} />
          {CASAS.map(([x, z, cor], i) => <group key={x} position={[x, 0.02, z]} rotation={[0, 0.62 - 0.35 * corpo, 0]} scale={0.98}><Fachada v={Math.max(0, Math.min(1, corpo * 1.3 - i * 0.12))} cor={cor} /></group>)}
          {carro > 0.02 ? <group position={[cx, 0.04, 0.75]} scale={carro}><Carruagem t={t} /></group> : null}
          {/* quem escreveu, longe da estrada: os boatos chegam em pontos */}
          {escr > 0.02 ? <group position={[0.75, 0.04, 1.25]} scale={escr}><Mesinha t={t} /><group position={[-0.05, 0, -0.45]}><Boneco pos={[0, 0, 0]} rot={0.15} escala={0.78} surge={1} gravata acende={0.2 + 0.35 * ver} pose="pe" /></group></group> : null}
          {t > c.p_ouviu - 0.9 && t < c.v_enfeite - 0.6 ? Array.from({ length: 9 }, (_, i) => { const u = ((t - c.p_ouviu) * 0.7 + i / 9 + 1) % 1; return <mesh key={i} position={[-2.0 + 2.6 * u, 0.9 + 0.75 * Math.sin(Math.PI * u), 1.2]}><sphereGeometry args={[0.055, 14, 14]} /><Mt cor={PAPEL} b={0.6} /></mesh>; }) : null}
          <ConeLuz pos={[-0.1 + 0.85 * escr * (1 - corpo) + 0.85 * ver, 0.05, 0.4 + 0.7 * Math.max(escr * (1 - corpo), ver)]} alt={6} raio={1.9 - 0.9 * Math.max(escr * (1 - corpo), ver)} p={0.7 * prog(t, 0.1, 0.4)} verde={0} />
        </group>
      ) : null}
      {t > c.a_visita - 1.5 ? (
        <>
          <group scale={[1, Math.max(0.001, cena), 1]}>
            <mesh position={[X, 0.02, 0.2]} receiveShadow><boxGeometry args={[5.4, 0.05, 4.6]} /><Mt cor="#59606E" /></mesh>
            <group position={[X, 0.04, 0]} scale={[1, Math.max(0.001, s(c.a_visita - 0.7, 0.4)), 1]}>
              {/* parede do fundo com a janela */}
              <Cb p={[-1.35, 1.0, -1.2]} a={[1.5, 2.0, 0.12]} cor={PAPEL} b={0.08} /><Cb p={[1.35, 1.0, -1.2]} a={[1.5, 2.0, 0.12]} cor={PAPEL} b={0.08} /><Cb p={[0, 0.32, -1.2]} a={[1.2, 0.64, 0.12]} cor={PAPEL} b={0.08} /><Cb p={[0, 1.83, -1.2]} a={[1.2, 0.34, 0.12]} cor={PAPEL} b={0.08} />
              {[-1, 1].map((l) => <group key={l} position={[l * 0.6, 1.15, -1.12]} rotation={[0, l * (0.12 + 1.35 * conf), 0]}><Cb p={[-l * 0.3, 0, 0]} a={[0.58, 1.0, 0.05]} cor={ACO} b={0.12} /></group>)}
              <mesh position={[0, 1.15, -1.32]}><planeGeometry args={[1.2, 1.05]} /><Mt cor={conf > 0.5 ? A.hex : "#22252C"} b={0.5 * conf} /></mesh>
              {/* corretor e cliente */}
              <group position={[-1.15 + 0.85 * conf, 0, 0.55 - 1.15 * conf]}><Boneco pos={[0, 0, 0]} rot={0.7 + 1.9 * conf * (1 - fim)} escala={0.98} surge={1} gravata acende={0.2 + 0.3 * vi} pose={fala > 0.4 || vi > 0.4 ? "aponta" : "pe"} /></group>
              <group position={[1.25, 0, 0.6]}><Boneco pos={[0, 0, 0]} rot={-0.7} escala={0.94} surge={1} acende={0.18 + 0.3 * fim} pose={fim > 0.5 ? "bracos" : "pe"} /></group>
              {/* balões que se repetem: o que o dono falou */}
              {fala > 0.02 ? [0, 1].map((i) => { const k = i === 0 ? fala : fala * prog(t, c.a_sol - 0.3, 0.3); return k > 0.02 ? <group key={i} position={[-0.5 + i * 0.75, 1.55 - i * 0.3, 0.75]} scale={k}><Cb p={[0, 0, 0]} a={[0.62, 0.36, 0.1]} cor={PAPEL} b={0.3} />{[-0.16, 0, 0.16].map((x) => <mesh key={x} position={[x, 0, 0.07]}><sphereGeometry args={[0.04, 12, 12]} /><Mt cor="#22252C" /></mesh>)}</group> : null; }) : null}
              {/* os dois blocos */}
              {sep > 0.02 ? <group scale={[1, sep, 1]}><Cb p={[-0.62, 0.24, 1.35]} a={[1.05, 0.48, 0.6]} cor={vi > 0.5 ? A.hex : MESA} b={0.12 + 0.35 * vi} /><Cb p={[0.62, 0.24, 1.35]} a={[1.05, 0.48, 0.6]} cor={con > 0.5 ? C.warn : MESA} b={0.12 + 0.2 * con * (1 - 0.6 * fim)} /></group> : null}
              {vi > 0.02 ? <group position={[-0.62, 0.72, 1.35]} scale={vi}><mesh scale={[1.6, 1, 0.5]}><sphereGeometry args={[0.2, 24, 24]} /><Mt cor={PAPEL} b={0.4} /></mesh><mesh position={[0, 0, 0.1]}><sphereGeometry args={[0.09, 20, 20]} /><Mt cor="#22252C" /></mesh></group> : null}
              {con > 0.02 ? <group position={[0.62, 0.72, 1.35]} scale={con}><Cb p={[0, 0, 0]} a={[0.52, 0.32, 0.12]} cor={PAPEL} b={0.35} />{[-0.14, 0, 0.14].map((x) => <mesh key={x} position={[x, 0, 0.08]}><sphereGeometry args={[0.038, 12, 12]} /><Mt cor="#22252C" /></mesh>)}</group> : null}
            </group>
          </group>
          <ConeLuz pos={[X - 0.62 * Math.max(vi * (1 - con), fim), 0.1, 1.0 - 1.4 * conf * (1 - fim)]} alt={6} raio={1.5} p={0.6 * prog(t, c.a_visita - 0.4, 0.4) * cena} verde={Math.max(vi * (1 - con), conf)} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.a_visita - 1.2) return { pos: [HOJE[0], 8, 5] as V3, alvo: HOJE, intensidade: 0.5 * prog(t, c.a_visita - 1.2, 0.6) };
  return { pos: [0.6, 8, 6] as V3, alvo: [0, 0.8, 0] as V3, intensidade: 0.65 * prog(t, 0.0, 0.4) * (1 - prog(t, c.a_visita - 1.6, 0.35)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = HOJE[0]; const T: V3 = [0, 2.8, -0.4], U: V3 = [X, 2.8, -0.4];
  return [
    { id: "ci", pos: T, texto: "CIDADE DE MENTIRA?", tom: "neutra", p: ate(0.15, c.h_fachada - 0.5) },
    { id: "fa", pos: T, texto: "SÓ A FACHADA", tom: "alerta", p: ate(c.h_fachada - 0.2, c.t_russia - 0.7) },
    { id: "ru", pos: T, texto: "MINISTRO POTEMKIN", tom: "neutra", p: ate(c.t_russia + 0.2, c.t_impressionar - 0.9) },
    { id: "im", pos: T, texto: "PARA IMPRESSIONAR", tom: "neutra", p: ate(c.t_impressionar - 0.55, c.p_mundo - 0.75) },
    { id: "mu", pos: T, texto: "A HISTÓRIA CORREU", tom: "neutra", p: ate(c.p_mundo - 0.4, c.p_viagem - 1.4) },
    { id: "vi", pos: T, texto: "NÃO ESTAVA NA VIAGEM", tom: "alerta", p: ate(c.p_viagem - 0.9, c.p_ouviu - 0.8) },
    { id: "ou", pos: T, texto: "JUNTOU O QUE OUVIU", tom: "alerta", p: ate(c.p_ouviu - 0.45, c.v_enfeite - 1.3) },
    { id: "en", pos: T, texto: "ENFEITE, NÃO FARSA", tom: "acento", p: ate(c.v_enfeite - 0.6, c.v_versao - 1.0) },
    { id: "ve", pos: T, texto: "FICOU A DE QUEM NÃO VIU", tom: "alerta", p: ate(c.v_versao - 0.6, c.a_visita - 1.2) },
    { id: "si", pos: U, texto: "“É SILENCIOSO”", tom: "neutra", p: ate(c.a_silencioso - 0.3, c.a_sol - 0.8) },
    { id: "so", pos: U, texto: "“BATE SOL”", tom: "neutra", p: ate(c.a_sol - 0.45, c.a_separe - 0.5) },
    { id: "se", pos: U, texto: "DUAS FRASES", tom: "acento", p: ate(c.a_separe - 0.15, c.a_vi - 0.55) },
    { id: "ev", pos: U, texto: "ISTO EU VI", tom: "acento", p: ate(c.a_vi - 0.25, c.a_contou - 0.9) },
    { id: "dc", pos: U, texto: "ISTO O DONO CONTOU", tom: "alerta", p: ate(c.a_contou - 0.55, c.a_conferir - 0.55) },
    { id: "cf", pos: U, texto: "VOU CONFERIR", tom: "acento", p: ate(c.a_conferir - 0.2, c.d_diferenca - 0.6) },
    { id: "di", pos: U, texto: "ELE PERCEBE", tom: "neutra", p: ate(c.d_diferenca - 0.3, c.d_primeira - 0.75) },
    { id: "pr", pos: U, texto: "“EU VI” VALE MAIS", tom: "acento", p: ate(c.d_primeira - 0.4, c.cta_quer - 0.2) },
  ];
};
