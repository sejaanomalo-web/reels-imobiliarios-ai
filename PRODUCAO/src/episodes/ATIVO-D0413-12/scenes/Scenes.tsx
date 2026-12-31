import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0413-12 — "E se a garagem enchesse de água?" (grade 13/04/2027 · 12h · E SE…? · Maquete 3D).
 * Subsolo em corte com água → chuva na rampa e carro → seguro do prédio → ninguém desceu → quatro olhadas: parede, rampa, ralo, bomba → síndico → seguro do carro → anotar → primeira na chuva.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Água <G>na garagem</G></> },
  { de: ini(tl, "rampa") + 0.1, atm: "tensao", chip: "MADRUGADA", titulo: <>Desce <G>pela rampa</G></> },
  { de: ini(tl, "seguro") + 0.1, atm: "dilema", chip: "O SEGURO", titulo: <>O prédio <G>paga?</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "A VISITA", titulo: <>Ninguém <G>desceu</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "solucao", chip: "DESÇA", titulo: <>Olhe <G>quatro coisas</G></> },
  { de: c.a_parede - 0.3, atm: "explicacao", chip: "1 · PAREDE", titulo: <>Tem uma <G>linha escura?</G></> },
  { de: c.a_rampa - 0.5, atm: "explicacao", chip: "2 · RAMPA", titulo: <>Segura <G>a chuva?</G></> },
  { de: c.a_ralo - 0.4, atm: "explicacao", chip: "3 · RALO", titulo: <>Está <G>limpo?</G></> },
  { de: c.a_bomba - 0.4, atm: "explicacao", chip: "4 · BOMBA", titulo: <>Funciona <G>sem luz?</G></> },
  { de: c.a_sindico - 1.3, atm: "dilema", chip: "O SÍNDICO", titulo: <>Duas <G>perguntas</G></> },
  { de: c.a_proprio - 1.9, atm: "explicacao", chip: "SE NÃO COBRE", titulo: <>O seguro <G>do carro</G></> },
  { de: c.a_proposta - 1.7, atm: "solucao", chip: "ANOTE", titulo: <>Conte <G>antes</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "tensao", chip: "A LIÇÃO", titulo: <>Na chuva, <G>é a primeira</G></> },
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
  { t: c.h_garagem, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_agua, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_rampa, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_carro, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_seguro, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_nao, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_sala, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_desceu, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_quatro, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_linha, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_rampa, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_ralo, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_bomba, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_luz, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sindico, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_entrou, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cobre, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_proprio, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_proposta, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_fim, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_primeira, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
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
const AGUA = "#6E86B0";
/** Carro (base em 0, ~0,86 de comprimento): `k` cor. */
export const Car: React.FC<{ k: string; b?: number }> = ({ k, b = 0.6 }) => <group><Cb p={[0, 0.2, 0]} a={[0.86, 0.19, 0.44]} cor={k} b={b} /><Cb p={[-0.03, 0.36, 0]} a={[0.46, 0.16, 0.38]} cor={k} b={b} /><Cb p={[-0.03, 0.36, 0.195]} a={[0.36, 0.1, 0.02]} cor="#2C3444" />{[-0.26, 0.26].map((x) => <mesh key={x} position={[x, 0.11, 0.2]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.1, 0.1, 0.09, 24]} /><Mt cor="#2C3444" /></mesh>)}</group>;
/** Prédio em corte com subsolo e rampa (base em 0): `w` altura da água, `r` água na rampa, `c` cor do carro, `u` cor do andar, `s` cor da parede do subsolo. */
export const Sub: React.FC<{ w: number; r?: number; c: string; u?: string; s?: string }> = ({ w, r = 0, c, u = PAPEL, s = "#8E9096" }) => <group position={[-0.32, 0, 0]}><Cb p={[0, 0.47, -0.62]} a={[2.44, 0.94, 0.06]} cor={s} b={0.25} /><Cb p={[-1.22, 0.47, 0]} a={[0.06, 0.94, 1.26]} cor={s} b={0.2} /><Cb p={[-0.2, 0.98, 0]} a={[2.1, 0.08, 1.3]} cor="#59606E" b={0.2} /><Cb p={[1.56, 0.47, 0]} a={[1.34, 0.07, 1.1]} cor="#59606E" b={0.25} r={[0, 0, 0.79]} />{r > 0.02 ? <Cb p={[2.02 - 0.46 * r, 0.96 - 0.46 * r, 0.05]} a={[1.32 * r, 0.05, 0.6]} cor={AGUA} b={0.8} r={[0, 0, 0.79]} /> : null}<Cb p={[-0.32, 1.6, -0.05]} a={[1.56, 1.14, 1.0]} cor={u} b={0.5} />{[1.38, 1.82].map((y) => [-0.82, -0.32, 0.18].map((x) => <Cb key={`${x}${y}`} p={[x, y, 0.46]} a={[0.26, 0.24, 0.03]} cor="#6E7480" b={0.1} />))}<Cb p={[-0.32, 2.2, -0.05]} a={[1.7, 0.07, 1.12]} cor="#8E9096" b={0.2} /><group position={[-0.2, 0.03 + Math.max(0, w - 0.24) * 0.5, 0.1]}><Car k={c} /></group>{w > 0.02 ? <Cb p={[0.02, w / 2, 0.02]} a={[2.36, w, 1.2]} cor={AGUA} b={0.55} /> : null}</group>;
/** Chuva em riscos (`t` tempo). */
const Chv: React.FC<{ t: number }> = ({ t }) => <group>{Array.from({ length: 26 }, (_, i) => { const p = (t * 1.5 + i * 0.37) % 1; return <Cb key={i} p={[-2 + ((i * 0.79) % 4), 2.75 - p * 1.7, 0.75 - ((i * 0.53) % 1.2)]} a={[0.02, 0.2, 0.02]} cor={AGUA} b={1} r={[0, 0, -0.14]} />; })}</group>;
/** Folha em pé (base em 0): `k` cor do selo. */
const Pol: React.FC<{ k: string; l?: number }> = ({ k, l = 4 }) => <group position={[0, 0.84, 0]} rotation={[-0.1, 0.18, 0]}><Cb p={[0, 0, 0]} a={[1.15, 1.56, 0.08]} cor={PAPEL} b={0.6} />{[0.52, 0.29, 0.06, -0.17].slice(0, l).map((y, i) => <Cb key={y} p={[i % 2 ? -0.1 : 0, y, 0.05]} a={[i % 2 ? 0.62 : 0.84, 0.07, 0.02]} cor="#8E9096" b={0.3} />)}<mesh position={[0.24, -0.5, 0.07]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.17, 0.17, 0.05, 30]} /><Mt cor={k} b={1} /></mesh></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iC = ini(tl, "rampa") - 0.05, iG = ini(tl, "seguro") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iP = c.a_parede - 0.4, iR = c.a_rampa - 0.6, iK = c.a_ralo - 0.5, iB = c.a_bomba - 0.5, iS = c.a_sindico - 1.4, iO = c.a_proprio - 2.0, iN = c.a_proposta - 1.8, iD = ini(tl, "desfecho") - 0.05;
  const ac = (k: number) => t > k - 0.3;
  const RT: V3 = [0, -0.24, 0];
  const sr = prog(t, c.a_linha - 0.3, 0.7, ease.out);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iC ? <group position={[0, 0.08, 0]} rotation={RT}><Sub w={0.04 + 0.34 * prog(t, c.h_agua - 1.1, 1.3, ease.inOut)} c={ac(c.h_agua) ? AL : PAPEL} u={PAPEL} /></group> : null}
        {t > iC && t < iG ? <group position={[0, 0.08, 0]} rotation={RT}><Chv t={t} /><Sub w={0.02 + 0.3 * prog(t, c.t_rampa + 0.2, 2.6)} r={prog(t, c.t_rampa - 0.7, 0.8, ease.inOut)} c={ac(c.t_carro) ? AL : PAPEL} /></group> : null}
        {t > iG && t < iV ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.95, 0, 0]}><Pol k={ac(c.p_nao) ? AL : ac(c.p_seguro) ? A.hex : "#C9CDD4"} /></group><group position={[0.95, 0, 0.1]} scale={1.75}><Car k={ac(c.p_nao) ? AL : PAPEL} /></group>{ac(c.p_nao) ? <group position={[0.95, 1.55, 0.2]}><Cb p={[0, 0, 0]} a={[0.86, 0.15, 0.12]} cor={AL} b={1} r={[0, 0, 0.785]} /><Cb p={[0, 0, 0]} a={[0.86, 0.15, 0.12]} cor={AL} b={1} r={[0, 0, -0.785]} /></group> : null}</group> : null}
        {t > iV && t < iA ? <group position={[0, 0.08, 0]} rotation={RT}><Sub w={0} c={ac(c.v_desceu) ? AL : "#59606E"} u={ac(c.v_sala) ? A.hex : PAPEL} s={ac(c.v_desceu) ? AL : "#59606E"} /></group> : null}
        {t > iA && t < iP ? <group position={[0, 0.08, 0]} rotation={RT}><Sub w={0} c={PAPEL} u="#8E9096" s={ac(c.a_quatro) ? A.hex : "#8E9096"} /><Boneco pos={[-1.65, 0, 0.95]} rot={0.6} escala={0.72} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /></group> : null}
        {t > iP && t < iR ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.98, -0.3]} a={[3.2, 1.9, 0.12]} cor={PAPEL} b={0.4} /><Cb p={[-1.6 + 1.6 * sr, 0.38, -0.22]} a={[Math.max(0.01, 3.2 * sr), 0.72, 0.03]} cor="#8E9096" b={0.12} /><Cb p={[-1.6 + 1.6 * sr, 0.76, -0.19]} a={[Math.max(0.01, 3.2 * sr), 0.07, 0.04]} cor={AL} b={0.9} /><group position={[-0.7, 0, 0.5]} scale={1.15}><Car k="#C9CDD4" b={0.35} /></group><Boneco pos={[1.35, 0, 0.6]} rot={-0.7} escala={0.95} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /></group> : null}
        {t > iR && t < iK ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[-0.75, 0.5, 0]} a={[2.05, 0.1, 1.7]} cor="#8E9096" b={0.25} r={[0, 0, 0.5]} /><Cb p={[0.92, 0.49, 0]} a={[1.65, 0.98, 1.7]} cor="#6E7480" b={0.15} /><Cb p={[0.2, 1.08, 0]} a={[0.18, 0.2, 1.7]} cor={t > c.a_rampa + 0.8 ? A.hex : "#C9CDD4"} b={t > c.a_rampa + 0.8 ? 1 : 0.2} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Cb key={i} p={[0.62, 0.995, -0.72 + i * 0.205]} a={[0.36, 0.04, 0.1]} cor={t > c.a_rampa + 1.7 ? A.hex : "#2C3444"} b={t > c.a_rampa + 1.7 ? 1 : 0.05} />)}</group> : null}
        {t > iK && t < iB ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0, 0.55, 0.1]} rotation={[0.75, 0, 0]}><mesh><cylinderGeometry args={[0.98, 0.98, 0.14, 48]} /><Mt cor={ac(c.a_ralo) ? A.hex : "#C9CDD4"} b={0.8} /></mesh><mesh position={[0, 0.08, 0]}><cylinderGeometry args={[0.8, 0.8, 0.03, 48]} /><Mt cor="#2C3444" /></mesh>{[-0.54, -0.27, 0, 0.27, 0.54].map((x) => <Cb key={x} p={[x, 0.11, 0]} a={[0.11, 0.06, 2 * Math.sqrt(0.62 - x * x)]} cor="#C9CDD4" b={0.6} />)}</group></group> : null}
        {t > iB && t < iS ? <group position={[0, 0.08, 0]} rotation={RT}><mesh position={[-0.55, 0.42, 0]}><cylinderGeometry args={[0.5, 0.56, 0.84, 40]} /><Mt cor={ac(c.a_luz) ? "#59606E" : ac(c.a_bomba) ? A.hex : "#C9CDD4"} b={ac(c.a_luz) ? 0.15 : 0.7} /></mesh><Cb p={[-0.55, 0.92, 0]} a={[0.5, 0.18, 0.5]} cor="#8E9096" b={0.3} /><Cb p={[0.22, 0.4, 0]} a={[1.0, 0.24, 0.24]} cor="#C9CDD4" b={0.35} /><Cb p={[0.78, 1.0, 0]} a={[0.24, 1.44, 0.24]} cor="#C9CDD4" b={0.35} /><Cb p={[1.12, 1.84, 0]} a={[0.92, 0.24, 0.24]} cor="#C9CDD4" b={0.35} />{ac(c.a_bomba) && !ac(c.a_luz) ? [0, 1, 2, 3, 4].map((i) => { const p = (t * 1.3 + i * 0.2) % 1; return <mesh key={i} position={[1.66 + 0.1 * p, 1.78 - 1.6 * p * p, 0]}><sphereGeometry args={[0.1, 20, 20]} /><Mt cor={AGUA} b={1} /></mesh>; }) : null}{ac(c.a_luz) ? <group position={[-0.55, 1.6, 0.2]}><Cb p={[0, 0, 0]} a={[0.9, 0.16, 0.12]} cor={AL} b={1} r={[0, 0, 0.785]} /><Cb p={[0, 0, 0]} a={[0.9, 0.16, 0.12]} cor={AL} b={1} r={[0, 0, -0.785]} /></group> : null}</group> : null}
        {t > iS && t < iO ? <group position={[0, 0.08, 0]} rotation={RT}><Boneco pos={[-1.2, 0, 0.3]} rot={0.6} escala={1.25} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /><Boneco pos={[1.2, 0, 0.3]} rot={-0.6} escala={1.25} surge={1} acende={0.5} mat="grafite" pose="pe" />{[0, 1].map((i) => <group key={i} position={[-0.32 + i * 0.64, 0, 0]}><Cb p={[0, 0.55, 0]} a={[0.44, 1.1, 0.44]} cor={ac(i ? c.a_cobre : c.a_entrou) ? A.hex : "#8E9096"} b={ac(i ? c.a_cobre : c.a_entrou) ? 0.9 : 0.25} /></group>)}</group> : null}
        {t > iO && t < iN ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.75, 0, 0.2]} scale={2}><Car k={ac(c.a_proprio) ? A.hex : PAPEL} b={0.75} /></group><group position={[1.1, 0, -0.1]}><Pol k={ac(c.a_proprio) ? A.hex : "#C9CDD4"} /></group></group> : null}
        {t > iN && t < iD ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0, 0, -0.1]} scale={1.08}><Pol k={ac(c.a_proposta) ? A.hex : "#C9CDD4"} l={Math.floor(1 + 3.4 * prog(t, iN, 1.2, ease.linear))} /></group><Boneco pos={[-1.4, 0, 0.4]} rot={0.5} escala={1.15} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /><Boneco pos={[1.4, 0, 0.4]} rot={-0.5} escala={1.15} surge={1} acende={0.6} mat="argila" pose="pe" /></group> : null}
        {t > iD ? <group position={[0, 0.08, 0]} rotation={RT}>{t > c.d_fim + 0.2 ? <Chv t={t} /> : null}<Sub w={0.02 + 0.36 * prog(t, c.d_primeira - 0.7, 1.0)} r={prog(t, c.d_primeira - 1.1, 0.7)} c={ac(c.d_primeira) ? AL : PAPEL} u={ac(c.d_primeira) ? PAPEL : A.hex} /></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iN && t < iD ? 0.5 : 0} />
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
  const T: V3 = [0.0, 2.85, -0.4];
  return [
    { id: "t1", pos: T, texto: "E O CARRO EMBAIXO", tom: "alerta", p: ate(c.t_carro - 0.1, c.p_seguro - 1.6) },
    { id: "p1", pos: T, texto: "MUITAS VEZES, NÃO", tom: "alerta", p: ate(c.p_nao - 0.4, c.v_sala - 1.4) },
    { id: "v1", pos: T, texto: "SÓ VIU EM CIMA", tom: "acento", p: ate(c.v_sala - 0.2, c.v_desceu - 0.5) },
    { id: "v2", pos: T, texto: "FALTOU EMBAIXO", tom: "alerta", p: ate(c.v_desceu - 0.2, c.a_quatro - 1.4) },
    { id: "a1", pos: T, texto: "A ÁGUA JÁ FOI ATÉ AQUI?", tom: "alerta", p: ate(c.a_linha + 1.2, c.a_rampa - 0.8) },
    { id: "a2", pos: T, texto: "DEGRAU", tom: "acento", p: ate(c.a_rampa + 0.8, c.a_rampa + 1.6) },
    { id: "a3", pos: T, texto: "OU GRADE NO CHÃO", tom: "acento", p: ate(c.a_rampa + 1.8, c.a_ralo - 0.7) },
    { id: "a4", pos: T, texto: "JOGA A ÁGUA PARA FORA", tom: "acento", p: ate(c.a_bomba + 0.4, c.a_luz - 0.6) },
    { id: "a5", pos: T, texto: "E SE FALTAR LUZ?", tom: "alerta", p: ate(c.a_luz - 0.3, c.a_sindico - 1.6) },
    { id: "a6", pos: T, texto: "JÁ ENTROU ÁGUA?", tom: "acento", p: ate(c.a_entrou - 0.1, c.a_cobre - 1.0) },
    { id: "a7", pos: T, texto: "COBRE OS CARROS?", tom: "acento", p: ate(c.a_cobre - 0.4, c.a_proprio - 2.2) },
    { id: "a8", pos: T, texto: "CONFIRA O DO CARRO", tom: "acento", p: ate(c.a_proprio - 0.2, c.a_proposta - 2.0) },
    { id: "a9", pos: T, texto: "ANTES DA PROPOSTA", tom: "acento", p: ate(c.a_proposta - 0.2, c.d_fim - 1.8) },
    { id: "z1", pos: T, texto: "FICA PARA O FIM", tom: "acento", p: ate(c.d_fim - 0.2, c.d_primeira - 0.8) },
    { id: "z2", pos: T, texto: "É A PRIMEIRA", tom: "alerta", p: ate(c.d_primeira - 0.2, c.cta_quer + 0.1) },
  ];
};
