import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0209-12 — "E se o seu comprador morasse no imóvel que o outro procura?" (grade 09/02/2027 · 12h · E SE…? · Maquete 3D).
 * Ana, Beto e o mesmo prédio → a agenda só tem o que eles querem → onde a Ana mora? → três perguntas → os dois mudam.
 * Hipótese autoral; nomes e imóveis ilustrativos.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>O imóvel <G>dele</G></> },
  { de: ini(tl, "anabeto") + 0.1, atm: "dilema", chip: "ANA E BETO", titulo: <>O mesmo <G>prédio</G></> },
  { de: ini(tl, "agenda") + 0.1, atm: "memoria", chip: "NA AGENDA", titulo: <>Só o que <G>querem</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "REPARE", titulo: <>Ninguém <G>perguntou</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "NA PRÓXIMA", titulo: <>Três <G>perguntas</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>Duas <G>mudanças</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.3, 1.35), fov: 40 },
  { t: c.h_comprador, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_procura, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_ana, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_metro, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_beto, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_que, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_agenda, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_anotou, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_ninguem, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_mora, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_tres, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_onde, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_seu, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_fazer, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_anote, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_compra, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_tras, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Prédio pequeno de dois quartos com a placa do metrô ao lado; `on` acende as janelas, `fant` deixa só a sombra dele. */
export const Pred3: React.FC<{ pos: V3; p: number; on?: number; fant?: boolean; s?: number }> = ({ pos, p, on = 0, fant = false, s = 1 }) => p < 0.02 ? null : <group position={pos} scale={[s, s * p, s]}><Cb p={[0, 0.86, 0]} a={[1.1, 1.72, 0.8]} cor={fant ? "#3A4A60" : "#8E9096"} /><Cb p={[0, 1.77, 0]} a={[1.22, 0.1, 0.92]} cor={fant ? "#22252C" : "#3A4A60"} />{[0.5, 0.98, 1.44].flatMap((y) => [-0.3, 0.3].map((x) => <Cb key={`${x}${y}`} p={[x, y, 0.41]} a={[0.26, 0.3, 0.03]} cor={on > 0.5 ? A.hex : fant ? "#22252C" : PAPEL} b={on > 0.5 ? 0.6 : fant ? 0 : 0.4} />))}<Cb p={[0, 0.16, 0.41]} a={[0.24, 0.32, 0.03]} cor="#22252C" />
  <group position={[0.92, 0, 0.35]}><Cb p={[0, 0.5, 0]} a={[0.07, 1.0, 0.07]} cor={fant ? "#3A4A60" : "#C9CDD4"} /><Cb p={[0, 1.08, 0]} a={[0.38, 0.38, 0.09]} cor={fant ? "#3A4A60" : "#2E4A80"} /><Cb p={[-0.1, 1.08, 0.055]} a={[0.05, 0.22, 0.02]} cor={PAPEL} b={0.4} /><Cb p={[0.1, 1.08, 0.055]} a={[0.05, 0.22, 0.02]} cor={PAPEL} b={0.4} /><Cb p={[-0.045, 1.12, 0.055]} a={[0.05, 0.15, 0.02]} r={[0, 0, 0.6]} cor={PAPEL} b={0.4} /><Cb p={[0.045, 1.12, 0.055]} a={[0.05, 0.15, 0.02]} r={[0, 0, -0.6]} cor={PAPEL} b={0.4} /></group></group>;
/** Casa maior, com telhado e árvore. */
export const CasaM: React.FC<{ pos: V3; p: number; on?: number; s?: number }> = ({ pos, p, on = 0, s = 1 }) => p < 0.02 ? null : <group position={pos} scale={[s * p, s * p, s * p]}><Cb p={[0, 0.5, 0]} a={[1.5, 1.0, 0.95]} cor={PAPEL} b={0.2} /><mesh position={[0, 1.27, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[1.16, 0.56, 4]} /><Mt cor={on > 0.5 ? A.hex : "#3A4A60"} b={on > 0.5 ? 0.4 : 0} /></mesh><Cb p={[0, 0.32, 0.48]} a={[0.28, 0.62, 0.04]} cor="#3A4A60" />{[-0.48, 0.48].map((x) => <Cb key={x} p={[x, 0.58, 0.48]} a={[0.32, 0.34, 0.03]} cor={on > 0.5 ? A.hex : "#8E9096"} b={on > 0.5 ? 0.6 : 0} />)}</group>;
/** Agenda aberta em pé: coluna QUER cheia; `mora` enche a coluna MORA (0 = vazia, 1 = acesa). */
const Agen: React.FC<{ pos: V3; p: number; mora: number; alerta?: number }> = ({ pos, p, mora, alerta = 0 }) => p < 0.02 ? null : <group position={pos} rotation={[-0.16, 0, 0]} scale={[p, p, p]}>{[-1, 1].map((q) => <group key={q} position={[q * 0.86, 1.02, 0]} rotation={[0, -q * 0.12, 0]}><Cb p={[0, 0, -0.05]} a={[1.7, 1.86, 0.08]} cor="#3A4A60" /><Cb p={[0, 0, 0]} a={[1.58, 1.74, 0.06]} cor={q > 0 && alerta > 0.5 && mora < 0.1 ? DS.cor.alerta.hex : PAPEL} b={q > 0 && alerta > 0.5 && mora < 0.1 ? 0.15 : 0.12} />{[0.4, -0.4].map((y, i) => <group key={y} position={[0, y, 0.05]}><Cb p={[0, -0.36, 0]} a={[1.4, 0.03, 0.02]} cor="#8E9096" />{q < 0 || mora > 0.05 ? <group scale={q < 0 ? 1 : Math.min(1, mora)}><Cb p={[-0.42, 0, 0.02]} a={[0.4, i === (q < 0 ? 0 : 1) ? 0.34 : 0.5, 0.06]} cor={q < 0 ? "#3A4A60" : A.hex} b={q < 0 ? 0 : 0.5} /><Cb p={[0.2, 0.1, 0.02]} a={[0.62, 0.09, 0.03]} cor={q < 0 ? "#59606E" : A.hex} b={q < 0 ? 0 : 0.5} /><Cb p={[0.1, -0.1, 0.02]} a={[0.42, 0.09, 0.03]} cor={q < 0 ? "#8E9096" : A.hex} b={q < 0 ? 0 : 0.5} /></group> : null}</group>)}</group>)}</group>;
/** Chave deitada em pé (0,9 de altura) e caixa de mudança. */
const Chave3: React.FC<{ cor: string; b: number }> = ({ cor, b }) => <group><mesh position={[0, 0.98, 0]}><torusGeometry args={[0.2, 0.07, 12, 28]} /><Mt cor={cor} b={b} /></mesh><Cb p={[0, 0.5, 0]} a={[0.1, 0.62, 0.1]} cor={cor} b={b} /><Cb p={[0.12, 0.28, 0]} a={[0.2, 0.09, 0.1]} cor={cor} b={b} /><Cb p={[0.1, 0.44, 0]} a={[0.15, 0.09, 0.1]} cor={cor} b={b} /></group>;
const Caixa3: React.FC<{ on: number }> = ({ on }) => <group><Cb p={[0, 0.42, 0]} a={[0.82, 0.62, 0.62]} cor="#CDB56A" /><Cb p={[0, 0.42, 0]} a={[0.14, 0.64, 0.64]} cor={on > 0.5 ? A.hex : PAPEL} b={on > 0.5 ? 0.5 : 0.2} /><Cb p={[-0.3, 0.84, 0.05]} a={[0.42, 0.04, 0.62]} r={[0, 0, 0.7]} cor="#CDB56A" /><Cb p={[0.3, 0.84, 0.05]} a={[0.42, 0.04, 0.62]} r={[0, 0, -0.7]} cor="#CDB56A" /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4), w = (a: number, b: number) => prog(t, a, 0.3, ease.out) * (1 - prog(t, b, 0.25));
  const s1 = w(-0.5, c.t_ana - 0.6), s2 = w(c.t_ana - 0.35, c.p_agenda - 0.95), ag = w(c.p_agenda - 0.7, c.v_ninguem - 0.45) + w(c.a_anote - 0.4, c.d_compra - 0.55), s4 = w(c.v_ninguem - 0.2, c.a_tres - 0.95), ped = w(c.a_tres - 0.7, c.a_anote - 0.65), fim = prog(t, c.d_compra - 0.3, 0.35, ease.out);
  const mora = prog(t, c.t_metro - 1.6, 0.3, ease.out), beto = prog(t, c.t_beto - 0.3, 0.3, ease.out), que = prog(t, c.t_que + 0.1, 0.3, ease.out), casa = 1 - prog(t, c.t_metro - 1.8, 0.25), foco = t < c.a_onde - 0.35 ? -1 : t < c.a_seu - 0.35 ? 0 : t < c.a_fazer - 0.6 ? 1 : 2, vem = prog(t, c.d_tras - 0.5, 0.5, ease.inOut);
  const dois = Math.max(s1, s2, fim);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0.0, 0]} a={[4.6, 0.06, 3.2]} cor="#59606E" />
        <Pred3 pos={[-0.2, 0.03, -0.55]} p={s1} on={prog(t, c.h_procura - 0.4, 0.2)} s={1.12} />
        <CasaM pos={[-0.85, 0.03, -0.65]} p={s2 * casa} on={1} s={0.9} /><Pred3 pos={[-0.95, 0.03, -0.65]} p={s2 * mora} on={que} s={0.82} />
        <Pred3 pos={[0.52, 0.03, -0.65]} p={s2 * beto} fant={que < 0.5} on={que} s={0.82} />
        <Agen pos={[0, 0.03, -0.55]} p={ag} mora={t > c.v_ninguem ? prog(t, c.a_anote - 0.1, 0.35, ease.out) : 0} alerta={prog(t, c.p_anotou, 0.2)} />
        <Pred3 pos={[-0.2, 0.03, -0.55]} p={s4} on={prog(t, c.v_mora - 0.2, 0.2)} s={1.12} />
        {[0, 1, 2].map((k) => ped < 0.02 ? null : <group key={k} position={[-1.42 + 1.42 * k, 0.03, -0.5 + (foco === k ? 0.25 : 0)]} scale={ped * (foco === k ? 1.12 : 0.94)}><Cb p={[0, 0.2, 0]} a={[1.05, 0.4, 0.85]} cor="#3A4A60" />{foco === k ? <Cb p={[0, 0.42, 0]} a={[1.12, 0.06, 0.92]} cor={A.hex} b={0.7} /> : null}<group position={[k === 0 ? -0.1 : 0, 0.44, 0]}>{k === 0 ? <Pred3 pos={[0, 0, 0]} p={1} on={foco === 0 ? 1 : 0} s={0.6} /> : k === 1 ? <Chave3 cor={foco === 1 ? A.hex : PAPEL} b={foco === 1 ? 0.6 : 0.2} /> : <Caixa3 on={foco === 2 ? 1 : 0} />}</group></group>)}
        <CasaM pos={[-0.88, 0.03, -0.6]} p={fim} on={1} s={0.88} /><Pred3 pos={[0.55, 0.03, -0.6]} p={fim} on={vem} s={0.88} />
        {vem > 0.02 ? <Cb p={[-0.15, 0.05, 0.55]} a={[1.8 * vem, 0.03, 0.12]} cor={A.hex} b={0.7} /> : null}
        <Boneco pos={[fim > 0.01 ? -1.8 : ped > 0.1 || ag > 0.1 ? -1.0 : s4 > 0.1 ? -1.25 : -1.5 - 0.3 * (s2 > 0.1 ? 1 : 0), 0.03, ag > 0.1 || ped > 0.1 ? 1.05 : 0.6]} rot={0.3} escala={ped > 0.1 || ag > 0.1 ? 0.62 : 0.78} surge={1} acende={0.4} mat={fim > 0.01 ? "aceso" : "argila"} pose={fim > 0.01 ? "bracos" : "pe"} />
        <Boneco pos={[fim > 0.01 ? 2.05 - 0.27 * vem : ped > 0.1 || ag > 0.1 ? 0.0 : s2 > 0.1 ? 1.78 : 1.5, 0.03, ag > 0.1 || ped > 0.1 ? 1.15 : 0.6]} rot={-0.35} escala={ped > 0.1 || ag > 0.1 ? 0.62 : 0.78} surge={ped > 0.1 || s4 > 0.1 ? 0 : s1 > 0.1 || t > c.t_beto - 0.4 ? 1 : 0} acende={0.4} mat={vem > 0.6 ? "aceso" : "grafite"} pose={vem > 0.6 ? "bracos" : s1 > 0.1 || (s2 > 0.1 && t > c.t_beto) ? "aponta" : "pe"} />
        <Boneco pos={[1.15, 0.03, s4 > 0.1 ? 0.6 : 1.05]} rot={-0.35} escala={s4 > 0.1 ? 0.78 : 0.62} surge={ag > 0.1 || ped > 0.1 || s4 > 0.1 ? 1 : 0} gravata acende={0.55} mat="aceso" pose={ped > 0.1 ? "aponta" : "pe"} />
        <ConeLuz pos={[0, 0.05, 0.1]} alt={6} raio={1.6} p={0.45 * Math.max(dois, ag, ped, s4)} verde={0.6 * Math.max(que * s2, prog(t, c.v_mora - 0.2, 0.3) * s4, ped, fim)} />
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
  const T: V3 = [0.0, 3.0, -0.6];
  return [
    { id: "a1", pos: T, texto: "UM MORA, O OUTRO PROCURA", tom: "neutra", p: ate(c.h_comprador - 0.2, c.t_ana - 0.6) },
    { id: "a2", pos: T, texto: "ANA QUER UMA CASA MAIOR", tom: "neutra", p: ate(c.t_ana - 0.1, c.t_metro - 2.0) },
    { id: "a3", pos: T, texto: "MORA: 2 QUARTOS, METRÔ", tom: "neutra", p: ate(c.t_metro - 1.6, c.t_beto - 0.35) },
    { id: "a4", pos: T, texto: "BETO PROCURA…", tom: "neutra", p: ate(c.t_beto - 0.1, c.t_que + 0.1) },
    { id: "a5", pos: T, texto: "2 QUARTOS, METRÔ", tom: "acento", p: ate(c.t_que + 0.3, c.p_agenda - 0.9) },
    { id: "b1", pos: T, texto: "OS DOIS ESTÃO NA AGENDA", tom: "neutra", p: ate(c.p_agenda - 0.5, c.p_anotou - 0.5) },
    { id: "b2", pos: T, texto: "SÓ O QUE CADA UM QUER", tom: "alerta", p: ate(c.p_anotou - 0.2, c.v_ninguem - 0.4) },
    { id: "v1", pos: T, texto: "ONDE A ANA MORA?", tom: "alerta", p: ate(c.v_ninguem, c.a_tres - 0.9) },
    { id: "c1", pos: T, texto: "MAIS TRÊS PERGUNTAS", tom: "neutra", p: ate(c.a_tres - 0.4, c.a_onde - 0.4) },
    { id: "c2", pos: T, texto: "ONDE VOCÊ MORA?", tom: "acento", p: ate(c.a_onde - 0.15, c.a_seu - 0.4) },
    { id: "c3", pos: T, texto: "É SEU OU ALUGADO?", tom: "acento", p: ate(c.a_seu - 0.15, c.a_fazer - 0.65) },
    { id: "c4", pos: T, texto: "O QUE VAI FAZER COM ELE?", tom: "acento", p: ate(c.a_fazer - 0.4, c.a_anote - 0.6) },
    { id: "c5", pos: T, texto: "ANOTE DO LADO", tom: "acento", p: ate(c.a_anote - 0.2, c.d_compra - 0.5) },
    { id: "d1", pos: T, texto: "QUEM COMPRA UMA CASA…", tom: "neutra", p: ate(c.d_compra - 0.2, c.d_tras - 0.75) },
    { id: "d2", pos: T, texto: "DEIXA OUTRA PARA TRÁS", tom: "acento", p: ate(c.d_tras - 0.5, c.cta_quer - 0.2) },
  ];
};
