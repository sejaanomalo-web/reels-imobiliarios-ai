import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, Fluxo, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0116-18 — "Quatrocentos mil do quê?" (grade 16/01/2027 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: Marte e a sonda → as duas mesas, cada uma com a sua régua → a rota planejada e a rota baixa → a sonda se apaga →
 * o número sem explicação → travelling até hoje: o cliente diz 400 mil, e brotam o imóvel, o imposto, o cartório e a reforma.
 * Fonte: Wikipedia, Mars Climate Orbiter. Planeta, sonda e valores ilustrativos, fora de escala.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const HOJE: V3 = [14, 0, 0];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "tensao", chip: "MARTE, 1999", titulo: <>A sonda <G>perdida</G></> },
  { de: ini(tl, "unidades") + 0.1, atm: "dados", chip: "O ERRO", titulo: <>Duas <G>unidades</G></> },
  { de: ini(tl, "queda") + 0.1, atm: "tensao", chip: "A ROTA", titulo: <>Baixo <G>demais</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A CAUSA", titulo: <>Número <G>do quê</G>?</> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "HOJE", titulo: <>O número do <G>seu cliente</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A REGRA", titulo: <>Número <G>explicado</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.4, 1.4), fov: 40 },
  { t: c.h_medida, ...est(0, 11.7, 1.45), fov: 40, e: ease.inOut },
  { t: c.t_americana - 1.0, ...est(-0.3, 12.2, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_metrico, ...est(0.3, 12.0, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_plano + 0.4, ...est(0, 12.6, 1.45), fov: 40, e: ease.inOut },
  { t: c.p_cinquenta, ...est(0, 11.8, 1.45), fov: 40, e: ease.inOut },
  { t: c.p_respondeu, ...est(0, 12.5, 1.4), fov: 40, e: ease.inOut },
  { t: c.v_que, ...est(0, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_cliente + 0.35, ...est(HOJE[0], 12.8, 1.15), fov: 40, e: ease.inOut },
  { t: c.a_so, ...est(HOJE[0], 12.0, 1.1), fov: 40, e: ease.inOut },
  { t: c.a_reforma, ...est(HOJE[0], 12.6, 1.15), fov: 40, e: ease.inOut },
  { t: c.d_explicado, ...est(HOJE[0], 12.0, 1.1), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(HOJE[0], 12.0, 1.1), fov: 40 },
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


const MARTE = "#8A5A45", MARTE2 = "#6E4636", PAPEL = "#E9E5DB", ESC = "#2A2D33", ACO = "#7A8390", MESA = "#3A4152", MADEIRA = "#8A6448";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
/** Planeta de argila com crateras. */
export const Planeta: React.FC<{ t: number; b?: number }> = ({ t, b = 0.12 }) => <group rotation={[0.15, t * 0.06, 0.2]}><mesh castShadow receiveShadow><sphereGeometry args={[1.12, 48, 32]} /><Mt cor={MARTE} b={b} /></mesh>{([[0.5, 0.4, 0.24], [-0.4, 0.55, 0.18], [-0.1, -0.35, 0.3], [0.75, -0.2, 0.16], [-0.75, 0.05, 0.2], [0.2, 0.85, 0.14]] as V3[]).map(([x, y, r], i) => { const z = Math.sqrt(Math.max(0.05, 1.25 - x * x - y * y)); return <mesh key={i} position={[x, y, z - 0.03]} scale={[1, 1, 0.35]}><sphereGeometry args={[r, 20, 14]} /><Mt cor={MARTE2} b={b * 0.8} /></mesh>; })}</group>;
/** Sonda: corpo, antena e painel. `viva` apaga a luz. */
export const Sonda: React.FC<{ viva?: number; s?: number }> = ({ viva = 1, s = 1 }) => <group scale={s} rotation={[0.25, 0.5, -0.12]}><Cb p={[0, 0, 0]} a={[0.42, 0.42, 0.42]} cor={PAPEL} b={0.12 + 0.3 * viva} /><Cb p={[0.72, 0, 0]} a={[0.9, 0.05, 0.46]} cor="#3A4A60" b={0.12 + 0.25 * viva} /><Cb p={[0.72, 0.035, 0]} a={[0.03, 0.02, 0.46]} cor={PAPEL} /><Cb p={[0.24, 0, 0]} a={[0.1, 0.05, 0.08]} cor={ACO} /><mesh position={[-0.12, 0.38, 0]} rotation={[0.5, 0, 0.5]}><sphereGeometry args={[0.26, 24, 12, 0, Math.PI * 2, 0, Math.PI * 0.42]} /><meshStandardMaterial color={PAPEL} side={2} roughness={0.85} emissive={PAPEL} emissiveIntensity={0.2 * viva} /></mesh><mesh position={[0, 0, 0.26]}><sphereGeometry args={[0.07, 14, 10]} /><Mt cor={viva > 0.5 ? A.hex : C.warn} b={0.7} /></mesh></group>;
/** Mesa de controle com tela e a régua da própria unidade (`n` marcas). */
const Mesa: React.FC<{ n: number; cor: string }> = ({ n, cor }) => <group><Cb p={[0, 0.3, 0]} a={[1.5, 0.6, 0.6]} cor={MESA} b={0.08} /><Cb p={[0, 0.64, 0]} a={[1.62, 0.08, 0.72]} cor={ESC} /><Cb p={[0, 1.05, -0.12]} a={[1.42, 0.62, 0.08]} cor={ESC} /><Cb p={[0, 1.05, -0.07]} a={[1.28, 0.36, 0.03]} cor={cor} b={0.4} />{Array.from({ length: n + 1 }).map((_, i) => <Cb key={i} p={[-0.58 + (1.16 / n) * i, 1.14 - (i % 2 ? 0.03 : 0), -0.05]} a={[0.035, i % 2 ? 0.1 : 0.18, 0.02]} cor={ESC} />)}</group>;
/** Dígito de sete segmentos na frente do bloco. */
const SEG: Record<string, [V3, V3]> = { a: [[0, 0.7, 0.27], [0.34, 0.08, 0.04]], g: [[0, 0.42, 0.27], [0.34, 0.08, 0.04]], d: [[0, 0.14, 0.27], [0.34, 0.08, 0.04]], f: [[-0.17, 0.56, 0.27], [0.08, 0.32, 0.04]], b: [[0.17, 0.56, 0.27], [0.08, 0.32, 0.04]], c: [[0.17, 0.28, 0.27], [0.08, 0.32, 0.04]] };
const Dig: React.FC<{ x: number; s: string }> = ({ x, s }) => <group position={[x, 0, 0]}>{s.split("").map((k) => <Cb key={k} p={SEG[k][0]} a={SEG[k][1]} cor={ESC} />)}</group>;
const Moedas: React.FC = () => <group>{[0, 1, 2, 3].map((i) => <mesh key={i} position={[0.03 * (i % 2), 0.08 + i * 0.13, 0]} castShadow><cylinderGeometry args={[0.3, 0.3, 0.11, 28]} /><Mt cor={PAPEL} b={0.12} /></mesh>)}</group>;
const Livro: React.FC = () => <group><Cb p={[0, 0.12, 0]} a={[0.78, 0.2, 0.56]} cor={PAPEL} b={0.12} /><Cb p={[0, 0.24, 0]} a={[0.84, 0.05, 0.62]} cor="#3A4A60" b={0.1} /><group position={[0.02, 0.28, 0]}><Cb p={[0, 0.06, 0]} a={[0.34, 0.12, 0.26]} cor={MADEIRA} b={0.1} /><mesh position={[0, 0.3, 0]}><cylinderGeometry args={[0.07, 0.09, 0.36, 16]} /><Mt cor={MADEIRA} b={0.1} /></mesh><mesh position={[0, 0.5, 0]}><sphereGeometry args={[0.11, 16, 12]} /><Mt cor={MADEIRA} b={0.1} /></mesh></group></group>;
const Reforma: React.FC = () => <group><Cb p={[-0.16, 0.5, 0]} a={[0.07, 1.1, 0.07]} cor={MADEIRA} b={0.12} r={[0, 0, -0.14]} /><Cb p={[0.3, 0.5, 0]} a={[0.07, 1.1, 0.07]} cor={MADEIRA} b={0.12} r={[0, 0, 0.14]} />{[0.22, 0.48, 0.74].map((y) => <Cb key={y} p={[0.07, y, 0]} a={[0.46 - y * 0.2, 0.06, 0.07]} cor={PAPEL} b={0.12} />)}<mesh position={[-0.02, 0.18, 0.36]}><cylinderGeometry args={[0.18, 0.15, 0.32, 20]} /><Mt cor={ACO} b={0.15} /></mesh></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const X = HOJE[0];
  const mundo = 1 - prog(t, c.a_cliente - 0.42, 0.25), cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const mesas = 1 - prog(t, c.p_plano - 0.45, 0.35);
  /* a sonda: chega, paira durante a explicação e depois desce pela rota baixa */
  const chega = prog(t, -0.5, 2.2, ease.out), desce = prog(t, c.p_conta - 0.1, c.p_cinquenta - c.p_conta + 0.9, ease.inOut), morre = prog(t, c.p_respondeu - 0.55, 0.5);
  const pos: V3 = [-2.5 + 0.75 * chega + 1.0 * desce, 2.62 - 0.1 * chega + 0.06 * Math.sin(t * 2) - 0.02 * desce - 0.32 * desce * desce, -0.3 + 0.75 * desce];
  const plano = prog(t, c.p_plano - 0.1, 1.4), conta = prog(t, c.p_conta - 0.1, 1.2), num = prog(t, c.v_numero - 0.35, 0.4), que = prog(t, c.v_que - 0.2, 0.25);
  const POS: V3[] = [[-0.6, 0, -0.85], [0.55, 0, -0.85], [1.55, 0, -0.65], [1.25, 0, 0.75]];
  const EM = [c.a_so, c.a_imposto, c.a_cartorio, c.a_reforma];
  const ok = (i: number) => prog(t, c.a_anote + 0.55 + i * 0.42, 0.25);
  const conf = prog(t, c.d_explicado - 0.5, 0.4);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      {mundo > 0.001 ? (
        <group scale={[1, Math.max(0.001, mundo), 1]}>
          <Bloco pos={[0, 0, 0.35]} tam={[5.6, 0.04, 4.9]} surge={s(0.02, 0.3)} mat="grafite" />
          <group position={[0.35, 1.36, -0.9]}><Planeta t={t} b={0.14 + 0.1 * que} /></group>
          {/* a sonda e a poeira do fim */}
          {morre < 0.98 ? <group position={pos} rotation={[0, 0, -0.35 * desce - 1.2 * morre]}><Sonda viva={1 - morre} s={0.86 * (1 - 0.85 * morre)} /></group> : null}
          {/* rota planejada (alta) e rota calculada depois (rente) */}
          <Fluxo de={[-2.35, 2.5, -0.2]} para={[2.55, 2.55, -0.4]} altura={1.0} p={plano * (1 - num)} n={24} mat="aceso" anda={t} />
          {conta > 0.01 && num < 0.99 ? Array.from({ length: 15 }).map((_, i) => { const u = i / 14; if (u > conta) return null; return <mesh key={i} position={[-1.75 + 1.75 * u, 2.5 - 0.02 * u - 0.32 * u * u, -0.3 + 0.8 * u]} scale={1 - num}><sphereGeometry args={[0.055, 12, 10]} /><Mt cor={C.warn} b={0.7} /></mesh>; }) : null}
          {/* as duas mesas, cada uma com a sua régua */}
          {([[-1.1, c.t_americana - 1.6, 4, PAPEL], [1.1, c.t_outro, 10, A.hex]] as [number, number, number, string][]).map(([x, at, n, cor], i) => { const k = s(at, 0.4) * mesas; return k > 0.02 ? <group key={i} position={[x, 0.04, 1.25]} scale={k}><Mesa n={n} cor={cor} /><Boneco pos={[i ? 0.3 : -0.3, 0, -0.5]} rot={i ? -0.2 : 0.2} escala={0.98} surge={1} acende={0.12} pose="aponta" /></group> : null; })}
          {/* o número sem explicação */}
          {num > 0.02 ? <group position={[0, 0.04, 1.35]} scale={num}><Cb p={[0, 0.42, 0]} a={[1.7, 0.86, 0.5]} cor={PAPEL} b={0.22} /><Dig x={-0.32} s="afgcd" /><Dig x={0.32} s="abc" /><Cb p={[0, 0.98, 0.1]} a={[1.1, 0.24, 0.3]} cor={que > 0.5 ? C.warn : ACO} b={que > 0.5 ? 0.45 : 0.1} /></group> : null}
          <ConeLuz pos={[0.2, 0, -0.4]} alt={6} raio={1.8} p={0.75 * prog(t, 0.1, 0.4)} />
        </group>
      ) : null}
      {t > c.a_cliente - 1.0 ? (
        <>
          <group scale={[1, Math.max(0.001, cena), 1]}>
            <mesh position={[X, 0.02, 0.35]} receiveShadow><boxGeometry args={[5.6, 0.05, 4.9]} /><Mt cor="#59606E" /></mesh>
            <group position={[X, 0.04, 0]}>
              {/* o cliente e a pilha do valor */}
              {(() => { const k = s(c.a_cliente, 0.45); return k > 0.02 ? <group position={[-1.85, 0, 0.55]} scale={k}><Boneco pos={[0, 0, 0]} rot={0.55} escala={0.98} surge={1} acende={0.12 + 0.3 * conf} pose={conf > 0.5 || (t > c.a_quatrocentos - 0.6 && t < c.a_quatrocentos + 1.0) ? "bracos" : "pe"} /></group> : null; })()}
              {[0, 1, 2, 3].map((i) => { const k = s(EM[i], 0.4), o = ok(i); return k > 0.02 ? (
                <group key={i} position={POS[i]} scale={k}>
                  <Cb p={[0, 0.07, 0]} a={[i ? 0.98 : 1.24, 0.14, 0.98]} cor={o > 0.5 ? A.hex : MESA} b={o > 0.5 ? 0.35 : 0.08} />
                  <group position={[0, 0.14, 0]}>{i === 0 ? <Casa pos={[0, 0, -0.05]} escala={0.82} surge={1} acende={0.05 + 0.4 * o} /> : i === 1 ? <Moedas /> : i === 2 ? <Livro /> : <Reforma />}</group>
                  {o < 0.98 && i > 0 ? <mesh position={[0, 1.45 + 0.05 * Math.sin(t * 3.5 + i), 0]} scale={1 - o}><sphereGeometry args={[0.13, 20, 16]} /><Mt cor={C.warn} b={0.5} /></mesh> : null}
                </group>) : null; })}
              {/* o corretor anota */}
              {(() => { const k = s(c.a_so - 0.75, 0.4); return k > 0.02 ? <group position={[-0.75, 0, 1.55]} scale={k}><Boneco pos={[0, 0, 0]} rot={conf > 0.5 ? 0 : t > c.a_anote - 0.4 ? 2.4 : -0.8} escala={0.94} surge={1} gravata acende={0.3} pose={conf > 0.5 ? "bracos" : "aponta"} /></group> : null; })()}
              {[0, 1, 2, 3].map((i) => <Fluxo key={i} de={[-1.85, 1.7, 0.55]} para={[POS[i][0], 1.1, POS[i][2]]} altura={0.7} p={ok(i) * (1 - conf)} n={7} mat="aceso" anda={t} />)}
            </group>
          </group>
          <ConeLuz pos={[X, 0, 0.2]} alt={6} raio={1.9} p={0.55 * prog(t, c.a_cliente - 0.4, 0.4) * cena} verde={conf} />
        </>
      ) : null}
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, _tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.a_cliente - 0.7) return { pos: [HOJE[0], 8, 5] as V3, alvo: HOJE, intensidade: 0.5 * prog(t, c.a_cliente - 0.7, 0.6) };
  return { pos: [0.6, 8, 6] as V3, alvo: [0, 1, -0.8] as V3, intensidade: 0.65 * prog(t, 0.0, 0.4) * (1 - prog(t, c.a_cliente - 1.1, 0.35)) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const X = HOJE[0]; const T: V3 = [0, 2.86, -0.6], R: V3 = [0, 3.2, -0.6], U: V3 = [X, 2.72, -0.4], V: V3 = [0, 1.75, 1.5];
  return [
    { id: "ma", pos: T, texto: "MARS CLIMATE ORBITER", tom: "neutra", p: ate(0.15, c.h_medida - 0.95) },
    { id: "un", pos: T, texto: "UMA UNIDADE DE MEDIDA", tom: "alerta", p: ate(c.h_medida - 0.6, c.t_americana - 2.0) },
    { id: "am", pos: T, texto: "UNIDADE AMERICANA", tom: "neutra", p: ate(c.t_americana - 0.7, c.t_outro - 0.4) },
    { id: "me", pos: T, texto: "SISTEMA MÉTRICO", tom: "acento", p: ate(c.t_metrico - 0.55, c.p_plano - 0.45) },
    { id: "pl", pos: R, texto: "PLANO: 226 KM", tom: "acento", p: ate(c.p_plano + 0.3, c.p_conta - 0.5) },
    { id: "co", pos: R, texto: "CONTA: 57 KM", tom: "alerta", p: ate(c.p_cinquenta - 0.35, c.p_respondeu - 1.15) },
    { id: "ne", pos: R, texto: "NUNCA MAIS RESPONDEU", tom: "alerta", p: ate(c.p_respondeu - 0.75, c.v_numero - 0.6) },
    { id: "nu", pos: R, texto: "O NÚMERO ESTAVA LÁ", tom: "neutra", p: ate(c.v_numero - 0.2, c.v_que - 0.75) },
    { id: "dq", pos: V, texto: "DO QUÊ?", tom: "alerta", p: ate(c.v_que - 0.55, c.a_cliente - 0.55) },
    { id: "qu", pos: U, texto: "“ATÉ 400 MIL”", tom: "neutra", p: ate(c.a_quatrocentos - 0.2, c.a_so - 0.6) },
    { id: "k1", pos: U, texto: "SÓ O IMÓVEL?", tom: "neutra", p: ate(c.a_so - 0.15, c.a_imposto - 0.65) },
    { id: "k2", pos: U, texto: "OU COM TUDO ISSO?", tom: "alerta", p: ate(c.a_imposto - 0.3, c.a_anote - 0.55) },
    { id: "an", pos: U, texto: "ANOTE O QUE CABE", tom: "acento", p: ate(c.a_anote - 0.15, c.d_sozinho - 0.7) },
    { id: "so", pos: U, texto: "SOZINHO, SE PERDE", tom: "alerta", p: ate(c.d_sozinho - 0.3, c.d_explicado - 0.65) },
    { id: "ex", pos: U, texto: "EXPLICADO, CHEGA", tom: "acento", p: ate(c.d_explicado - 0.3, c.cta_quer - 0.4) },
  ];
};
