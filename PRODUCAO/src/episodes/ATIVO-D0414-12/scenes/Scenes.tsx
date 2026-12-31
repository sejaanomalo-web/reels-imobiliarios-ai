import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0414-12 — "E se a fumaça do vizinho entrasse?" (grade 14/04/2027 · 12h · E SE…? · Maquete 3D).
 * Dois andares em corte → vizinho na varanda, fumaça sobe → casa dele × sua → visita às três → volta à noite → olha embaixo, cinzeiro, quarto → regimento → zelador → conversa → anota → Justiça → parede × fumaça.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Fumaça <G>na sua sala</G></> },
  { de: ini(tl, "noite") + 0.1, atm: "tensao", chip: "NOVE DA NOITE", titulo: <>Ela <G>sobe</G></> },
  { de: ini(tl, "casa") + 0.1, atm: "dilema", chip: "DE QUEM É?", titulo: <>Cada um <G>na sua casa</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "A VISITA", titulo: <>Às três <G>da tarde</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "solucao", chip: "1 · VOLTE", titulo: <>Agora, <G>à noite</G></> },
  { de: c.a_dez - 0.4, atm: "solucao", chip: "2 · VARANDA", titulo: <>Dez <G>minutos</G></> },
  { de: c.a_baixo - 0.7, atm: "explicacao", chip: "3 · EM VOLTA", titulo: <>Olhe <G>para baixo</G></> },
  { de: c.a_cinzeiro - 0.5, atm: "explicacao", chip: "4 · CINZEIRO", titulo: <>Tem <G>na mesa?</G></> },
  { de: c.a_quarto - 0.7, atm: "explicacao", chip: "5 · O QUARTO", titulo: <>Fica <G>em cima?</G></> },
  { de: c.a_regimento - 0.7, atm: "explicacao", chip: "6 · AS REGRAS", titulo: <>Leia o <G>regimento</G></> },
  { de: c.a_zelador - 1.3, atm: "explicacao", chip: "7 · ZELADOR", titulo: <>Já <G>reclamaram?</G></> },
  { de: c.a_conversa - 2.2, atm: "solucao", chip: "JÁ MUDOU?", titulo: <>Primeiro, <G>converse</G></> },
  { de: c.a_anote - 0.3, atm: "explicacao", chip: "NÃO RESOLVEU", titulo: <>Anote <G>e registre</G></> },
  { de: c.a_justica - 1.5, atm: "dilema", chip: "TODO DIA?", titulo: <>Pode ir <G>à Justiça</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "tensao", chip: "A LIÇÃO", titulo: <>Parede <G>não segura</G></> },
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
  { t: c.h_fumaca, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_sala, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_nove, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_fuma, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_sobe, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_janela, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_dele, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_sua, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_tres, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_fumando, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_volte, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_dez, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_baixo, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cinzeiro, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_quarto, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_regimento, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_zelador, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_conversa, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_anote, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_justica, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_parede, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_fumaca, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Fumaça que sai da varanda de baixo e entra na sala de cima (`t` tempo, `q` 0–1 quantidade, `k` cor). */
const Fum: React.FC<{ t: number; q: number; k: string }> = ({ t, q, k }) => <group>{Array.from({ length: 15 }, (_, i) => { const p = (t * 0.26 + i / 15) % 1; if (p > q) return null; const a = Math.min(1, p / 0.55), b = Math.max(0, (p - 0.55) / 0.45); return <mesh key={i} position={[1.0 + 0.07 * Math.sin(p * 14 + i) - 1.3 * b, 0.86 + 1.02 * a + 0.1 * b, 0.32 + 0.05 * Math.cos(i * 2)]}><sphereGeometry args={[0.055 + 0.1 * p, 18, 18]} /><meshStandardMaterial color={k} emissive={k} emissiveIntensity={0.55} transparent opacity={0.85 * (1 - 0.75 * b)} roughness={1} /></mesh>; })}</group>;
/** Dois apartamentos em corte, um sobre o outro (base em 0): `a` parede de baixo, `b` parede de cima, `v` varanda de baixo, `g` vizinho fumando, `c` visita na varanda de cima, `m` cama em cima. */
export const Dua: React.FC<{ a?: string; b?: string; v?: string; g?: boolean; c?: boolean; m?: boolean }> = ({ a = "#8E9096", b = PAPEL, v = "#59606E", g, c, m }) => <group>{[0, 1.22].map((y, i) => <group key={y} position={[0, y, 0]}><Cb p={[-0.45, 0.62, -0.5]} a={[1.9, 1.08, 0.07]} cor={i ? b : a} b={0.45} /><Cb p={[-1.4, 0.62, 0]} a={[0.07, 1.08, 1.06]} cor={i ? b : a} b={0.35} /><Cb p={[-0.05, 0.05, 0]} a={[2.8, 0.09, 1.1]} cor="#59606E" b={0.2} /><Cb p={[0.95, 0.07, 0]} a={[0.84, 0.07, 1.08]} cor={i ? "#59606E" : v} b={0.4} /><Cb p={[0.5, 1.08, 0]} a={[0.08, 0.14, 1.06]} cor={i ? b : a} b={0.3} />{[0.12, 0.34, 0.56, 0.78].map((q) => <Cb key={q} p={[1.34, 0.26, -0.48 + q * 1.2]} a={[0.03, 0.36, 0.03]} cor="#C9CDD4" b={0.3} />)}<Cb p={[1.34, 0.45, 0]} a={[0.04, 0.04, 1.06]} cor="#C9CDD4" b={0.4} /></group>)}<Cb p={[-0.45, 2.47, 0]} a={[2.0, 0.08, 1.14]} cor="#8E9096" b={0.25} />{m ? <group position={[-0.55, 1.33, 0.05]}><Cb p={[0, 0.12, 0]} a={[1.1, 0.2, 0.62]} cor="#6E86B0" b={0.4} /><Cb p={[-0.42, 0.26, 0]} a={[0.22, 0.1, 0.5]} cor={PAPEL} b={0.6} /></group> : <group position={[-0.75, 1.33, 0.02]}><Cb p={[0, 0.14, 0]} a={[0.86, 0.2, 0.4]} cor="#6E86B0" b={0.4} /><Cb p={[0, 0.32, -0.17]} a={[0.86, 0.24, 0.12]} cor="#6E86B0" b={0.4} /></group>}{g ? <group><Boneco pos={[0.98, 0.1, 0.05]} rot={0.5} escala={0.5} surge={1} acende={0.2} mat="grafite" pose="aponta" /><Cb p={[1.02, 0.78, 0.34]} a={[0.2, 0.05, 0.05]} cor={PAPEL} b={0.8} /><Cb p={[1.14, 0.78, 0.34]} a={[0.06, 0.055, 0.055]} cor={AL} b={1.4} /></group> : null}{c ? <group><Boneco pos={[0.78, 1.32, 0.05]} rot={0.5} escala={0.5} surge={1} gravata acende={0.95} mat="aceso" pose="pe" /><Boneco pos={[1.12, 1.32, 0.2]} rot={-0.3} escala={0.5} surge={1} acende={0.6} mat="argila" pose="pe" /></group> : null}</group>;
/** Relógio de frente (centro em 0, raio 0.9): `h` hora. */
const Rel: React.FC<{ h: number; k: string }> = ({ h, k }) => <group><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.98, 0.98, 0.16, 56]} /><Mt cor={k} b={0.6} /></mesh><mesh position={[0, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.84, 0.84, 0.12, 56]} /><Mt cor={PAPEL} b={0.6} /></mesh>{Array.from({ length: 12 }, (_, i) => <Cb key={i} p={[0.7 * Math.sin((i * Math.PI) / 6), 0.7 * Math.cos((i * Math.PI) / 6), 0.13]} a={[0.06, 0.06, 0.03]} cor="#59606E" />)}<Cb p={[0.2 * Math.sin((h * Math.PI) / 6), 0.2 * Math.cos((h * Math.PI) / 6), 0.15]} a={[0.1, 0.5, 0.04]} cor="#2C3444" r={[0, 0, (-h * Math.PI) / 6]} /><Cb p={[0, 0.3, 0.17]} a={[0.07, 0.66, 0.04]} cor="#2C3444" /></group>;
/** Folha em pé (base em 0): `k` cor do selo. */
const Pol: React.FC<{ k: string; l?: number }> = ({ k, l = 4 }) => <group position={[0, 0.84, 0]} rotation={[-0.1, 0.18, 0]}><Cb p={[0, 0, 0]} a={[1.15, 1.56, 0.08]} cor={PAPEL} b={0.6} />{[0.52, 0.29, 0.06, -0.17].slice(0, l).map((y, i) => <Cb key={y} p={[i % 2 ? -0.1 : 0, y, 0.05]} a={[i % 2 ? 0.62 : 0.84, 0.07, 0.02]} cor="#8E9096" b={0.3} />)}<mesh position={[0.24, -0.5, 0.07]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.17, 0.17, 0.05, 30]} /><Mt cor={k} b={1} /></mesh></group>;
/** Lua (centro em 0). */
const Lua: React.FC = () => <mesh position={[1.85, 2.5, -0.9]}><sphereGeometry args={[0.24, 30, 30]} /><Mt cor={PAPEL} b={1} /></mesh>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iN = ini(tl, "noite") - 0.05, iC = ini(tl, "casa") - 0.05, iV = ini(tl, "virada") - 0.05, iW = c.v_fumando - 0.8, iA = ini(tl, "acao") - 0.05, iM = c.a_dez - 0.5, iB = c.a_baixo - 0.8, iZ = c.a_cinzeiro - 0.6, iQ = c.a_quarto - 0.8, iR = c.a_regimento - 0.8, iP = c.a_zelador - 1.4, iK = c.a_conversa - 2.3, iT = c.a_anote - 0.4, iJ = c.a_justica - 1.6, iD = ini(tl, "desfecho") - 0.05;
  const ac = (k: number) => t > k - 0.3;
  const RT: V3 = [0, -0.24, 0];
  const G0: V3 = [0, 0.08, 0];
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iN ? <group position={G0} rotation={RT}><Dua g b={ac(c.h_sala) ? AL : PAPEL} /><Fum t={t + 4} q={Math.min(1, 0.3 + t / 2.2)} k={ac(c.h_sala) ? AL : "#C9CDD4"} /></group> : null}
        {t > iN && t < iC ? <group position={G0} rotation={RT}><Lua /><Dua g v={ac(c.t_fuma) ? AL : "#59606E"} b={ac(c.t_janela) ? AL : PAPEL} /><Fum t={t} q={prog(t, c.t_sobe - 0.6, 1.7, ease.linear)} k="#C9CDD4" /></group> : null}
        {t > iC && t < iV ? <group position={G0} rotation={RT}><Lua /><Dua g a={ac(c.p_dele) ? "#6E86B0" : "#8E9096"} b={ac(c.p_sua) ? A.hex : PAPEL} /><Fum t={t} q={1} k="#C9CDD4" /></group> : null}
        {t > iV && t < iW ? <group position={[0, 1.18, 0]}><Rel h={3} k={ac(c.v_tres) ? A.hex : "#8E9096"} /></group> : null}
        {t > iW && t < iA ? <group position={G0} rotation={RT}><Dua c v={ac(c.v_fumando) ? A.hex : "#59606E"} /></group> : null}
        {t > iA && t < iM ? <group><Lua /><group position={[0, 1.18, 0]}><Rel h={9} k={ac(c.a_volte) ? A.hex : "#8E9096"} /></group></group> : null}
        {t > iM && t < iB ? <group position={G0} rotation={RT}><Lua /><Dua c b={ac(c.a_dez) ? A.hex : PAPEL} /></group> : null}
        {t > iB && t < iZ ? <group position={G0} rotation={RT}><Lua /><Dua c v={ac(c.a_baixo) ? A.hex : "#59606E"} /><group position={[1.75, 0.75 + 0.1 * Math.sin(t * 5), 0.3]}><Cb p={[0, 0.32, 0]} a={[0.12, 0.6, 0.12]} cor={A.hex} b={1} /><Cb p={[-0.12, 0.08, 0]} a={[0.12, 0.38, 0.12]} cor={A.hex} b={1} r={[0, 0, 0.785]} /><Cb p={[0.12, 0.08, 0]} a={[0.12, 0.38, 0.12]} cor={A.hex} b={1} r={[0, 0, -0.785]} /></group></group> : null}
        {t > iZ && t < iQ ? <group position={G0} rotation={RT}><mesh position={[0, 0.78, 0]}><cylinderGeometry args={[1.3, 1.3, 0.12, 56]} /><Mt cor="#8E9096" b={0.25} /></mesh><mesh position={[0, 0.38, 0]}><cylinderGeometry args={[0.13, 0.3, 0.76, 30]} /><Mt cor="#6E7480" b={0.2} /></mesh><mesh position={[0, 0.94, 0.1]}><cylinderGeometry args={[0.6, 0.46, 0.22, 48]} /><Mt cor={ac(c.a_cinzeiro) ? AL : PAPEL} b={0.7} /></mesh><mesh position={[0, 1.06, 0.1]}><cylinderGeometry args={[0.48, 0.48, 0.02, 48]} /><Mt cor="#2C3444" /></mesh><Cb p={[0.42, 1.16, 0.18]} a={[0.7, 0.11, 0.11]} cor={PAPEL} b={0.9} r={[0, 0.3, 0.22]} /><Cb p={[0.05, 1.08, 0.29]} a={[0.12, 0.12, 0.12]} cor={AL} b={1.3} r={[0, 0.3, 0.22]} />{Array.from({ length: 6 }, (_, i) => { const p = (t * 0.4 + i / 6) % 1; return <mesh key={i} position={[0.02 + 0.12 * Math.sin(p * 9 + i), 1.2 + 1.0 * p, 0.28]}><sphereGeometry args={[0.05 + 0.1 * p, 18, 18]} /><meshStandardMaterial color="#C9CDD4" emissive="#C9CDD4" emissiveIntensity={0.5} transparent opacity={0.8 * (1 - p)} /></mesh>; })}</group> : null}
        {t > iQ && t < iR ? <group position={G0} rotation={RT}><Lua /><Dua m b={ac(c.a_quarto) ? A.hex : PAPEL} v={t > c.a_quarto + 1.1 ? AL : "#59606E"} /></group> : null}
        {t > iR && t < iP ? <group position={G0} rotation={RT}><group scale={1.24}><Pol k={ac(c.a_regimento) ? A.hex : "#C9CDD4"} l={Math.floor(1 + 3.4 * prog(t, iR, 1.2, ease.linear))} /></group></group> : null}
        {t > iP && t < iK ? <group position={G0} rotation={RT}><Boneco pos={[-1.0, 0, 0.3]} rot={0.6} escala={1.3} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /><Cb p={[0.75, 0.42, 0.45]} a={[1.5, 0.84, 0.5]} cor="#6E7480" b={0.25} /><Boneco pos={[0.85, 0, -0.35]} rot={-0.4} escala={1.3} surge={1} acende={ac(c.a_zelador) ? 0.9 : 0.2} mat={ac(c.a_zelador) ? "aceso" : "grafite"} pose="pe" /></group> : null}
        {t > iK && t < iT ? <group position={G0} rotation={RT}><Cb p={[0, 1.05, -0.6]} a={[3.3, 2.1, 0.1]} cor={PAPEL} b={0.35} />{[-0.9, 0.9].map((x) => <Cb key={x} p={[x, 0.86, -0.52]} a={[0.86, 1.72, 0.06]} cor="#6E86B0" b={0.3} />)}<Boneco pos={[-0.85, 0, 0.2]} rot={0.8} escala={1.1} surge={1} acende={0.95} mat="aceso" pose="aponta" /><Boneco pos={[0.85, 0, 0.2]} rot={-0.8} escala={1.1} surge={1} acende={ac(c.a_conversa) ? 0.95 : 0.2} mat={ac(c.a_conversa) ? "aceso" : "grafite"} pose="pe" /></group> : null}
        {t > iT && t < iJ ? <group position={G0} rotation={RT}><group position={[-0.8, 0, 0]} scale={1.14}><Pol k={A.hex} l={Math.floor(1 + 3.4 * prog(t, c.a_anote, 1.8, ease.linear))} /></group><group position={[1.05, 1.0, 0.1]} scale={0.78}><Rel h={9} k={t > c.a_anote + 1.0 ? A.hex : "#8E9096"} /></group></group> : null}
        {t > iJ && t < iD ? <group position={G0} rotation={RT}><mesh position={[0.5, 0.14, 0.2]}><cylinderGeometry args={[0.72, 0.8, 0.28, 48]} /><Mt cor="#8E9096" b={0.3} /></mesh><group position={[0.5, 0.86, 0.2]} rotation={[0, 0, 0.5 - 0.42 * prog(t, c.a_justica - 0.35, 0.3, ease.in)]}><mesh position={[0, 0, 0]}><cylinderGeometry args={[0.3, 0.3, 0.86, 40]} /><Mt cor={ac(c.a_justica) ? A.hex : "#A98A6A"} b={0.6} /></mesh><mesh position={[-0.95, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.09, 0.09, 1.6, 26]} /><Mt cor="#A98A6A" b={0.35} /></mesh></group></group> : null}
        {t > iD ? <group position={G0} rotation={RT}><Lua /><Dua g a={ac(c.d_parede) && !ac(c.d_fumaca) ? A.hex : "#8E9096"} b={ac(c.d_fumaca) ? AL : ac(c.d_parede) ? A.hex : PAPEL} /><Fum t={t} q={prog(t, c.d_fumaca - 0.9, 1.3, ease.linear)} k="#C9CDD4" /></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iM && t < iB ? 0.5 : 0} />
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
  const T: V3 = [0.0, 2.98, -0.4];
  return [
    { id: "h1", pos: T, texto: "NA SUA SALA", tom: "alerta", p: ate(c.h_sala - 0.2, c.t_nove - 0.5) },
    { id: "t1", pos: T, texto: "E ENTRA PELA JANELA", tom: "alerta", p: ate(c.t_janela - 0.2, c.p_dele - 0.8) },
    { id: "p1", pos: T, texto: "E AGORA?", tom: "alerta", p: ate(c.p_sua + 0.4, c.v_tres - 0.9) },
    { id: "v1", pos: T, texto: "NINGUÉM FUMANDO", tom: "acento", p: ate(c.v_fumando - 0.2, c.a_volte - 1.0) },
    { id: "a1", pos: T, texto: "ANTES DA PROPOSTA", tom: "acento", p: ate(c.a_volte - 0.3, c.a_dez - 0.6) },
    { id: "a2", pos: T, texto: "SINTA O AR", tom: "acento", p: ate(c.a_dez + 0.7, c.a_baixo - 0.9) },
    { id: "a5", pos: T, texto: "DE QUAL VARANDA?", tom: "alerta", p: ate(c.a_quarto + 1.1, c.a_regimento - 0.9) },
    { id: "a6", pos: T, texto: "FALA DE CIGARRO?", tom: "acento", p: ate(c.a_regimento + 0.5, c.a_zelador - 1.6) },
    { id: "a8", pos: T, texto: "COMECE PELA CONVERSA", tom: "acento", p: ate(c.a_conversa - 0.5, c.a_anote - 0.5) },
    { id: "a9", pos: T, texto: "DIA, HORA E SÍNDICO", tom: "acento", p: ate(c.a_anote + 0.5, c.a_justica - 1.8) },
    { id: "a10", pos: T, texto: "A ANOTAÇÃO AJUDA", tom: "acento", p: ate(c.a_justica + 0.4, c.d_parede - 0.9) },
    { id: "z1", pos: T, texto: "A PAREDE SEPARA", tom: "acento", p: ate(c.d_parede - 0.2, c.d_fumaca - 0.6) },
    { id: "z2", pos: T, texto: "A FUMAÇA PASSA", tom: "alerta", p: ate(c.d_fumaca - 0.1, c.cta_quer + 0.1) },
  ];
};
