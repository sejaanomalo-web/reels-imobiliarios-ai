import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0227-12 — "E se você pagasse a parcela antes?" (grade 27/02/2027 · 12h · E SE…? · Maquete 3D).
 * Cada cubo vale mil: parcela antes da casa → dois cubos de aluguel e três de parcela → noite e dúvida → cofre → um cubo por mês → sobrou acende a casa, apertou acende a menor.
 * Hipótese; valores e personagens fictícios.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Pagar <G>antes</G>?</> },
  { de: ini(tl, "conta") + 0.1, atm: "dados", chip: "CADA CUBO: MIL REAIS", titulo: <>De dois <G>para três</G></> },
  { de: ini(tl, "medo") + 0.1, atm: "dilema", chip: "NA CABEÇA DELE", titulo: <>E ele <G>não dorme</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "TEM COMO SABER", titulo: <>Sem <G>assinar nada</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "O TESTE", titulo: <>Guarde a <G>diferença</G></> },
  { de: c.a_sobrou - 0.9, atm: "solucao", chip: "SOBROU", titulo: <>Compra <G>tranquilo</G></> },
  { de: c.a_apertou - 0.5, atm: "dados", chip: "APERTOU", titulo: <>Melhor <G>saber agora</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "TESTADO", titulo: <>Medo vira <G>conta</G></> },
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
  { t: c.h_parcela, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_comprar, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_aluguel, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_tres, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_planilha, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_dorme, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_aguento, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_descobrir, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_teste, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_guarda, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_condominio, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_meses, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sobrou, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_mudanca, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_apertou, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_menor, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_medo, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_teste, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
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
/** Cubo de mil reais (0,42): `on` 0–1 aceso. */
export const Cbo: React.FC<{ y?: number; on?: boolean; s?: number }> = ({ y = 0, on = false, s = 1 }) => s < 0.03 ? null : <group position={[0, y + 0.21, 0]} scale={[s, s, s]}><Cb p={[0, 0, 0]} a={[0.42, 0.38, 0.42]} cor={on ? A.hex : "#C9CDD4"} b={on ? 0.75 : 0.25} /><Cb p={[0, 0, 0.215]} a={[0.2, 0.07, 0.02]} cor={on ? DS.cor.acento.ink : "#59606E"} /></group>;
/** Cofre aberto de quatro hastes: `n` 0–3 cubos dentro, `x` 0–1 cubinho do condomínio. */
export const Cfr: React.FC<{ n: number; x?: number }> = ({ n, x = 0 }) => <group><Cb p={[0, 0.04, 0]} a={[0.7, 0.08, 0.7]} cor={PAPEL} b={0.35} />{[[-0.3, -0.3], [0.3, -0.3], [-0.3, 0.3], [0.3, 0.3]].map(([a, b]) => <Cb key={`${a}${b}`} p={[a!, 0.72, b!]} a={[0.05, 1.36, 0.05]} cor={PAPEL} b={0.35} />)}<Cb p={[0, 1.42, 0.3]} a={[0.7, 0.05, 0.05]} cor={PAPEL} b={0.35} /><Cb p={[0, 1.42, -0.3]} a={[0.7, 0.05, 0.05]} cor={PAPEL} b={0.35} />{[0, 1, 2].map((i) => { const k = Math.max(0, Math.min(1, n - i)); return k < 0.03 ? null : <group key={i} position={[0, (1 - k) * 0.9, 0]}><Cbo y={0.1 + i * 0.4} on /></group>; })}{x > 0.03 ? <group position={[0.52, 0.1, 0.1]} scale={[x, x, x]}><Cb p={[0, 0.12, 0]} a={[0.24, 0.24, 0.24]} cor={A.hex} b={0.7} /></group> : null}</group>;
/** Lua com recorte. */
const Lua: React.FC<{ p: number }> = ({ p }) => p < 0.03 ? null : <group scale={[p, p, p]}><mesh><sphereGeometry args={[0.24, 32, 24]} /><Mt cor={PAPEL} b={0.8} /></mesh><mesh position={[0.12, 0.06, 0.14]}><sphereGeometry args={[0.2, 32, 24]} /><Mt cor="#16181D" b={0} /></mesh></group>;
/** Interrogação em pé. */
const Itr: React.FC<{ p: number }> = ({ p }) => p < 0.03 ? null : <group scale={[p, p, p]}><mesh position={[0, 0.42, 0]} rotation={[0, 0, -Math.PI / 2]}><torusGeometry args={[0.16, 0.055, 14, 36, Math.PI * 1.5]} /><Mt cor={DS.cor.alerta.hex} b={0.7} /></mesh><Cb p={[0, 0.17, 0]} a={[0.11, 0.2, 0.11]} cor={DS.cor.alerta.hex} b={0.7} /><mesh><sphereGeometry args={[0.075, 18, 14]} /><Mt cor={DS.cor.alerta.hex} b={0.7} /></mesh></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iT = c.t_aluguel - 1.6, iP = c.p_planilha - 0.5, iV = c.v_descobrir - 1.0, iS = c.a_sobrou - 0.4, iX = c.a_apertou - 0.3, iD = c.d_medo - 0.1;
  const alu = prog(t, iT, 0.4, ease.out), medo = prog(t, c.p_dorme - 0.5, 0.4) * (1 - prog(t, iV, 0.3)), cof = prog(t, iV + 0.1, 0.45, ease.out);
  const n = prog(t, c.a_guarda - 0.2, 0.6, ease.inOut) + prog(t, c.a_meses - 1.1, 0.5, ease.inOut) + prog(t, c.a_meses - 0.3, 0.5, ease.inOut);
  const cond = prog(t, c.a_condominio - 0.3, 0.35, ease.out) * (1 - prog(t, iS, 0.3)), menor = prog(t, iX + 0.5, 0.45, ease.out) * (1 - prog(t, iD, 0.3));
  const casa = t > iD ? 1 : t > iX ? 0 : t > iS ? prog(t, iS + 0.2, 0.4) : 0, bom = (t > iS && t < iX) || t > iD || (t > iX + 0.9);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0.1]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        <group position={[1.32, 0.08, -0.55]}><Casa pos={[0, 0, 0]} escala={0.95} surge={1} acende={casa} mat={casa > 0.5 ? "aceso" : "grafite"} /></group>
        {menor > 0.03 ? <Casa pos={[1.38, 0.08, 1.05]} escala={0.52 * menor} surge={1} acende={1} mat="aceso" /> : null}
        <group position={[-0.95, 0.08, -0.2]}>{[0, 1, 2].map((i) => <Cbo key={i} y={i * 0.42} s={prog(t, -0.4 + i * 0.35, 0.35, ease.out)} on={t < iT || (i === 2 && t > c.t_tres - 0.2 && t < iV) || (t > c.a_teste - 0.2 && t < c.a_guarda - 0.2)} />)}</group>
        {alu > 0.03 ? <group position={[-1.6, 0.08, -0.2]}>{[0, 1].map((i) => <Cbo key={i} y={i * 0.42} s={alu} on={t > c.t_aluguel - 0.2 && t < c.t_aluguel + 1.4} />)}</group> : null}
        <Boneco pos={[0.55, 0.08, 0.55]} rot={t > iP && t < iV ? 0 : bom ? 0.5 : -0.5} escala={0.92} surge={1} gravata={false} acende={0.5} mat={bom ? "aceso" : medo > 0.5 ? "grafite" : "argila"} pose={t < iT || (t > c.a_guarda - 0.4 && t < iS) ? "bracos" : t > iS && t < iX ? "aponta" : "pe"} />
        <group position={[-0.25, 1.95, 0.3]}><Lua p={medo} /></group>
        <group position={[1.08, 1.62, 0.75]}><Itr p={prog(t, c.p_aguento - 0.4, 0.35, ease.out) * medo} /></group>
        {cof > 0.03 ? <group position={[-0.22, 0.08, 1.0]} scale={[cof, cof, cof]}><Cfr n={n} x={cond} /></group> : null}
        <ConeLuz pos={[t < iT ? 1.0 : t < iV ? -0.4 : t < iS ? -0.2 : 0.7, 0.05, 0.6]} alt={6} raio={t < iV ? 1.3 : 1.8} p={0.5} verde={bom ? 0.6 : 0} />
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
    { id: "a1", pos: T, texto: "PRIMEIRO A PARCELA", tom: "acento", p: ate(c.h_parcela - 0.7, c.h_comprar - 0.6) },
    { id: "a2", pos: T, texto: "DEPOIS A CASA", tom: "neutra", p: ate(c.h_comprar - 0.2, c.t_aluguel - 1.7) },
    { id: "b1", pos: T, texto: "ALUGUEL: 2 MIL", tom: "neutra", p: ate(c.t_aluguel - 1.0, c.t_tres - 1.5) },
    { id: "b2", pos: T, texto: "PARCELA: 3 MIL", tom: "acento", p: ate(c.t_tres - 1.0, c.p_planilha - 0.6) },
    { id: "c1", pos: T, texto: "NA PLANILHA, CABE", tom: "neutra", p: ate(c.p_planilha - 0.2, c.p_dorme - 0.5) },
    { id: "c2", pos: T, texto: "SERÁ QUE EU AGUENTO?", tom: "alerta", p: ate(c.p_aguento - 0.9, c.v_descobrir - 1.1) },
    { id: "v1", pos: T, texto: "DÁ PARA DESCOBRIR", tom: "acento", p: ate(c.v_descobrir - 0.5, c.a_teste - 1.4) },
    { id: "d1", pos: T, texto: "MIL A MAIS, NO MESMO DIA", tom: "acento", p: ate(c.a_teste - 0.7, c.a_condominio - 1.4) },
    { id: "d2", pos: T, texto: "E O CONDOMÍNIO", tom: "neutra", p: ate(c.a_condominio - 0.9, c.a_meses - 1.4) },
    { id: "d3", pos: T, texto: "POR TRÊS MESES", tom: "acento", p: ate(c.a_meses - 0.9, c.a_sobrou + 0.3) },
    { id: "d4", pos: T, texto: "3 MIL PARA A MUDANÇA", tom: "acento", p: ate(c.a_mudanca - 1.4, c.a_apertou - 0.4) },
    { id: "d5", pos: T, texto: "PROCURE PARCELA MENOR", tom: "acento", p: ate(c.a_menor - 1.5, c.d_medo - 0.4) },
    { id: "e1", pos: T, texto: "TESTE ANTES, ASSINE DEPOIS", tom: "acento", p: ate(c.d_medo, c.cta_quer - 0.2) },
  ];
};
