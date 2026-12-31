import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0406-12 — "E se a família inteira viesse no domingo?" (grade 06/04/2027 · 12h · E SE…? · Maquete 3D).
 * Prédio e fila de carros → avós e bolo → a única vaga ocupada → anúncio sem a vaga da visita → vagas de visitante → reserva, hora e taxa → regimento → rua com lugares livres → avós na porta → linha do anúncio → mesa cheia.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Domingo, <G>todo mundo</G></> },
  { de: ini(tl, "carros") + 0.1, atm: "explicacao", chip: "ALMOÇO", titulo: <>Cinco <G>carros</G></> },
  { de: ini(tl, "vaga") + 0.1, atm: "tensao", chip: "NO PRÉDIO", titulo: <>Uma <G>vaga só</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "NO ANÚNCIO", titulo: <>E a vaga <G>da visita?</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "DESCUBRA ANTES", titulo: <>Vaga de <G>visitante</G></> },
  { de: c.a_reserva - 1.2, atm: "explicacao", chip: "AS REGRAS", titulo: <>Como se <G>usa?</G></> },
  { de: c.a_regimento - 1.2, atm: "explicacao", chip: "ONDE ESTÁ", titulo: <>Peça a <G>página</G></> },
  { de: c.a_rua - 1.5, atm: "explicacao", chip: "NÃO TEM VAGA?", titulo: <>Conte <G>na rua</G></> },
  { de: c.a_avos - 2.7, atm: "explicacao", chip: "PERGUNTE", titulo: <>Dá para <G>parar?</G></> },
  { de: c.a_anuncio - 1.0, atm: "solucao", chip: "NO ANÚNCIO", titulo: <>Escreva <G>a regra</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO DOMINGO", titulo: <>Mesa <G>cheia</G></> },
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
  { t: c.h_familia, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_domingo, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_carros, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_avos, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_bolo, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_vaga, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_ocupada, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_dono, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_visita, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_visitante, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_quantas, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_reserva, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_hora, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_taxa, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_regimento, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_rua, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_livres, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_avos, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_anuncio, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_dono, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_mesa, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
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
/** Carro em miniatura (base em 0, ~1,0 de comprimento, frente para -x). */
export const Car: React.FC<{ k: string; b?: number; s?: number }> = ({ k, b = 0.4, s = 1 }) => <group scale={s}><Cb p={[0, 0.24, 0]} a={[1.0, 0.24, 0.5]} cor={k} b={b} /><Cb p={[0.06, 0.44, 0]} a={[0.56, 0.22, 0.44]} cor={k} b={b} /><Cb p={[0.06, 0.44, 0]} a={[0.44, 0.14, 0.46]} cor="#2C3444" b={0.12} /><Cb p={[0.06, 0.44, 0]} a={[0.58, 0.14, 0.34]} cor="#2C3444" b={0.12} />{[-0.3, 0.32].map((x) => [-0.24, 0.24].map((z) => <mesh key={`${x}${z}`} position={[x, 0.12, z]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.12, 0.12, 0.08, 20]} /><Mt cor="#2C3444" b={0.08} /></mesh>))}</group>;
/** Prédio (base em 0, ~1,4 × 2,1): `pt` cor da porta. */
export const Pre: React.FC<{ cor: string; b?: number; pt: string }> = ({ cor, b = 0.35, pt }) => <group><Cb p={[0, 1.02, 0]} a={[1.4, 2.04, 0.8]} cor={cor} b={b} /><Cb p={[0, 2.08, 0]} a={[1.5, 0.1, 0.9]} cor="#8E9096" b={0.2} />{[1, 2, 3].map((y) => [0, 1, 2].map((x) => <Cb key={`${x}${y}`} p={[-0.43 + x * 0.43, 0.44 + y * 0.43, 0.41]} a={[0.26, 0.25, 0.04]} cor="#2C3444" b={0.12} />))}<Cb p={[0, 0.33, 0.41]} a={[0.46, 0.66, 0.05]} cor={pt} b={0.9} /></group>;
/** Vaga pintada no chão (centro em 0, ~1,3 × 1,0). */
const Vga: React.FC<{ k: string; b?: number }> = ({ k, b = 0.9 }) => <group>{[-0.62, 0.62].map((x) => <Cb key={x} p={[x, 0.02, 0]} a={[0.08, 0.04, 1.0]} cor={k} b={b} />)}<Cb p={[0, 0.02, -0.5]} a={[1.32, 0.04, 0.08]} cor={k} b={b} /></group>;
/** Bolo (base em 0). */
const Bol: React.FC = () => <group><mesh position={[0, 0.03, 0]}><cylinderGeometry args={[0.36, 0.36, 0.05, 28]} /><Mt cor="#C9CDD4" b={0.4} /></mesh><mesh position={[0, 0.2, 0]}><cylinderGeometry args={[0.28, 0.28, 0.3, 28]} /><Mt cor="#A98A6A" b={0.35} /></mesh><mesh position={[0, 0.37, 0]}><cylinderGeometry args={[0.29, 0.29, 0.07, 28]} /><Mt cor="#F4F4F2" b={0.9} /></mesh><Cb p={[0, 0.5, 0]} a={[0.05, 0.2, 0.05]} cor={A.hex} b={1} /></group>;
/** Mesa posta com gente em volta: `k` acesa. */
const Mes: React.FC<{ k: boolean }> = ({ k }) => <group>{[-0.95, -0.32, 0.32, 0.95].map((x, i) => <Boneco key={x} pos={[x, 0, -0.5]} rot={0} escala={0.72 + 0.05 * (i % 2)} surge={1} acende={k ? 0.95 : 0.3} mat={k ? "aceso" : "argila"} pose="pe" />)}<Cb p={[0, 0.52, 0.1]} a={[2.5, 0.09, 0.8]} cor={PAPEL} b={0.5} />{[-1.1, 1.1].map((x) => <Cb key={x} p={[x, 0.25, 0.1]} a={[0.1, 0.5, 0.6]} cor="#8E9096" b={0.25} />)}{[-0.8, 0.8].map((x) => <mesh key={x} position={[x, 0.58, 0.18]}><cylinderGeometry args={[0.17, 0.17, 0.03, 24]} /><Mt cor="#6E86B0" b={0.5} /></mesh>)}<group position={[0, 0.57, 0.15]}><Bol /></group></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iC = ini(tl, "carros") - 0.05, iG = ini(tl, "vaga") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iU = c.a_reserva - 1.3, iR = c.a_regimento - 1.3, iS = c.a_rua - 1.6, iP = c.a_avos - 2.8, iN = c.a_anuncio - 1.1, iZ = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const mx = (v: number) => Math.max(0.001, v);
  const ac = (k: number) => t > k - 0.3;
  const RT: V3 = [0, -0.24, 0];
  const CORES = [PAPEL, "#6E86B0", "#C9CDD4", "#8E9096", "#6E86B0"];
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iC ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.95, 0, -0.55]}><Pre cor={PAPEL} pt={A.hex} /></group>{CORES.map((k, i) => { const p = prog(t, -0.6 + i * 0.75, 0.9, ease.out); return <group key={i} position={[(i < 3 ? -0.95 + i * 1.12 : 0.55 + (i - 3) * 1.12) + 1.2 * (1 - p), 0, i < 3 ? 0.85 : 0.1]} scale={mx(p)}><Car k={ac(c.h_domingo) && i % 2 === 0 ? A.hex : k} b={0.5} /></group>; })}</group> : null}
        {t > iC && t < iG ? <group position={[0, 0.08, 0]} rotation={RT}>{CORES.map((k, i) => <group key={i} position={[-1.35 + i * 0.68, 0, -0.75 + (i % 2) * 0.12]} rotation={[0, 0.9, 0]} scale={mx(pula(c.t_carros + (i - 2) * 0.12))}><Car k={k} b={0.5} s={0.85} /></group>)}{[-0.75, -0.05].map((x, i) => <Boneco key={x} pos={[x, 0, 0.45]} rot={i ? -0.15 : 0.15} escala={0.9} surge={pula(c.t_avos + i * 0.2)} acende={0.95} mat={i ? "argila" : "aceso"} pose="pe" />)}<group position={[0.85, 0, 0.6]} scale={mx(1.35 * pula(c.t_bolo))}><Bol /></group></group> : null}
        {t > iG && t < iV ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.75, -1.05]} a={[3.4, 1.5, 0.1]} cor="#8E9096" b={0.18} /><group position={[-0.65, 0, 0]} scale={1.25}><Vga k={ac(c.p_ocupada) ? AL : "#F4F4F2"} /><group rotation={[0, Math.PI / 2, 0]} position={[0, 0.02, 0]}><Car k={ac(c.p_ocupada) ? AL : "#6E86B0"} b={0.7} s={0.92} /></group></group><group position={[1.15 + 0.5 * (1 - pula(c.p_vaga)), 0, 0.6]} rotation={[0, 0.35, 0]}><Car k={PAPEL} b={0.6} s={1.1} /></group></group> : null}
        {t > iV && t < iA ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.98, -0.3]} a={[3.0, 1.9, 0.1]} cor="#F4F4F2" b={0.6} />{[-0.72, 0.72].map((x, i) => <group key={x}><Cb p={[x, 0.98, -0.22]} a={[1.26, 1.5, 0.05]} cor={i ? (ac(c.v_visita) ? AL : "#8E9096") : ac(c.v_dono) ? A.hex : "#8E9096"} b={0.8} />{i ? <Cb p={[x, 0.98, -0.18]} a={[1.1, 1.34, 0.05]} cor="#2C3444" b={0.08} /> : <group position={[x, 0.55, 0.02]}><Car k={PAPEL} b={0.6} s={1.0} /></group>}</group>)}{ac(c.v_visita) ? <group position={[1.1, 0, 0.75]} rotation={[0, 0.3, 0]} scale={mx(pula(c.v_visita))}><Car k={AL} b={0.6} s={0.9} /></group> : null}</group> : null}
        {t > iA && t < iU ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.75, -1.05]} a={[3.7, 1.5, 0.1]} cor="#8E9096" b={0.18} />{[-1.2, 0, 1.2].map((x, i) => <group key={x} position={[x, 0, -0.1]} scale={0.94}><Vga k={ac(c.a_visitante) ? A.hex : "#F4F4F2"} />{i < 2 && ac(c.a_quantas + i * 0.5) ? <group rotation={[0, Math.PI / 2, 0]} scale={mx(pula(c.a_quantas + 0.3 + i * 0.5))}><Car k={i ? "#6E86B0" : PAPEL} b={0.6} s={0.86} /></group> : null}</group>)}</group> : null}
        {t > iU && t < iR ? <group position={[0, 0.08, 0]} rotation={RT}>{[-1.2, 0, 1.2].map((x) => <mesh key={x} position={[x, 0.18, 0]}><cylinderGeometry args={[0.5, 0.55, 0.36, 30]} /><Mt cor="#8E9096" b={0.2} /></mesh>)}<group position={[-1.2, 0.36, 0]} scale={mx(pula(c.a_reserva))}><mesh position={[0, 0.44, 0]}><coneGeometry args={[0.26, 0.86, 26]} /><Mt cor={AL} b={0.8} /></mesh><mesh position={[0, 0.42, 0]}><cylinderGeometry args={[0.13, 0.18, 0.16, 26]} /><Mt cor="#F4F4F2" b={0.9} /></mesh><Cb p={[0, 0.03, 0]} a={[0.62, 0.06, 0.62]} cor={AL} b={0.6} /></group><group position={[0, 0.9, 0]} scale={mx(pula(c.a_hora))}><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.5, 0.5, 0.14, 36]} /><Mt cor="#6E86B0" b={0.4} /></mesh><mesh position={[0, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.42, 0.42, 0.08, 36]} /><Mt cor="#F4F4F2" b={0.9} /></mesh><Cb p={[0, 0.13, 0.12]} a={[0.05, 0.28, 0.04]} cor="#2C3444" b={0.05} /><Cb p={[0.1, 0, 0.12]} a={[0.22, 0.05, 0.04]} cor="#2C3444" b={0.05} /></group><group position={[1.2, 0.86, 0]} scale={mx(pula(c.a_taxa))}><mesh rotation={[Math.PI / 2, 0, 0.2]}><cylinderGeometry args={[0.44, 0.44, 0.13, 36]} /><Mt cor={A.hex} b={0.8} /></mesh><mesh position={[0, 0, 0.03]} rotation={[Math.PI / 2, 0, 0.2]}><cylinderGeometry args={[0.3, 0.3, 0.12, 36]} /><Mt cor="#F4F4F2" b={0.7} /></mesh></group></group> : null}
        {t > iR && t < iS ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0.45, 0.98, -0.1]} a={[1.5, 1.9, 0.1]} cor="#F4F4F2" b={0.7} />{[0, 1, 2, 3, 4].map((i) => <Cb key={i} p={[0.45, 1.62 - i * 0.3, -0.03]} a={[1.16, i === 2 ? 0.22 : 0.09, 0.04]} cor={i === 2 && ac(c.a_regimento) ? A.hex : "#8E9096"} b={i === 2 && ac(c.a_regimento) ? 1 : 0.3} />)}<Boneco pos={[-0.95, 0, 0.4]} rot={0.5} escala={1.05} surge={1} gravata acende={0.9} mat="aceso" pose="aponta" /></group> : null}
        {t > iS && t < iP ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.03, -0.75]} a={[4.0, 0.08, 0.7]} cor="#8E9096" b={0.3} />{[-1.55, -0.45, 0.7, 1.75].map((x, i) => <Cb key={x} p={[x, 0.5 + 0.12 * (i % 2), -1.0]} a={[0.9, 1.0 + 0.24 * (i % 2), 0.4]} cor={i % 2 ? PAPEL : "#C9CDD4"} b={0.35} />)}{[-1.55, -0.52, 0.52, 1.55].map((x, i) => i % 2 ? <group key={x} position={[x, 0.02, 0.15]} scale={mx(ac(c.a_livres) ? pula(c.a_livres + i * 0.08) : 0.001)}><Cb p={[0, 0.02, 0]} a={[0.98, 0.05, 0.6]} cor={A.hex} b={1} /></group> : <group key={x} position={[x, 0, 0.15]}><Car k={i ? "#6E86B0" : PAPEL} b={0.5} s={0.95} /></group>)}<Boneco pos={[-0.1, 0, 0.95]} rot={Math.PI * 0.05} escala={0.66} surge={pula(c.a_rua)} gravata acende={0.95} mat="aceso" pose="aponta" /></group> : null}
        {t > iP && t < iN ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.7, 0, -0.55]} scale={1.05}><Pre cor={PAPEL} pt={A.hex} /></group><group position={[0.95 + 1.4 * (1 - prog(t, iP + 0.1, 1.2, ease.out)), 0, 0.55]}><Car k="#6E86B0" b={0.6} s={1.35} /></group>{[-0.85, -0.3].map((x, i) => <Boneco key={x} pos={[x, 0, 0.6]} rot={i ? -0.2 : 0.2} escala={0.8} surge={pula(c.a_avos + i * 0.18)} acende={0.95} mat={i ? "argila" : "aceso"} pose="pe" />)}</group> : null}
        {t > iN && t < iZ ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.98, -0.1]} a={[2.6, 1.92, 0.1]} cor="#F4F4F2" b={0.7} /><Cb p={[0, 1.66, -0.03]} a={[2.2, 0.34, 0.04]} cor="#6E86B0" b={0.4} />{[-0.75, 0, 0.75].map((x, i) => <group key={x} position={[x, 0.72, 0.02]} scale={mx(pula(c.a_anuncio + 0.4 + i * 0.3))}><Cb p={[0, 0.24, 0]} a={[0.62, 0.62, 0.05]} cor={A.hex} b={0.9} /><group position={[0, 0.02, 0.1]}><Car k={PAPEL} b={0.6} s={0.5} /></group></group>)}<Cb p={[-0.3, 0.3, -0.03]} a={[1.6, 0.1, 0.04]} cor="#8E9096" b={0.3} /></group> : null}
        {t > iZ ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-1.3, 0, 0.55]} scale={0.8}><Vga k={ac(c.d_dono) ? "#F4F4F2" : "#8E9096"} /><group rotation={[0, Math.PI / 2, 0]}><Car k="#6E86B0" b={0.6} s={0.9} /></group></group><group position={[0.35, 0, -0.1]} scale={mx(1.08 * pula(c.d_mesa - 1.0))}><Mes k={ac(c.d_mesa)} /></group></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iN ? 0.5 : 0} />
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
    { id: "h1", pos: T, texto: "1º DOMINGO", tom: "acento", p: ate(c.h_domingo - 0.2, c.t_carros - 0.4) },
    { id: "t1", pos: T, texto: "TODO MUNDO VEIO", tom: "acento", p: ate(c.t_bolo - 0.1, c.p_vaga - 0.9) },
    { id: "p1", pos: T, texto: "JÁ OCUPADA", tom: "alerta", p: ate(c.p_ocupada - 0.1, c.v_dono - 1.9) },
    { id: "v0", pos: T, texto: "DO DONO: SIM", tom: "acento", p: ate(c.v_dono - 0.2, c.v_visita - 0.4) },
    { id: "v1", pos: T, texto: "DA VISITA: NADA", tom: "alerta", p: ate(c.v_visita - 0.1, c.a_visitante - 1.9) },
    { id: "d1", pos: T, texto: "QUANTAS?", tom: "acento", p: ate(c.a_quantas - 0.1, c.a_reserva - 1.4) },
    { id: "d2", pos: T, texto: "RESERVA", tom: "alerta", p: ate(c.a_reserva - 0.1, c.a_hora - 0.4) },
    { id: "d3", pos: T, texto: "HORA DE SAIR", tom: "acento", p: ate(c.a_hora - 0.1, c.a_taxa - 0.4) },
    { id: "d4", pos: T, texto: "TAXA", tom: "acento", p: ate(c.a_taxa - 0.1, c.a_regimento - 1.4) },
    { id: "d5", pos: T, texto: "REGIMENTO", tom: "acento", p: ate(c.a_regimento - 0.1, c.a_rua - 1.8) },
    { id: "d6", pos: T, texto: "2 LUGARES LIVRES", tom: "acento", p: ate(c.a_livres - 0.1, c.a_avos - 3.0) },
    { id: "d7", pos: T, texto: "OS AVÓS NA PORTA", tom: "acento", p: ate(c.a_avos - 0.2, c.a_anuncio - 1.3) },
    { id: "d8", pos: T, texto: "3 VAGAS DE VISITA", tom: "acento", p: ate(c.a_anuncio + 0.5, c.d_dono - 0.9) },
    { id: "z1", pos: T, texto: "COUBE TODO MUNDO", tom: "acento", p: ate(c.d_mesa - 0.2, c.cta_quer + 0.1) },
  ];
};
