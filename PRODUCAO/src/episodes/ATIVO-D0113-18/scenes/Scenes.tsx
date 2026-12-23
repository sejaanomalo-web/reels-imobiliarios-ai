import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0113-18 — "O homem que vendia a ponte" (grade 13/01/2027 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: a ponte com a placa de venda → o papel falso e as moedas → a cancela no meio da ponte e a polícia → as grades →
 * travelling até hoje: a casa, o corretor e quem se diz dono → a matrícula com dois nomes → os dois donos juntos.
 * Fontes: Wikipedia e CrimeReads. Maquete ilustrativa; a cena da cancela é contada como relato ("contam que").
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const HOJE: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "tensao", chip: "PONTE DO BROOKLYN", titulo: <>Não era <G>dele</G></> },
  { de: ini(tl, "golpe") + 0.1, atm: "dilema", chip: "GEORGE PARKER", titulo: <>O dono <G>falso</G></> },
  { de: ini(tl, "pedagio") + 0.1, atm: "tensao", chip: "CONTAM QUE…", titulo: <>Uma cancela <G>na ponte</G></> },
  { de: c.p_vinte - 0.7, atm: "tensao", chip: "1928", titulo: <>Prisão <G>perpétua</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "HOJE", titulo: <>E na sua <G>captação?</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "ANTES DE ANUNCIAR", titulo: <>Peça <G>a matrícula</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A REGRA", titulo: <>Confira <G>o dono</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.2, 1.2), fov: 40 },
  { t: c.h_dele, ...est(0, 13.0, 1.15), fov: 40, e: ease.inOut },
  { t: c.t_documentos, ...est(0, 11.8, 1.1), fov: 40, e: ease.inOut },
  { t: c.p_comprador - 0.6, ...est(0, 12.6, 1.15), fov: 40, e: ease.inOut },
  { t: c.p_cancela, ...est(0, 11.8, 1.25), fov: 40, e: ease.inOut },
  { t: c.p_policia, ...est(0, 12.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_prisao, ...est(0, 11.8, 1.0), fov: 40, e: ease.inOut },
  { t: c.v_ponte - 1.2, ...est(0, 12.4, 1.1), fov: 40, e: ease.inOut },
  { t: c.v_ponte + 0.3, ...est(HOJE[0], 12.8, 1.1), fov: 40, e: ease.inOut },
  { t: c.v_corretor + 0.6, ...est(HOJE[0], 12.0, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_mais, ...est(HOJE[0], 12.8, 1.15), fov: 40, e: ease.inOut },
  { t: c.d_confere, ...est(HOJE[0], 12.1, 1.1), fov: 40, e: ease.inOut },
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


const PEDRA = "#A89F90", PEDRA2 = "#8D857A", ACO = "#7A8390", PAPEL = "#E9E5DB", ESC = "#2A2D33";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
const Fio: React.FC<{ a: V3; b: V3; e?: number }> = ({ a, b, e = 0.025 }) => { const dx = b[0] - a[0], dy = b[1] - a[1]; return <mesh position={[(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, a[2]]} rotation={[0, 0, Math.atan2(dy, dx) - Math.PI / 2]}><cylinderGeometry args={[e, e, Math.hypot(dx, dy), 8]} /><Mt cor="#C4C8D0" b={0.25} /></mesh>; };
/** Ponte pênsil: duas torres de pedra com dois arcos, tabuleiro e cabos. */
export const Ponte: React.FC = () => <group>
  <Cb p={[0, 0.78, 0]} a={[5.5, 0.12, 0.9]} cor="#6E655C" b={0.08} />{[-0.44, 0.44].map((z) => <Cb key={z} p={[0, 0.92, z]} a={[5.5, 0.05, 0.03]} cor={ACO} b={0.15} />)}
  {[-1.25, 1.25].map((x) => <group key={x} position={[x, 0, 0]}><Cb p={[0, 0.36, 0]} a={[0.52, 0.72, 1.24]} cor={PEDRA2} b={0.08} />{[-0.5, 0, 0.5].map((z) => <Cb key={z} p={[0, 1.42, z]} a={[0.36, 1.2, 0.2]} cor={PEDRA} b={0.1} />)}<Cb p={[0, 2.12, 0]} a={[0.42, 0.34, 1.24]} cor={PEDRA} b={0.1} /><Cb p={[0, 2.34, 0]} a={[0.52, 0.1, 1.34]} cor={PEDRA2} b={0.1} /></group>)}
  {[-0.44, 0.44].map((z) => <group key={z}>{[-1, 1].map((l) => <group key={l}><Fio a={[l * 1.25, 2.34, z]} b={[l * 2.72, 0.9, z]} />{[0.3, 0.55, 0.8].map((u) => <Fio key={u} a={[l * (1.25 + 1.47 * u), 2.34 - 1.44 * u, z]} b={[l * (1.25 + 1.47 * u) + 0.001, 0.86, z]} e={0.012} />)}</group>)}
    {Array.from({ length: 10 }).map((_, i) => { const f = (k: number) => 1.12 + 1.22 * Math.pow(Math.abs(k), 2); const u0 = -1 + i * 0.2, u1 = u0 + 0.2; return <group key={i}><Fio a={[u0 * 1.25, f(u0), z]} b={[u1 * 1.25, f(u1), z]} /><Fio a={[u1 * 1.25, f(u1), z]} b={[u1 * 1.25 + 0.001, 0.86, z]} e={0.012} /></group>; })}</group>)}</group>;
const Estaca: React.FC<{ p: V3; k: number; cor?: string; r?: number }> = ({ p, k, cor = PAPEL, r = 0 }) => k < 0.02 ? null : <group position={p} rotation={[0, r, 0]} scale={k}><Cb p={[0, 0.35, 0]} a={[0.07, 0.7, 0.07]} cor="#5D4636" /><Cb p={[0, 0.85, 0.03]} a={[0.8, 0.5, 0.05]} cor={cor} b={0.25} /><Cb p={[0, 0.85, 0.065]} a={[0.5, 0.07, 0.01]} cor={ESC} /><Cb p={[0, 0.72, 0.065]} a={[0.34, 0.05, 0.01]} cor="#59606E" /></group>;
/** Documento em pé com `n` linhas; `l1`, `l2` acendem os dois nomes. */
const Doc: React.FC<{ l1?: number; l2?: number; alerta?: number }> = ({ l1 = 0, l2 = 0, alerta = 0 }) => <group><Cb p={[0, 1.0, 0]} a={[1.5, 2.0, 0.07]} cor={PAPEL} b={0.25} /><Cb p={[0, 1.78, 0.045]} a={[0.9, 0.12, 0.02]} cor={ESC} />{[[1.36, l1], [0.92, l2]].map(([y, l], i) => <group key={i}><Cb p={[0.02, y, 0.045]} a={[1.24, 0.3, 0.02]} cor={l > 0.5 ? A.hex : alerta > 0.5 ? C.warn : "#C4C8D0"} b={l > 0.5 ? 0.5 : 0.1} /><mesh position={[-0.42, y, 0.07]}><sphereGeometry args={[0.085, 16, 12]} /><Mt cor={ESC} /></mesh><Cb p={[0.12, y, 0.06]} a={[0.62, 0.07, 0.02]} cor={ESC} /></group>)}{[0.54, 0.38, 0.22].map((y) => <Cb key={y} p={[0, y, 0.045]} a={[1.1, 0.05, 0.02]} cor="#8C939F" />)}</group>;
const Cancela: React.FC<{ k: number; baixa: number }> = ({ k, baixa }) => k < 0.02 ? null : <group position={[0.35, 0.84, 0.3]} scale={k}><Cb p={[0, 0.24, 0]} a={[0.13, 0.48, 0.13]} cor={ESC} /><group position={[0, 0.44, 0.08]} rotation={[0, 0, 1.25 * (1 - baixa)]}>{[0, 1, 2, 3, 4].map((i) => <Cb key={i} p={[-0.1 - i * 0.2, 0, 0]} a={[0.2, 0.08, 0.05]} cor={i % 2 ? "#F4F4F2" : C.warn} b={0.3} />)}</group></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const X = HOJE[0];
  const mundo = 1 - prog(t, c.v_ponte - 0.35, 0.4), cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const sobe = prog(t, c.p_comprador - 0.35, 0.5, ease.inOut), pol = prog(t, c.p_policia - 0.9, 0.9, ease.out), gr = prog(t, c.p_prisao - 0.5, 0.35, ease.in);
  const somePonte = 1 - prog(t, c.p_vinte - 0.9, 0.35);
  const mat = s(c.a_matricula, 0.45), conf = prog(t, c.d_confere - 0.4, 0.4);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={20} />
      {mundo > 0.001 ? (
        <group scale={[1, Math.max(0.001, mundo), 1]}>
          <Bloco pos={[0, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={s(0.02, 0.3)} mat="grafite" />
          <mesh position={[0, 0.05, -0.55]} receiveShadow><boxGeometry args={[5.5, 0.03, 2.5]} /><Mt cor="#2F4A62" b={0.12} /></mesh>
          {[0, 1, 2, 3, 4, 5].map((i) => <Cb key={i} p={[-2.1 + ((i * 0.86 + t * 0.12) % 4.4), 0.075, -1.4 + (i % 3) * 0.8]} a={[0.5, 0.012, 0.03]} cor="#7C93A8" b={0.2} />)}
          <group position={[0, 0.04, -0.45]} scale={[1, somePonte < 1 ? Math.max(0.001, somePonte) : 1, 1]}>{somePonte > 0.01 ? <><Ponte /><Cancela k={s(c.p_cancela, 0.35)} baixa={prog(t, c.p_cancela, 0.4, ease.in)} />
            {[0, 1].map((i) => pol > 0.02 ? <group key={i}><Boneco pos={[2.55 - 1.35 * pol + 0.42 * i, 0.84, 0.1 + 0.16 * i]} rot={-1.4} escala={0.5} surge={1} mat="grafite" acende={0.25} pose={pol > 0.95 && i === 0 ? "aponta" : "pe"} /></group> : null)}</> : null}</group>
          <Estaca p={[-1.75, 0.04, 1.35]} k={s(0.15, 0.35) * (1 - prog(t, c.p_vinte - 0.9, 0.3))} r={0.2} cor={t > c.h_dele - 0.2 ? C.warn : PAPEL} />
          {/* Parker, o comprador, o papel e as moedas */}
          <Boneco pos={[-0.55 + 0.55 * prog(t, c.p_vinte - 0.8, 0.5, ease.inOut), 0.04, 1.5]} rot={gr > 0.1 ? 0 : 0.7} escala={0.86} surge={s(c.h_famoso, 0.4)} acende={0.2} pose={t > c.t_dono - 0.3 && t < c.p_comprador - 0.8 ? "aponta" : "pe"} />
          {(() => { const k = s(c.t_dono, 0.4) * (1 - prog(t, c.p_vinte - 0.9, 0.3)); return k > 0.02 ? <group position={[0.85 - 0.95 * sobe, 0.04 + 0.84 * sobe, 1.45 - 1.6 * sobe]} scale={k * (1 - 0.34 * sobe)}><Boneco pos={[0, 0, 0]} rot={sobe > 0.5 ? 0.6 : -0.9} escala={0.82} surge={1} acende={0.15} pose={t > c.p_cancela - 0.3 && pol < 0.5 ? "aponta" : "pe"} /></group> : null; })()}
          {(() => { const k = s(c.t_documentos, 0.35) * (1 - prog(t, c.p_comprador - 0.7, 0.3)); return k > 0.02 ? <group position={[0.15, 0.62, 1.62]} rotation={[-0.15, 0, 0.05]} scale={0.36 * k}><Doc alerta={1} /></group> : null; })()}
          {[0, 1, 2, 3, 4].map((i) => { const k = s(c.t_lucro + i * 0.1, 0.35) * (1 - prog(t, c.p_comprador - 0.7, 0.3)); return k > 0.02 ? <mesh key={i} position={[1.62, 0.1 + i * 0.1, 1.5]} scale={k} castShadow><cylinderGeometry args={[0.24, 0.24, 0.08, 24]} /><Mt cor="#C4C8D0" b={0.2} /></mesh> : null; })}
          {/* grades */}
          {gr > 0.01 ? <group position={[0, 0.04 + 3.2 * (1 - gr), 1.5]}>{[-0.6, -0.36, -0.12, 0.12, 0.36, 0.6].map((x) => <group key={x}><mesh position={[x, 0.95, 0.55]} castShadow><cylinderGeometry args={[0.035, 0.035, 1.9, 10]} /><Mt cor={ACO} b={0.2} /></mesh><mesh position={[x, 0.95, -0.55]}><cylinderGeometry args={[0.035, 0.035, 1.9, 10]} /><Mt cor={ACO} b={0.1} /></mesh></group>)}<Cb p={[0, 1.92, 0]} a={[1.4, 0.09, 1.25]} cor={ACO} b={0.15} /></group> : null}
          <ConeLuz pos={[-0.1, 0, 1.4]} alt={6} raio={1.4} p={0.7 * prog(t, 0.2, 0.4)} />
        </group>
      ) : null}
      {t > c.v_ponte - 1.0 ? (
        <>
          <group scale={[1, Math.max(0.001, cena), 1]}>
            <mesh position={[X, 0.02, 0.35]} receiveShadow><boxGeometry args={[5.5, 0.05, 4.9]} /><Mt cor="#59606E" /></mesh>
            <group position={[X, 0.04, 0]}>
              <Casa pos={[-1.2, 0, -0.75]} escala={1.35} surge={s(c.v_ponte + 0.3, 0.4)} acende={0.1 + 0.35 * conf} />
              <Estaca p={[-2.05, 0, 0.75]} k={s(c.v_corretor - 0.2, 0.4)} r={0.2} cor={conf > 0.5 ? A.hex : t > c.v_corretor + 0.5 && t < c.a_matricula - 0.5 ? C.warn : PAPEL} />
              {(() => { const k = s(c.v_corretor, 0.4); return k > 0.02 ? <group position={[-0.95, 0, 1.45]} scale={k}><Boneco pos={[0, 0, 0]} rot={0.8} escala={0.84} surge={1} gravata acende={0.2} pose={t > c.a_matricula - 0.4 ? "aponta" : "pe"} /></group> : null; })()}
              {(() => { const k = s(c.v_corretor + 0.35, 0.4); return k > 0.02 ? <group position={[0.35, 0, 1.6]} scale={k}><Boneco pos={[0, 0, 0]} rot={-0.7} escala={0.84} surge={1} acende={0.1 + 0.4 * prog(t, c.a_nome - 0.2, 0.3)} /></group> : null; })()}
              {mat > 0.02 ? <group position={[1.15, 0, -0.35]} rotation={[0, -0.12, 0]} scale={1.12 * mat}><Doc l1={prog(t, c.a_nome - 0.3, 0.3)} l2={prog(t, c.a_mais - 0.2, 0.3)} /></group> : null}
              {(() => { const k = s(c.a_pessoa, 0.4); return k > 0.02 ? <group position={[1.2, 0, 1.6]} scale={k}><Boneco pos={[0, 0, 0]} rot={-0.4} escala={0.8} surge={1} acende={0.45} /></group> : null; })()}
            </group>
          </group>
          <ConeLuz pos={[X, 0, 0.4]} alt={6} raio={1.8} p={0.55 * prog(t, c.v_ponte, 0.4) * cena} verde={conf} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.v_ponte - 0.6) return { pos: [HOJE[0], 8, 5] as V3, alvo: HOJE, intensidade: 0.5 * prog(t, c.v_ponte - 0.6, 0.6) };
  return { pos: [0.6, 8, 6] as V3, alvo: [0, 0, 0] as V3, intensidade: 0.65 * prog(t, 0.0, 0.4) * (1 - prog(t, c.v_ponte - 1.0, 0.35)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = HOJE[0]; const T: V3 = [0, 2.85, -0.45], J: V3 = [0, 2.5, 1.0], U: V3 = [X, 2.75, -0.4];
  return [
    { id: "vd", pos: T, texto: "À VENDA", tom: "neutra", p: ate(0.15, c.h_dele - 0.5) },
    { id: "de", pos: T, texto: "NÃO ERA DELE", tom: "alerta", p: ate(c.h_dele - 0.15, c.t_dono - 0.6) },
    { id: "do", pos: T, texto: "O DONO SOU EU", tom: "neutra", p: ate(c.t_dono - 0.25, c.t_documentos - 0.35) },
    { id: "pa", pos: T, texto: "PAPÉIS FALSOS", tom: "alerta", p: ate(c.t_documentos, c.t_lucro - 0.35) },
    { id: "lu", pos: T, texto: "LUCRO COM PEDÁGIO", tom: "neutra", p: ate(c.t_lucro, c.p_comprador - 0.7) },
    { id: "ca", pos: T, texto: "PEDÁGIO DO COMPRADOR", tom: "neutra", p: ate(c.p_cancela - 0.2, c.p_policia - 0.4) },
    { id: "po", pos: T, texto: "A POLÍCIA CHEGOU", tom: "alerta", p: ate(c.p_policia - 0.1, c.p_vinte - 1.0) },
    { id: "pr", pos: J, texto: "PRISÃO PERPÉTUA", tom: "alerta", p: ate(c.p_prisao - 0.1, c.v_ponte - 1.0) },
    { id: "nc", pos: U, texto: "NÃO CONFERIU", tom: "alerta", p: ate(c.v_corretor + 0.6, c.a_matricula - 0.8) },
    { id: "ma", pos: U, texto: "MATRÍCULA ATUALIZADA", tom: "neutra", p: ate(c.a_matricula - 0.1, c.a_nome - 0.3) },
    { id: "no", pos: U, texto: "O NOME ESTÁ LÁ?", tom: "acento", p: ate(c.a_nome, c.a_mais - 0.7) },
    { id: "ou", pos: U, texto: "TEM OUTRO DONO?", tom: "acento", p: ate(c.a_mais - 0.3, c.a_pessoa - 0.6) },
    { id: "fa", pos: U, texto: "FALE COM OS DOIS", tom: "acento", p: ate(c.a_pessoa - 0.2, c.d_confere - 0.5) },
    { id: "cf", pos: U, texto: "DONO CONFERIDO", tom: "acento", p: ate(c.d_confere - 0.1, c.cta_quer - 0.4) },
  ];
};
