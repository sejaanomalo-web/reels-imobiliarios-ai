import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0320-12 — "E se faltar luz?" (grade 20/03/2027 · 12h · E SE…? · Maquete 3D).
 * Torre que apaga andar por andar → elevador parado → escada com as compras → gerador ligado → um elevador só → gerador × o quê? → síndico → elevadores, bomba, portão e tomada → tanque e horas → aparelho de saúde → terceiro × décimo oitavo → palavra × resposta.
 * Hipótese ilustrativa; a torre tem menos andares do que a fala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "tensao", chip: "HIPÓTESE", titulo: <>E se <G>faltar luz?</G></> },
  { de: ini(tl, "escada") + 0.1, atm: "dilema", chip: "COM AS COMPRAS", titulo: <>Cadê <G>o elevador?</G></> },
  { de: ini(tl, "gerador") + 0.1, atm: "explicacao", chip: "NO ANÚNCIO", titulo: <>Tem <G>gerador</G></> },
  { de: c.p_elevador - 1.1, atm: "tensao", chip: "SÓ QUE", titulo: <>Liga <G>só um</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A OUTRA METADE", titulo: <>Ele liga <G>o quê?</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "solucao", chip: "ANTES DA VISITA", titulo: <>Pergunte <G>ao síndico</G></> },
  { de: c.a_elevadores - 0.55, atm: "explicacao", chip: "O QUE LIGA?", titulo: <>Um <G>por um</G></> },
  { de: c.a_horas - 0.9, atm: "explicacao", chip: "TANQUE CHEIO", titulo: <>Quantas <G>horas?</G></> },
  { de: c.a_saude - 2.1, atm: "tensao", chip: "COMECE POR AÍ", titulo: <>Aparelho <G>de saúde</G></> },
  { de: c.a_saude + 1.7, atm: "dilema", chip: "SEM GERADOR", titulo: <>Diga <G>também</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "dilema", chip: "NO FIM", titulo: <>Só <G>a palavra</G></> },
  { de: c.d_resposta - 0.75, atm: "solucao", chip: "NO FIM", titulo: <>A <G>resposta</G></> },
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
  { t: c.h_luz, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_oitavo, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_compras, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_escada, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_gerador, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_elevador, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_metade, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_que, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sindico, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_elevadores, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_bomba, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_portao, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_tomada, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_horas, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_saude, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_terceiro, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_oitavo, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_palavra, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_resposta, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Folha em pé (0,85 × 1,15): `k` cor do cabeçalho. */
const Flh: React.FC<{ k?: string }> = ({ k = "#8E9096" }) => <group><Cb p={[0, 0.6, 0]} a={[0.85, 1.15, 0.06]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.06, 0.04]} a={[0.85, 0.22, 0.03]} cor={k} b={k === "#8E9096" ? 0.2 : 0.9} />{[0.8, 0.64, 0.48, 0.34].map((y) => <Cb key={y} p={[0, y, 0.04]} a={[0.62, 0.05, 0.02]} cor="#8E9096" b={0.2} />)}</group>;
/** Cilindro com raio `r`, altura `h` e base em `p`. */
const Cil: React.FC<{ p: V3; r: number; h: number; cor: string; b?: number }> = ({ p, r, h, cor, b = 0.2 }) => <mesh position={[p[0], p[1] + h / 2, p[2]]}><cylinderGeometry args={[r, r, h, 36]} /><Mt cor={cor} b={b} /></mesh>;
/** Torre de `n` andares (1,2 × 0,26 por andar): `ap` 0–1 apaga de baixo para cima; `hi` cor do último andar. */
export const Tor: React.FC<{ n?: number; ap?: number; hi?: string }> = ({ n = 8, ap = 0, hi }) => <group>{Array.from({ length: n }, (_, i) => { const luz = i >= Math.round(ap * n), ult = i === n - 1 && !!hi, w = ult ? (hi as string) : luz ? PAPEL : "#2C3444"; return <group key={i} position={[0, i * 0.265, 0]}><Cb p={[0, 0.125, 0]} a={[1.2, 0.24, 0.95]} cor={ult ? (hi as string) : "#8E9096"} b={ult ? 0.7 : 0.12} />{[-0.42, -0.14, 0.14, 0.42].map((x) => <Cb key={x} p={[x, 0.13, 0.485]} a={[0.19, 0.14, 0.03]} cor={ult ? PAPEL : w} b={luz || ult ? 1 : 0.1} />)}</group>; })}<Cb p={[0, n * 0.265 + 0.03, 0]} a={[1.3, 0.07, 1.05]} cor="#C9CDD4" b={0.3} /></group>;
/** Elevador de frente (0,95 × 1,6): `k` cor da luz; `ab` 0–1 portas abertas. */
const Elv: React.FC<{ k: string; ab?: number }> = ({ k, ab = 0 }) => <group><Cb p={[0, 0.8, -0.08]} a={[1.0, 1.62, 0.16]} cor="#C9CDD4" b={0.25} /><Cb p={[0, 0.7, 0.02]} a={[0.74, 1.3, 0.05]} cor={ab > 0.3 ? A.hex : "#2C3444"} b={ab > 0.3 ? 0.8 : 0.1} />{[-1, 1].map((l) => <Cb key={l} p={[l * (0.19 + 0.13 * ab), 0.7, 0.07]} a={[0.36 - 0.25 * ab, 1.28, 0.05]} cor="#6E7480" b={0.2} />)}<Cb p={[0, 1.48, 0.04]} a={[0.34, 0.13, 0.05]} cor={k} b={1} /></group>;
/** Escada de lado (oito degraus subindo para a direita). */
const Esd: React.FC = () => <group>{Array.from({ length: 8 }, (_, i) => <Cb key={i} p={[-1.4 + i * 0.4, (0.24 * (i + 1)) / 2, 0]} a={[0.4, 0.24 * (i + 1), 1.0]} cor={i % 2 ? "#8E9096" : "#6E7480"} b={0.18} />)}</group>;
/** Sacola de compras. */
const Sac: React.FC<{ p: V3; s?: number }> = ({ p, s = 1 }) => <group position={p} scale={s}><Cb p={[0, 0.15, 0]} a={[0.26, 0.3, 0.16]} cor={PAPEL} b={0.7} /><Cb p={[-0.06, 0.34, 0]} a={[0.03, 0.12, 0.03]} cor="#C9CDD4" /><Cb p={[0.06, 0.34, 0]} a={[0.03, 0.12, 0.03]} cor="#C9CDD4" /></group>;
/** Gerador (1,4 × 0,85): `on` ligado, treme e acende. */
const Ger: React.FC<{ t: number; on: boolean }> = ({ t, on }) => <group position={[on ? 0.012 * Math.sin(t * 40) : 0, 0, 0]}><Cb p={[0, 0.07, 0]} a={[1.5, 0.14, 0.8]} cor="#59606E" /><Cb p={[0, 0.52, 0]} a={[1.35, 0.78, 0.7]} cor={on ? A.hex : "#8E9096"} b={on ? 0.75 : 0.15} />{[-0.42, -0.28, -0.14, 0].map((x) => <Cb key={x} p={[x, 0.52, 0.365]} a={[0.07, 0.52, 0.03]} cor="#2C3444" b={0.1} />)}<Cb p={[0.4, 0.64, 0.365]} a={[0.32, 0.26, 0.03]} cor={PAPEL} b={on ? 1 : 0.3} /><Cil p={[0.5, 0.9, 0]} r={0.07} h={0.42} cor="#C9CDD4" /></group>;
/** Bomba de água com cano. */
const Bmb: React.FC<{ on: boolean }> = ({ on }) => <group><Cb p={[0, 0.08, 0]} a={[0.8, 0.16, 0.55]} cor="#59606E" /><mesh position={[-0.08, 0.42, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.25, 0.25, 0.5, 28]} /><Mt cor={on ? A.hex : "#8E9096"} b={on ? 0.85 : 0.15} /></mesh><Cil p={[0.28, 0.2, 0]} r={0.09} h={1.15} cor="#C9CDD4" b={0.3} /><Cb p={[0.12, 1.32, 0]} a={[0.5, 0.17, 0.17]} cor="#C9CDD4" b={0.3} /></group>;
/** Portão de garagem: `ab` 0–1 sobe. */
const Ptl: React.FC<{ on: boolean; ab: number }> = ({ on, ab }) => <group>{[-0.45, 0.45].map((x) => <Cb key={x} p={[x, 0.65, 0]} a={[0.12, 1.3, 0.2]} cor="#C9CDD4" b={0.3} />)}<Cb p={[0, 1.36, 0]} a={[1.05, 0.14, 0.22]} cor={on ? A.hex : "#8E9096"} b={on ? 0.9 : 0.15} />{[0, 1, 2, 3, 4].map((i) => { const y = 0.14 + i * 0.24 + ab * 0.85; return y > 1.25 ? null : <Cb key={i} p={[0, y, 0]} a={[0.78, 0.19, 0.06]} cor={on ? A.hex : "#8E9096"} b={on ? 0.6 : 0.15} />; })}</group>;
/** Geladeira ligada na tomada. */
const Gel: React.FC<{ on: boolean }> = ({ on }) => <group><Cb p={[0, 0.72, 0]} a={[0.74, 1.4, 0.55]} cor={on ? A.hex : "#8E9096"} b={on ? 0.75 : 0.15} /><Cb p={[0, 0.96, 0.285]} a={[0.74, 0.035, 0.03]} cor="#2C3444" /><Cb p={[-0.26, 1.18, 0.3]} a={[0.05, 0.26, 0.04]} cor={PAPEL} b={0.7} /><Cb p={[-0.26, 0.62, 0.3]} a={[0.05, 0.4, 0.04]} cor={PAPEL} b={0.7} /></group>;
/** Tanque com nível que desce: `n` 0–1 cheio. */
const Tnq: React.FC<{ n: number }> = ({ n }) => <group><Cb p={[0, 0.06, 0]} a={[1.1, 0.12, 0.8]} cor="#59606E" />{[-0.48, 0.48].map((x) => <Cb key={x} p={[x, 0.85, 0]} a={[0.1, 1.5, 0.7]} cor="#C9CDD4" b={0.3} />)}<Cb p={[0, 0.85, -0.3]} a={[0.9, 1.5, 0.08]} cor="#2C3444" b={0.15} /><Cb p={[0, 0.12 + 0.7 * n, 0]} a={[0.84, 1.4 * n, 0.5]} cor={A.hex} b={0.7} />{[0.4, 0.75, 1.1].map((y) => <Cb key={y} p={[0.34, y, 0.3]} a={[0.18, 0.04, 0.03]} cor={PAPEL} b={0.8} />)}</group>;
/** Relógio de parede em pé: `g` voltas do ponteiro. */
const Rlg: React.FC<{ g: number }> = ({ g }) => <group position={[0, 0.85, 0]}><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.62, 0.62, 0.12, 44]} /><Mt cor={PAPEL} b={0.65} /></mesh><group rotation={[0, 0, -g * 6.283]} position={[0, 0, 0.09]}><Cb p={[0, 0.2, 0]} a={[0.07, 0.44, 0.04]} cor="#2C3444" /></group><group rotation={[0, 0, -g * 0.52 - 1.2]} position={[0, 0, 0.09]}><Cb p={[0, 0.14, 0]} a={[0.08, 0.3, 0.04]} cor={A.hex} b={1} /></group></group>;
/** Cama com aparelho ao lado: `on` aparelho aceso. */
const Cma: React.FC<{ t: number; on: boolean }> = ({ t, on }) => <group><Cb p={[-0.45, 0.28, 0]} a={[1.7, 0.2, 0.95]} cor="#8E9096" /><Cb p={[-0.45, 0.44, 0]} a={[1.66, 0.16, 0.9]} cor={PAPEL} b={0.5} /><Cb p={[-1.05, 0.58, 0]} a={[0.4, 0.16, 0.62]} cor="#C9CDD4" b={0.4} /><Cb p={[-1.32, 0.55, 0]} a={[0.1, 1.0, 1.0]} cor="#59606E" /><Cil p={[1.05, 0, 0]} r={0.06} h={0.75} cor="#C9CDD4" /><Cb p={[1.05, 1.1, 0]} a={[0.95, 0.72, 0.2]} cor="#59606E" b={0.15} /><Cb p={[1.05, 1.1, 0.11]} a={[0.8, 0.56, 0.03]} cor={on ? AL : "#2C3444"} b={on ? 0.9 : 0.1} />{[0, 1, 2, 3, 4, 5].map((i) => <Cb key={i} p={[0.75 + i * 0.12, 1.1 + (i === 2 ? 0.14 : i === 3 ? -0.12 : 0) * Math.abs(Math.sin(t * 4)), 0.14]} a={[0.1, 0.05, 0.03]} cor={PAPEL} b={1} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iT = ini(tl, "escada") - 0.05, iE = c.t_escada - 1.95, iG = ini(tl, "gerador") - 0.05, iU = c.p_elevador - 1.15, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iQ = c.a_elevadores - 0.6, iH = c.a_horas - 0.95, iS = c.a_saude - 2.15, iN = c.a_saude + 1.65, iD = ini(tl, "desfecho") - 0.05, iR = c.d_resposta - 0.8;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const ac = (k: number) => t > k - 0.3;
  const sobe = prog(t, iE + 0.1, iG - iE, ease.linear), fila = t > iD;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iT ? <>
          <group position={[0.35, 0.1, -0.1]} rotation={[0, -0.25, 0]}><Tor ap={prog(t, c.h_luz - 0.25, 0.9, ease.linear)} hi={ac(c.h_oitavo) ? AL : undefined} /></group>
          <Boneco pos={[-1.2, 0.1, 0.65]} rot={0.6} escala={0.85} surge={1} gravata={false} acende={0.7} mat="argila" pose={ac(c.h_oitavo) ? "aponta" : "pe"} />
        </> : null}
        {t > iT && t < iE ? <>
          <group position={[0.6, 0.1, -0.2]} rotation={[0, -0.12, 0]} scale={1.18}><Elv k={AL} /></group>
          <Boneco pos={[-0.8, 0.1, 0.45]} rot={0.8} escala={1.25} surge={1} gravata={false} acende={0.7} mat="argila" pose="pe" />
          <Sac p={[-1.4, 0.1, 0.75]} s={1.15 + 0.35 * pula(c.t_compras)} /><Sac p={[-0.25, 0.1, 0.8]} s={1.15 + 0.35 * pula(c.t_compras)} />
        </> : null}
        {t > iE && t < iG ? <>
          <group position={[0, 0.1, -0.1]}><Esd /></group>
          <group position={[-1.4 + 2.4 * sobe, 0.34 + 1.44 * sobe, 0]}><Boneco pos={[0, 0.04 * Math.abs(Math.sin(t * 7)), 0]} rot={1.0} escala={0.62} surge={1} gravata={false} acende={0.8} mat="argila" pose="pe" /><Sac p={[0.26, 0, 0.3]} s={0.75} /></group>
        </> : null}
        {t > iG && t < iU ? <>
          <group position={[-0.1, 0.1, 0]} rotation={[0, -0.25, 0]} scale={1.45 + 0.15 * pula(c.p_gerador)}><Ger t={t} on={ac(c.p_gerador)} /></group>
        </> : null}
        {t > iU && t < iV ? <>
          <group position={[-0.95, 0.1, -0.1]} scale={1.15}><Elv k={ac(c.p_elevador) ? A.hex : PAPEL} ab={prog(t, c.p_elevador - 0.3, 0.6, ease.inOut)} /></group>
          <group position={[0.5, 0.1, -0.1]} scale={1.15}><Elv k={AL} /></group>
          <Cil p={[1.6, 0.1, 0.2]} r={0.05} h={1.4} cor="#C9CDD4" /><mesh position={[1.6, 1.62, 0.2]}><sphereGeometry args={[0.2, 20, 14]} /><Mt cor={ac(c.p_elevador + 1.1) ? A.hex : "#8E9096"} b={ac(c.p_elevador + 1.1) ? 1 : 0.2} /></mesh>
        </> : null}
        {(t > iV && t < iA) || (fila && t < iR) ? <>
          <group position={[-0.95, 0.1, 0]} scale={1.05}><Ger t={t} on={ac(fila ? c.d_palavra : c.v_metade)} /></group>
          <group position={[1.0, 0.1, 0]}>{([[-0.42, 0.2, 0.5], [0.42, 0.2, 0.5], [0, 0.95, 0]] as V3[]).map((p, i) => <group key={i} position={p}><Cb p={[0, 0.2, 0]} a={[0.62, 0.62, 0.5]} cor={!fila && ac(c.v_que - 0.2 + i * 0.12) ? AL : "#6E7480"} b={!fila && ac(c.v_que - 0.2 + i * 0.12) ? 0.8 : 0.1} /><Cb p={[0, 0.28, 0.27]} a={[0.26, 0.08, 0.03]} cor={PAPEL} b={0.8} /><Cb p={[0.09, 0.19, 0.27]} a={[0.08, 0.14, 0.03]} cor={PAPEL} b={0.8} /><Cb p={[0, 0.02, 0.27]} a={[0.09, 0.08, 0.03]} cor={PAPEL} b={0.8} /></group>)}</group>
          <Cb p={[0.05, 0.14, 0.35]} a={[0.9, 0.06, 0.06]} cor={PAPEL} b={0.7} />
        </> : null}
        {t > iA && t < iQ ? <>
          <group position={[0.95, 0.1, -0.35]} rotation={[0, -0.2, 0]}><Tor n={7} /></group>
          <Boneco pos={[-0.35, 0.1, 0.5]} rot={-0.5} escala={1.25} surge={1} acende={0.8} mat="aceso" pose="aponta" />
          <Boneco pos={[-1.4, 0.1, 0.6]} rot={0.7} escala={1.15} surge={1} acende={0.6} mat="grafite" pose="pe" />
        </> : null}
        {(t > iQ && t < iH) || t > iR ? <>
          <group position={[-1.45, 0.1, 0]} scale={0.98}><Elv k={fila || ac(c.a_elevadores) ? A.hex : "#8E9096"} ab={fila ? 1 : prog(t, c.a_elevadores - 0.3, 0.5, ease.inOut)} /></group>
          <group position={[-0.45, 0.1, 0.1]} scale={1.0}><Bmb on={fila || ac(c.a_bomba)} /></group>
          <group position={[0.62, 0.1, 0]} scale={0.98}><Ptl on={fila || ac(c.a_portao)} ab={fila ? 1 : prog(t, c.a_portao - 0.3, 0.7, ease.inOut)} /></group>
          <group position={[1.55, 0.1, 0.1]} scale={0.98}><Gel on={fila || ac(c.a_tomada)} /></group>
          <Cb p={[0, 0.12, 0.75]} a={[3.7, 0.08, 0.08]} cor={fila ? A.hex : PAPEL} b={0.8} />
        </> : null}
        {t > iH && t < iS ? <>
          <group position={[-0.95, 0.1, 0]} scale={1.15}><Tnq n={1 - 0.65 * prog(t, c.a_horas - 0.2, 2.6, ease.linear)} /></group>
          <group position={[0.55, 0.1, 0]} scale={1.05}><Rlg g={0.2 + 1.6 * prog(t, c.a_horas - 0.2, 2.6, ease.linear)} /></group>
          {t > c.a_horas + 1.9 ? <group position={[1.5, 0.1, 0.45]} rotation={[0, -0.2, 0]} scale={Math.max(0.001, 1.1 * pula(c.a_horas + 2.3))}><Flh k={A.hex} /></group> : null}
        </> : null}
        {t > iS && t < iN ? <group position={[0, 0.1, 0]} rotation={[0, 0.12, 0]} scale={1.16}><Cma t={t} on={ac(c.a_saude)} /></group> : null}
        {t > iN && t < iD ? <>
          <group position={[-1.0, 0.1, 0]} rotation={[0, 0.15, 0]}><Tor n={3} ap={1} hi={ac(c.a_terceiro) ? A.hex : undefined} /></group>
          <group position={[0.85, 0.1, 0]} rotation={[0, -0.15, 0]}><Tor n={8} ap={1} hi={ac(c.a_oitavo) ? AL : undefined} /></group>
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={(t > iG && t < iU) || (t > iQ && t < iH) || t > iR ? 0.5 : 0} />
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
    { id: "a1", pos: T, texto: "FALTOU LUZ", tom: "alerta", p: ate(c.h_luz - 0.3, c.h_oitavo - 0.65) },
    { id: "a2", pos: T, texto: "ELE MORA LÁ EM CIMA", tom: "alerta", p: ate(c.h_oitavo - 0.25, c.t_compras - 1.25) },
    { id: "b1", pos: T, texto: "ELEVADOR PARADO", tom: "alerta", p: ate(c.t_compras - 0.4, c.t_escada - 2.0) },
    { id: "b2", pos: T, texto: "36 LANCES DE ESCADA", tom: "alerta", p: ate(c.t_escada - 1.4, c.p_gerador - 1.6) },
    { id: "p1", pos: T, texto: "COM GERADOR", tom: "acento", p: ate(c.p_gerador - 0.4, c.p_elevador - 1.2) },
    { id: "p2", pos: T, texto: "UM ELEVADOR + CORREDOR", tom: "alerta", p: ate(c.p_elevador - 0.4, c.v_metade - 0.95) },
    { id: "v1", pos: T, texto: "METADE DA FRASE", tom: "neutra", p: ate(c.v_metade - 0.4, c.v_que - 0.65) },
    { id: "v2", pos: T, texto: "ELE LIGA O QUÊ?", tom: "alerta", p: ate(c.v_que - 0.25, c.a_elevadores - 1.95) },
    { id: "d1", pos: T, texto: "PERGUNTE ANTES", tom: "acento", p: ate(c.a_elevadores - 1.6, c.a_elevadores - 0.65) },
    { id: "d2", pos: T, texto: "QUANTOS ELEVADORES?", tom: "acento", p: ate(c.a_elevadores - 0.25, c.a_bomba - 0.65) },
    { id: "d3", pos: T, texto: "BOMBA DA ÁGUA?", tom: "acento", p: ate(c.a_bomba - 0.25, c.a_portao - 0.65) },
    { id: "d4", pos: T, texto: "PORTÃO DA GARAGEM?", tom: "acento", p: ate(c.a_portao - 0.25, c.a_tomada - 0.65) },
    { id: "d5", pos: T, texto: "TOMADA NA COZINHA?", tom: "acento", p: ate(c.a_tomada - 0.25, c.a_horas - 1.0) },
    { id: "d6", pos: T, texto: "QUANTAS HORAS?", tom: "acento", p: ate(c.a_horas - 0.4, c.a_horas + 1.8) },
    { id: "d7", pos: T, texto: "ANOTE COM O DIA", tom: "neutra", p: ate(c.a_horas + 2.2, c.a_saude - 2.2) },
    { id: "d8", pos: T, texto: "NÃO PODE DESLIGAR", tom: "alerta", p: ate(c.a_saude - 0.4, c.a_saude + 1.6) },
    { id: "d9", pos: T, texto: "3º ANDAR: MUDA POUCO", tom: "neutra", p: ate(c.a_terceiro - 0.4, c.a_oitavo - 0.75) },
    { id: "d10", pos: T, texto: "18º: MUDA A VIDA", tom: "alerta", p: ate(c.a_oitavo - 0.35, c.d_palavra - 0.95) },
    { id: "e1", pos: T, texto: "GERADOR", tom: "neutra", p: ate(c.d_palavra - 0.45, c.d_resposta - 0.85) },
    { id: "e2", pos: T, texto: "O QUE ELE LIGA", tom: "acento", p: ate(c.d_resposta - 0.4, c.cta_quer - 0.1) },
  ];
};
