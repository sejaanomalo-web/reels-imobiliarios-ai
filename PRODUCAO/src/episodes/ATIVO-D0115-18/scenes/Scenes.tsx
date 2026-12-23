import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, Fluxo, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0115-18 — "Deve estar com os fotógrafos" (grade 15/01/2027 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: a sala do museu com o quadro que some → o pintor, os quatro ganchos e o chefe da guarda → a véspera e as grades →
 * as duas palavras → travelling até hoje: portaria, cliente e preço, cada um com um "deve" → o corretor confirma e tudo acende.
 * Fontes: Wikipedia, Louis Béroud e Vincenzo Peruggia. Obra representada por moldura abstrata.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const HOJE: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "tensao", chip: "PARIS, 1911", titulo: <>Sumiu e <G>ninguém viu</G></> },
  { de: ini(tl, "ganchos") + 0.1, atm: "dados", chip: "A MANHÃ SEGUINTE", titulo: <>Só quatro <G>ganchos</G></> },
  { de: ini(tl, "furto") + 0.1, atm: "tensao", chip: "NA VÉSPERA", titulo: <>Ela já tinha <G>saído</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "O ERRO", titulo: <>Duas <G>palavras</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "HOJE", titulo: <>Você também <G>fala isso</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A REGRA", titulo: <>Falou deve? <G>Confirme</G></> },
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
  { t: c.h_ninguem, ...est(0, 11.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_pintor, ...est(0, 12.6, 1.15), fov: 40, e: ease.inOut },
  { t: c.t_ganchos, ...est(0, 11.5, 1.25), fov: 40, e: ease.inOut },
  { t: c.t_chefe, ...est(0, 12.6, 1.15), fov: 40, e: ease.inOut },
  { t: c.p_homem, ...est(0, 11.9, 1.15), fov: 40, e: ease.inOut },
  { t: c.p_fechou, ...est(0, 12.6, 1.15), fov: 40, e: ease.inOut },
  { t: c.v_deve, ...est(0, 11.6, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_chave - 1.5, ...est(0, 12.4, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_chave + 0.1, ...est(HOJE[0], 12.8, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_preco + 0.6, ...est(HOJE[0], 12.1, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_ligacao, ...est(HOJE[0], 12.7, 1.15), fov: 40, e: ease.inOut },
  { t: c.d_palpite, ...est(HOJE[0], 12.1, 1.1), fov: 40, e: ease.inOut },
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


const MOLD = "#8A6448", PAREDE = "#3A4152", PAPEL = "#E9E5DB", ESC = "#2A2D33", ACO = "#7A8390";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
/** Moldura com pintura abstrata. `tipo` 0 retrato, 1 paisagem, 2 formas. */
export const Moldura: React.FC<{ w: number; h: number; tipo: 0 | 1 | 2; b?: number }> = ({ w, h, tipo, b = 0.12 }) => <group><Cb p={[0, 0, 0]} a={[w, h, 0.09]} cor={MOLD} b={b} /><Cb p={[0, 0, 0.04]} a={[w - 0.16, h - 0.16, 0.05]} cor={["#3F4F48", "#5B6F86", "#59606E"][tipo]} b={b} />
  {tipo === 0 ? <><mesh position={[0, h * 0.13, 0.08]}><sphereGeometry args={[w * 0.15, 18, 14]} /><Mt cor={PAPEL} b={b + 0.15} /></mesh><mesh position={[0, -h * 0.2, 0.06]} scale={[1, 1, 0.3]}><capsuleGeometry args={[w * 0.2, h * 0.16, 6, 14]} /><Mt cor="#6B4A33" b={b} /></mesh></> : null}
  {tipo === 1 ? <><Cb p={[0, -h * 0.18, 0.07]} a={[w - 0.18, h * 0.3, 0.02]} cor="#3F4F48" b={b} /><mesh position={[w * 0.18, h * 0.16, 0.07]}><sphereGeometry args={[0.07, 14, 10]} /><Mt cor={PAPEL} b={0.3} /></mesh></> : null}
  {tipo === 2 ? <><Cb p={[-w * 0.12, 0, 0.07]} a={[w * 0.3, h * 0.4, 0.02]} cor={PAPEL} b={b} /><Cb p={[w * 0.16, -h * 0.08, 0.075]} a={[w * 0.22, h * 0.5, 0.02]} cor="#6B4A33" b={b} /></> : null}</group>;
/** Parede do museu com um espaço no meio e quatro ganchos. */
export const Sala: React.FC<{ k?: number; gancho?: number }> = ({ k = 1, gancho = 0 }) => <group scale={[1, k, 1]}><Cb p={[0, 1.3, -1.2]} a={[5.2, 2.6, 0.14]} cor={PAREDE} b={0.1} /><Cb p={[0, 0.09, -1.1]} a={[5.2, 0.18, 0.1]} cor={ESC} /><group position={[-1.75, 1.5, -1.07]}><Moldura w={1.25} h={0.95} tipo={1} /></group><group position={[1.75, 1.5, -1.07]}><Moldura w={1.15} h={1.2} tipo={2} /></group>{[[-0.3, 1.95], [0.3, 1.95], [-0.3, 1.15], [0.3, 1.15]].map(([x, y]) => <mesh key={`${x}${y}`} position={[x, y, -1.06]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.05 + 0.03 * gancho, 0.05 + 0.03 * gancho, 0.2, 12]} /><Mt cor={gancho > 0.5 ? C.warn : ACO} b={0.25 + 0.35 * gancho} /></mesh>)}</group>;
const Cavalete: React.FC = () => <group><Cb p={[-0.2, 0.55, 0]} a={[0.06, 1.15, 0.06]} cor={MOLD} r={[0, 0, -0.12]} /><Cb p={[0.2, 0.55, 0]} a={[0.06, 1.15, 0.06]} cor={MOLD} r={[0, 0, 0.12]} /><Cb p={[0, 0.82, 0.08]} a={[0.72, 0.56, 0.05]} cor={PAPEL} b={0.25} /></group>;
const Camera3: React.FC = () => <group><Cb p={[0, 1.05, 0]} a={[0.42, 0.34, 0.34]} cor={ESC} b={0.1} /><mesh position={[0, 1.05, 0.22]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.1, 0.12, 0.16, 16]} /><Mt cor={ACO} b={0.2} /></mesh>{[-0.2, 0, 0.2].map((x) => <Cb key={x} p={[x, 0.45, x === 0 ? -0.14 : 0.06]} a={[0.05, 0.92, 0.05]} cor={MOLD} r={[0, 0, x * 0.9]} />)}</group>;
const Chave: React.FC<{ cor: string }> = ({ cor }) => <group rotation={[0, 0, -0.5]}><mesh><torusGeometry args={[0.15, 0.05, 12, 24]} /><Mt cor={cor} b={0.35} /></mesh><Cb p={[0.38, 0, 0]} a={[0.5, 0.08, 0.08]} cor={cor} b={0.35} /><Cb p={[0.5, -0.1, 0]} a={[0.07, 0.16, 0.07]} cor={cor} b={0.35} /><Cb p={[0.6, -0.08, 0]} a={[0.07, 0.12, 0.07]} cor={cor} b={0.35} /></group>;
const Mala: React.FC = () => <group><Cb p={[0, 0.3, 0]} a={[0.42, 0.52, 0.22]} cor="#3A4A60" b={0.12} /><Cb p={[0, 0.64, 0]} a={[0.2, 0.05, 0.06]} cor={ACO} b={0.2} /><Cb p={[0, 0.3, 0.115]} a={[0.42, 0.06, 0.02]} cor={PAPEL} b={0.2} /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const X = HOJE[0];
  const mundo = 1 - prog(t, c.a_chave - 0.95, 0.4), cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const volta = prog(t, c.p_vespera - 0.4, 0.4);
  /* o quadro: some no gancho; volta na véspera e sai nos braços do homem */
  const quadro = t < c.p_vespera - 0.5 ? 1 - prog(t, c.h_sumiu - 0.15, 0.35) : volta * (1 - prog(t, c.p_homem + 1.55, 0.05));
  const homem = s(c.p_homem, 0.45) * (1 - prog(t, c.p_fechou - 0.75, 0.3)), sai = prog(t, c.p_homem + 1.7, 1.7, ease.inOut);
  const gancho = Math.max(prog(t, c.t_ganchos - 0.2, 0.25) * (1 - prog(t, c.t_chefe + 0.6, 0.3)), prog(t, c.v_deve - 0.2, 0.3));
  const manha = (at: number) => s(at, 0.4) * (1 - prog(t, c.p_vespera - 0.85, 0.3));
  const grade = prog(t, c.p_fechou - 0.35, 0.45, ease.out) * (1 - prog(t, c.v_palavras - 0.9, 0.35));
  const POS: V3[] = [[-1.75, 0, -0.5], [0, 0, -0.7], [1.75, 0, -0.5]];
  const EM = [c.a_chave, c.a_cliente, c.a_preco], OK = [c.a_ligacao, c.a_ligacao + 0.75, c.a_ligacao + 1.55];
  const conf = prog(t, c.d_palpite - 0.6, 0.4);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={20} />
      {mundo > 0.001 ? (
        <group scale={[1, Math.max(0.001, mundo), 1]}>
          <Bloco pos={[0, 0, 0.35]} tam={[5.5, 0.04, 4.9]} surge={s(0.02, 0.3)} mat="grafite" />
          <Sala k={Math.max(0.01, s(0.05, 0.45))} gancho={gancho} />
          {quadro > 0.01 ? <group position={[0, 1.55, -1.02]} scale={quadro}><Moldura w={0.92} h={1.2} tipo={0} b={0.3} /></group> : null}
          {/* o pintor e o cavalete */}
          {(() => { const k = manha(c.t_pintor); return k > 0.02 ? <><group position={[-1.35, 0.04, 1.3]} scale={k}><Boneco pos={[0, 0, 0]} rot={2.5} escala={0.86} surge={1} acende={0.15} pose={t > c.t_ganchos - 0.4 ? "aponta" : "pe"} /></group><group position={[-2.1, 0.04, 0.75]} rotation={[0, 0.5, 0]} scale={k}><Cavalete /></group></> : null; })()}
          {/* o chefe da guarda e a suposição */}
          {(() => { const k = manha(c.t_chefe); return k > 0.02 ? <group position={[0.75, 0.04, 1.35]} scale={k}><Boneco pos={[0, 0, 0]} rot={-0.4} escala={0.92} surge={1} mat="grafite" acende={0} pose={t > c.t_fotografos - 0.9 ? "bracos" : "pe"} /></group> : null; })()}
          {(() => { const k = manha(c.t_fotografos - 0.4); return k > 0.02 ? <group position={[2.0, 0.04, 0.5]} rotation={[0, -0.6, 0]} scale={k}><Camera3 /></group> : null; })()}
          {/* a véspera */}
          {homem > 0.02 ? <group position={[0.1 + 2.3 * sai, 0.04, -0.35 + 1.5 * sai]} scale={homem}><Boneco pos={[0, 0, 0]} rot={sai > 0.02 ? 1.1 : 3.1} escala={0.9} surge={1} acende={0.1} pose={sai > 0.02 ? "pe" : "aponta"} />{t > c.p_homem + 1.55 ? <group position={[0.18, 0.85, 0.36]} rotation={[0, 0.6, 0.12]}><Cb p={[0, 0, 0]} a={[0.62, 0.8, 0.12]} cor={PAPEL} b={0.3} /><Cb p={[0, 0, 0.065]} a={[0.64, 0.05, 0.02]} cor={MOLD} /><Cb p={[0, 0, 0.067]} a={[0.05, 0.82, 0.02]} cor={MOLD} /></group> : null}</group> : null}
          {/* o museu fechado */}
          {grade > 0.01 ? <group position={[0, 2.9 * (1 - grade), 1.6]}>{Array.from({ length: 13 }).map((_, i) => <Cb key={i} p={[-2.4 + i * 0.4, 1.15, 0]} a={[0.07, 2.2, 0.07]} cor={ACO} b={0.15} />)}{[0.35, 1.2, 2.1].map((y) => <Cb key={y} p={[0, y, 0]} a={[4.95, 0.09, 0.09]} cor={ACO} b={0.15} />)}</group> : null}
          {/* a sala vazia da virada: o chefe volta sozinho */}
          {(() => { const k = s(c.v_palavras - 0.3, 0.4); return k > 0.02 ? <group position={[0, 0.04, 1.1]} scale={k}><Boneco pos={[0, 0, 0]} rot={0.1} escala={0.98} surge={1} mat="grafite" acende={0} pose={t > c.v_deve - 0.3 ? "bracos" : "pe"} /></group> : null; })()}
          <ConeLuz pos={[0, 0, -0.2]} alt={6} raio={1.7} p={0.75 * prog(t, 0.1, 0.4)} />
        </group>
      ) : null}
      {t > c.a_chave - 1.4 ? (
        <>
          <group scale={[1, Math.max(0.001, cena), 1]}>
            <mesh position={[X, 0.02, 0.35]} receiveShadow><boxGeometry args={[5.5, 0.05, 4.9]} /><Mt cor="#59606E" /></mesh>
            <group position={[X, 0.04, 0]}>
              {[0, 1, 2].map((i) => { const k = s(EM[i], 0.6), ok = prog(t, OK[i] + 0.15, 0.25); return k > 0.02 ? (
                <group key={i} position={POS[i]} scale={k}>
                  <Cb p={[0, 0.08, 0]} a={[1.35, 0.16, 1.2]} cor={ok > 0.5 ? A.hex : "#3A4152"} b={ok > 0.5 ? 0.35 : 0.08} />
                  {i === 0 ? <><Cb p={[0, 0.62, -0.2]} a={[1.05, 0.95, 0.5]} cor={PAPEL} b={0.12} /><Cb p={[0, 1.14, -0.15]} a={[1.2, 0.1, 0.72]} cor={ESC} /><Cb p={[0, 0.72, 0.06]} a={[0.66, 0.42, 0.03]} cor={ESC} /><group position={[-0.16, 0.74, 0.16]} scale={0.72}><Chave cor={ok > 0.5 ? A.hex : PAPEL} /></group></> : null}
                  {i === 1 ? <><Boneco pos={[-0.16, 0.16, 0]} rot={0.2} escala={0.78} surge={1} acende={0.1 + 0.4 * ok} pose={ok > 0.5 ? "bracos" : "pe"} /><group position={[0.42, 0.16, 0.1]}><Mala /></group></> : null}
                  {i === 2 ? <Casa pos={[0, 0.16, -0.05]} escala={0.86} surge={1} acende={0.05 + 0.45 * ok} /> : null}
                  {ok < 0.98 ? <mesh position={[0, 1.86 + 0.05 * Math.sin(t * 3.5 + i), 0.1]} scale={1 - ok}><sphereGeometry args={[0.19, 20, 16]} /><Mt cor={C.warn} b={0.5} /></mesh> : null}
                </group>) : null; })}
              {(() => { const k = s(c.a_pare - 0.1, 0.4); return k > 0.02 ? <group position={[0.9, 0, 1.6]} scale={k}><Boneco pos={[0, 0, 0]} rot={conf > 0.5 ? 0 : 3.1} escala={0.92} surge={1} gravata acende={0.3} pose={t > c.a_ligacao - 0.4 && conf < 0.5 ? "aponta" : conf > 0.5 ? "bracos" : "pe"} /></group> : null; })()}
              {[0, 1, 2].map((i) => <Fluxo key={i} de={[0.9, 1.3, 1.5]} para={[POS[i][0], 1.0, POS[i][2] + 0.3]} altura={0.6} p={prog(t, OK[i] - 0.3, 0.4) * (1 - conf)} n={10} mat="aceso" anda={t} />)}
            </group>
          </group>
          <ConeLuz pos={[X, 0, 0.2]} alt={6} raio={1.9} p={0.55 * prog(t, c.a_chave - 0.6, 0.4) * cena} verde={conf} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.a_chave - 1.0) return { pos: [HOJE[0], 8, 5] as V3, alvo: HOJE, intensidade: 0.5 * prog(t, c.a_chave - 1.0, 0.6) };
  return { pos: [0.6, 8, 6] as V3, alvo: [0, 1, -0.8] as V3, intensidade: 0.65 * prog(t, 0.0, 0.4) * (1 - prog(t, c.a_chave - 1.4, 0.35)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = HOJE[0]; const T: V3 = [0, 2.84, -0.6], U: V3 = [X, 2.72, -0.4];
  return [
    { id: "lo", pos: T, texto: "MUSEU DO LOUVRE", tom: "neutra", p: ate(0.15, c.h_sumiu - 0.45) },
    { id: "su", pos: T, texto: "SUMIU", tom: "alerta", p: ate(c.h_sumiu - 0.05, c.h_ninguem - 0.75) },
    { id: "di", pos: T, texto: "MAIS DE UM DIA", tom: "alerta", p: ate(c.h_ninguem - 0.4, c.t_pintor - 0.55) },
    { id: "pi", pos: T, texto: "UM PINTOR CHEGOU", tom: "neutra", p: ate(c.t_pintor - 0.15, c.t_ganchos - 0.5) },
    { id: "ga", pos: T, texto: "SÓ 4 GANCHOS", tom: "alerta", p: ate(c.t_ganchos - 0.15, c.t_chefe - 0.45) },
    { id: "ch", pos: T, texto: "O CHEFE DA GUARDA", tom: "neutra", p: ate(c.t_chefe - 0.1, c.t_fotografos - 1.25) },
    { id: "fo", pos: T, texto: "“COM OS FOTÓGRAFOS”", tom: "neutra", p: ate(c.t_fotografos - 0.9, c.p_vespera - 0.75) },
    { id: "ve", pos: T, texto: "NA VÉSPERA", tom: "neutra", p: ate(c.p_vespera - 0.2, c.p_homem + 0.95) },
    { id: "le", pos: T, texto: "ELE LEVOU O QUADRO", tom: "alerta", p: ate(c.p_homem + 1.3, c.p_fechou - 0.6) },
    { id: "fe", pos: T, texto: "FECHADO POR 1 SEMANA", tom: "alerta", p: ate(c.p_fechou - 0.2, c.v_palavras - 0.9) },
    { id: "de", pos: T, texto: "“DEVE ESTAR”", tom: "alerta", p: ate(c.v_deve - 0.2, c.a_chave - 1.45) },
    { id: "k1", pos: U, texto: "NA PORTARIA?", tom: "alerta", p: ate(c.a_chave - 0.05, c.a_cliente - 0.5) },
    { id: "k2", pos: U, texto: "VIAJANDO?", tom: "alerta", p: ate(c.a_cliente - 0.1, c.a_preco - 0.5) },
    { id: "k3", pos: U, texto: "O MESMO PREÇO?", tom: "alerta", p: ate(c.a_preco - 0.1, c.a_pare - 0.5) },
    { id: "pr", pos: U, texto: "PARE E CONFIRME", tom: "acento", p: ate(c.a_pare - 0.1, c.d_palpite - 0.75) },
    { id: "ok", pos: U, texto: "AGORA VOCÊ SABE", tom: "acento", p: ate(c.d_palpite - 0.35, c.cta_quer - 0.4) },
  ];
};
