import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0403-12 — "E se ele acendesse a churrasqueira?" (grade 03/04/2027 · 12h · E SE…? · Maquete 3D).
 * Brasa acesa na varanda → fumaça na vizinha e interfone → anúncio gourmet sem dizer o que queima → duto e livro de regras → carvão, gás ou elétrica → regimento que proíbe carvão → duto até o telhado ou só na parede → limpeza → pergunta ao dono → mancha no teto → anúncio completo → domingo.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>E se ele <G>acendesse?</G></> },
  { de: ini(tl, "fumaca") + 0.1, atm: "tensao", chip: "5 MINUTOS DEPOIS", titulo: <>A fumaça <G>sobe</G></> },
  { de: ini(tl, "anuncio") + 0.1, atm: "explicacao", chip: "NO ANÚNCIO", titulo: <>Varanda <G>gourmet</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "NÃO É ENFEITE", titulo: <>Duto <G>e regra</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "PERGUNTA 1", titulo: <>Que tipo <G>ela é?</G></> },
  { de: c.a_regimento - 0.5, atm: "explicacao", chip: "PERGUNTA 2", titulo: <>O prédio <G>deixa?</G></> },
  { de: c.a_telhado - 1.2, atm: "explicacao", chip: "PERGUNTA 3", titulo: <>Até onde <G>vai o duto?</G></> },
  { de: c.a_limpeza - 0.9, atm: "explicacao", chip: "PERGUNTA 4", titulo: <>Quem paga <G>a limpeza?</G></> },
  { de: c.a_ultimo - 1.9, atm: "dilema", chip: "AO DONO", titulo: <>O último <G>churrasco?</G></> },
  { de: c.a_cima - 0.8, atm: "tensao", chip: "NA VISITA", titulo: <>Olhe <G>para cima</G></> },
  { de: c.a_aceita - 1.7, atm: "solucao", chip: "NO ANÚNCIO", titulo: <>Diga o que <G>ela aceita</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>Pode <G>acender?</G></> },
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
  { t: c.h_acendesse, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_comprar, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_sobe, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_interfone, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_vizinha, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_gourmet, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_queimar, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_enfeite, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_duto, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_regra, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_carvao, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_regimento, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_proibe, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_telhado, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_limpeza, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_ultimo, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_nunca, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cima, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_mancha, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_aceita, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_domingo, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_acender, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Churrasqueira de varanda (base em 0, ~0,96 × 1,45): `k` cor da brasa, `d` altura do duto, `dk` cor do duto. */
export const Chu: React.FC<{ k: string; d?: number; dk?: string; t?: number }> = ({ k, d = 0, dk = "#8E9096", t = 0 }) => <group><Cb p={[0, 0.34, 0]} a={[0.96, 0.68, 0.6]} cor={PAPEL} b={0.4} /><Cb p={[0, 0.96, -0.26]} a={[0.96, 0.6, 0.08]} cor="#59606E" b={0.2} />{[-0.44, 0.44].map((x) => <Cb key={x} p={[x, 0.96, 0]} a={[0.08, 0.6, 0.6]} cor={PAPEL} b={0.4} />)}<Cb p={[0, 1.34, 0]} a={[1.04, 0.18, 0.64]} cor={PAPEL} b={0.5} /><Cb p={[0, 0.73, 0.02]} a={[0.78, 0.09, 0.44]} cor={k} b={1} />{[-0.24, 0, 0.24].map((x, i) => <Cb key={x} p={[x, 0.86 + 0.03 * Math.sin(t * 9 + i * 2), 0.04]} a={[0.1, 0.18 + 0.05 * Math.sin(t * 8 + i), 0.1]} cor={k} b={1} r={[0, 0.7, 0]} />)}<Cb p={[0, 1.02, 0.1]} a={[0.8, 0.03, 0.34]} cor="#C9CDD4" b={0.5} />{d > 0.02 ? <Cb p={[0, 1.42 + d / 2, -0.08]} a={[0.32, d, 0.32]} cor={dk} b={0.75} /> : null}</group>;
/** Fumaça subindo: `n` bolas, `h` altura do percurso, `x` desvio. */
const Fum: React.FC<{ t: number; h?: number; n?: number; dir?: 1 | -1 }> = ({ t, h = 1.6, n = 8, dir = 1 }) => <group>{Array.from({ length: n }, (_, i) => { const p = (t * 0.42 + i / n) % 1; return <mesh key={i} position={[0.16 * Math.sin(i * 2.3 + p * 4), dir * h * p, 0.05 * Math.cos(i * 1.7)]}><sphereGeometry args={[0.09 + 0.12 * p, 16, 12]} /><Mt cor="#8E9096" b={0.35} /></mesh>; })}</group>;
/** Livro de regras em pé (base em 0, 0,8 × 1,1). */
const Lvr: React.FC<{ k: string }> = ({ k }) => <group><Cb p={[0, 0.55, 0]} a={[0.84, 1.1, 0.2]} cor={k} b={0.8} /><Cb p={[0.03, 0.55, 0.01]} a={[0.82, 1.02, 0.14]} cor="#F4F4F2" b={0.6} /><Cb p={[0, 0.72, 0.12]} a={[0.52, 0.08, 0.03]} cor="#2C3444" b={0.1} /><Cb p={[0, 0.54, 0.12]} a={[0.52, 0.08, 0.03]} cor="#2C3444" b={0.1} /></group>;
/** Monte de carvão, botijão e tomada (base em 0). */
const Tip: React.FC<{ q: 0 | 1 | 2; k: string }> = ({ q, k }) => <group><Cb p={[0, 0.2, 0]} a={[0.92, 0.4, 0.8]} cor={k} b={0.7} />{q === 0 ? [[-0.2, 0.5, 0], [0.18, 0.5, 0.06], [0, 0.52, -0.2], [0, 0.7, 0]].map(([x, y, z], i) => <Cb key={i} p={[x, y, z]} a={[0.3, 0.22, 0.28]} cor="#2C3444" b={0.12} r={[0.3 * i, 0.5 * i, 0.2]} />) : q === 1 ? <><mesh position={[0, 0.74, 0]}><cylinderGeometry args={[0.26, 0.28, 0.62, 28]} /><Mt cor="#6E86B0" b={0.4} /></mesh><Cb p={[0, 1.12, 0]} a={[0.2, 0.14, 0.2]} cor="#C9CDD4" b={0.4} /></> : <><Cb p={[0, 0.78, 0]} a={[0.6, 0.7, 0.12]} cor="#F4F4F2" b={0.7} />{[-0.13, 0, 0.13].map((x) => <Cb key={x} p={[x, x ? 0.78 : 0.68, 0.07]} a={[0.07, 0.07, 0.03]} cor="#2C3444" b={0.05} />)}</>}</group>;
/** Anúncio em pé (base em 0, 2,3 × 1,7): `a` cor da linha de destaque. */
const Anc: React.FC<{ a: string; q?: string }> = ({ a, q }) => <group><Cb p={[0, 0.95, 0]} a={[2.3, 1.7, 0.1]} cor="#F4F4F2" b={0.7} /><Cb p={[-0.52, 1.2, 0.07]} a={[1.0, 0.92, 0.04]} cor="#6E86B0" b={0.4} /><Cb p={[0.6, 1.5, 0.07]} a={[0.86, 0.12, 0.04]} cor="#8E9096" b={0.3} /><Cb p={[0.6, 1.26, 0.07]} a={[0.86, 0.12, 0.04]} cor="#8E9096" b={0.3} /><Cb p={[0, 0.42, 0.08]} a={[1.96, 0.24, 0.05]} cor={a} b={1} />{q ? <Cb p={[0.6, 0.92, 0.08]} a={[0.86, 0.22, 0.05]} cor={q} b={1} /> : null}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iF = ini(tl, "fumaca") - 0.05, iN = ini(tl, "anuncio") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iR = c.a_regimento - 0.6, iT = c.a_telhado - 1.3, iL = c.a_limpeza - 1.0, iU = c.a_ultimo - 2.0, iC = c.a_cima - 0.9, iE = c.a_aceita - 1.8, iZ = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const ac = (k: number) => t > k - 0.3;
  const kk = (k: number) => (ac(k) ? A.hex : "#C9CDD4");
  const al = (k: number) => (ac(k) ? AL : "#C9CDD4");
  const RT: V3 = [0, -0.24, 0];
  const pulo = (i: number, v = 7) => 0.07 * Math.abs(Math.sin(t * v + i * 1.1));
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iF ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.95, -0.85]} a={[3.4, 1.9, 0.1]} cor="#8E9096" b={0.2} /><group position={[-0.5, 0, -0.3]} scale={1.28}><Chu k={ac(c.h_acendesse) ? AL : "#59606E"} t={t} /></group><Boneco pos={[1.05, 0, 0.35]} rot={-0.7} escala={1.02} surge={1} acende={0.5} mat="argila" pose="aponta" />{ac(c.h_acendesse) ? <group position={[-0.5, 1.7, 0.2]} scale={0.6}><Fum t={t} h={1.0} n={5} /></group> : null}</group> : null}
        {t > iF && t < iN ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[-0.4, 1.05, -0.65]} a={[2.4, 2.1, 0.1]} cor="#8E9096" b={0.2} />{[0, 1.05].map((y) => <group key={y} position={[-0.4, y, 0]}><Cb p={[0, 0.04, -0.1]} a={[2.4, 0.09, 1.1]} cor={PAPEL} b={0.5} /><Cb p={[0, 0.3, 0.44]} a={[2.4, 0.04, 0.05]} cor="#C9CDD4" b={0.4} />{[-1.1, -0.55, 0, 0.55, 1.1].map((x) => <Cb key={x} p={[x, 0.18, 0.44]} a={[0.04, 0.24, 0.04]} cor="#C9CDD4" b={0.4} />)}</group>)}<group position={[-0.9, 0.08, -0.25]} scale={0.56}><Chu k={AL} t={t} /></group><Boneco pos={[0.1, 0.08, -0.1]} rot={-0.8} escala={0.56} surge={1} acende={0.4} mat="argila" pose="bracos" />{ac(c.t_sobe) ? <group position={[-0.75, 0.75, 0.5]}><Fum t={t} h={1.35} n={9} /></group> : null}<Boneco pos={[0.2, 1.13 + (ac(c.t_vizinha) ? pulo(0, 9) : 0), 0.05]} rot={-0.5} escala={0.58} surge={1} acende={ac(c.t_vizinha) ? 0.9 : 0.3} mat="argila" pose={ac(c.t_vizinha) ? "bracos" : "pe"} /><group position={[1.45, 0, 0.3]} rotation={[0, 0, ac(c.t_interfone) ? 0.05 * Math.sin(t * 34) : 0]}><Cb p={[0, 0.62, 0]} a={[0.56, 0.96, 0.16]} cor="#F4F4F2" b={0.6} /><Cb p={[0, 0.86, 0.09]} a={[0.34, 0.26, 0.04]} cor="#2C3444" b={0.1} /><Cb p={[0, 0.42, 0.1]} a={[0.2, 0.2, 0.06]} cor={al(c.t_interfone)} b={1} /></group></group> : null}
        {t > iN && t < iV ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0, 0, -0.5]}><Anc a={kk(c.p_gourmet)} /></group>{ac(c.p_queimar - 0.9) ? ([0, 1, 2] as const).map((q) => <group key={q} position={[-1.1 + q * 1.1, 0, 0.75]} scale={0.56 * Math.max(0.001, pula(c.p_queimar - 0.8 + q * 0.25))}><Tip q={q} k={al(c.p_queimar)} /></group>) : null}</group> : null}
        {t > iV && t < iA ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.7, 0, -0.1]} scale={1.06}><Chu k={ac(c.v_enfeite) ? AL : "#59606E"} t={t} d={0.62 * pula(c.v_duto)} dk={kk(c.v_duto)} /></group><group position={[1.0, 0, 0.2]} rotation={[0, -0.25, 0]} scale={1.28 * Math.max(0.001, pula(c.v_regra))}><Lvr k={kk(c.v_regra)} /></group></group> : null}
        {t > iA && t < iR ? <group position={[0, 0.08, 0]} rotation={RT}>{([0, 1, 2] as const).map((q) => <group key={q} position={[-1.22 + q * 1.22, 0, 0.1]} scale={1.18 * Math.max(0.3, pula(c.a_carvao + q * 0.55))}><Tip q={q} k={kk(c.a_carvao + q * 0.55)} /></group>)}</group> : null}
        {t > iR && t < iT ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.85, 0, -0.1]} rotation={[0, 0.2, 0]} scale={1.5}><Lvr k={kk(c.a_regimento)} /></group><group position={[0.95, 0, 0.1]} scale={1.3 * Math.max(0.001, pula(c.a_proibe - 0.7))}><Tip q={0} k={al(c.a_proibe)} />{ac(c.a_proibe) ? [-0.78, 0.78].map((r) => <Cb key={r} p={[0, 0.62, 0.5]} a={[1.2, 0.14, 0.08]} cor={AL} b={1} r={[0, 0, r]} />) : null}</group></group> : null}
        {t > iT && t < iL ? <group position={[0, 0.08, 0]} rotation={RT}>{[0, 1].map((i) => { const k = i ? c.a_telhado + 1.1 : c.a_telhado; return <group key={i} position={[-1.02 + i * 2.04, 0, 0]}><Cb p={[0, 0.8, -0.5]} a={[1.7, 1.6, 0.1]} cor="#8E9096" b={0.2} />{[0.04, 0.8, 1.6].map((y) => <Cb key={y} p={[0, y, -0.1]} a={[1.7, 0.08, 0.9]} cor={PAPEL} b={0.5} />)}<group position={[0, 0.08, -0.05]} scale={0.44}><Chu k={AL} t={t} /></group>{i ? <Cb p={[0.42, 0.62, -0.05]} a={[0.9 * Math.max(0.01, pula(k)), 0.18, 0.18]} cor={al(k)} b={0.9} /> : <Cb p={[0, 0.7 + 0.65 * pula(k), 0.42]} a={[0.2, 0.02 + 1.3 * pula(k), 0.18]} cor={kk(k)} b={0.9} />}{ac(k + 0.2) ? <group position={i ? [0.86, 0.66, 0.1] : [0, 1.98, 0.3]} scale={0.5}><Fum t={t} h={i ? 1.7 : 0.7} n={5} /></group> : null}</group>; })}</group> : null}
        {t > iL && t < iU ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[-0.5, 0.95, -0.1]} a={[0.86, 1.9, 0.1]} cor="#8E9096" b={0.3} />{[-0.93, -0.07].map((x) => <Cb key={x} p={[x, 0.95, 0.15]} a={[0.08, 1.9, 0.6]} cor={kk(c.a_limpeza)} b={0.6} />)}<group position={[-0.5, 0.75 + 0.5 * Math.sin(t * 5), 0.2]}><mesh><cylinderGeometry args={[0.32, 0.32, 0.34, 24]} /><Mt cor="#6E86B0" b={0.5} /></mesh><Cb p={[0, 0.6, 0]} a={[0.06, 0.9, 0.06]} cor="#C9CDD4" b={0.5} /></group>{[0, 1, 2].map((i) => <mesh key={i} position={[0.95, 0.12 + i * 0.2, 0.2]} scale={Math.max(0.001, pula(c.a_limpeza - 0.4 + i * 0.2))}><cylinderGeometry args={[0.42, 0.42, 0.16, 32]} /><Mt cor={kk(c.a_limpeza)} b={0.85} /></mesh>)}</group> : null}
        {t > iU && t < iC ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.95, -0.85]} a={[3.4, 1.9, 0.1]} cor="#8E9096" b={0.2} /><group position={[0, 0, -0.35]} scale={1.1}><Chu k={ac(c.a_nunca) ? "#59606E" : al(c.a_ultimo)} t={ac(c.a_nunca) ? 0 : t} />{ac(c.a_nunca) ? <Cb p={[0, 0.98, 0.33]} a={[0.92 * pula(c.a_nunca), 0.62, 0.05]} cor={AL} b={0.8} /> : null}</group><Boneco pos={[-1.3, 0, 0.45]} rot={0.8} escala={0.98} surge={1} gravata acende={0.9} mat="aceso" pose="aponta" /><Boneco pos={[1.3, 0, 0.45]} rot={-0.8} escala={0.98} surge={1} acende={0.4} mat="argila" pose={ac(c.a_nunca) ? "bracos" : "pe"} /></group> : null}
        {t > iC && t < iE ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 1.0, -0.85]} a={[3.4, 2.0, 0.1]} cor="#8E9096" b={0.2} /><Cb p={[0, 2.02, -0.2]} a={[3.4, 0.1, 1.4]} cor="#F4F4F2" b={0.7} /><group position={[-0.6, 0, -0.35]} scale={0.98}><Chu k={ac(c.a_mancha + 1.2) ? AL : "#59606E"} t={t} /></group>{ac(c.a_mancha) ? [[-0.6, 0.62], [-0.2, 0.4], [-1.0, 0.44], [-0.55, 0.36]].map(([x, r], i) => <mesh key={i} position={[x, 1.95 - i * 0.004, 0.28 + (i % 2) * 0.12]} scale={[1, 1, 0.7]}><cylinderGeometry args={[r * pula(c.a_mancha), r * pula(c.a_mancha), 0.04, 28]} /><Mt cor="#2C3444" b={0.04} /></mesh>) : null}{ac(c.a_mancha + 1.2) ? <group position={[-0.6, 1.8, 0.3]} scale={0.8}><Fum t={t} h={1.0} n={7} dir={-1} /></group> : null}<Boneco pos={[1.05, 0, 0.4]} rot={-0.8} escala={1.02} surge={1} gravata acende={0.9} mat="aceso" pose="aponta" /></group> : null}
        {t > iE && t < iZ ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.45, 0, -0.4]}><Anc a={kk(c.a_aceita)} q={ac(c.a_aceita) ? A.hex : undefined} /></group><group position={[1.25, 0, 0.45]} scale={1.05 * Math.max(0.001, pula(c.a_aceita + 0.7))}><Tip q={2} k={A.hex} /></group></group> : null}
        {t > iZ ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.95, -0.85]} a={[3.4, 1.9, 0.1]} cor="#8E9096" b={0.2} /><group position={[-1.0, 0, -0.3]} scale={1.04}><Chu k={kk(c.d_acender)} t={t} d={0.42} dk={kk(c.d_acender)} /></group><Cb p={[0.75, 0.56, 0.2]} a={[1.5, 0.08, 0.8]} cor={kk(c.d_domingo)} b={0.7} />{[0.12, 1.38].map((x) => <Cb key={x} p={[x, 0.27, 0.2]} a={[0.08, 0.54, 0.6]} cor="#59606E" b={0.2} />)}{[0.25, 0.75, 1.25].map((x, i) => <group key={x}><mesh position={[x, 0.63, 0.3]}><cylinderGeometry args={[0.15, 0.15, 0.04, 24]} /><Mt cor="#F4F4F2" b={0.9} /></mesh><Boneco pos={[x, pulo(i, 5) * 0.6, -0.45]} rot={0.1 - i * 0.1} escala={[0.86, 0.8, 0.62][i]} surge={pula(c.d_domingo - 0.6 + i * 0.15)} acende={0.6} mat="argila" pose={i === 1 ? "bracos" : "pe"} /></group>)}</group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iE ? 0.5 : 0} />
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
    { id: "h1", pos: T, texto: "ANTES DE COMPRAR", tom: "acento", p: ate(c.h_comprar - 0.4, c.t_sobe - 1.8) },
    { id: "t1", pos: T, texto: "ALÔ? É A VIZINHA", tom: "alerta", p: ate(c.t_interfone - 0.1, c.p_gourmet - 2.0) },
    { id: "p2", pos: T, texto: "QUEIMA O QUÊ?", tom: "alerta", p: ate(c.p_queimar - 0.4, c.v_enfeite - 1.3) },
    { id: "v1", pos: T, texto: "A REGRA DO PRÉDIO", tom: "acento", p: ate(c.v_regra - 0.1, c.a_carvao - 3.4) },
    { id: "d1", pos: T, texto: "CARVÃO, GÁS, ELÉTRICA", tom: "acento", p: ate(c.a_carvao + 0.1, c.a_regimento - 0.8) },
    { id: "d2", pos: T, texto: "CARVÃO: PROIBIDO", tom: "alerta", p: ate(c.a_proibe - 0.1, c.a_telhado - 1.5) },
    { id: "d3", pos: T, texto: "TELHADO OU PAREDE?", tom: "acento", p: ate(c.a_telhado - 0.1, c.a_limpeza - 1.2) },
    { id: "d4", pos: T, texto: "DONO OU PRÉDIO?", tom: "acento", p: ate(c.a_limpeza - 0.1, c.a_ultimo - 2.2) },
    { id: "d5", pos: T, texto: "NUNCA? INVESTIGUE", tom: "alerta", p: ate(c.a_nunca - 0.1, c.a_cima - 1.1) },
    { id: "d6", pos: T, texto: "MANCHA PRETA NO TETO", tom: "alerta", p: ate(c.a_mancha + 0.1, c.a_aceita - 2.0) },
    { id: "d7", pos: T, texto: "SÓ ELÉTRICA", tom: "acento", p: ate(c.a_aceita + 0.7, c.d_domingo - 2.2) },
    { id: "z1", pos: T, texto: "CONFIRA ANTES", tom: "acento", p: ate(c.d_acender - 0.8, c.cta_quer + 0.1) },
  ];
};
