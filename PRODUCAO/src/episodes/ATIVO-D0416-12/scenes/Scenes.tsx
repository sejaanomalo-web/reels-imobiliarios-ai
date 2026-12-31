import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0416-12 — "E se o seu cliente dormisse de dia?" (grade 16/04/2027 · 12h · E SE…? · Maquete 3D).
 * Cama no sol → sai do plantão às oito → visita às sete da noite, silêncio → portão da escola às dez → mesmo imóvel, outro horário → a que horas dorme e volte → janela fechada, calados → escola, oficina, ônibus, obra → sol na cama → cortina → porteiro e caminhão → cabeceira e elevador → troca dos quartos → olhos fechados.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Ele dorme <G>de dia</G></> },
  { de: ini(tl, "plantao") + 0.1, atm: "explicacao", chip: "8 DA MANHÃ", titulo: <>Saiu <G>do plantão</G></> },
  { de: c.t_sete - 1.0, atm: "explicacao", chip: "A VISITA FOI ÀS 19H", titulo: <>Silêncio <G>total</G></> },
  { de: ini(tl, "escola") + 0.1, atm: "tensao", chip: "DIA SEGUINTE · 10H", titulo: <>O portão <G>abriu</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "O QUE MUDOU", titulo: <>Só <G>o horário</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "1 · PERGUNTE", titulo: <>Dorme <G>a que horas?</G></> },
  { de: c.a_janela - 0.9, atm: "explicacao", chip: "2 · UM MINUTO", titulo: <>Fiquem <G>calados</G></> },
  { de: c.a_ouve - 0.7, atm: "tensao", chip: "ESCUTE", titulo: <>O que <G>se ouve?</G></> },
  { de: c.a_luz - 0.6, atm: "dilema", chip: "3 · A LUZ", titulo: <>Sol <G>na cama?</G></> },
  { de: c.a_cortina - 0.9, atm: "solucao", chip: "TESTE", titulo: <>Dá para <G>escurecer?</G></> },
  { de: c.a_porteiro - 0.7, atm: "explicacao", chip: "4 · O PORTEIRO", titulo: <>Quem <G>passa cedo?</G></> },
  { de: c.a_cabeceira - 1.1, atm: "dilema", chip: "5 · A PAREDE", titulo: <>E do <G>outro lado?</G></> },
  { de: c.a_troquem - 0.6, atm: "solucao", chip: "SE DER", titulo: <>Troquem <G>os quartos</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A LIÇÃO", titulo: <>Silêncio <G>tem hora</G></> },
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
  { t: c.h_cliente, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_dia, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_plantao, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_sete, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_silencio, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_portao, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_janela, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_imovel, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_sono, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_horas, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_volte, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_janela, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_ouve, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_onibus, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_luz, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cortina, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_porteiro, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_caminhao, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cabeceira, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_elevador, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_troquem, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_silencio, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_olhos, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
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
/** Relógio de parede (centro em 0): `h` hora, `k` cor do aro. */
const Rgo: React.FC<{ p: V3; h: number; k: string; e?: number }> = ({ p, h, k, e = 1 }) => <group position={p} scale={e}><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.5, 0.5, 0.12, 48]} /><Mt cor={k} b={0.6} /></mesh><mesh position={[0, 0, 0.05]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.42, 0.42, 0.06, 48]} /><Mt cor={PAPEL} b={0.7} /></mesh>{Array.from({ length: 12 }, (_, i) => <Cb key={i} p={[0.35 * Math.sin((i * Math.PI) / 6), 0.35 * Math.cos((i * Math.PI) / 6), 0.09]} a={[0.03, 0.07, 0.02]} cor="#59606E" r={[0, 0, (-i * Math.PI) / 6]} />)}<group position={[0, 0, 0.1]} rotation={[0, 0, (-h * Math.PI) / 6]}><Cb p={[0, 0.1, 0]} a={[0.05, 0.24, 0.02]} cor="#2C3444" /></group><group position={[0, 0, 0.12]} rotation={[0, 0, -h * 2 * Math.PI]}><Cb p={[0, 0.15, 0]} a={[0.035, 0.34, 0.02]} cor="#2C3444" /></group></group>;
/** Cama com pessoa (cabeceira em z = 0, comprimento para +z): `g` gente, `k` manta. */
const Cma: React.FC<{ p: V3; e?: number; r?: number; g?: boolean; k?: string; cb?: string }> = ({ p, e = 1, r = 0, g = true, k = "#6E86B0", cb = "#A98A6A" }) => <group position={p} rotation={[0, r, 0]} scale={e}><Cb p={[0, 0.42, 0.04]} a={[1.12, 0.84, 0.1]} cor={cb} b={0.4} /><Cb p={[0, 0.2, 0.78]} a={[1.04, 0.24, 1.4]} cor="#59606E" b={0.25} /><Cb p={[0, 0.38, 0.78]} a={[1.0, 0.16, 1.36]} cor={PAPEL} b={0.5} /><Cb p={[0, 0.5, 0.3]} a={[0.62, 0.12, 0.28]} cor="#C9CDD4" b={0.6} />{g ? <group><mesh position={[0, 0.64, 0.32]}><sphereGeometry args={[0.15, 26, 26]} /><Mt cor="#A98A6A" b={0.45} /></mesh><mesh position={[0, 0.5, 0.9]} scale={[1.5, 0.75, 3]}><sphereGeometry args={[0.24, 26, 26]} /><Mt cor={k} b={0.5} /></mesh></group> : <Cb p={[0, 0.48, 0.98]} a={[1.02, 0.08, 0.96]} cor={k} b={0.5} />}</group>;
/** Quarto com janela e cama (base em 0): `sol` facho 0–1, `co` cortina 0–1, `vi` cor do vidro. */
export const Qto: React.FC<{ sol?: number; co?: number; vi?: string; g?: boolean; k?: string; cb?: string; jk?: string; children?: React.ReactNode }> = ({ sol = 0, co = 0, vi = "#DDE6F0", g = true, k, cb, jk = "#8E9096", children }) => <group><Cb p={[0, 0.05, 0.1]} a={[3.4, 0.1, 1.9]} cor="#C9CDD4" b={0.16} /><Cb p={[0, 1.12, -0.86]} a={[3.4, 2.1, 0.1]} cor={PAPEL} b={0.26} /><Cb p={[-0.95, 1.3, -0.78]} a={[1.12, 1.06, 0.08]} cor={jk} b={0.4} /><Cb p={[-0.95, 1.3, -0.73]} a={[0.96, 0.9, 0.05]} cor={vi} b={vi === "#2C3444" ? 0.2 : 0.9} /><Cb p={[-0.95, 1.3, -0.69]} a={[0.05, 0.9, 0.04]} cor={jk} /><Cb p={[-0.95, 1.92, -0.64]} a={[1.44, 0.05, 0.05]} cor="#59606E" />{[-1, 1].map((d) => <Cb key={d} p={[-0.95 + d * (0.62 - 0.32 * co), 1.28, -0.62]} a={[0.16 + 0.52 * co, 1.22, 0.07]} cor={co > 0.6 ? A.hex : "#6E7480"} b={0.35} />)}{sol > 0.01 ? <group>{[0, 1, 2, 3].map((q) => <mesh key={q} position={[-0.62 + (q % 2) * 0.5 + (q > 1 ? 0.18 : 0), 0.115, -0.2 + (q > 1 ? 0.42 : 0)]} rotation={[0, 0.3, 0]} scale={[1, 1, Math.max(0.01, sol)]}><boxGeometry args={[0.42, 0.02, 0.34]} /><meshStandardMaterial color="#F4F4F2" emissive="#F4F4F2" emissiveIntensity={1.1 * sol} /></mesh>)}{g ? null : [0, 1].map((q) => <mesh key={q} position={[0.5 + q * 0.44, 0.69, 0.3]} rotation={[0, 0.3, 0]} scale={[1, 1, Math.max(0.01, sol)]}><boxGeometry args={[0.36, 0.03, 0.62]} /><meshStandardMaterial color="#F4F4F2" emissive="#F4F4F2" emissiveIntensity={1.1 * sol} /></mesh>)}</group> : null}<Cma p={[0.75, 0.1, -0.78]} e={1.08} g={g} k={k} cb={cb} />{children}</group>;
/** Escola com portão que abre: `a` 0–1. */
const Esl: React.FC<{ a: number; j: string }> = ({ a, j }) => <group><Cb p={[0, 1.2, -0.8]} a={[3.3, 2.2, 0.3]} cor={PAPEL} b={0.3} />{[-1.1, 0, 1.1].map((x) => <Cb key={x} p={[x, 1.72, -0.62]} a={[0.7, 0.62, 0.06]} cor={x === 0 ? j : "#6E86B0"} b={x === 0 ? 0.9 : 0.5} />)}<Cb p={[-1.62, 0.55, 0.35]} a={[0.18, 1.1, 0.18]} cor="#59606E" b={0.3} /><Cb p={[1.62, 0.55, 0.35]} a={[0.18, 1.1, 0.18]} cor="#59606E" b={0.3} />{[-1, 1].map((d) => <group key={d} position={[d * (0.78 + 0.78 * a), 0, 0.35]}>{Array.from({ length: 6 }, (_, i) => <Cb key={i} p={[-0.62 + i * 0.25, 0.5, 0]} a={[0.06, 0.9, 0.06]} cor={AL} b={0.7} />)}<Cb p={[0, 0.9, 0]} a={[1.42, 0.07, 0.08]} cor={AL} b={0.7} /><Cb p={[0, 0.14, 0]} a={[1.42, 0.07, 0.08]} cor={AL} b={0.7} /></group>)}</group>;
/** Ônibus pequeno (base em 0). */
const Onb: React.FC<{ k: string; e?: number }> = ({ k, e = 1 }) => <group scale={e}><Cb p={[0, 0.4, 0]} a={[1.0, 0.5, 0.42]} cor={k} b={0.5} />{[-0.3, 0, 0.3].map((x) => <Cb key={x} p={[x, 0.5, 0.22]} a={[0.22, 0.2, 0.03]} cor="#DDE6F0" b={0.8} />)}{[-0.3, 0.3].map((x) => <mesh key={x} position={[x, 0.13, 0.2]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.12, 0.12, 0.08, 24]} /><Mt cor="#2C3444" b={0.3} /></mesh>)}</group>;
/** Caminhão do gás (base em 0). */
const Cgs: React.FC<{ x: number }> = ({ x }) => <group position={[x, 0, 0.45]}><Cb p={[0.72, 0.52, 0]} a={[0.46, 0.66, 0.6]} cor={A.hex} b={0.45} /><Cb p={[0.86, 0.66, 0.01]} a={[0.2, 0.26, 0.62]} cor="#DDE6F0" b={0.8} /><Cb p={[-0.1, 0.24, 0]} a={[1.24, 0.12, 0.6]} cor="#59606E" b={0.3} />{[0, 1, 2, 3].map((i) => <group key={i} position={[-0.56 + i * 0.3, 0.52, 0]}><mesh><cylinderGeometry args={[0.13, 0.13, 0.42, 26]} /><Mt cor="#C9CDD4" b={0.5} /></mesh><mesh position={[0, 0.25, 0]}><cylinderGeometry args={[0.06, 0.06, 0.08, 18]} /><Mt cor="#59606E" /></mesh></group>)}{[-0.45, 0.65].map((q) => <mesh key={q} position={[q, 0.16, 0.28]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.16, 0.16, 0.1, 26]} /><Mt cor="#2C3444" b={0.3} /></mesh>)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iP = ini(tl, "plantao") - 0.05, iN = c.t_sete - 1.1, iE = ini(tl, "escola") - 0.05, iV = ini(tl, "virada") - 0.05, iH = ini(tl, "acao") - 0.05, iJ = c.a_janela - 1.0, iO = c.a_ouve - 0.8, iL = c.a_luz - 0.7, iC = c.a_cortina - 1.0, iT = c.a_porteiro - 0.8, iB = c.a_cabeceira - 1.2, iX = c.a_troquem - 0.65, iD = ini(tl, "desfecho") - 0.05;
  const ac = (k: number) => t > k - 0.3;
  const RT: V3 = [0, -0.2, 0];
  const G0: V3 = [0, 0.08, 0];
  const tr = prog(t, c.a_troquem - 0.1, 1.1, ease.inOut);
  const el = 0.5 + 0.5 * Math.sin(t * 2.2);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iP ? <group position={G0} rotation={RT}><Qto sol={prog(t, c.h_dia - 0.5, 0.6)} k={ac(c.h_dia) ? AL : "#6E86B0"}><Rgo p={[0.75, 1.72, -0.76]} h={10} k={ac(c.h_dia) ? AL : "#59606E"} e={0.6} /></Qto></group> : null}
        {t > iP && t < iN ? <group position={G0} rotation={RT}><Rgo p={[-0.85, 1.3, -0.2]} h={8} k={ac(c.t_plantao) ? A.hex : "#59606E"} e={1.7} /><Boneco pos={[1.5 - 0.7 * prog(t, iP, 1.4), 0, 0.3]} rot={-0.6} escala={1.35} surge={1} acende={0.9} mat="aceso" pose="pe" /><group position={[1.62 - 0.7 * prog(t, iP, 1.4), 0.8, 0.74]}><Cb p={[0, 0, 0]} a={[0.46, 0.34, 0.2]} cor={PAPEL} b={0.6} /><Cb p={[0, 0, 0.11]} a={[0.2, 0.06, 0.02]} cor={A.hex} b={0.9} /><Cb p={[0, 0, 0.11]} a={[0.06, 0.2, 0.02]} cor={A.hex} b={0.9} /></group></group> : null}
        {t > iN && t < iE ? <group position={G0} rotation={RT}><mesh position={[-1.55, 2.3, -0.9]}><sphereGeometry args={[0.26, 30, 30]} /><Mt cor={PAPEL} b={1} /></mesh><Predio pos={[0.75, 0, -0.35]} surge={1} acende={0.2} /><Rgo p={[-0.85, 1.0, 0.2]} h={7} k={ac(c.t_sete) ? A.hex : "#59606E"} e={1.35} /></group> : null}
        {t > iE && t < iV ? <group position={G0} rotation={RT}><Esl a={prog(t, c.p_portao - 0.2, 0.9)} j={ac(c.p_janela) ? AL : "#6E86B0"} />{ac(c.p_portao) ? [-0.45, 0, 0.45].map((x, i) => <Boneco key={x} pos={[x, 0, 0.55 + 0.35 * prog(t, c.p_portao + 0.2 * i, 0.9)]} rot={0} escala={0.62} surge={prog(t, c.p_portao + 0.15 * i, 0.4)} acende={0.2} mat="argila" pose="bracos" />) : null}</group> : null}
        {t > iV && t < iH ? <group position={G0} rotation={RT}><Qto sol={0.7} k={ac(c.v_sono) ? AL : "#6E86B0"}><Rgo p={[0.75, 1.72, -0.76]} h={19 - 9 * prog(t, c.v_imovel, 1.7, ease.inOut)} k={ac(c.v_sono) ? AL : A.hex} e={0.72} /></Qto></group> : null}
        {t > iH && t < iJ ? <group position={G0} rotation={RT}><Rgo p={[0, 1.2, -0.45]} h={8 + 2 * prog(t, c.a_horas, 0.9)} k={ac(c.a_horas) ? A.hex : "#59606E"} e={1.7} /><Boneco pos={[-1.35, 0, 0.35]} rot={0.6} escala={1.1} surge={1} gravata acende={0.2} mat="argila" pose="aponta" /><Boneco pos={[1.35, 0, 0.35]} rot={-0.6} escala={1.1} surge={1} acende={ac(c.a_volte) ? 0.9 : 0.2} mat={ac(c.a_volte) ? "aceso" : "grafite"} pose="pe" /></group> : null}
        {t > iJ && t < iO ? <group position={G0} rotation={RT}><Qto g={false} jk={ac(c.a_janela) ? A.hex : "#8E9096"}><Boneco pos={[-0.75, 0.1, 0.35]} rot={0.2} escala={0.95} surge={1} gravata acende={0.2} mat="argila" pose="pe" /><Boneco pos={[-0.1, 0.1, 0.55]} rot={-0.2} escala={0.95} surge={1} acende={0.2} mat="grafite" pose="pe" /></Qto></group> : null}
        {t > iO && t < iL ? <group position={G0} rotation={RT}>{[-1.5, -0.5, 0.5, 1.5].map((x, i) => { const o = t > c.a_ouve + 0.1 + i * 0.42; return <group key={x} position={[x, 0, 0]}><mesh position={[0, 0.26, 0]}><cylinderGeometry args={[0.42, 0.46, 0.52, 36]} /><Mt cor={o ? AL : "#6E7480"} b={0.35} /></mesh><group position={[0, 0.54, 0]}>{i === 0 ? <group><Cb p={[0, 0.3, 0]} a={[0.6, 0.6, 0.4]} cor={PAPEL} b={0.5} /><Cb p={[0, 0.66, 0]} a={[0.7, 0.1, 0.5]} cor="#6E86B0" b={0.5} /><Cb p={[0, 0.18, 0.21]} a={[0.18, 0.34, 0.03]} cor="#59606E" /></group> : i === 1 ? <group rotation={[0, 0, 0.5]}><Cb p={[0, 0.42, 0]} a={[0.13, 0.72, 0.1]} cor="#C9CDD4" b={0.6} />{[-1, 1].map((d) => <Cb key={d} p={[d * 0.12, 0.88, 0]} a={[0.1, 0.26, 0.1]} cor="#C9CDD4" b={0.6} />)}<Cb p={[0, 0.76, 0]} a={[0.32, 0.1, 0.1]} cor="#C9CDD4" b={0.6} /></group> : i === 2 ? <Onb k="#6E86B0" e={0.82} /> : <group><mesh position={[0, 0.36, 0]}><coneGeometry args={[0.26, 0.72, 30]} /><Mt cor={AL} b={0.6} /></mesh><mesh position={[0, 0.34, 0]}><cylinderGeometry args={[0.135, 0.175, 0.13, 30]} /><Mt cor={PAPEL} b={0.8} /></mesh><Cb p={[0, 0.03, 0]} a={[0.6, 0.06, 0.6]} cor={AL} b={0.6} /></group>}</group></group>; })}</group> : null}
        {t > iL && t < iC ? <group position={G0} rotation={RT}><Qto g={false} sol={prog(t, c.a_luz - 0.2, 0.7)} k={t > c.a_luz + 0.9 ? AL : "#6E86B0"} /></group> : null}
        {t > iC && t < iT ? <group position={G0} rotation={RT}><Qto g={false} sol={1 - prog(t, c.a_cortina - 0.3, 0.8)} co={prog(t, c.a_cortina - 0.3, 0.8)} k={ac(c.a_cortina + 0.4) ? A.hex : "#6E86B0"} /></group> : null}
        {t > iT && t < iB ? <group position={G0} rotation={RT}><Cb p={[-1.35, 0.8, -0.5]} a={[1.0, 1.6, 0.9]} cor={PAPEL} b={0.3} /><Cb p={[-1.35, 1.0, -0.04]} a={[0.66, 0.6, 0.05]} cor="#6E86B0" b={0.6} /><Cb p={[-1.35, 1.66, -0.5]} a={[1.2, 0.12, 1.1]} cor="#59606E" b={0.3} /><Boneco pos={[-0.55, 0, 0.1]} rot={0.4} escala={1.1} surge={1} acende={ac(c.a_porteiro) ? 0.9 : 0.2} mat={ac(c.a_porteiro) ? "aceso" : "grafite"} pose="aponta" /><Cgs x={2.6 - 1.9 * prog(t, c.a_caminhao - 0.5, 1.2)} /></group> : null}
        {t > iB && t < iX ? <group position={G0} rotation={RT}><Cb p={[0, 1.1, -0.1]} a={[0.14, 2.1, 1.7]} cor={ac(c.a_cabeceira) ? A.hex : PAPEL} b={0.4} /><Cma p={[-0.1, 0, 0.0]} r={-Math.PI / 2} e={1.02} /><group position={[0.78, 0, -0.1]}><Cb p={[-0.5, 1.1, 0]} a={[0.06, 2.1, 0.06]} cor="#8E9096" /><Cb p={[0.5, 1.1, 0]} a={[0.06, 2.1, 0.06]} cor="#8E9096" /><Cb p={[0, 2.15, 0]} a={[1.1, 0.1, 0.9]} cor="#59606E" b={0.3} /><Cb p={[0, 0.5 + 0.95 * el, 0]} a={[0.86, 0.94, 0.7]} cor={ac(c.a_elevador) ? AL : "#6E86B0"} b={0.5} /><Cb p={[0, 0.5 + 0.95 * el, 0.36]} a={[0.03, 0.86, 0.03]} cor="#2C3444" /></group></group> : null}
        {t > iX && t < iD ? <group position={G0} rotation={RT}><Cb p={[0, 0.05, 0]} a={[3.7, 0.1, 2.0]} cor="#C9CDD4" b={0.16} /><Cb p={[0, 0.65, -0.98]} a={[3.7, 1.2, 0.08]} cor={PAPEL} b={0.3} /><Cb p={[0.45, 0.65, 0]} a={[0.08, 1.2, 1.95]} cor={PAPEL} b={0.3} /><Cb p={[-0.75, 0.78, -0.92]} a={[1.1, 0.6, 0.06]} cor={AL} b={0.7} /><Cb p={[1.15, 0.78, -0.92]} a={[0.5, 0.5, 0.06]} cor={tr > 0.8 ? A.hex : "#59606E"} b={0.5} /><Cma p={[-0.75 + 1.9 * tr, 0.1 + 1.25 * Math.sin(Math.PI * tr), -0.75]} e={0.92} k={tr > 0.8 ? A.hex : "#6E86B0"} />{tr > 0.85 ? <group position={[-0.75, 0.1, 0]}><Cb p={[0, 0.42, 0]} a={[0.95, 0.08, 0.5]} cor="#A98A6A" b={0.35} />{[-0.4, 0.4].map((x) => <Cb key={x} p={[x, 0.2, 0]} a={[0.07, 0.4, 0.44]} cor="#A98A6A" b={0.3} />)}<Cb p={[0, 0.68, -0.08]} a={[0.46, 0.32, 0.05]} cor="#2C3444" b={0.5} /></group> : null}</group> : null}
        {t > iD ? <group position={G0} rotation={RT}><Qto co={1} k={ac(c.d_olhos) ? A.hex : "#6E86B0"} vi="#2C3444"><Rgo p={[0.75, 1.72, -0.76]} h={10} k={A.hex} e={0.6} /></Qto></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iC && t < iT ? 0.5 : 0} />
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
    { id: "p1", pos: T, texto: "EMBAIXO DA JANELA", tom: "alerta", p: ate(c.p_janela - 0.4, c.v_imovel - 0.4) },
    { id: "v1", pos: T, texto: "MESMO QUARTO", tom: "acento", p: ate(c.v_imovel - 0.1, c.v_sono - 0.4) },
    { id: "a1", pos: T, texto: "VOLTE NESSA HORA", tom: "acento", p: ate(c.a_volte - 0.1, c.a_janela - 1.1) },
    { id: "a2", pos: T, texto: "JANELA FECHADA", tom: "acento", p: ate(c.a_janela - 0.1, c.a_ouve - 0.9) },
    { id: "a4", pos: T, texto: "CORTINA QUE ESCURECE", tom: "acento", p: ate(c.a_cortina - 0.1, c.a_porteiro - 0.9) },
    { id: "a5", pos: T, texto: "CAMINHÃO DO GÁS", tom: "alerta", p: ate(c.a_caminhao - 0.1, c.a_cabeceira - 1.3) },
    { id: "a6", pos: T, texto: "ELEVADOR", tom: "alerta", p: ate(c.a_elevador - 0.2, c.a_troquem - 0.7) },
    { id: "a7", pos: T, texto: "O MENOR É MAIS QUIETO", tom: "acento", p: ate(c.a_troquem + 1.8, c.d_silencio - 0.4) },
    { id: "z1", pos: T, texto: "NA HORA DELE", tom: "acento", p: ate(c.d_olhos - 1.2, c.cta_quer + 0.1) },
  ];
};
