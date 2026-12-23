import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, Fluxo, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0114-18 — "O teste que o rei não soube" (grade 14/01/2027 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: o Vasa no porto → o teste no convés e o "parem" → as cartas do rei e o navio que tomba → o papel do inquérito →
 * travelling até hoje: a casa, três clientes com a mesma crítica, o dono longe → o aviso → a marca some e a placa acende.
 * Fonte: Wikipedia, Vasa (ship). Maquete ilustrativa, sem escala.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const HOJE: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "tensao", chip: "ESTOCOLMO, 1628", titulo: <>Alguém <G>já sabia</G></> },
  { de: ini(tl, "teste") + 0.1, atm: "dados", chip: "O TESTE", titulo: <>Correndo <G>no convés</G></> },
  { de: ini(tl, "queda") + 0.1, atm: "tensao", chip: "A PRIMEIRA VIAGEM", titulo: <>O rei <G>tinha pressa</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "O INQUÉRITO", titulo: <>A notícia <G>chegou tarde</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "HOJE", titulo: <>E o dono <G>do imóvel?</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A REGRA", titulo: <>Conte <G>cedo</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.4, 1.2), fov: 40 },
  { t: c.h_afundou, ...est(0, 12.0, 1.1), fov: 40, e: ease.inOut },
  { t: c.t_vasa, ...est(0, 12.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_balancou, ...est(0, 11.6, 1.25), fov: 40, e: ease.inOut },
  { t: c.p_rei, ...est(0, 12.8, 1.15), fov: 40, e: ease.inOut },
  { t: c.p_tombou, ...est(0, 11.8, 1.1), fov: 40, e: ease.inOut },
  { t: c.v_inquerito, ...est(0, 12.0, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_dono - 1.1, ...est(0, 12.4, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_dono + 0.5, ...est(HOJE[0], 12.8, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_tres + 0.6, ...est(HOJE[0], 12.0, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_quantos, ...est(HOJE[0], 12.7, 1.15), fov: 40, e: ease.inOut },
  { t: c.d_cedo, ...est(HOJE[0], 12.1, 1.1), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(HOJE[0], 12.1, 1.1), fov: 40 },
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


const CASCO = "#6B4A33", CASCO2 = "#8A6448", VELA = "#E9E5DB", ESC = "#2A2D33", PAPEL = "#E9E5DB", ACO = "#7A8390";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
/** Navio de guerra em miniatura, proa em +x, linha-d'água em y=0. */
export const Navio: React.FC<{ children?: React.ReactNode }> = ({ children }) => <group>
  <Cb p={[0, 0.16, 0]} a={[2.5, 0.62, 0.86]} cor={CASCO} b={0.1} /><Cb p={[0, 0.5, 0]} a={[2.6, 0.12, 0.94]} cor={CASCO2} b={0.12} />
  <Cb p={[1.36, 0.3, 0]} a={[0.62, 0.52, 0.6]} cor={CASCO} b={0.1} r={[0, Math.PI / 4, 0]} /><Cb p={[-1.12, 0.78, 0]} a={[0.52, 0.62, 0.86]} cor={CASCO2} b={0.12} /><Cb p={[-1.2, 1.12, 0]} a={[0.42, 0.16, 0.78]} cor={CASCO} b={0.1} />
  {[-0.44, 0.44].map((z) => <group key={z}>{[-0.75, -0.4, -0.05, 0.3, 0.65, 1.0].map((x) => <group key={x}><Cb p={[x, 0.2, z]} a={[0.15, 0.15, 0.03]} cor={ESC} /><mesh position={[x, 0.2, z * 1.14]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.04, 0.04, 0.16, 10]} /><Mt cor={ACO} b={0.2} /></mesh></group>)}</group>)}
  {([[-0.72, 1.7], [0.1, 2.05], [0.86, 1.65]] as [number, number][]).map(([x, h]) => <group key={x} position={[x, 0.5, 0]}><mesh position={[0, h / 2, 0]} castShadow><cylinderGeometry args={[0.035, 0.05, h, 10]} /><Mt cor={CASCO2} b={0.1} /></mesh><Cb p={[0.07, h * 0.48, 0]} a={[0.05, h * 0.34, 1.0]} cor={VELA} b={0.22} /><Cb p={[0.07, h * 0.83, 0]} a={[0.05, h * 0.24, 0.72]} cor={VELA} b={0.22} /></group>)}
  <mesh position={[1.86, 0.66, 0]} rotation={[0, 0, -1.2]}><cylinderGeometry args={[0.03, 0.04, 0.8, 8]} /><Mt cor={CASCO2} b={0.1} /></mesh>{children}</group>;
/** Tripulação em miniatura: corre de um lado ao outro do convés. `z` −1…1. */
const Homens: React.FC<{ z: number; k: number }> = ({ z, k }) => k < 0.02 ? null : <group scale={[1, k, 1]}>{Array.from({ length: 10 }).map((_, i) => <group key={i} position={[-0.62 + (i % 5) * 0.34, 0.56, z * 0.3 + (i < 5 ? -0.07 : 0.07)]}><mesh position={[0, 0.12, 0]} castShadow><capsuleGeometry args={[0.05, 0.14, 4, 10]} /><Mt cor={VELA} b={0.35} /></mesh><mesh position={[0, 0.29, 0]}><sphereGeometry args={[0.055, 12, 10]} /><Mt cor={VELA} b={0.35} /></mesh></group>)}</group>;
const Doc: React.FC<{ marca?: number }> = ({ marca = 0 }) => <group><Cb p={[0, 1.0, 0]} a={[1.5, 2.0, 0.07]} cor={PAPEL} b={0.25} /><Cb p={[0, 1.76, 0.045]} a={[0.9, 0.12, 0.02]} cor={ESC} />{[1.46, 1.24, 0.52, 0.32].map((y) => <Cb key={y} p={[0, y, 0.045]} a={[1.14, 0.06, 0.02]} cor="#8C939F" />)}<Cb p={[0, 0.88, 0.05]} a={[1.24, 0.34, 0.03]} cor={marca > 0.5 ? C.warn : "#C4C8D0"} b={0.3} /></group>;
const Estaca: React.FC<{ p: V3; k: number; cor?: string; r?: number }> = ({ p, k, cor = PAPEL, r = 0 }) => k < 0.02 ? null : <group position={p} rotation={[0, r, 0]} scale={k}><Cb p={[0, 0.35, 0]} a={[0.07, 0.7, 0.07]} cor="#5D4636" /><Cb p={[0, 0.85, 0.03]} a={[0.8, 0.5, 0.05]} cor={cor} b={0.25} /><Cb p={[0, 0.85, 0.065]} a={[0.5, 0.07, 0.01]} cor={ESC} /><Cb p={[0, 0.72, 0.065]} a={[0.34, 0.05, 0.01]} cor="#59606E" /></group>;
const Coroa: React.FC<{ y: number }> = ({ y }) => <group position={[0, y, 0]}><mesh><cylinderGeometry args={[0.17, 0.15, 0.09, 16]} /><Mt cor="#C4C8D0" b={0.35} /></mesh>{[0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[0.15 * Math.cos(i * 1.257), 0.09, 0.15 * Math.sin(i * 1.257)]}><coneGeometry args={[0.045, 0.12, 6]} /><Mt cor="#C4C8D0" b={0.35} /></mesh>)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const X = HOJE[0];
  const mundo = 1 - prog(t, c.a_dono - 0.55, 0.4), cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  /* gancho: afunda e volta; depois o teste; depois a queda de verdade */
  const g1 = prog(t, c.h_afundou - 0.25, 1.0, ease.inOut) * (1 - prog(t, c.t_vasa - 0.9, 0.6, ease.inOut));
  const corre = prog(t, c.t_trinta - 0.2, 0.3) * (1 - prog(t, c.t_parar - 0.2, 0.3));
  const lado = Math.sin((t - c.t_trinta) * 3.1), forca = prog(t, c.t_trinta, c.t_balancou - c.t_trinta, ease.linear);
  const anda = prog(t, c.p_zarpou - 0.3, 1.9, ease.inOut), tomba = prog(t, c.p_tombou - 0.35, 1.0, ease.inOut);
  const rol = 0.04 * Math.sin(t * 1.3) + 0.4 * corre * forca * lado + 1.05 * Math.max(g1, tomba);
  const baixo = Math.max(g1, tomba);
  const some = 1 - prog(t, c.v_inquerito - 1.35, 0.4);
  const carta = prog(t, c.p_cartas - 0.35, 0.4) * (1 - prog(t, c.p_zarpou + 0.2, 0.3));
  const inq = s(c.v_inquerito, 0.6);
  const marca = s(c.a_tres, 0.4) * (1 - prog(t, c.a_fazer - 0.2, 0.4)), conf = prog(t, c.d_cedo - 0.4, 0.4);
  const zap = prog(t, c.a_conte - 0.3, 0.5) * (1 - prog(t, c.a_fazer + 0.4, 0.3));
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={20} />
      {mundo > 0.001 ? (
        <group scale={[1, Math.max(0.001, mundo), 1]}>
          <Bloco pos={[0, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={s(0.02, 0.3)} mat="grafite" />
          <mesh position={[0, 0.09, -0.35]} receiveShadow><boxGeometry args={[5.5, 0.12, 3.1]} /><Mt cor="#2F4A62" b={0.12} /></mesh>
          {Array.from({ length: 12 }).map((_, i) => <Cb key={i} p={[-2.5 + ((i * 0.83 + t * 0.14) % 5), 0.155, -1.7 + (i % 5) * 0.62]} a={[0.42, 0.012, 0.03]} cor="#7C93A8" b={0.2} />)}
          {some > 0.01 ? <group position={[-0.35 + 1.0 * anda * (1 - g1), 0.12 - 0.62 * baixo - 1.6 * (1 - some), -0.4]} rotation={[0, -0.62, 0]} scale={0.98}><group rotation={[rol, 0, 0]}><Navio><Homens z={lado} k={Math.max(corre, 0)} /></Navio></group></group> : null}
          {/* o almirante no cais */}
          {(() => { const k = s(c.t_vasa, 0.4) * (1 - prog(t, c.p_rei - 0.55, 0.3)); return k > 0.02 ? <group position={[1.75, 0.04, 1.75]} scale={k}><Boneco pos={[0, 0, 0]} rot={-0.7} escala={0.84} surge={1} mat="grafite" acende={0.25} pose={t > c.t_parar - 0.35 ? "bracos" : "pe"} /></group> : null; })()}
          {(() => { const k = s(c.h_sabia, 0.4) * (1 - prog(t, c.t_vasa - 0.7, 0.25)); return k > 0.02 ? <group position={[1.75, 0.04, 1.75]} scale={k}><Boneco pos={[0, 0, 0]} rot={-0.7} escala={0.84} surge={1} mat="grafite" acende={0.25} /></group> : null; })()}
          {/* o rei longe, com as cartas */}
          {(() => { const k = s(c.p_rei, 0.4) * (1 - prog(t, c.v_inquerito - 1.4, 0.3)); return k > 0.02 ? <group position={[-1.72, 0.04, 1.75]} scale={k}><Cb p={[0, 0.13, 0]} a={[0.8, 0.26, 0.7]} cor="#59606E" /><group position={[0, 0.26, 0]}><Boneco pos={[0, 0, 0]} rot={0.9} escala={0.8} surge={1} acende={0.2} pose="aponta" /><Coroa y={1.62} /></group></group> : null; })()}
          {carta > 0.01 ? <>{[0, 1, 2, 3].map((i) => { const u = (t * 0.55 + i * 0.25) % 1; return <group key={i} position={[-1.7 + 1.9 * u, 1.4 + 0.9 * Math.sin(Math.PI * u), 1.6 - 1.7 * u]} rotation={[0.1, 0.3, 0.1]} scale={carta * Math.min(1, 6 * Math.sin(Math.PI * u))}><Cb p={[0, 0, 0]} a={[0.36, 0.24, 0.03]} cor={PAPEL} b={0.45} /><Cb p={[0, 0.02, 0.02]} a={[0.08, 0.08, 0.02]} cor={C.warn} b={0.3} /></group>; })}</> : null}
          {/* o inquérito */}
          {inq > 0.02 ? <group position={[0, 0.1, 0.7]} scale={1.1 * inq}><Doc marca={prog(t, c.v_inquerito - 0.1, 0.2)} /></group> : null}
          <ConeLuz pos={[0, 0, 0.2]} alt={6} raio={1.9} p={0.7 * prog(t, 0.2, 0.4)} />
        </group>
      ) : null}
      {t > c.a_dono - 1.0 ? (
        <>
          <group scale={[1, Math.max(0.001, cena), 1]}>
            <mesh position={[X, 0.02, 0.35]} receiveShadow><boxGeometry args={[5.5, 0.05, 4.9]} /><Mt cor="#59606E" /></mesh>
            <group position={[X, 0.04, 0]}>
              <Casa pos={[-1.05, 0, -0.7]} escala={1.4} surge={s(c.a_dono + 0.1, 0.4)} acende={0.1 + 0.35 * conf} />
              {marca > 0.02 ? <mesh position={[-0.42, 1.05, 0.02]} scale={marca}><boxGeometry args={[0.34, 0.34, 0.05]} /><Mt cor={C.warn} b={0.5} /></mesh> : null}
              <Estaca p={[-2.05, 0, 0.75]} k={s(c.a_dono + 0.4, 0.4)} r={0.2} cor={conf > 0.5 ? A.hex : PAPEL} />
              {/* o dono longe, com o celular */}
              {(() => { const k = s(c.a_dono + 0.2, 0.4); return k > 0.02 ? <group position={[2.0, 0, -0.9]} scale={k}><Cb p={[0, 0.13, 0]} a={[0.9, 0.26, 0.8]} cor="#3A4A60" b={0.1} /><group position={[0, 0.26, 0]}><Boneco pos={[0, 0, 0]} rot={-0.5} escala={0.84} surge={1} acende={0.1 + 0.5 * prog(t, c.a_conte + 0.3, 0.3)} pose={conf > 0.4 ? "bracos" : "pe"} /></group></group> : null; })()}
              {[0, 1, 2].map((i) => { const k = s(c.a_tres + i * 0.16, 0.4); return k > 0.02 ? <group key={i} position={[-1.35 + i * 0.68, 0, 1.55]} scale={k}><Boneco pos={[0, 0, 0]} rot={0.3 - 0.2 * i} escala={0.72} surge={1} />{t < c.a_fazer - 0.1 ? <mesh position={[0, 1.62 + 0.05 * Math.sin(t * 4 + i), 0]}><sphereGeometry args={[t > c.a_quantos - 0.3 ? 0.17 : 0.13, 18, 14]} /><Mt cor={C.warn} b={0.5} /></mesh> : null}</group> : null; })}
              {(() => { const k = s(c.a_dono + 0.7, 0.4); return k > 0.02 ? <group position={[1.05, 0, 1.35]} scale={k}><Boneco pos={[0, 0, 0]} rot={0.3} escala={0.86} surge={1} gravata acende={0.25} pose={t > c.a_conte - 0.4 ? "aponta" : "pe"} /></group> : null; })()}
              <Fluxo de={[1.1, 1.35, 1.2]} para={[1.95, 1.75, -0.7]} altura={0.7} p={zap} n={12} mat="aceso" anda={t} />
            </group>
          </group>
          <ConeLuz pos={[X, 0, 0.4]} alt={6} raio={1.8} p={0.55 * prog(t, c.a_dono, 0.4) * cena} verde={conf} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.a_dono - 0.6) return { pos: [HOJE[0], 8, 5] as V3, alvo: HOJE, intensidade: 0.5 * prog(t, c.a_dono - 0.6, 0.6) };
  return { pos: [0.6, 8, 6] as V3, alvo: [0, 0, 0] as V3, intensidade: 0.65 * prog(t, 0.0, 0.4) * (1 - prog(t, c.a_dono - 1.0, 0.35)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = HOJE[0]; const T: V3 = [0, 2.84, -0.4], J: V3 = [0, 2.75, 0.7], U: V3 = [X, 2.75, -0.4];
  return [
    { id: "nr", pos: T, texto: "O NAVIO DO REI", tom: "neutra", p: ate(0.15, c.h_afundou - 0.5) },
    { id: "af", pos: T, texto: "AFUNDOU NA ESTREIA", tom: "alerta", p: ate(c.h_afundou - 0.1, c.h_sabia - 0.65) },
    { id: "sa", pos: T, texto: "ALGUÉM SABIA", tom: "alerta", p: ate(c.h_sabia - 0.3, c.t_vasa - 0.7) },
    { id: "va", pos: T, texto: "VASA, SUÉCIA", tom: "neutra", p: ate(c.t_vasa - 0.15, c.t_trinta - 0.45) },
    { id: "tr", pos: T, texto: "30 HOMENS CORRENDO", tom: "neutra", p: ate(c.t_trinta - 0.1, c.t_parar - 0.5) },
    { id: "pa", pos: T, texto: "PAREM O TESTE!", tom: "alerta", p: ate(c.t_parar - 0.15, c.p_rei - 0.1) },
    { id: "ca", pos: T, texto: "CARTAS COM PRESSA", tom: "neutra", p: ate(c.p_cartas - 0.15, c.p_zarpou - 0.4) },
    { id: "km", pos: T, texto: "CERCA DE 1,3 KM", tom: "neutra", p: ate(c.p_zarpou + 0.7, c.p_tombou - 0.4) },
    { id: "to", pos: T, texto: "TOMBOU", tom: "alerta", p: ate(c.p_tombou - 0.05, c.v_inquerito - 1.4) },
    { id: "iq", pos: J, texto: "O TESTE APARECEU AQUI", tom: "alerta", p: ate(c.v_inquerito - 0.1, c.a_dono - 0.95) },
    { id: "lo", pos: U, texto: "O DONO ESTÁ LONGE", tom: "neutra", p: ate(c.a_dono + 0.35, c.a_tres - 0.5) },
    { id: "me", pos: U, texto: "3 VEZES A MESMA CRÍTICA", tom: "alerta", p: ate(c.a_tres, c.a_conte - 0.5) },
    { id: "ct", pos: U, texto: "O QUE DISSERAM", tom: "acento", p: ate(c.a_conte - 0.1, c.a_quantos - 0.45) },
    { id: "qt", pos: U, texto: "QUANTOS DISSERAM", tom: "acento", p: ate(c.a_quantos - 0.1, c.a_fazer - 0.6) },
    { id: "fz", pos: U, texto: "O QUE DÁ PARA FAZER", tom: "acento", p: ate(c.a_fazer - 0.25, c.d_cedo - 0.5) },
    { id: "ag", pos: U, texto: "DÁ TEMPO DE AGIR", tom: "acento", p: ate(c.d_cedo - 0.1, c.cta_quer - 0.4) },
  ];
};
