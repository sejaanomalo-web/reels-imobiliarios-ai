import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0404-12 — "E se alguém passasse mal de madrugada?" (grade 04/04/2027 · 12h · E SE…? · Maquete 3D).
 * Prédio à noite com uma janela acesa → ambulância no portão fechado → maca maior que o elevador → visita de dia × prédio de madrugada → família → quem abre → número → vaga na frente → fundo do elevador → escada com luz e corrimão → pronto-socorro aberto → caminho em minutos → ficha → quarto tranquilo.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Passou mal, <G>e agora?</G></> },
  { de: ini(tl, "portao") + 0.1, atm: "tensao", chip: "NO PORTÃO", titulo: <>Quem <G>abre?</G></> },
  { de: ini(tl, "maca") + 0.1, atm: "tensao", chip: "NO ELEVADOR", titulo: <>A maca <G>não cabe</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "A DIFERENÇA", titulo: <>Dia <G>e madrugada</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "ANTES DA VISITA", titulo: <>Quem vai <G>morar?</G></> },
  { de: c.a_abre - 1.4, atm: "explicacao", chip: "CONFIRA 1", titulo: <>O portão <G>à noite</G></> },
  { de: c.a_numero - 0.9, atm: "explicacao", chip: "CONFIRA 2", titulo: <>O número <G>na rua</G></> },
  { de: c.a_parar - 1.5, atm: "explicacao", chip: "CONFIRA 3", titulo: <>Dá para <G>parar?</G></> },
  { de: c.a_fundo - 0.6, atm: "explicacao", chip: "CONFIRA 4", titulo: <>Fundo do <G>elevador</G></> },
  { de: c.a_escada - 1.4, atm: "explicacao", chip: "CONFIRA 5", titulo: <>E a <G>escada?</G></> },
  { de: c.a_aberto - 1.7, atm: "explicacao", chip: "CONFIRA 6", titulo: <>Aberto <G>a noite toda</G></> },
  { de: c.a_minutos - 1.9, atm: "explicacao", chip: "UMA VEZ", titulo: <>Faça o <G>caminho</G></> },
  { de: c.a_ficha - 0.8, atm: "solucao", chip: "NO FIM", titulo: <>Tudo <G>na ficha</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "PARA ELE", titulo: <>Dormir <G>melhor</G></> },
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
  { t: c.h_mal, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_tres, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_ambulancia, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_portaria, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_fechado, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_entrar, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_maca, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_dia, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_madrugada, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_crianca, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_abre, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_numero, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_parar, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_fundo, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_maca, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_escada, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_corrimao, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_aberto, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_minutos, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_ficha, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_nunca, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_dormir, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Prédio (base em 0, ~1,5 × 2,1): `cor` da parede, `jan` cor das janelas, `ac` cor da janela em destaque. */
export const Prn: React.FC<{ cor: string; b?: number; jan?: string; jb?: number; ac?: string }> = ({ cor, b = 0.3, jan = "#2C3444", jb = 0.08, ac }) => <group><Cb p={[0, 1.02, 0]} a={[1.5, 2.04, 0.9]} cor={cor} b={b} /><Cb p={[0, 2.08, 0]} a={[1.6, 0.1, 1.0]} cor="#8E9096" b={0.2} />{[0, 1, 2, 3].map((y) => [0, 1, 2].map((x) => { const e = Boolean(ac) && y === 2 && x === 1; return y === 0 && x === 1 ? <Cb key="p" p={[0, 0.24, 0.46]} a={[0.32, 0.48, 0.04]} cor="#59606E" b={0.15} /> : <Cb key={`${x}${y}`} p={[-0.46 + x * 0.46, 0.34 + y * 0.46, 0.46]} a={[0.28, 0.27, 0.04]} cor={e && ac ? ac : jan} b={e ? 1 : jb} />; }))}</group>;
/** Ambulância de lado (base em 0, ~1,5 × 0,95): `l` luz ligada. */
const Amb: React.FC<{ l: boolean }> = ({ l }) => <group><Cb p={[-0.2, 0.54, 0]} a={[1.06, 0.72, 0.62]} cor="#F4F4F2" b={0.6} /><Cb p={[0.5, 0.42, 0]} a={[0.42, 0.48, 0.6]} cor="#F4F4F2" b={0.6} /><Cb p={[0.58, 0.52, 0.02]} a={[0.3, 0.2, 0.6]} cor="#2C3444" b={0.1} /><Cb p={[-0.2, 0.42, 0.32]} a={[1.06, 0.12, 0.02]} cor={AL} b={0.9} /><Cb p={[-0.2, 0.66, 0.32]} a={[0.34, 0.22, 0.02]} cor="#6E86B0" b={0.4} /><Cb p={[0.12, 0.95, 0]} a={[0.3, 0.12, 0.3]} cor={l ? AL : "#59606E"} b={l ? 1 : 0.1} />{[-0.46, 0.46].map((x) => <mesh key={x} position={[x, 0.16, 0.3]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.16, 0.16, 0.1, 24]} /><Mt cor="#2C3444" b={0.08} /></mesh>)}</group>;
/** Portão de grade (base em 0, 1,5 × 1,1), corre para a direita: `a` abertura 0–1. */
const Pto: React.FC<{ k: string; a?: number }> = ({ k, a = 0 }) => <group>{[-0.84, 0.84].map((x) => <Cb key={x} p={[x, 0.64, 0]} a={[0.16, 1.28, 0.2]} cor={PAPEL} b={0.4} />)}<group position={[1.3 * a, 0, -0.14 * (a > 0.01 ? 1 : 0)]}>{[-0.66, -0.44, -0.22, 0, 0.22, 0.44, 0.66].map((x) => <Cb key={x} p={[x, 0.55, 0]} a={[0.07, 1.04, 0.07]} cor={k} b={0.85} />)}{[0.1, 1.0].map((y) => <Cb key={y} p={[0, y, 0]} a={[1.5, 0.09, 0.09]} cor={k} b={0.85} />)}</group></group>;
/** Maca com rodas (base em 0, 1,9 de comprimento). */
const Mca: React.FC<{ k: string }> = ({ k }) => <group><Cb p={[0, 0.56, 0]} a={[1.9, 0.12, 0.56]} cor={k} b={0.85} /><Cb p={[0.12, 0.66, 0]} a={[1.5, 0.1, 0.5]} cor="#F4F4F2" b={0.7} /><Cb p={[-0.76, 0.7, 0]} a={[0.3, 0.14, 0.42]} cor="#C9CDD4" b={0.5} />{[-0.6, 0.6].map((x) => <group key={x}><Cb p={[x, 0.32, 0]} a={[0.06, 0.4, 0.42]} cor="#8E9096" b={0.3} /><mesh position={[x, 0.09, 0.22]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.09, 0.09, 0.06, 18]} /><Mt cor="#2C3444" b={0.08} /></mesh></group>)}</group>;
/** Cabine do elevador vista de lado, aberta para a direita (base em 0, 1,2 de fundo). */
const Cab: React.FC<{ m?: number }> = ({ m = 0 }) => <group><Cb p={[0, 0.05, 0]} a={[1.2, 0.1, 1.0]} cor="#8E9096" b={0.3} /><Cb p={[0, 1.72, 0]} a={[1.2, 0.1, 1.0]} cor="#8E9096" b={0.3} /><Cb p={[-0.58, 0.88, 0]} a={[0.08, 1.6, 1.0]} cor="#8E9096" b={0.25} /><Cb p={[0, 0.88, -0.48]} a={[1.2, 1.6, 0.06]} cor="#59606E" b={0.2} />{m > 0.02 ? <><Cb p={[-0.54 + 0.54 * m, 0.2, 0.5]} a={[1.08 * m, 0.08, 0.08]} cor={A.hex} b={1} />{[-0.54, -0.54 + 1.08 * m].map((x, i) => <Cb key={i} p={[x, 0.2, 0.5]} a={[0.06, 0.28, 0.08]} cor={A.hex} b={1} />)}</> : null}</group>;
/** Dígito de blocos (base em 0, 0,5 × 0,9). */
const Dig: React.FC<{ n: string; k: string }> = ({ n, k }) => <group>{([["a", 0, 0.9, 0.44, 0.1], ["g", 0, 0.5, 0.44, 0.1], ["d", 0, 0.1, 0.44, 0.1], ["f", -0.2, 0.7, 0.1, 0.44], ["b", 0.2, 0.7, 0.1, 0.44], ["e", -0.2, 0.3, 0.1, 0.44], ["c", 0.2, 0.3, 0.1, 0.44]] as [string, number, number, number, number][]).map(([q, x, y, w, h]) => n.includes(q) ? <Cb key={q} p={[x, y, 0]} a={[w, h, 0.1]} cor={k} b={1} /> : null)}</group>;
/** Escada de 6 degraus com corrimão: `l` luz, `c` cor do corrimão. */
const Ecd: React.FC<{ l: boolean; k: string; p: number }> = ({ l, k, p }) => <group>{[0, 1, 2, 3, 4, 5].map((i) => <Cb key={i} p={[-1.1 + i * 0.4, 0.12 + i * 0.12, 0]} a={[0.4, 0.24 + i * 0.24, 0.9]} cor={PAPEL} b={l ? 0.55 : 0.12} />)}{p > 0.02 ? <group>{[0, 2, 4].map((i) => <Cb key={i} p={[-1.1 + i * 0.4, 0.5 + i * 0.24, 0.42]} a={[0.06, 0.62, 0.06]} cor={k} b={0.95} />)}<Cb p={[-0.2, 1.28, 0.42]} a={[2.34 * p, 0.09, 0.09]} cor={k} b={1} r={[0, 0, 0.54]} /></group> : null}<Cb p={[-1.2, 1.9, -0.3]} a={[0.36, 0.14, 0.36]} cor={l ? A.hex : "#59606E"} b={l ? 1 : 0.1} /></group>;
/** Pronto-socorro (base em 0, 1,3 × 1,1): `k` cor do letreiro. */
const Hsp: React.FC<{ k: string; on: boolean }> = ({ k, on }) => <group><Cb p={[0, 0.5, 0]} a={[1.4, 1.0, 0.8]} cor="#F4F4F2" b={on ? 0.65 : 0.25} /><Cb p={[0, 1.24, 0]} a={[0.56, 0.5, 0.2]} cor={k} b={1} /><Cb p={[0, 1.24, 0.11]} a={[0.34, 0.1, 0.04]} cor="#F4F4F2" b={0.9} /><Cb p={[0, 1.24, 0.11]} a={[0.1, 0.34, 0.04]} cor="#F4F4F2" b={0.9} />{[-0.44, 0.44].map((x) => <Cb key={x} p={[x, 0.58, 0.41]} a={[0.3, 0.3, 0.04]} cor={on ? A.hex : "#2C3444"} b={on ? 0.9 : 0.08} />)}<Cb p={[0, 0.28, 0.41]} a={[0.34, 0.56, 0.04]} cor="#59606E" b={0.2} /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iP = ini(tl, "portao") - 0.05, iM = ini(tl, "maca") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iB = c.a_abre - 1.5, iN = c.a_numero - 1.0, iR = c.a_parar - 1.6, iF = c.a_fundo - 0.7, iE = c.a_escada - 1.5, iH = c.a_aberto - 1.8, iC = c.a_minutos - 2.0, iK = c.a_ficha - 0.9, iZ = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const ac = (k: number) => t > k - 0.3;
  const kk = (k: number) => (ac(k) ? A.hex : "#C9CDD4");
  const al = (k: number) => (ac(k) ? AL : "#C9CDD4");
  const RT: V3 = [0, -0.24, 0];
  const pisca = Math.sin(t * 11) > 0;
  const NOITE = "#59606E";
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iP ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.35, 0, -0.1]} scale={1.1}><Prn cor={NOITE} b={0.12} ac={ac(c.h_mal) ? AL : "#C9CDD4"} /></group><mesh position={[1.2, 1.9, -0.4]} scale={Math.max(0.001, pula(c.h_tres))}><sphereGeometry args={[0.26, 28, 24]} /><Mt cor="#F4F4F2" b={0.9} /></mesh></group> : null}
        {t > iP && t < iM ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-1.15 - 1.4 * (1 - prog(t, c.t_ambulancia - 0.5, 0.9, ease.out)), 0, 0.55]}><Amb l={pisca} /></group><group position={[0.5, 0, -0.3]}><Pto k={al(c.t_fechado)} /></group><group position={[1.65, 0, -0.1]}><Cb p={[0, 0.6, 0]} a={[0.62, 1.2, 0.62]} cor={PAPEL} b={0.35} /><Cb p={[0, 0.76, 0.32]} a={[0.44, 0.4, 0.03]} cor={ac(c.t_portaria) ? AL : "#2C3444"} b={ac(c.t_portaria) ? 0.8 : 0.08} /><Cb p={[0, 1.24, 0]} a={[0.76, 0.1, 0.76]} cor="#8E9096" b={0.2} /></group></group> : null}
        {t > iM && t < iV ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.95, 0, 0]} scale={1.1}><Cab /></group><group position={[0.62 - 0.4 * prog(t, c.p_maca - 0.6, 0.6, ease.out) + (ac(c.p_maca) ? 0.05 * Math.sin(t * 9) : 0), 0.06, 0.1]}><Mca k={al(c.p_maca)} /></group></group> : null}
        {t > iV && t < iA ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.95, 0, 0]} scale={0.92}><Prn cor={PAPEL} b={ac(c.v_dia) ? 0.65 : 0.3} jan="#6E86B0" jb={0.4} /></group><group position={[0.95, 0, 0]} scale={0.92}><Prn cor={NOITE} b={0.1} ac={ac(c.v_madrugada) ? A.hex : undefined} /></group><mesh position={[0.95, 2.35, 0]} scale={Math.max(0.001, pula(c.v_madrugada))}><sphereGeometry args={[0.17, 28, 24]} /><Mt cor="#F4F4F2" b={0.9} /></mesh></group> : null}
        {t > iA && t < iB ? <group position={[0, 0.08, 0]} rotation={RT}><Boneco pos={[-1.35, 0, 0.1]} rot={0.7} escala={1.05} surge={1} gravata acende={0.9} mat="aceso" pose="aponta" />{([[0.05, 1.05, "argila"], [0.72, 0.62, "aceso"], [1.4, 0.98, "grafite"]] as const).map(([x, e, m], i) => <Boneco key={x} pos={[x, 0, 0.2]} rot={-0.2} escala={e} surge={i ? pula(c.a_crianca - 0.1 + (i - 1) * 0.9) : 1} acende={i ? 0.8 : 0.4} mat={m} pose="pe" />)}<Cb p={[1.72, 0.42, 0.42]} a={[0.05, 0.84, 0.05]} cor="#C9CDD4" b={0.6 * pula(c.a_crianca + 0.9)} /></group> : null}
        {t > iB && t < iN ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.35, 0, -0.2]} scale={1.25}><Pto k={kk(c.a_abre)} a={0.62 * prog(t, c.a_abre, 0.8, ease.inOut)} /></group><Boneco pos={[-1.55, 0, 0.6]} rot={0.8} escala={0.95} surge={1} gravata acende={0.9} mat="aceso" pose="aponta" /></group> : null}
        {t > iN && t < iR ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.95, -0.3]} a={[2.7, 1.7, 0.18]} cor="#59606E" b={0.12} /><Cb p={[0, 0.98, -0.18]} a={[2.1, 1.24, 0.08]} cor="#2C3444" b={0.1} />{["abged", "bcfg", "abc"].map((n, i) => <group key={n} position={[-0.62 + i * 0.62, 0.48, -0.06]}><Dig n={n} k={ac(c.a_numero) ? A.hex : "#59606E"} /></group>)}</group> : null}
        {t > iR && t < iF ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0.1, 0, -0.75]} scale={0.86}><Prn cor={NOITE} b={0.12} ac={AL} /></group><Cb p={[0, 0.02, 0.75]} a={[3.8, 0.04, 0.9]} cor="#2C3444" b={0.1} />{[-0.72, 0.92].map((x) => <Cb key={x} p={[x, 0.05, 0.75]} a={[0.07, 0.03, 0.8]} cor={kk(c.a_parar)} b={1} />)}<Cb p={[0.1, 0.05, 0.36]} a={[1.7, 0.03, 0.07]} cor={kk(c.a_parar)} b={1} /><group position={[0.1 - 2.6 * (1 - prog(t, c.a_parar - 0.9, 0.9, ease.out)), 0.04, 0.72]} scale={0.86}><Amb l={pisca} /></group></group> : null}
        {t > iF && t < iE ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.95, 0, 0]} scale={1.1}><Cab m={prog(t, c.a_fundo - 0.4, 0.6, ease.out)} /></group><group position={[0.85, 0, 0.1]} scale={Math.max(0.001, pula(c.a_maca - 1.0))}><Mca k={kk(c.a_maca)} /></group></group> : null}
        {t > iE && t < iH ? <group position={[0, 0.08, 0]} rotation={RT}><Ecd l={ac(c.a_escada + 0.6)} k={A.hex} p={prog(t, c.a_corrimao - 0.4, 0.5, ease.out)} /></group> : null}
        {t > iH && t < iC ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0, 0, -0.1]} scale={1.35}><Hsp k={kk(c.a_aberto)} on={ac(c.a_aberto)} /></group></group> : null}
        {t > iC && t < iK ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-1.35, 0, -0.35]} scale={0.62}><Prn cor={PAPEL} b={0.5} /></group><group position={[1.3, 0, -0.35]} scale={0.68}><Hsp k={A.hex} on /></group><Cb p={[0, 0.03, 0.55]} a={[3.5, 0.05, 0.4]} cor="#2C3444" b={0.1} />{Array.from({ length: 9 }, (_, i) => { const p = prog(t, iC + 0.3, 1.6, ease.inOut); return <Cb key={i} p={[-1.6 + i * 0.4, 0.07, 0.55]} a={[0.24, 0.04, 0.08]} cor={p * 9 > i ? A.hex : "#8E9096"} b={p * 9 > i ? 1 : 0.2} />; })}<group position={[-1.6 + 3.2 * prog(t, iC + 0.3, 1.6, ease.inOut), 0.1, 0.55]}><Cb p={[0, 0.16, 0]} a={[0.46, 0.18, 0.28]} cor="#F4F4F2" b={0.7} /><Cb p={[-0.02, 0.32, 0]} a={[0.26, 0.16, 0.26]} cor="#6E86B0" b={0.4} /></group></group> : null}
        {t > iK && t < iZ ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.98, 0]} a={[1.6, 1.92, 0.1]} cor="#F4F4F2" b={0.7} /><Cb p={[0, 1.72, 0.07]} a={[1.2, 0.18, 0.04]} cor={kk(c.a_ficha)} b={1} />{[0, 1, 2, 3].map((i) => <group key={i}><Cb p={[-0.52, 1.38 - i * 0.32, 0.07]} a={[0.17, 0.17, 0.04]} cor={ac(c.a_ficha - 0.2 + i * 0.2) ? A.hex : "#C9CDD4"} b={0.95} /><Cb p={[0.14, 1.38 - i * 0.32, 0.07]} a={[0.92, 0.1, 0.03]} cor="#8E9096" b={0.3} /></group>)}</group> : null}
        {t > iZ ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.95, -0.85]} a={[3.4, 1.9, 0.1]} cor="#59606E" b={0.12} /><Cb p={[0.2, 0.22, 0]} a={[2.1, 0.28, 1.1]} cor={PAPEL} b={0.3} /><Cb p={[-0.88, 0.5, 0]} a={[0.1, 0.9, 1.1]} cor="#8E9096" b={0.25} /><Cb p={[0.2, 0.42, 0]} a={[2.0, 0.14, 1.0]} cor="#F4F4F2" b={0.6} /><Cb p={[-0.58, 0.55, 0]} a={[0.42, 0.14, 0.7]} cor="#C9CDD4" b={0.5} /><mesh position={[-0.52, 0.74, 0]}><sphereGeometry args={[0.18, 28, 24]} /><Mt cor="#E9E5DB" b={0.5} /></mesh><Cb p={[0.48, 0.6 + 0.02 * Math.sin(t * 2.4), 0]} a={[1.44, 0.26, 0.96]} cor={kk(c.d_dormir)} b={0.85} /><Cb p={[-1.3, 0.3, 0.1]} a={[0.42, 0.6, 0.42]} cor={PAPEL} b={0.3} /><Cb p={[-1.3, 0.78, 0.1]} a={[0.28, 0.3, 0.28]} cor={ac(c.d_dormir) ? "#59606E" : "#F4F4F2"} b={ac(c.d_dormir) ? 0.1 : 1} /><Cb p={[0.9, 1.3, -0.78]} a={[0.9, 0.8, 0.04]} cor="#2C3444" b={0.1} /><mesh position={[1.05, 1.42, -0.72]}><sphereGeometry args={[0.14, 24, 20]} /><Mt cor="#F4F4F2" b={0.9} /></mesh></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iK ? 0.5 : 0} />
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
    { id: "h1", pos: T, texto: "3 DA MANHÃ", tom: "alerta", p: ate(c.h_tres - 0.3, c.t_ambulancia - 0.5) },
    { id: "t1", pos: T, texto: "PORTÃO FECHADO", tom: "alerta", p: ate(c.t_fechado - 0.3, c.p_entrar - 0.9) },
    { id: "p1", pos: T, texto: "NÃO CABE", tom: "alerta", p: ate(c.p_maca - 0.1, c.v_dia - 1.2) },
    { id: "v1", pos: T, texto: "FUNCIONA À NOITE?", tom: "acento", p: ate(c.v_madrugada - 0.1, c.a_crianca - 1.8) },
    { id: "d0", pos: T, texto: "CRIANÇA OU IDOSO", tom: "acento", p: ate(c.a_crianca - 0.1, c.a_abre - 1.7) },
    { id: "d1", pos: T, texto: "QUEM ABRE?", tom: "acento", p: ate(c.a_abre - 0.1, c.a_numero - 1.2) },
    { id: "d2", pos: T, texto: "LÊ NO ESCURO?", tom: "acento", p: ate(c.a_numero + 0.1, c.a_parar - 1.8) },
    { id: "d3", pos: T, texto: "VAGA NA FRENTE", tom: "acento", p: ate(c.a_parar - 0.1, c.a_fundo - 0.9) },
    { id: "d4", pos: T, texto: "A MACA ENTRA?", tom: "acento", p: ate(c.a_maca - 0.1, c.a_escada - 1.7) },
    { id: "d5", pos: T, texto: "LUZ E CORRIMÃO", tom: "acento", p: ate(c.a_corrimao - 0.4, c.a_aberto - 2.0) },
    { id: "d6", pos: T, texto: "24 HORAS?", tom: "acento", p: ate(c.a_aberto - 0.1, c.a_minutos - 2.2) },
    { id: "d7", pos: T, texto: "MARQUE OS MINUTOS", tom: "acento", p: ate(c.a_minutos - 0.7, c.a_ficha - 1.0) },
    { id: "z1", pos: T, texto: "SÓ POR SABER", tom: "acento", p: ate(c.d_dormir - 0.1, c.cta_quer + 0.1) },
  ];
};
