import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0410-12 — "E se o próximo carro dele fosse maior?" (grade 10/04/2027 · 12h · E SE…? · Maquete 3D).
 * Picape na vaga → carro pequeno coube → sobra para fora e porta no pilar → carro muda, vaga fica → trena → cinco metros → porta aberta → cano e portão → rampa → vai trocar? → três números → próximo carro.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>E se ele <G>crescer?</G></> },
  { de: ini(tl, "coube") + 0.1, atm: "explicacao", chip: "HOJE", titulo: <>Coube <G>de primeira</G></> },
  { de: ini(tl, "sobra") + 0.1, atm: "tensao", chip: "DOIS ANOS DEPOIS", titulo: <>Ficou <G>para fora</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "O TEMPO PASSA", titulo: <>A vaga <G>não muda</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "NA GARAGEM", titulo: <>Meça <G>a vaga</G></> },
  { de: c.a_cinco - 1.5, atm: "tensao", chip: "PICAPE GRANDE", titulo: <>Passa de <G>5 metros</G></> },
  { de: c.a_porta - 1.0, atm: "explicacao", chip: "TESTE", titulo: <>Abra <G>a porta</G></> },
  { de: c.a_cima - 0.9, atm: "explicacao", chip: "TESTE", titulo: <>Olhe <G>para cima</G></> },
  { de: c.a_rampa - 0.8, atm: "explicacao", chip: "TESTE", titulo: <>Desça <G>a rampa</G></> },
  { de: c.a_trocar - 1.5, atm: "dilema", chip: "PERGUNTE", titulo: <>Vai trocar <G>de carro?</G></> },
  { de: c.a_numeros - 1.8, atm: "solucao", chip: "NO ANÚNCIO", titulo: <>Três <G>números</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A DIFERENÇA", titulo: <>E o <G>próximo?</G></> },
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
  { t: c.h_proximo, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_maior, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_pequeno, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_primeira, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_picape, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_pilar, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_muda, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_fica, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_trena, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_largura, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cinco, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_porta, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cima, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_portao, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_rampa, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_trocar, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_numeros, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_coube, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_proximo, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Carro de lado (nariz em −x, base em 0): `g` 0–1 vai de carro pequeno a picape; `pt` porta aberta 0–1. */
export const Crr: React.FC<{ g: number; k: string; pt?: number }> = ({ g, k, pt = 0 }) => { const l = 1.5 + 0.86 * g, w = 0.78 + 0.14 * g, y = 0.36 + 0.08 * g, cb = 0.86 + 0.06 * g, cx = g > 0.5 ? -0.24 : 0.04; return <group><Cb p={[0, y, 0]} a={[l, 0.34 + 0.08 * g, w]} cor={k} b={0.6} /><Cb p={[cx, y + 0.35, 0]} a={[cb, 0.34 + 0.04 * g, w - 0.1]} cor={k} b={0.6} /><Cb p={[cx, y + 0.35, 0]} a={[cb - 0.14, 0.24, w - 0.08]} cor="#2C3444" b={0.4} />{g > 0.5 ? <Cb p={[0.72, y + 0.215, 0]} a={[0.78, 0.02, w - 0.16]} cor="#2C3444" b={0.3} /> : null}{[-1, 1].map((q) => [-1, 1].map((r) => <mesh key={`${q}${r}`} position={[q * l * 0.32, 0.19 + 0.03 * g, r * (w / 2 - 0.02)]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.18 + 0.04 * g, 0.18 + 0.04 * g, 0.14, 24]} /><Mt cor="#2C3444" b={0.3} /></mesh>))}<Cb p={[-l / 2 - 0.005, y + 0.03, w / 2 - 0.16]} a={[0.04, 0.1, 0.16]} cor="#F4F4F2" b={1.2} />{pt > 0.02 ? <group position={[cx - 0.26, y + 0.12, w / 2]} rotation={[0, -1.2 * pt, 0]}><Cb p={[0.26, 0, 0.02]} a={[0.52, 0.5, 0.05]} cor={k} b={0.7} /></group> : null}</group>; };
/** Vaga pintada no chão (de x −1,3 até −1,3 + `l`), com parede no fundo. */
export const Vag: React.FC<{ l?: number; k: string; w?: number }> = ({ l = 1.9, k, w = 1.3 }) => <group><Cb p={[-1.42, 0.5, 0]} a={[0.12, 1.0, w + 0.5]} cor={PAPEL} b={0.3} />{[-w / 2, w / 2].map((z) => <Cb key={z} p={[-1.3 + l / 2, 0.02, z]} a={[l, 0.03, 0.07]} cor={k} b={1} />)}<Cb p={[-1.3 + l, 0.02, 0]} a={[0.07, 0.03, w + 0.07]} cor={k} b={1} /></group>;
/** Pilar de concreto. */
const Pil: React.FC<{ x: number; z: number; k?: string; h?: number }> = ({ x, z, k = "#C9CDD4", h = 1.5 }) => <group><Cb p={[x, h / 2, z]} a={[0.24, h, 0.24]} cor={k} b={k === AL ? 0.8 : 0.35} /><Cb p={[x, 0.32, z]} a={[0.26, 0.14, 0.26]} cor="#2C3444" b={0.3} /></group>;
/** Trena esticada (do ponto a ao b no eixo x ou z): `p` 0–1. */
const Trn: React.FC<{ x: number; z: number; l: number; p: number; eixo: "x" | "z" | "y"; k: string }> = ({ x, z, l, p, eixo, k }) => { const q = Math.max(0.02, l * p); return <group><Cb p={eixo === "x" ? [x + q / 2, 0.1, z] : eixo === "z" ? [x, 0.1, z + q / 2] : [x, q / 2, z]} a={eixo === "x" ? [q, 0.05, 0.12] : eixo === "z" ? [0.12, 0.05, q] : [0.12, q, 0.05]} cor={k} b={1} /><mesh position={eixo === "y" ? [x, 0.1, z] : [x, 0.14, z]}><sphereGeometry args={[0.14, 20, 16]} /><Mt cor="#F4F4F2" b={0.7} /></mesh></group>; };

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iH = ini(tl, "coube") - 0.05, iS = ini(tl, "sobra") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iC = c.a_cinco - 1.6, iP = c.a_porta - 1.1, iU = c.a_cima - 1.0, iR = c.a_rampa - 0.9, iQ = c.a_trocar - 1.6, iN = c.a_numeros - 1.9, iD = ini(tl, "desfecho") - 0.05;
  const ac = (k: number) => t > k - 0.3;
  const RT: V3 = [0, -0.24, 0];
  const cr = prog(t, c.h_maior - 0.4, 0.5, ease.inOut);
  const troca = t < c.v_muda - 0.2 ? 0 : t < c.v_muda + 0.6 ? 0.45 : 1;
  const ds = prog(t, c.a_rampa - 0.6, 1.6, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iH ? <group position={[0, 0.08, 0]} rotation={RT}><Vag k={ac(c.h_maior) ? AL : "#F4F4F2"} /><group position={[-0.5 + 0.42 * cr, 0, 0]}><Crr g={cr} k={cr > 0.5 ? AL : "#6E86B0"} /></group><Boneco pos={[1.65, 0, 0.55]} rot={-0.7} escala={0.95} surge={prog(t, c.h_proximo - 0.4, 0.4, ease.out)} acende={0.6} mat="argila" pose="bracos" /></group> : null}
        {t > iH && t < iS ? <group position={[0, 0.08, 0]} rotation={RT}><Vag k={ac(c.t_primeira) ? A.hex : "#F4F4F2"} /><group position={[-0.5 + 1.5 * (1 - prog(t, iH + 0.1, Math.max(0.6, c.t_primeira - iH - 0.3), ease.inOut)), 0, 0]}><Crr g={0} k="#6E86B0" /></group>{t > c.t_primeira - 0.2 ? <Boneco pos={[1.2, 0, 0.7]} rot={-0.6} escala={0.95} surge={prog(t, c.t_primeira - 0.2, 0.4, ease.out)} acende={0.6} mat="argila" pose="bracos" /> : null}</group> : null}
        {t > iS && t < iV ? <group position={[0, 0.08, 0]} rotation={RT}><Vag k={ac(c.p_picape + 1.2) ? AL : "#F4F4F2"} />{ac(c.p_picape + 1.2) ? <Cb p={[0.88, 0.02, 0]} a={[0.52, 0.03, 1.2]} cor={AL} b={1} /> : null}<group position={[-0.08, 0, 0]}><Crr g={1} k="#6E86B0" pt={0.62 * prog(t, c.p_pilar - 0.7, 0.4, ease.out)} /></group><Pil x={-0.02} z={0.95} k={ac(c.p_pilar) ? AL : "#C9CDD4"} h={1.35} /><Boneco pos={[1.65, 0, 0.75]} rot={-0.7} escala={0.95} surge={1} acende={0.6} mat="argila" pose={ac(c.p_pilar) ? "bracos" : "pe"} /></group> : null}
        {t > iV && t < iA ? <group position={[0, 0.08, 0]} rotation={RT}><Vag k={ac(c.v_fica) ? A.hex : "#F4F4F2"} />{ac(c.v_fica) ? null : <group position={[-0.5 + 0.42 * troca, 0, 0]}><Crr g={troca} k={troca === 0 ? "#6E86B0" : troca < 1 ? "#C9CDD4" : AL} /></group>}<Boneco pos={[1.5, 0, 0.6]} rot={-0.6} escala={0.98} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /></group> : null}
        {t > iA && t < iC ? <group position={[0, 0.08, 0]} rotation={RT}><Vag k="#F4F4F2" />{[[-0.9, -0.95], [-0.9, 0.95], [0.72, -0.95], [0.72, 0.95]].map(([x, z]) => <Pil key={`${x}${z}`} x={x} z={z} h={z > 0 ? 0.6 : 1.4} />)}<Trn x={-1.3} z={0.3} l={1.9} p={prog(t, c.a_trena + 0.4, 0.9, ease.out)} eixo="x" k={A.hex} />{ac(c.a_largura) ? <Trn x={0.36} z={-0.82} l={1.64} p={prog(t, c.a_largura - 0.2, 0.6, ease.out)} eixo="z" k={A.hex} /> : null}<Boneco pos={[1.5, 0, 0.55]} rot={-0.8} escala={0.98} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /></group> : null}
        {t > iC && t < iP ? <group position={[0, 0.08, 0]} rotation={RT}><Vag k="#F4F4F2" /><group position={[-0.08, 0, 0]}><Crr g={1} k={ac(c.a_cinco) ? AL : "#6E86B0"} /></group><group position={[0, 0, 0.86]}><Trn x={-1.26} z={0} l={2.36} p={prog(t, c.a_cinco - 0.6, 0.6, ease.out)} eixo="x" k={AL} /></group><group position={[0, 0, 1.12]}><Trn x={-1.26} z={0} l={1.86} p={prog(t, c.a_cinco + 0.5, 0.5, ease.out)} eixo="x" k={PAPEL} /></group></group> : null}
        {t > iP && t < iU ? <group position={[0, 0.08, 0]} rotation={RT}><Vag k={A.hex} w={1.3} /><group position={[-0.5, 0, -0.1]}><Crr g={0} k="#6E86B0" pt={prog(t, c.a_porta - 0.3, 0.6, ease.out)} /></group><Pil x={-0.9} z={-0.95} h={1.4} /><Pil x={0.72} z={-0.95} h={1.4} />{t > c.a_porta + 1.2 ? <Boneco pos={[0.1, 0, 0.85]} rot={0.1} escala={0.88} surge={prog(t, c.a_porta + 1.2, 0.4, ease.out)} acende={0.6} mat="argila" pose="bracos" /> : null}<Boneco pos={[1.5, 0, 0.5]} rot={-0.8} escala={0.98} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /></group> : null}
        {t > iU && t < iR ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.75, 0, 0]}><Crr g={0.0} k="#6E86B0" /></group><Cb p={[-0.75, 1.72, 0]} a={[2.3, 0.14, 0.14]} cor={ac(c.a_cima) ? AL : "#C9CDD4"} b={0.8} />{[-1.6, 0.1].map((x) => <Cb key={x} p={[x, 1.9, 0]} a={[0.05, 0.3, 0.05]} cor="#8E9096" b={0.4} />)}{[0.72, 1.9].map((x) => <Cb key={x} p={[x, 0.8, 0]} a={[0.14, 1.6, 0.2]} cor="#C9CDD4" b={0.35} />)}<Cb p={[1.31, 1.58, 0]} a={[1.32, 0.3, 0.2]} cor={ac(c.a_portao) ? A.hex : "#C9CDD4"} b={0.6} />{ac(c.a_portao) ? <group position={[1.31, 0, 0.1]}><Trn x={0} z={0} l={1.4} p={prog(t, c.a_portao - 0.2, 0.5, ease.out)} eixo="y" k={A.hex} /></group> : null}</group> : null}
        {t > iR && t < iQ ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[-1.35, 0.72, 0]} a={[1.2, 0.12, 1.3]} cor="#C9CDD4" b={0.3} /><Cb p={[-1.35, 0.33, 0]} a={[1.2, 0.66, 1.1]} cor="#59606E" b={0.2} /><group position={[0.02, 0.38, 0]} rotation={[0, 0, -0.42]}><Cb p={[0, 0, 0]} a={[1.78, 0.12, 1.3]} cor="#C9CDD4" b={0.3} /></group><group position={[-1.25 + 1.35 * ds, 0.78 - 0.38 * ds, 0]} rotation={[0, Math.PI, 0.42 * prog(t, c.a_rampa - 0.1, 0.6, ease.inOut)]}><Crr g={0} k="#6E86B0" /></group>{ac(c.a_rampa + 1.2) ? <mesh position={[-0.62, 0.86, 0.62]}><sphereGeometry args={[0.17 + 0.03 * Math.sin(t * 9), 20, 16]} /><Mt cor={AL} b={1.2} /></mesh> : null}<Boneco pos={[1.6, 0, 0.75]} rot={-0.8} escala={0.95} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /></group> : null}
        {t > iQ && t < iN ? <group position={[0, 0.08, 0]} rotation={RT}><Boneco pos={[-1.5, 0, 0.5]} rot={0.7} escala={1.12} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /><Boneco pos={[1.55, 0, 0.5]} rot={-0.7} escala={1.12} surge={1} acende={0.6} mat="argila" pose="pe" /><group position={[-0.05, 0, -0.55]} scale={0.86}><Crr g={ac(c.a_trocar) ? 1 : 0} k={ac(c.a_trocar) ? A.hex : "#6E86B0"} /></group></group> : null}
        {t > iN && t < iD ? <group position={[0, 0.08, 0]} rotation={RT}><Vag k="#F4F4F2" l={2.5} />{([["x", c.a_numeros], ["z", c.a_numeros + 0.8], ["y", c.a_numeros + 1.6]] as ["x" | "z" | "y", number][]).map(([e, k]) => <Trn key={e} x={e === "x" ? -1.3 : e === "z" ? 0.7 : -1.2} z={e === "x" ? 0.35 : e === "z" ? -0.62 : -0.5} l={e === "x" ? 2.5 : e === "z" ? 1.24 : 1.5} p={prog(t, k - 0.2, 0.5, ease.out)} eixo={e} k={A.hex} />)}<Boneco pos={[1.7, 0, 0.6]} rot={-0.8} escala={0.95} surge={1} gravata acende={0.95} mat="aceso" pose="bracos" /></group> : null}
        {t > iD ? <group position={[0, 0.08, 0]} rotation={RT}><Vag k={ac(c.d_proximo) ? A.hex : "#F4F4F2"} l={1.9 + 0.7 * prog(t, c.d_proximo - 0.5, 0.5, ease.inOut)} /><group position={[-0.5 + 0.44 * prog(t, c.d_proximo - 0.5, 0.5, ease.inOut), 0, 0]}><Crr g={prog(t, c.d_proximo - 0.5, 0.5, ease.inOut)} k={ac(c.d_proximo) ? A.hex : "#6E86B0"} /></group><Boneco pos={[1.72, 0, 0.6]} rot={-0.7} escala={0.95} surge={1} acende={0.6} mat="argila" pose="bracos" /></group> : null}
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
    { id: "h1", pos: T, texto: "NÃO COUBE", tom: "alerta", p: ate(c.h_maior - 0.1, c.t_pequeno - 1.4) },
    { id: "t1", pos: T, texto: "VAGA ÓTIMA", tom: "acento", p: ate(c.t_primeira + 0.6, c.p_picape - 2.4) },
    { id: "p1", pos: T, texto: "MEIO METRO PARA FORA", tom: "alerta", p: ate(c.p_picape + 1.0, c.p_pilar - 0.7) },
    { id: "p2", pos: T, texto: "BATE NO PILAR", tom: "alerta", p: ate(c.p_pilar - 0.4, c.v_muda - 0.7) },
    { id: "v1", pos: T, texto: "A MESMA VAGA", tom: "acento", p: ate(c.v_fica - 0.2, c.a_trena - 0.8) },
    { id: "a0", pos: T, texto: "COMPRIMENTO", tom: "acento", p: ate(c.a_trena + 0.6, c.a_largura - 0.5) },
    { id: "a1", pos: T, texto: "DE PILAR A PILAR", tom: "acento", p: ate(c.a_largura - 0.1, c.a_cinco - 1.8) },
    { id: "a2", pos: T, texto: "MAIOR QUE A VAGA", tom: "alerta", p: ate(c.a_cinco + 0.3, c.a_porta - 1.3) },
    { id: "a3", pos: T, texto: "DÁ PARA SAIR?", tom: "acento", p: ate(c.a_porta + 0.4, c.a_cima - 1.2) },
    { id: "a4", pos: T, texto: "TEM CANO?", tom: "alerta", p: ate(c.a_cima - 0.1, c.a_portao - 0.5) },
    { id: "a5", pos: T, texto: "ALTURA DO PORTÃO", tom: "acento", p: ate(c.a_portao - 0.2, c.a_rampa - 1.1) },
    { id: "a6", pos: T, texto: "RASPA EMBAIXO?", tom: "alerta", p: ate(c.a_rampa + 0.9, c.a_trocar - 1.8) },
    { id: "a7", pos: T, texto: "USE A MEDIDA DO NOVO", tom: "acento", p: ate(c.a_trocar + 0.6, c.a_numeros - 2.1) },
    { id: "a8", pos: T, texto: "COMPRIMENTO, LARGURA, ALTURA", tom: "acento", p: ate(c.a_numeros + 0.4, c.d_coube - 1.2) },
    { id: "z1", pos: T, texto: "HOJE COUBE", tom: "acento", p: ate(c.d_coube - 0.3, c.d_proximo - 0.7) },
    { id: "z2", pos: T, texto: "E O PRÓXIMO?", tom: "acento", p: ate(c.d_proximo - 0.3, c.cta_quer + 0.1) },
  ];
};
