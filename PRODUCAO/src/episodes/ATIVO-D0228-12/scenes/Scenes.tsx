import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0228-12 — "E se faltasse água por três dias?" (grade 28/02/2027 · 12h · E SE…? · Maquete 3D).
 * Cano da rua cortado → a caixa segura → o nível cai → torneira aberta, caixa esquecida → quatro pessoas e seiscentos litros → caixa pequena e caixa grande → perguntas ao dono → casa com água na rua sem água.
 * Hipótese; cento e cinquenta litros por pessoa é média de cálculo. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Três dias <G>sem água</G></> },
  { de: ini(tl, "segura") + 0.1, atm: "dados", chip: "DIA 1", titulo: <>Ninguém <G>percebe</G></> },
  { de: ini(tl, "acaba") + 0.1, atm: "tensao", chip: "DIAS 2 E 3", titulo: <>A caixa <G>acaba</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "NA VISITA", titulo: <>E a <G>caixa</G>?</> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "MÉDIA DE CÁLCULO", titulo: <>A conta <G>é simples</G></> },
  { de: c.a_quinhentos - 0.9, atm: "dados", chip: "PARA 4 PESSOAS", titulo: <>Quanto <G>ela dura</G>?</> },
  { de: c.a_quantos - 1.4, atm: "explicacao", chip: "PERGUNTE AO DONO", titulo: <>Antes <G>de anunciar</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "RUA SEM ÁGUA", titulo: <>Casa <G>com água</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 11.8, 1.3), fov: 40 },
  { t: c.h_agua, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_casa, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_primeiro, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_segura, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_banho, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_familia, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_torneira, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_caixa, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_pessoa, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_seiscentos, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_quinhentos, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_mil, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_quantos, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_vezes, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sindico, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_anuncio, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_agua, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_rua, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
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
/** Caixa d'água aberta de hastes: `n` 0–1 nível, `r` raio, `ruim` nível em alerta, `pe` altura dos pés. */
export const Cxa: React.FC<{ n: number; r?: number; ruim?: boolean; pe?: number }> = ({ n, r = 0.52, ruim = false, pe = 0.7 }) => { const h = r * 1.75, v = Math.max(0, Math.min(1, n)); return <group>{pe > 0.05 ? [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => <Cb key={`${a}${b}`} p={[a! * r * 0.62, pe / 2, b! * r * 0.62]} a={[0.07, pe, 0.07]} cor="#8E9096" b={0.2} />) : null}<mesh position={[0, pe + 0.04, 0]}><cylinderGeometry args={[r * 1.08, r * 1.08, 0.08, 40]} /><Mt cor={PAPEL} b={0.35} /></mesh>{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const g = (i * Math.PI) / 4 + 0.39; return <Cb key={i} p={[Math.sin(g) * r, pe + 0.08 + h / 2, Math.cos(g) * r]} a={[0.035, h, 0.035]} cor={PAPEL} b={0.35} />; })}<mesh position={[0, pe + 0.08 + h, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[r, 0.035, 12, 44]} /><Mt cor={PAPEL} b={0.4} /></mesh>{v > 0.02 ? <mesh position={[0, pe + 0.08 + (h * v) / 2, 0]}><cylinderGeometry args={[r * 0.93, r * 0.93, h * v, 40]} /><Mt cor={ruim ? DS.cor.alerta.hex : A.hex} b={0.7} /></mesh> : null}</group>; };
/** Cano da rua: `ok` 1 inteiro, 0 cortado com o X. */
export const Cno: React.FC<{ ok: number }> = ({ ok }) => <group position={[0, 0.2, 1.28]}><Cb p={[-1.15, 0, 0]} a={[1.5, 0.13, 0.13]} cor="#C9CDD4" b={0.3} /><Cb p={[1.15, 0, 0]} a={[1.5, 0.13, 0.13]} cor="#C9CDD4" b={0.3} />{ok > 0.03 ? <Cb p={[0, 0, 0]} a={[0.8 * ok, 0.13, 0.13]} cor={A.hex} b={0.7} /> : null}{ok < 0.5 ? <><Cb p={[0, 0.06, 0]} a={[0.44, 0.09, 0.09]} cor={DS.cor.alerta.hex} b={0.75} r={[0, 0, 0.78]} /><Cb p={[0, 0.06, 0]} a={[0.44, 0.09, 0.09]} cor={DS.cor.alerta.hex} b={0.75} r={[0, 0, -0.78]} /></> : null}</group>;
/** Torneira aberta num poste: `p` 0–1 pingo aceso. */
const Trn: React.FC<{ p: number }> = ({ p }) => p < 0.03 ? null : <group scale={[p, p, p]}><Cb p={[0, 0.42, 0]} a={[0.1, 0.84, 0.1]} cor="#8E9096" b={0.25} /><Cb p={[0.16, 0.8, 0]} a={[0.36, 0.1, 0.1]} cor={PAPEL} b={0.5} /><Cb p={[0.1, 0.92, 0]} a={[0.24, 0.05, 0.1]} cor={PAPEL} b={0.5} /><Cb p={[0.32, 0.45, 0]} a={[0.07, 0.6, 0.07]} cor={A.hex} b={0.85} /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iV = ini(tl, "virada") - 0.1, iC = ini(tl, "acao"), iQ = c.a_quinhentos - 1.0, iP = c.a_quantos - 1.4, iS = c.a_sindico - 0.5, iA = c.a_anuncio - 0.6, iD = ini(tl, "desfecho");
  const dia = prog(t, c.t_primeiro - 0.2, c.t_segura - c.t_primeiro, ease.inOut) * 0.3 + prog(t, c.p_banho - 0.5, 1.1, ease.inOut) * 0.35 + prog(t, c.p_familia - 1.3, 1.1, ease.inOut) * 0.33;
  const nivel = t < iV ? 1 - dia : t < iC ? 0.02 : t < iP ? 1 - 0.6 * prog(t, c.a_mil - 0.3, 1.3, ease.inOut) : 1;
  const conta = t > iC && t < iQ, par = t > iQ && t < iP, fam = prog(t, c.p_banho - 0.8, 0.4, ease.out) * (t < iV ? 1 : 0);
  const predio = t > iS && t < iD, bom = t > iA;
  const luz = prog(t, c.v_caixa - 0.3, 0.3) * (t < iC ? 1 : 0);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0.1]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iC || t > iP ? <Cno ok={t > iD ? 1 - prog(t, iD, 0.25) : t > iP ? 1 : 1 - prog(t, c.h_agua - 0.35, 0.2)} /> : null}
        {conta || par ? null : predio ? <Predio pos={[-0.95, 0.08, -0.45]} andares={3} escala={0.95} surge={prog(t, iS, 0.45, ease.out)} acende={0.4} /> : <Casa pos={[-0.95, 0.08, -0.45]} escala={1.12} surge={1} acende={t > iD ? 1 : t < c.p_banho ? 0.35 : 0} mat={t > iD ? "aceso" : t > c.p_banho - 0.3 && t < iC ? "grafite" : "argila"} />}
        {conta ? [0, 1, 2, 3].map((i) => { const k = i === 0 ? prog(t, iC + 0.1, 0.35, ease.out) : prog(t, c.a_seiscentos - 1.7 + i * 0.35, 0.35, ease.out); return k < 0.03 ? null : <group key={i} position={[-1.5 + i * 0.62, 0.08, 0.1]}><Boneco pos={[0, 0, -0.3]} rot={0} escala={(i > 1 ? 0.5 : 0.72) * k} surge={1} gravata={false} acende={0.4} mat="argila" pose="pe" /><Cb p={[0, 0.17 * k, 0.45]} a={[0.36 * k, 0.34 * k, 0.36 * k]} cor={A.hex} b={0.65} /><Cb p={[0, 0.38 * k, 0.45]} a={[0.14 * k, 0.09 * k, 0.14 * k]} cor={PAPEL} b={0.4} /></group>; }) : null}
        {par ? <group position={[-0.95, 0.08, 0.1]}><Cxa n={1 - prog(t, c.a_quinhentos - 0.1, 1.4, ease.inOut)} r={0.38} pe={0.35} /></group> : null}
        <group position={[conta ? 1.35 : 0.95, 0.08, conta ? -0.3 : 0.05]} scale={conta ? [0.8, 0.8, 0.8] : [1, 1, 1]}><Cxa n={nivel} ruim={nivel < 0.4 && t < iC} pe={par ? 0.35 : 0.7} /></group>
        {luz > 0.03 ? <ConeLuz pos={[0.95, 0.05, 0.05]} alt={5} raio={0.9} p={0.9 * luz} verde={0} /> : null}
        {fam > 0.03 ? [0, 1, 2].map((i) => <Boneco key={i} pos={[-0.45 + i * 0.38, 0.08, 0.85]} rot={0.2} escala={(i === 2 ? 0.45 : 0.66) * fam} surge={1} gravata={false} acende={0.4} mat={t > c.p_familia - 0.4 ? "grafite" : "argila"} pose={i === 0 && t > c.p_familia - 0.4 ? "bracos" : "pe"} />) : null}
        {t > iV && t < iC ? <><group position={[-0.1, 0.08, 0.75]}><Trn p={prog(t, iV + 0.1, 0.3, ease.out)} /></group><Boneco pos={[-0.62, 0.08, 0.75]} rot={0.5} escala={0.8} surge={1} acende={0.5} mat="argila" pose="aponta" /></> : null}
        {t > iP && t < iD ? <><Boneco pos={[-0.1, 0.08, 0.72]} rot={0.35} escala={0.8} surge={1} acende={0.5} mat={bom ? "aceso" : "argila"} pose={bom ? "bracos" : "aponta"} /><Boneco pos={[0.3, 0.08, 0.95]} rot={-0.5} escala={0.74} surge={1} gravata={false} acende={0.4} mat="grafite" pose="pe" /></> : null}
        {t > iD ? <><Boneco pos={[-0.1, 0.08, 0.72]} rot={0.2} escala={0.8} surge={1} gravata={false} acende={0.6} mat="aceso" pose="bracos" /><Casa pos={[-1.75, 0.08, -1.0]} escala={0.5} surge={1} acende={0} mat="grafite" /><Casa pos={[0.02, 0.08, -1.02]} escala={0.5} surge={1} acende={0} mat="grafite" /></> : null}
        <ConeLuz pos={[t < iV ? 0.2 : 0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={bom ? 0.6 : 0} />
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
  const T: V3 = [0.0, 2.78, -0.4];
  return [
    { id: "a1", pos: T, texto: "A RUA FICOU SEM ÁGUA", tom: "alerta", p: ate(c.h_agua - 0.5, c.t_primeiro - 0.7) },
    { id: "b1", pos: T, texto: "DIA 1: A CAIXA SEGURA", tom: "acento", p: ate(c.t_primeiro - 0.2, c.p_banho - 1.1) },
    { id: "c1", pos: T, texto: "DIA 2: BANHO RÁPIDO", tom: "neutra", p: ate(c.p_banho - 0.6, c.p_familia - 1.4) },
    { id: "c2", pos: T, texto: "DIA 3: LIGAM PARA VOCÊ", tom: "alerta", p: ate(c.p_familia - 0.9, c.v_torneira - 1.5) },
    { id: "v1", pos: T, texto: "TORNEIRA: ABERTA", tom: "neutra", p: ate(c.v_torneira - 1.0, c.v_caixa - 0.3) },
    { id: "v2", pos: T, texto: "CAIXA: NINGUÉM OLHOU", tom: "alerta", p: ate(c.v_caixa + 0.1, c.a_pessoa - 1.0) },
    { id: "d1", pos: T, texto: "1 PESSOA: 150 LITROS POR DIA", tom: "neutra", p: ate(c.a_pessoa - 0.3, c.a_seiscentos - 1.5) },
    { id: "d2", pos: T, texto: "4 PESSOAS: 600 LITROS", tom: "acento", p: ate(c.a_seiscentos - 1.0, c.a_quinhentos - 1.0) },
    { id: "d3", pos: T, texto: "500 LITROS: MENOS DE UM DIA", tom: "alerta", p: ate(c.a_quinhentos - 0.5, c.a_mil - 0.9) },
    { id: "d4", pos: T, texto: "1.000 LITROS: UM DIA E MEIO", tom: "acento", p: ate(c.a_mil - 0.4, c.a_quantos - 1.5) },
    { id: "d5", pos: T, texto: "QUANTOS LITROS?", tom: "acento", p: ate(c.a_quantos - 0.6, c.a_vezes - 0.7) },
    { id: "d6", pos: T, texto: "FALTOU QUANTAS VEZES?", tom: "acento", p: ate(c.a_vezes - 0.2, c.a_sindico - 0.6) },
    { id: "d7", pos: T, texto: "NO PRÉDIO: O SÍNDICO", tom: "neutra", p: ate(c.a_sindico - 0.1, c.a_anuncio - 0.7) },
    { id: "d8", pos: T, texto: "ESCREVA NO ANÚNCIO", tom: "acento", p: ate(c.a_anuncio - 0.2, c.d_agua - 0.8) },
    { id: "e1", pos: T, texto: "A RUA PAROU. A CASA, NÃO.", tom: "acento", p: ate(c.d_agua - 0.3, c.cta_quer - 0.2) },
  ];
};
