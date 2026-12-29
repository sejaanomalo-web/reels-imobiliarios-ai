import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0222-12 — "E se toda visita tivesse um detector de mentiras?" (grade 22/02/2027 · 12h · E SE…? · Maquete 3D).
 * Máquina na mesa → luz verde → três frases e a luz vermelha → o cliente apita por dentro → um fato no lugar de cada frase → a verdade não apita.
 * Máquina imaginária; frases de exemplo.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Um detector <G>na visita</G></> },
  { de: ini(tl, "frases") + 0.1, atm: "tensao", chip: "FRASES PRONTAS", titulo: <>Ele acende <G>vermelho</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dados", chip: "SEM MÁQUINA", titulo: <>Ele apita <G>por dentro</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "TROQUE", titulo: <>Frase vira <G>fato</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "LUZ VERDE", titulo: <>A verdade <G>não apita</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.0, 1.3), fov: 40 },
  { t: c.h_visita, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_detector, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_mesa, ...est(0, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_verde, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_porta, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_interessada, ...est(0, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_ultima, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_real, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_apita, ...est(0, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_maquina, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_frases, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_dentro, ...est(0, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_fato, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_quinta, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_tabela, ...est(0, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_ligue, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_nenhum, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_verde, ...est(0, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_apressa, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_apita, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Lâmpada: `v` 0 verde, 1 vermelha; `f` força do brilho. */
const Lamp: React.FC<{ p: V3; r: number; v: number; f?: number }> = ({ p, r, v, f = 0.9 }) => <mesh position={p}><sphereGeometry args={[r, 24, 16]} /><meshStandardMaterial color={v > 0.5 ? DS.cor.alerta.hex : A.hex} emissive={v > 0.5 ? DS.cor.alerta.hex : A.hex} emissiveIntensity={f} roughness={0.5} /></mesh>;
/** Detector (~0,9 de largura): `v` 0–1 vermelho, `tr` tremor em x, `ag` agulha −1..1. */
export const Maq: React.FC<{ v: number; tr?: number; ag?: number }> = ({ v, tr = 0, ag = -0.6 }) => <group position={[tr, 0, 0]}><Cb p={[0, 0.34, 0]} a={[0.94, 0.68, 0.6]} cor="#C9CDD4" /><Cb p={[0, 0.38, 0.31]} a={[0.7, 0.4, 0.03]} cor={PAPEL} b={0.35} />{[-0.24, -0.12, 0, 0.12, 0.24].map((x) => <Cb key={x} p={[x, 0.5 - Math.abs(x) * 0.25, 0.335]} a={[0.03, 0.08, 0.02]} cor="#3A4A60" r={[0, 0, -x * 1.6]} />)}<group position={[0, 0.24, 0.345]} rotation={[0, 0, -ag * 0.8]}><Cb p={[0, 0.12, 0]} a={[0.03, 0.25, 0.02]} cor={v > 0.5 ? DS.cor.alerta.hex : "#1B2433"} b={v > 0.5 ? 0.6 : 0} /></group><Cb p={[0, 0.74, 0]} a={[0.3, 0.12, 0.3]} cor="#59606E" /><Lamp p={[0, 0.98, 0]} r={0.2} v={v} f={0.9} /></group>;
/** Mesa baixa. */
const Msa: React.FC = () => <group><Cb p={[0, 0.5, 0]} a={[1.5, 0.08, 0.85]} cor="#8E9096" />{[-0.65, 0.65].map((x) => [-0.32, 0.32].map((z) => <Cb key={`${x}${z}`} p={[x, 0.24, z]} a={[0.08, 0.48, 0.08]} cor="#59606E" />))}</group>;
/** Porta com batente: `ab` 0–1 aberta. */
const Prt: React.FC<{ ab: number }> = ({ ab }) => <group><Cb p={[-0.42, 0.95, 0]} a={[0.09, 1.9, 0.14]} cor={PAPEL} /><Cb p={[0.42, 0.95, 0]} a={[0.09, 1.9, 0.14]} cor={PAPEL} /><Cb p={[0, 1.92, 0]} a={[0.93, 0.09, 0.14]} cor={PAPEL} /><group position={[-0.37, 0, 0]} rotation={[0, -1.25 * ab, 0]}><Cb p={[0.37, 0.93, 0]} a={[0.74, 1.84, 0.06]} cor="#59606E" /></group></group>;
/** Quadro em pé com a tabela: `n` linhas acesas 0–4. */
const Qdt: React.FC<{ n: number }> = ({ n }) => <group><Cb p={[0, 0.95, 0]} a={[1.15, 1.35, 0.08]} cor={PAPEL} b={0.25} />{[0, 1, 2, 3].map((i) => [0, 1, 2].map((k) => <Cb key={`${i}${k}`} p={[-0.34 + k * 0.34, 1.42 - i * 0.3, 0.06]} a={[0.26, 0.18, 0.03]} cor={n > i ? (i === 1 && k === 2 ? A.hex : "#8E9096") : "#C9CDD4"} b={n > i && i === 1 && k === 2 ? 0.6 : 0.05} />))}</group>;
/** Celular em pé: `on` 0–1 aceso. */
const Clr: React.FC<{ on: number }> = ({ on }) => <group><Cb p={[0, 0.85, 0]} a={[0.85, 1.55, 0.1]} cor="#1B2433" /><Cb p={[0, 0.87, 0.06]} a={[0.72, 1.3, 0.02]} cor={on > 0.5 ? A.hex : "#3A4A60"} b={on > 0.5 ? 0.5 : 0.1} /><Cb p={[0, 0.95, 0.08]} a={[0.3, 0.3, 0.02]} cor={PAPEL} b={0.4} /></group>;
/** Folhinha: dia aceso `on`. */
const Fol: React.FC<{ on: number }> = ({ on }) => <group><Cb p={[0, 0.9, 0]} a={[1.1, 1.05, 0.08]} cor={PAPEL} b={0.25} /><Cb p={[0, 1.34, 0.05]} a={[1.1, 0.2, 0.03]} cor="#59606E" />{Array.from({ length: 10 }, (_, i) => <Cb key={i} p={[-0.4 + (i % 5) * 0.2, 1.02 - Math.floor(i / 5) * 0.32, 0.06]} a={[0.14, 0.2, 0.03]} cor={i === 3 && on > 0.5 ? A.hex : "#8E9096"} b={i === 3 && on > 0.5 ? 0.7 : 0.05} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const g = (a: number, b: number) => prog(t, a, 0.35, ease.out) * (1 - prog(t, b - 0.2, 0.25));
  const iV = c.v_maquina - 1.1, iA = c.a_fato - 1.7, iG = c.a_gente - 0.35, iT = c.a_ultima, iL = c.a_baixa - 0.9, iN = c.a_nenhum - 1.1, iD = c.d_apressa - 1.2;
  const s1 = 1 - prog(t, iV - 0.2, 0.25), s2 = g(iV, iA), s3 = prog(t, iA, 0.35, ease.out) * (1 - prog(t, iD - 0.2, 0.25)), s4 = prog(t, iD, 0.4, ease.out);
  const pul = (a: number, b: number) => (t > a && t < b ? 1 : 0);
  const verm = Math.max(pul(c.p_interessada + 1.0, c.p_ultima - 0.55), pul(c.p_ultima + 0.95, c.p_real - 1.2), pul(c.p_real + 0.45, iV + 1));
  const api = t > c.p_apita - 0.5 && t < iV + 0.2 ? 0.045 * Math.sin(t * 60) : 0, hk = pul(c.h_detector - 0.3, c.h_detector + 0.75);
  const ent = prog(t, c.t_porta - 0.9, 0.8, ease.inOut), dv = prog(t, c.v_dentro - 0.7, 0.2);
  const fala = verm > 0.5 || (t > c.p_interessada - 1.2 && t < iV) || t > c.t_porta;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, -0.02, 0]} a={[4.9, 0.05, 3.4]} cor="#59606E" />
        {s1 > 0.01 ? <group scale={[1, s1, 1]}><Msa /><group position={[0, 0.54, 0]}><Maq v={Math.max(verm, hk)} tr={api} ag={verm > 0.5 || hk > 0.5 ? 0.7 : -0.6 + 0.08 * Math.sin(t * 5)} /></group><group position={[-1.75, 0.02, -0.55]}><Prt ab={prog(t, c.t_porta - 1.0, 0.5, ease.inOut)} /></group>
          <Boneco pos={[-1.72 + 0.42 * ent, 0.03, -0.75 + 1.3 * ent]} rot={0.9 * ent} escala={0.92} surge={prog(t, c.t_porta - 1.2, 0.2)} gravata acende={0.5} mat="aceso" pose={fala && ent > 0.9 ? "bracos" : "pe"} /><Boneco pos={[1.45, 0.03, 0.5]} rot={-0.8} escala={0.92} surge={1} gravata={false} acende={0.5} mat="argila" pose="pe" /></group> : null}
        {s2 > 0.01 ? <group scale={[1, s2, 1]}><Boneco pos={[0, 0.03, 0.2]} rot={0} escala={1.12} surge={1} gravata={false} acende={0.5} mat="argila" pose={dv > 0.5 ? "bracos" : "pe"} /><group scale={prog(t, iV + 0.5, 0.3, ease.out) + 0.001}><Cb p={[0, 2.13, 0.2]} a={[0.22, 0.08, 0.22]} cor="#59606E" /><Lamp p={[0, 2.32, 0.2]} r={0.17} v={dv} f={0.4 + 0.5 * dv} /></group>{[-1, 1].map((k) => [0, 1].map((i) => { const q = prog(t, c.v_frases - 0.7 + i * 0.25 + (k > 0 ? 0.12 : 0), 0.3, ease.out); return q < 0.03 ? null : <group key={`${k}${i}`} position={[k * (1.25 + i * 0.35), 1.45 - i * 0.75, 0.2]} rotation={[0, -k * 0.3, 0]} scale={q}><Cb p={[0, 0, 0]} a={[0.78, 0.42, 0.07]} cor={dv > 0.5 ? DS.cor.alerta.hex : PAPEL} b={dv > 0.5 ? 0.5 : 0.2} /><Cb p={[0, 0.07, 0.05]} a={[0.56, 0.05, 0.02]} cor="#3A4A60" /><Cb p={[-0.08, -0.07, 0.05]} a={[0.4, 0.05, 0.02]} cor="#3A4A60" /></group>; }))}</group> : null}
        {s3 > 0.01 ? <group scale={[1, s3, 1]}><group position={[-1.2, 0, -0.1]} scale={0.88}><Msa /><group position={[0, 0.54, 0]}><Maq v={0} ag={-0.6 + 0.08 * Math.sin(t * 5)} /></group></group><Boneco pos={[-0.2, 0.03, 0.75]} rot={0.6} escala={0.86} surge={1} gravata acende={0.5} mat="aceso" pose="aponta" />
          {g(iA + 0.1, iG) > 0.02 ? <group position={[1.15, 0, 0]} scale={[1, g(iA + 0.1, iG), 1]}><Boneco pos={[0.1, 0.03, 0.3]} rot={-0.5} escala={0.92} surge={1} gravata={false} acende={0.5} mat="argila" pose="pe" /></group> : null}
          {g(iG, iT) > 0.02 ? <group position={[1.1, 0, -0.1]} scale={[1, g(iG, iT), 1]}><Fol on={prog(t, c.a_quinta - 0.6, 0.2)} />{[-0.35, 0.4].map((x, i) => <Boneco key={x} pos={[x, 0.03, 0.75]} rot={-0.4} escala={0.58} surge={prog(t, iG + 0.6 + i * 0.35, 0.3)} gravata={false} acende={0.5} mat="argila" pose="pe" />)}</group> : null}
          {g(iT, iL) > 0.02 ? <group position={[1.15, 0, 0]} scale={[1, g(iT, iL), 1]}><Qdt n={4 * prog(t, c.a_tabela - 0.8, 0.7, ease.linear) + 0.01} /></group> : null}
          {g(iL, iN) > 0.02 ? <group position={[0.85, 0, 0]} scale={[1, g(iL, iN), 1]}><Clr on={prog(t, c.a_ligue - 0.2, 0.2)} /><Boneco pos={[0.98, 0.03, 0.2]} rot={-0.7} escala={0.86} surge={prog(t, c.a_ligue + 0.3, 0.3)} gravata={false} acende={0.5} mat="argila" pose={t > c.a_resposta - 0.4 ? "bracos" : "pe"} /></group> : null}
          {prog(t, iN, 0.35) > 0.02 ? <group position={[1.15, 0, 0]} scale={[1, prog(t, iN, 0.35, ease.out), 1]}><Cb p={[0, 0.14, 0.2]} a={[1.0, 0.28, 0.8]} cor={t > c.a_primeiro - 0.3 ? A.hex : "#8E9096"} b={t > c.a_primeiro - 0.3 ? 0.5 : 0.05} /><Boneco pos={[0, 0.29, 0.2]} rot={-0.5} escala={0.86} surge={1} gravata={false} acende={0.5} mat="argila" pose={t > c.a_primeiro - 0.3 ? "bracos" : "pe"} /></group> : null}</group> : null}
        {s4 > 0.01 ? <group scale={[1, s4, 1]}><Msa /><group position={[0, 0.54, 0]}><Maq v={0} ag={-0.6} /></group><Boneco pos={[-1.35, 0.03, 0.5]} rot={0.8} escala={0.98} surge={1} gravata acende={0.5} mat="aceso" pose="aponta" /><Boneco pos={[1.35, 0.03, 0.5]} rot={-0.8} escala={0.98} surge={1} gravata={false} acende={0.5} mat="aceso" pose={t > c.d_apita - 0.6 ? "bracos" : "pe"} /></group> : null}
        <ConeLuz pos={[0, 0.05, 0.2]} alt={6} raio={2.0} p={0.4} verde={s4 > 0.5 || s3 > 0.5 ? 0.6 : 0} />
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
  const T: V3 = [0.0, 2.95, -0.6];
  return [
    { id: "a1", pos: T, texto: "MÁQUINA IMAGINÁRIA", tom: "neutra", p: ate(0.1, c.t_mesa - 1.0) },
    { id: "a2", pos: T, texto: "LUZ VERDE: TUDO CERTO", tom: "acento", p: ate(c.t_mesa - 0.6, c.p_interessada - 1.4) },
    { id: "b1", pos: T, texto: "“MUITA GENTE INTERESSADA”", tom: "alerta", p: ate(c.p_interessada - 1.0, c.p_ultima - 0.5) },
    { id: "b2", pos: T, texto: "“É A ÚLTIMA UNIDADE”", tom: "alerta", p: ate(c.p_ultima - 0.2, c.p_real - 1.6) },
    { id: "b3", pos: T, texto: "“NEM UM REAL A MENOS”", tom: "alerta", p: ate(c.p_real - 1.2, c.v_maquina - 1.3) },
    { id: "v1", pos: T, texto: "ELE NÃO TEM A MÁQUINA", tom: "neutra", p: ate(c.v_maquina - 0.7, c.v_frases - 0.9) },
    { id: "v2", pos: T, texto: "MAS JÁ OUVIU TUDO ISSO", tom: "alerta", p: ate(c.v_frases - 0.6, c.a_fato - 1.9) },
    { id: "d1", pos: T, texto: "FRASE PRONTA SAI, FATO ENTRA", tom: "neutra", p: ate(c.a_fato - 1.2, c.a_gente - 0.5) },
    { id: "d2", pos: T, texto: "“2 VISITAS NA QUINTA”", tom: "acento", p: ate(c.a_gente, c.a_ultima - 0.2) },
    { id: "d3", pos: T, texto: "A TABELA DE HOJE", tom: "acento", p: ate(c.a_ultima + 0.25, c.a_baixa - 1.1) },
    { id: "d4", pos: T, texto: "A RESPOSTA DO DONO", tom: "acento", p: ate(c.a_baixa - 0.4, c.a_nenhum - 1.3) },
    { id: "d5", pos: T, texto: "“VOCÊ É O PRIMEIRO”", tom: "acento", p: ate(c.a_nenhum - 0.7, c.d_apressa - 1.4) },
    { id: "e1", pos: T, texto: "A VERDADE NÃO APITA", tom: "acento", p: ate(c.d_apressa - 0.8, c.cta_quer - 0.2) },
  ];
};
