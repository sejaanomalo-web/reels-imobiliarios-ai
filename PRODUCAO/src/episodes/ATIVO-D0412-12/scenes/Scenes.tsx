import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Casa, Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0412-12 — "E se quisessem comprar o prédio inteiro?" (grade 12/04/2027 · 12h · E SE…? · Maquete 3D).
 * Prédio e guindaste → carta → moradores divididos → cada um pelo seu → oitavo apartamento → quatro perguntas → todos, dinheiro, prazo, bairro → advogado → síndico → uma janela de cada vez.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Querem o <G>prédio todo</G></> },
  { de: ini(tl, "carta") + 0.1, atm: "explicacao", chip: "A CARTA", titulo: <>Oferta <G>para todos</G></> },
  { de: ini(tl, "lados") + 0.1, atm: "dilema", chip: "OS LADOS", titulo: <>Uns sim, <G>outros não</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "solucao", chip: "QUEM DECIDE", titulo: <>Cada um <G>pelo seu</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "tensao", chip: "CURITIBA", titulo: <>Sete saíram, <G>uma ficou</G></> },
  { de: c.a_quatro - 2.9, atm: "explicacao", chip: "ANTES DO SIM", titulo: <>Quatro <G>perguntas</G></> },
  { de: c.a_todos - 1.2, atm: "explicacao", chip: "PERGUNTA 1", titulo: <>Só se todos <G>quiserem?</G></> },
  { de: c.a_dinheiro - 0.7, atm: "explicacao", chip: "PERGUNTA 2", titulo: <>Quando <G>pagam?</G></> },
  { de: c.a_morar - 1.1, atm: "explicacao", chip: "PERGUNTA 3", titulo: <>Morar <G>até quando?</G></> },
  { de: c.a_bairro - 2.7, atm: "explicacao", chip: "PERGUNTA 4", titulo: <>O que dá <G>para comprar?</G></> },
  { de: c.a_assinar - 0.3, atm: "tensao", chip: "CALMA", titulo: <>Nada <G>no susto</G></> },
  { de: c.a_sindico - 4.1, atm: "dilema", chip: "VAI COMPRAR?", titulo: <>Pergunte <G>ao síndico</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A LIÇÃO", titulo: <>Um de <G>cada vez</G></> },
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
  { t: c.h_construtora, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_inteiro, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_carta, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_todos, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_contas, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_ouvir, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_dono, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_vizinho, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_curitiba, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_oitavo, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_abandonado, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_quatro, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_todos, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_dinheiro, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_morar, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_bairro, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_assinar, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sindico, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_inteiro, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_cada, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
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
const OFF = "#59606E";
/** Prédio de oito apartamentos (base em 0, ~1,8 × 2): `cor` de cada um (0 = térreo à esquerda), `sep` 0–1 apartamentos soltos. */
export const Oit: React.FC<{ cor: string[]; sep?: number; telhado?: boolean }> = ({ cor, sep = 0, telhado = true }) => <group>{cor.map((k, i) => { const cx = i % 2 ? 1 : -1, y = Math.floor(i / 2); return <group key={i} position={[cx * (0.43 + 0.2 * sep), 0.23 + y * (0.45 + 0.09 * sep), 0]}><Cb p={[0, 0, 0]} a={[0.82, 0.41, 0.95]} cor={k} b={k === OFF ? 0.12 : k === PAPEL ? 0.45 : 0.85} />{[-0.18, 0.18].map((x) => <Cb key={x} p={[x, 0.02, 0.485]} a={[0.2, 0.2, 0.03]} cor={k === OFF ? "#2C3444" : "#F4F4F2"} b={k === OFF ? 0.05 : 0.8} />)}</group>; })}{telhado ? <Cb p={[0, 0.23 + 4 * (0.45 + 0.09 * sep) - 0.16, 0]} a={[1.8 + 0.4 * sep, 0.07, 1.05]} cor="#8E9096" b={0.2} /> : null}</group>;
/** Guindaste de torre (base em 0): `g` giro, `k` cor do gancho. */
export const Gdt: React.FC<{ g: number; k?: string }> = ({ g, k = AL }) => <group><Cb p={[0, 1.15, 0]} a={[0.13, 2.3, 0.13]} cor="#C9CDD4" b={0.4} />{[0.3, 0.75, 1.2, 1.65].map((y) => <Cb key={y} p={[0, y, 0.07]} a={[0.2, 0.04, 0.02]} cor="#8E9096" b={0.3} r={[0, 0, 0.7]} />)}<group position={[0, 2.3, 0]} rotation={[0, g, 0]}><Cb p={[-0.55, 0, 0]} a={[1.8, 0.09, 0.1]} cor="#C9CDD4" b={0.5} /><Cb p={[0.36, -0.08, 0]} a={[0.26, 0.24, 0.2]} cor="#59606E" b={0.2} /><Cb p={[-1.2, -0.28, 0]} a={[0.025, 0.5, 0.025]} cor="#F4F4F2" b={0.4} /><Cb p={[-1.2, -0.56, 0]} a={[0.2, 0.14, 0.2]} cor={k} b={0.9} /></group></group>;
/** Carta aberta em pé (base em 0): `k` cor do selo. */
const Crt: React.FC<{ k: string }> = ({ k }) => <group position={[0, 0.7, 0]} rotation={[-0.1, 0.2, 0]}><Cb p={[0, 0, 0]} a={[1.5, 1.0, 0.08]} cor={PAPEL} b={0.6} />{[-1, 1].map((q) => <Cb key={q} p={[q * 0.36, 0.17, 0.05]} a={[0.86, 0.05, 0.03]} cor="#8E9096" b={0.3} r={[0, 0, q * 0.55]} />)}<mesh position={[0, -0.02, 0.08]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.17, 0.17, 0.06, 32]} /><Mt cor={k} b={1} /></mesh></group>;
/** Pilha de moedas: `n` quantas. */
const Pmo: React.FC<{ x: number; z: number; n: number; k?: string }> = ({ x, z, n, k = "#C9CDD4" }) => <group position={[x, 0, z]}>{Array.from({ length: Math.max(0, Math.floor(n)) }, (_, i) => <mesh key={i} position={[0, 0.06 + i * 0.12, 0]}><cylinderGeometry args={[0.3, 0.3, 0.1, 34]} /><Mt cor={k} b={0.6} /></mesh>)}</group>;
/** Calendário em pé (base em 0): `d` dias passados de 12. */
const Cal: React.FC<{ d: number; k: string }> = ({ d, k }) => <group position={[0, 0.85, 0]} rotation={[-0.08, 0.2, 0]}><Cb p={[0, 0, 0]} a={[1.7, 1.5, 0.1]} cor={PAPEL} b={0.5} /><Cb p={[0, 0.63, 0.03]} a={[1.7, 0.26, 0.1]} cor={k} b={0.9} />{Array.from({ length: 12 }, (_, i) => <Cb key={i} p={[-0.6 + (i % 4) * 0.4, 0.28 - Math.floor(i / 4) * 0.36, 0.07]} a={[0.28, 0.25, 0.04]} cor={i < d ? "#59606E" : i === 11 ? k : "#C9CDD4"} b={i < d ? 0.1 : 0.6} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iC = ini(tl, "carta") - 0.05, iL = ini(tl, "lados") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iQ = c.a_quatro - 3.0, iT = c.a_todos - 1.3, iM = c.a_dinheiro - 0.8, iR = c.a_morar - 1.2, iB = c.a_bairro - 2.8, iS = c.a_assinar - 0.35, iZ = c.a_sindico - 4.2, iD = ini(tl, "desfecho") - 0.05;
  const ac = (k: number) => t > k - 0.3;
  const RT: V3 = [0, -0.24, 0];
  const todos = (k: string) => Array.from({ length: 8 }, () => k);
  const enc = (k0: number, d: number, k: string, z: string) => Array.from({ length: 8 }, (_, i) => (t > k0 + i * d ? k : z));
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iC ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.55, 0, 0]} scale={0.92}><Oit cor={enc(c.h_inteiro - 0.8, 0.09, AL, PAPEL)} /></group><group position={[1.35, 0, -0.35]} scale={0.98}><Gdt g={-0.5 + 0.45 * Math.sin(t * 0.9)} /></group></group> : null}
        {t > iC && t < iL ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-1.0, 0, 0.25]} scale={1.05}><Crt k={ac(c.t_carta) ? A.hex : "#C9CDD4"} /></group><group position={[1.0, 0, -0.3]} scale={0.84}><Oit cor={enc(c.t_todos - 0.9, 0.1, A.hex, PAPEL)} /></group></group> : null}
        {t > iL && t < iV ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.1, 0, -0.2]}><Oit cor={[0, 1, 2, 3, 4, 5, 6, 7].map((i) => ([0, 3, 4, 6].includes(i) ? (ac(c.p_contas) ? A.hex : PAPEL) : ac(c.p_ouvir) ? AL : PAPEL))} /></group><Boneco pos={[-1.55, 0, 0.6]} rot={0.6} escala={0.92} surge={1} acende={0.95} mat="aceso" pose="bracos" /><Boneco pos={[1.45, 0, 0.6]} rot={-0.6} escala={0.92} surge={1} acende={0.5} mat="grafite" pose="pe" /></group> : null}
        {t > iV && t < iA ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.25, 0, -0.1]} scale={0.94}><Oit cor={[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (i === 5 && ac(c.v_dono) ? A.hex : ac(c.v_vizinho) && i === 4 ? AL : PAPEL))} sep={prog(t, iV + 0.3, 0.8, ease.out)} telhado={false} /></group><Boneco pos={[1.5, 0, 0.5]} rot={-0.7} escala={1.02} surge={1} acende={0.6} mat="argila" pose="aponta" /></group> : null}
        {t > iA && t < iQ ? <group position={[0, 0.08, 0]} rotation={RT}><Oit cor={[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (i === 4 && ac(c.a_oitavo) ? A.hex : t > c.a_curitiba + 1.4 + (i > 4 ? i - 1 : i) * 0.12 && i !== 4 ? OFF : PAPEL))} />{ac(c.a_abandonado) ? <group>{[[0.43, 0.68, 0.4], [-0.43, 0.23, -0.35], [0.43, 1.58, -0.4]].map(([x, y, r], i) => <Cb key={i} p={[x, y, 0.53]} a={[0.74, 0.09, 0.03]} cor={AL} b={0.7} r={[0, 0, r]} />)}{[[-1.3, 0.8, 0.2], [1.25, 0.75, 0.9], [1.5, 0.3, 0.5]].map(([x, z, r], i) => <Cb key={i} p={[x, 0.13, z]} a={[0.34, 0.24, 0.26]} cor="#8E9096" b={0.2} r={[0.1, r, 0.12]} />)}</group> : null}</group> : null}
        {t > iQ && t < iT ? <group position={[0, 0.08, 0]} rotation={RT}><Boneco pos={[-1.5, 0, 0.3]} rot={0.6} escala={1.15} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" />{[0, 1, 2, 3].map((i) => { const k = prog(t, c.a_quatro - 0.9 + i * 0.25, 0.35, ease.out); return <group key={i} position={[-0.55 + i * 0.62, 0, -0.1 + (i % 2) * 0.3]}><Cb p={[0, 0.5 + 0.2 * k, 0]} a={[0.46, 1.0 + 0.4 * k, 0.4]} cor={k > 0.5 ? A.hex : "#8E9096"} b={k > 0.5 ? 0.9 : 0.25} /></group>; })}</group> : null}
        {t > iT && t < iM ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.1, 0, -0.1]}><Oit cor={[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (t > c.a_todos - 0.6 + i * 0.07 ? (i === 7 ? AL : A.hex) : PAPEL))} /></group></group> : null}
        {t > iM && t < iR ? <group position={[0, 0.08, 0]} rotation={RT}><Pmo x={-1.05} z={0.2} n={3 + 4 * prog(t, c.a_dinheiro - 0.5, 0.8)} k={A.hex} /><Pmo x={-0.35} z={-0.15} n={2 + 8 * prog(t, c.a_dinheiro - 0.3, 0.9)} k={A.hex} /><Pmo x={0.35} z={0.25} n={1 + 4 * prog(t, c.a_dinheiro - 0.1, 0.8)} k={A.hex} /><Boneco pos={[1.45, 0, 0.3]} rot={-0.7} escala={1.05} surge={1} acende={0.6} mat="argila" pose="pe" /></group> : null}
        {t > iR && t < iB ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.75, 0, 0]}><Cal d={Math.floor(11 * prog(t, c.a_morar - 0.6, 1.2, ease.linear))} k={ac(c.a_morar) ? A.hex : "#8E9096"} /></group><Casa pos={[1.05, 0, -0.1]} escala={0.85} /></group> : null}
        {t > iB && t < iS ? <group position={[0, 0.08, 0]} rotation={RT}>{[-1.3, 0, 1.3].map((x, i) => <Casa key={x} pos={[x, 0, -0.25]} escala={0.76} mat={i === 1 && ac(c.a_bairro - 0.8) ? "aceso" : "argila"} acende={i === 1 && ac(c.a_bairro - 0.8) ? 0.95 : 0} />)}<Pmo x={0} z={0.85} n={2 + 3 * prog(t, iB + 0.5, 0.8)} k={A.hex} /></group> : null}
        {t > iS && t < iZ ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.7, 0.85, 0]} rotation={[-0.12, 0.25, 0]}><Cb p={[0, 0, 0]} a={[1.2, 1.6, 0.08]} cor={PAPEL} b={0.6} />{[0.5, 0.26, 0.02, -0.22].map((y, i) => <Cb key={y} p={[i % 2 ? -0.12 : 0, y, 0.05]} a={[i % 2 ? 0.66 : 0.9, 0.07, 0.02]} cor="#8E9096" b={0.3} />)}<Cb p={[0.1, -0.58, 0.05]} a={[0.7, 0.05, 0.02]} cor={AL} b={1} /></group><Boneco pos={[1.0, 0, 0.35]} rot={-0.6} escala={1.18} surge={prog(t, c.a_assinar + 0.7, 0.4, ease.out)} gravata acende={0.95} mat="aceso" pose="aponta" /></group> : null}
        {t > iZ && t < iD ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0.35, 0, -0.35]} scale={0.9}><Oit cor={todos(PAPEL)} /></group><Boneco pos={[-1.5, 0, 0.55]} rot={0.7} escala={1.02} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /><Boneco pos={[-0.65, 0, 0.75]} rot={-0.3} escala={1.02} surge={prog(t, c.a_sindico - 0.6, 0.4, ease.out)} acende={0.5} mat="grafite" pose="pe" />{t > c.a_sindico + 0.7 ? <group position={[1.65, 0, -0.5]} scale={0.8}><Gdt g={-0.4 + 0.3 * Math.sin(t)} /></group> : null}</group> : null}
        {t > iD ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0, 0, -0.1]} scale={1.04}><Oit cor={enc(c.d_cada - 0.9, 0.17, A.hex, ac(c.d_inteiro) && t < c.d_cada - 1.0 ? AL : PAPEL)} /></group></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iD ? 0.5 : 0} />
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
    { id: "h1", pos: T, texto: "O PRÉDIO INTEIRO?", tom: "alerta", p: ate(c.h_inteiro - 0.2, c.t_carta - 1.0) },
    { id: "t1", pos: T, texto: "PARA TODOS", tom: "acento", p: ate(c.t_todos - 0.2, c.p_contas - 1.2) },
    { id: "p1", pos: T, texto: "EU VENDO", tom: "acento", p: ate(c.p_contas - 0.1, c.p_ouvir - 0.5) },
    { id: "p2", pos: T, texto: "EU FICO", tom: "alerta", p: ate(c.p_ouvir - 0.2, c.v_dono - 0.6) },
    { id: "v1", pos: T, texto: "SÓ O SEU", tom: "acento", p: ate(c.v_dono - 0.1, c.v_vizinho - 0.6) },
    { id: "v2", pos: T, texto: "O DO VIZINHO, NÃO", tom: "alerta", p: ate(c.v_vizinho - 0.3, c.a_curitiba - 0.6) },
    { id: "a1", pos: T, texto: "ELA NÃO VENDEU", tom: "acento", p: ate(c.a_oitavo - 0.1, c.a_abandonado - 0.6) },
    { id: "a2", pos: T, texto: "PRÉDIO ABANDONADO", tom: "alerta", p: ate(c.a_abandonado - 0.2, c.a_quatro - 3.3) },
    { id: "a3", pos: T, texto: "E SE UM RECUSAR?", tom: "alerta", p: ate(c.a_todos + 0.1, c.a_dinheiro - 1.0) },
    { id: "a4", pos: T, texto: "DATA DO PAGAMENTO", tom: "acento", p: ate(c.a_dinheiro - 0.1, c.a_morar - 1.4) },
    { id: "a5", pos: T, texto: "DIA DE SAIR", tom: "acento", p: ate(c.a_morar - 0.1, c.a_bairro - 3.0) },
    { id: "a6", pos: T, texto: "NO MESMO BAIRRO", tom: "acento", p: ate(c.a_bairro - 0.9, c.a_assinar - 0.55) },
    { id: "a7", pos: T, texto: "ADVOGADO LÊ ANTES", tom: "acento", p: ate(c.a_assinar + 0.7, c.a_sindico - 4.4) },
    { id: "a8", pos: T, texto: "JÁ VEIO CONSTRUTORA?", tom: "alerta", p: ate(c.a_sindico + 0.6, c.d_inteiro - 1.4) },
    { id: "z1", pos: T, texto: "UM DE CADA VEZ", tom: "acento", p: ate(c.d_cada - 0.5, c.cta_quer + 0.1) },
  ];
};
