import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0210-12 — "E se o cliente cobrasse a tarde que perdeu?" (grade 10/02/2027 · 12h · E SE…? · Maquete 3D).
 * A conta gigante → três prédios sem varanda → trânsito, almoço, uma tarde → o campo vazio da ficha → a pergunta do não na porta → o prédio certo.
 * Hipótese autoral; conta, ficha e prédios ilustrativos.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>A conta <G>da tarde</G></> },
  { de: ini(tl, "visitas") + 0.1, atm: "dilema", chip: "SÁBADO", titulo: <>Três <G>visitas</G></> },
  { de: ini(tl, "conta") + 0.1, atm: "tensao", chip: "SOMANDO", titulo: <>A conta <G>chegou</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "memoria", chip: "NA FICHA", titulo: <>Faltou <G>um dado</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "ANTES DE MARCAR", titulo: <>O não <G>na porta</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO SÁBADO", titulo: <>A visita <G>que serve</G></> },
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
  { t: c.h_cobrar, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_tarde, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_tres, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_porta, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_varanda, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_transito, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_almoco, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_conta, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_inteira, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_sabia, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_embora, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_marcar, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_dizer, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_anote, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_confira, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_apareceu, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sai, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_conte, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_quer, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_aceita, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Disco de frente para a câmera. */
const Disco: React.FC<{ p: V3; r: number; e?: number; cor: string; b?: number }> = ({ p, r, e = 0.05, cor, b = 0 }) => <mesh position={p} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[r, r, e, 40]} /><Mt cor={cor} b={b} /></mesh>;
/** Símbolos da conta: 0 carro, 1 prato, 2 relógio (~0,5 de altura, centro em 0). */
const Sb: React.FC<{ k: number; on: boolean; t?: number }> = ({ k, on, t = 0 }) => { const cor = on ? DS.cor.alerta.hex : "#8E9096", b = on ? 0.3 : 0; return k === 0 ? <group><Cb p={[0, -0.04, 0]} a={[0.62, 0.18, 0.1]} cor={cor} b={b} /><Cb p={[-0.02, 0.12, 0]} a={[0.36, 0.16, 0.1]} cor={cor} b={b} />{[-0.18, 0.18].map((x) => <Disco key={x} p={[x, -0.15, 0.03]} r={0.09} e={0.1} cor="#22252C" />)}</group> : k === 1 ? <group><Disco p={[0, 0, 0]} r={0.24} cor={cor} b={b} /><Disco p={[0, 0, 0.03]} r={0.15} cor={PAPEL} b={0.2} />{[-0.33, 0.33].map((x) => <Cb key={x} p={[x, 0, 0]} a={[0.05, 0.44, 0.05]} cor={cor} b={b} />)}</group> : <group><Disco p={[0, 0, 0]} r={0.25} cor={cor} b={b} /><Disco p={[0, 0, 0.03]} r={0.2} cor={PAPEL} b={0.2} /><group rotation={[0, 0, -t * 1.5]} position={[0, 0, 0.07]}><Cb p={[0, 0.07, 0]} a={[0.035, 0.15, 0.03]} cor="#22252C" /></group><group rotation={[0, 0, -t * 0.4 - 1]} position={[0, 0, 0.07]}><Cb p={[0, 0.05, 0]} a={[0.045, 0.1, 0.03]} cor="#22252C" /></group></group>; };
/** Conta em pé (1,9 × 2,1): `n` linhas somadas, `tot` acende o total. */
export const Conta3: React.FC<{ pos: V3; p: number; n: number; tot?: number; t?: number; s?: number }> = ({ pos, p, n, tot = 0, t = 0, s = 1 }) => p < 0.02 ? null : <group position={pos} rotation={[-0.08, 0, 0]} scale={[s, s * p, s]}><Cb p={[0, 1.12, -0.05]} a={[2.0, 2.2, 0.08]} cor="#3A4A60" /><Cb p={[0, 1.14, 0]} a={[1.84, 2.06, 0.06]} cor={PAPEL} b={0.15} /><Cb p={[0, 2.04, 0.04]} a={[1.5, 0.12, 0.03]} cor="#3A4A60" />{[0, 1, 2].map((k) => <group key={k} position={[0, 1.7 - k * 0.52, 0.07]}><group position={[-0.5, 0, 0]} scale={0.85}><Sb k={k} on={n > k} t={t} /></group><Cb p={[0.34, 0.06, 0]} a={[0.8, 0.09, 0.03]} cor={n > k ? "#3A4A60" : "#C9CDD4"} /><Cb p={[0.22, -0.1, 0]} a={[0.56, 0.08, 0.03]} cor={n > k ? "#59606E" : "#C9CDD4"} /></group>)}<Cb p={[0, 0.3, 0.05]} a={[1.62, 0.26, 0.05]} cor={tot > 0.5 ? DS.cor.alerta.hex : "#C9CDD4"} b={tot > 0.5 ? 0.35 : 0} /></group>;
/** Prédio de três andares; `v` tem varanda; `cor` da porta e das janelas: 0 apagado, 1 verde, -1 alerta. */
export const PredV: React.FC<{ pos: V3; p: number; v?: boolean; on?: number; s?: number }> = ({ pos, p, v = false, on = 0, s = 1 }) => { if (p < 0.02) return null; const cor = on > 0.5 ? A.hex : on < -0.5 ? DS.cor.alerta.hex : PAPEL, b = Math.abs(on) > 0.5 ? 0.55 : 0.3; return <group position={pos} scale={[s, s * p, s]}><Cb p={[0, 0.9, 0]} a={[1.0, 1.8, 0.8]} cor="#8E9096" /><Cb p={[0, 1.85, 0]} a={[1.12, 0.1, 0.92]} cor="#3A4A60" />{[0.82, 1.38].map((y) => <group key={y}>{v ? <group><Cb p={[0, y + 0.02, 0.41]} a={[0.6, 0.4, 0.03]} cor={cor} b={b} /><Cb p={[0, y - 0.21, 0.6]} a={[0.86, 0.06, 0.4]} cor="#C9CDD4" /><Cb p={[0, y - 0.04, 0.78]} a={[0.86, 0.04, 0.04]} cor={A.hex} b={0.5} />{[-0.4, -0.2, 0, 0.2, 0.4].map((x) => <Cb key={x} p={[x, y - 0.12, 0.78]} a={[0.03, 0.18, 0.03]} cor="#C9CDD4" />)}</group> : [-0.24, 0.24].map((x) => <Cb key={x} p={[x, y, 0.41]} a={[0.24, 0.28, 0.03]} cor={PAPEL} b={0.3} />)}</group>)}<Cb p={[0, 0.27, 0.41]} a={[0.32, 0.54, 0.04]} cor={Math.abs(on) > 0.5 ? cor : "#22252C"} b={Math.abs(on) > 0.5 ? b : 0} /></group>; };
/** Ficha do cliente em pé: três linhas cheias e a quarta vazia; `q` -1 acende o vazio em alerta, 1 preenche. */
const Ficha3: React.FC<{ pos: V3; p: number; n: number; q: number }> = ({ pos, p, n, q }) => p < 0.02 ? null : <group position={pos} rotation={[-0.1, 0, 0]} scale={[1, p, 1]}><Cb p={[0, 1.14, -0.05]} a={[2.5, 2.16, 0.08]} cor="#3A4A60" /><Cb p={[0, 1.14, 0]} a={[2.36, 2.02, 0.06]} cor={PAPEL} b={0.12} />{[0, 1, 2, 3].map((k) => { const y = 1.88 - k * 0.48, u = k === 3; const cor = u ? (q > 0.5 ? A.hex : q < -0.5 ? DS.cor.alerta.hex : "#C9CDD4") : n > k ? "#3A4A60" : "#C9CDD4", b = u && Math.abs(q) > 0.5 ? 0.45 : 0; return <group key={k} position={[0, y, 0.05]}><Cb p={[-0.88, 0, 0]} a={[0.3, 0.3, 0.05]} cor={cor} b={b} />{u && q < 0.5 ? <group><Cb p={[0.22, 0.14, 0]} a={[1.6, 0.03, 0.03]} cor={cor} b={b} /><Cb p={[0.22, -0.14, 0]} a={[1.6, 0.03, 0.03]} cor={cor} b={b} /></group> : <group><Cb p={[0.18, 0.06, 0]} a={[1.5, 0.1, 0.04]} cor={cor} b={b} /><Cb p={[-0.06, -0.09, 0]} a={[1.02, 0.08, 0.04]} cor={u ? cor : n > k ? "#8E9096" : "#C9CDD4"} b={b} /></group>}</group>; })}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4), w = (a: number, b: number) => prog(t, a, 0.3, ease.out) * (1 - prog(t, b, 0.25));
  const s1 = w(-0.5, c.t_tres - 0.55), s2 = w(c.t_tres - 0.35, c.p_transito - 0.55), s3 = w(c.p_transito - 0.35, c.v_sabia - 0.6), fi = w(c.v_sabia - 0.4, c.a_confira - 0.75), tri = w(c.a_confira - 0.5, c.d_quer - 0.95), fim = prog(t, c.d_quer - 0.7, 0.35, ease.out);
  const passo = Math.min(2, Math.floor(3 * prog(t, c.t_tres + 0.3, c.t_porta - c.t_tres - 0.1, ease.linear))), px = [-1.45, 0, 1.45][passo], nao = prog(t, c.t_porta - 0.2, 0.2);
  const mau = prog(t, c.a_apareceu - 0.2, 0.2), sai = prog(t, c.a_sai - 0.3, 0.5, ease.inOut), ok = prog(t, c.d_aceita - 0.4, 0.25), lente = t < c.a_apareceu - 0.3 ? 1.45 - 2.9 * prog(t, c.a_confira - 0.2, c.a_apareceu - c.a_confira - 0.2, ease.inOut) * 0.5 : 0;
  const meio = s1 > 0.1 || s3 > 0.1 || fi > 0.1;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0.0, 0]} a={[4.6, 0.06, 3.2]} cor="#59606E" />
        <Conta3 pos={[0, 0.03, -0.6]} p={s1} n={0} tot={prog(t, c.h_tarde - 0.3, 0.2)} t={t} />
        <Conta3 pos={[0, 0.03, -0.6]} p={s3} n={(t > c.p_transito - 0.25 ? 1 : 0) + (t > c.p_almoco - 0.25 ? 1 : 0) + (t > c.p_conta - 0.1 ? 1 : 0)} tot={prog(t, c.p_inteira - 0.4, 0.2)} t={t * 2.4} />
        {[0, 1, 2].map((k) => <PredV key={k} pos={[-1.45 + 1.45 * k, 0.03, -0.6]} p={s2} on={(k < passo || nao > 0.5) && k <= passo ? -1 : 0} s={1.02} />)}
        <Ficha3 pos={[0, 0.03, -0.6]} p={fi} n={1 + Math.floor(2.2 * prog(t, c.v_sabia - 0.1, 1.2, ease.linear))} q={t > c.a_anote - 0.2 ? 1 : t > c.v_embora - 1.0 ? -1 : 0} />
        {[0, 1, 2].map((k) => <PredV key={k} pos={[-1.45 + 1.45 * k, 0.03 - (k === 1 ? 2.4 * sai : 0), -0.6]} p={tri} v={k !== 1} on={k === 1 ? -mau : t > c.a_sai - 0.1 ? 1 : 0} s={1.02} />)}
        {tri > 0.1 && t < c.a_sai - 0.2 ? <group position={[lente, 1.15, 0.55]}><mesh><torusGeometry args={[0.4, 0.06, 14, 40]} /><Mt cor={A.hex} b={0.6} /></mesh><Cb p={[0.38, -0.42, 0]} a={[0.09, 0.42, 0.09]} r={[0, 0, 0.75]} cor="#3A4A60" /></group> : null}
        <PredV pos={[0, 0.03, -0.55]} p={fim} v on={ok} s={1.3} />
        <Boneco pos={[s2 > 0.1 ? px + 0.42 : fim > 0.1 ? -1.35 : tri > 0.1 ? -0.55 : -1.55, 0.03, meio && fi < 0.1 ? 0.55 : fim > 0.1 ? 0.6 : 1.05]} rot={s2 > 0.1 ? -0.3 : 0.3} escala={fi > 0.1 || tri > 0.1 || s2 > 0.1 ? 0.62 : 0.78} surge={1} acende={0.4} mat={fim > 0.1 && ok > 0.5 ? "aceso" : "argila"} pose={fim > 0.1 && ok > 0.5 ? "bracos" : s1 > 0.1 || s3 > 0.1 ? "aponta" : "pe"} />
        <Boneco pos={[fim > 0.1 ? 1.4 : tri > 0.1 ? 0.6 : 1.55, 0.03, meio && fi < 0.1 ? 0.55 : fim > 0.1 ? 0.6 : 1.05]} rot={-0.35} escala={fi > 0.1 || tri > 0.1 ? 0.62 : 0.78} surge={s2 > 0.1 ? 0 : 1} gravata acende={0.55} mat="aceso" pose={(fi > 0.1 && t > c.a_marcar - 0.5) || (tri > 0.1 && t > c.a_conte - 0.4) ? "aponta" : "pe"} />
        <ConeLuz pos={[0, 0.05, 0.1]} alt={6} raio={1.6} p={0.45 * Math.max(s1, s2, s3, fi, tri, fim)} verde={0.6 * Math.max(prog(t, c.a_marcar - 0.3, 0.4) * (1 - fim), ok)} />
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
    { id: "a1", pos: T, texto: "UMA CONTA PARA VOCÊ", tom: "neutra", p: ate(c.h_cobrar - 0.4, c.h_tarde - 0.4) },
    { id: "a2", pos: T, texto: "TOTAL: 1 TARDE", tom: "alerta", p: ate(c.h_tarde - 0.2, c.t_tres - 0.5) },
    { id: "b1", pos: T, texto: "TRÊS VISITAS", tom: "neutra", p: ate(c.t_tres - 0.1, c.t_porta - 0.4) },
    { id: "b2", pos: T, texto: "PAROU NA PORTA", tom: "alerta", p: ate(c.t_porta - 0.2, c.t_varanda - 0.5) },
    { id: "b3", pos: T, texto: "“NÃO TEM VARANDA”", tom: "alerta", p: ate(c.t_varanda - 0.25, c.p_transito - 0.45) },
    { id: "c1", pos: T, texto: "TRÂNSITO", tom: "neutra", p: ate(c.p_transito - 0.2, c.p_almoco - 0.4) },
    { id: "c2", pos: T, texto: "ALMOÇO FRIO", tom: "neutra", p: ate(c.p_almoco - 0.15, c.p_conta - 0.2) },
    { id: "c3", pos: T, texto: "UMA TARDE INTEIRA", tom: "alerta", p: ate(c.p_inteira - 0.5, c.v_sabia - 0.5) },
    { id: "v1", pos: T, texto: "QUARTOS, BAIRRO, PREÇO", tom: "neutra", p: ate(c.v_sabia - 0.1, c.v_embora - 1.4) },
    { id: "v2", pos: T, texto: "O QUE FAZ ELE IR EMBORA?", tom: "alerta", p: ate(c.v_embora - 1.1, c.a_marcar - 0.4) },
    { id: "d1", pos: T, texto: "PERGUNTE ANTES DE MARCAR", tom: "neutra", p: ate(c.a_marcar - 0.1, c.a_dizer - 0.6) },
    { id: "d2", pos: T, texto: "“O QUE É NÃO NA PORTA?”", tom: "acento", p: ate(c.a_dizer - 0.35, c.a_anote - 0.4) },
    { id: "d3", pos: T, texto: "ANOTE UMA OU DUAS", tom: "acento", p: ate(c.a_anote - 0.15, c.a_confira - 0.7) },
    { id: "d4", pos: T, texto: "CONFIRA NAS FOTOS", tom: "acento", p: ate(c.a_confira - 0.2, c.a_apareceu - 0.4) },
    { id: "d5", pos: T, texto: "APARECEU O PROBLEMA?", tom: "alerta", p: ate(c.a_apareceu - 0.15, c.a_sai - 0.5) },
    { id: "d6", pos: T, texto: "SAI DA LISTA", tom: "acento", p: ate(c.a_sai - 0.25, c.a_conte - 0.35) },
    { id: "d7", pos: T, texto: "CONTE O QUE SAIU", tom: "acento", p: ate(c.a_conte - 0.1, c.d_quer - 0.9) },
    { id: "e1", pos: T, texto: "O QUE ELE QUER", tom: "neutra", p: ate(c.d_quer - 0.3, c.d_aceita - 1.4) },
    { id: "e2", pos: T, texto: "E O QUE ELE NÃO ACEITA", tom: "acento", p: ate(c.d_aceita - 1.1, c.cta_quer - 0.2) },
  ];
};
