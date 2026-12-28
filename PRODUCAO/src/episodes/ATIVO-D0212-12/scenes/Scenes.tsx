import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0212-12 — "E se a sua semana tivesse previsão do tempo?" (grade 12/02/2027 · 12h · E SE…? · Maquete 3D).
 * Cinco dias, um clima em cada → sol, chuva, vento e neblina → o dia vazio não avisa → folha de cinco linhas → começa na sexta.
 * Hipótese autoral; dias e tarefas ilustrativos.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>A previsão <G>da semana</G></> },
  { de: ini(tl, "sol") + 0.1, atm: "explicacao", chip: "SEGUNDA E TERÇA", titulo: <>Sol <G>e chuva</G></> },
  { de: ini(tl, "vento") + 0.1, atm: "dilema", chip: "QUARTA E QUINTA", titulo: <>Vento <G>e neblina</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "O DIA VAZIO", titulo: <>Ninguém <G>avisa</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "HOJE, SEXTA", titulo: <>Cinco <G>linhas</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A SEMANA", titulo: <>Começa <G>na sexta</G></> },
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
  { t: c.h_semana, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_previsao, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_sol, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_visitas, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_chuva, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_autorizacao, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_vento, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_parada, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_neblina, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_marcado, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_resolve, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_perigo, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_vazio, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sexta, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_papel, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_linhas, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_certo, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_errado, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_vazia, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_preencha, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_dono, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_antigo, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_visita, ...est(0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_ruim, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_sexta, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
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
const Bola: React.FC<{ p: V3; r: number; cor: string; b?: number; o?: number }> = ({ p, r, cor, b = 0, o = 1 }) => <mesh position={p}><sphereGeometry args={[r, 24, 20]} /><meshStandardMaterial color={cor} roughness={0.9} emissive={cor} emissiveIntensity={b} transparent={o < 1} opacity={o} depthWrite={o >= 1} /></mesh>;
/** Clima (~0,9 de largura, centro em 0): 0 sol, 1 chuva, 2 vento, 3 neblina, 4 sexta (relógio). */
export const Clima: React.FC<{ k: number; t: number; on?: number; g?: number }> = ({ k, t, on = 1, g = 1 }) => k === 0 ? <group><Bola p={[0, 0, 0]} r={0.24} cor={on > 0.5 ? A.hex : PAPEL} b={0.6} /><group rotation={[0, 0, t * 0.5]}>{Array.from({ length: 8 }, (_, i) => <Cb key={i} p={[0.37 * Math.cos(i * 0.785), 0.37 * Math.sin(i * 0.785), 0]} a={[0.12, 0.05, 0.05]} r={[0, 0, i * 0.785]} cor={on > 0.5 ? A.hex : PAPEL} b={0.6} />)}</group></group> : k === 1 ? <group>{[[-0.22, 0, 0.19], [0.02, 0.1, 0.25], [0.26, 0, 0.18]].map(([x, y, r]) => <Bola key={x} p={[x, y, 0]} r={r} cor="#59606E" b={0.12} />)}{[0, 1, 2, 3].map((i) => <Cb key={i} p={[-0.26 + i * 0.17, -0.24 - 0.32 * ((t * 1.6 + i * 0.27) % 1), 0]} a={[0.035, 0.13, 0.035]} cor={PAPEL} b={0.5} />)}</group> : k === 2 ? <group position={[0.08 * Math.sin(t * 3), 0, 0]}>{[0, 1, 2].map((i) => <group key={i} position={[-0.06 * i, 0.2 - i * 0.2, 0]}><Cb p={[-0.1, 0, 0]} a={[0.56 - 0.1 * i, 0.055, 0.06]} cor={PAPEL} b={0.4} /><mesh position={[0.18 - 0.05 * i, 0.09, 0]} rotation={[0, 0, -Math.PI / 2]}><torusGeometry args={[0.09, 0.028, 10, 26, Math.PI * 1.3]} /><Mt cor={PAPEL} b={0.4} /></mesh></group>)}</group> : k === 3 ? <group scale={g}>{Array.from({ length: 9 }, (_, i) => <Bola key={i} p={[-0.36 + (i % 3) * 0.36 + 0.05 * Math.sin(t + i), -0.3 + Math.floor(i / 3) * 0.26, 0.18 * ((i % 2) * 2 - 1)]} r={0.3} cor="#C9CDD4" b={0.1} o={0.5} />)}</group> : <group><Disco p={[0, 0, 0]} r={0.26} cor={A.hex} b={0.5} /><Disco p={[0, 0, 0.03]} r={0.2} cor={PAPEL} b={0.2} /><Cb p={[0, 0.06, 0.07]} a={[0.035, 0.14, 0.03]} cor="#22252C" /><Cb p={[0.05, 0, 0.07]} a={[0.12, 0.035, 0.03]} cor="#22252C" /></group>;
/** Disco de frente para a câmera. */
const Disco: React.FC<{ p: V3; r: number; e?: number; cor: string; b?: number }> = ({ p, r, e = 0.05, cor, b = 0 }) => <mesh position={p} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[r, r, e, 40]} /><Mt cor={cor} b={b} /></mesh>;
/** Bloco de um dia com `k`+1 marcas na frente; `h` altura; `m` 1 verde, −1 alerta. */
export const DiaB: React.FC<{ x: number; k: number; up?: number; m?: number }> = ({ x, k, up = 0, m = 0 }) => { const cor = m > 0.5 ? A.hex : m < -0.5 ? DS.cor.alerta.hex : PAPEL; return <group position={[x, 0.03, -0.45]}><Cb p={[0, 0.25 + up / 2, 0]} a={[0.8, 0.5 + up, 1.0]} cor={Math.abs(m) > 0.5 ? "#3A4A60" : "#22252C"} />{Array.from({ length: k + 1 }, (_, i) => <Cb key={i} p={[(i - k / 2) * 0.13, 0.25 + up / 2, 0.52]} a={[0.08, 0.16, 0.03]} cor={cor} b={0.5} />)}</group>; };
/** O que há em cada dia: 0 duas casas, 1 contrato, 2 proposta, 3 nada. */
const Oq: React.FC<{ k: number; t: number }> = ({ k, t }) => k === 0 ? <group>{[-0.2, 0.2].map((x) => <group key={x} position={[x, 0, 0.1]}><Cb p={[0, 0.14, 0]} a={[0.26, 0.28, 0.26]} cor={PAPEL} b={0.2} /><Cb p={[0, 0.3, 0]} a={[0.2, 0.2, 0.28]} r={[0, 0, Math.PI / 4]} cor={A.hex} b={0.3} /></group>)}</group> : k === 3 ? null : <group rotation={[0, 0, k === 2 ? 0.25 + 0.15 * Math.sin(t * 5) : 0]} position={[0, 0, 0.1]}><Cb p={[0, 0.27, 0]} a={[0.4, 0.52, 0.04]} cor={PAPEL} b={0.2} />{[0.4, 0.3, 0.2].map((y) => <Cb key={y} p={[0, y, 0.03]} a={[0.26, 0.035, 0.02]} cor="#3A4A60" />)}{k === 1 ? <Cb p={[0.08, 0.09, 0.03]} a={[0.12, 0.08, 0.02]} cor={DS.cor.alerta.hex} b={0.4} /> : null}</group>;
/** Folha em pé com cinco linhas; `n` preenchidas; `v` estado da quarta linha: 0 normal, −1 vazia em alerta, 1 verde. */
const Folha5: React.FC<{ p: number; n: number; v: number }> = ({ p, n, v }) => p < 0.02 ? null : <group position={[0, 0.03, -0.6]} rotation={[-0.08, 0, 0]} scale={[1, p, 1]}><Cb p={[0, 1.2, -0.05]} a={[2.5, 2.34, 0.08]} cor="#3A4A60" /><Cb p={[0, 1.2, 0]} a={[2.36, 2.2, 0.06]} cor={PAPEL} b={0.12} />{[0, 1, 2, 3, 4].map((k) => { const y = 2.06 - k * 0.43, q = k === 3, cor = q ? (v > 0.5 ? A.hex : v < -0.5 ? DS.cor.alerta.hex : "#C9CDD4") : "#3A4A60", b = q && Math.abs(v) > 0.5 ? 0.45 : 0, cheia = n > k && (!q || v > 0.5); return <group key={k} position={[0, y, 0.05]}><group position={[-0.9, 0, 0]}>{Array.from({ length: k + 1 }, (_, i) => <Cb key={i} p={[(i - k / 2) * 0.085, 0, 0]} a={[0.055, 0.15, 0.03]} cor={cor} b={b} />)}</group><Cb p={[0.3, -0.13, 0]} a={[1.5, 0.03, 0.03]} cor={q ? cor : "#C9CDD4"} b={b} />{cheia ? <group><Cb p={[-0.08, 0.03, 0]} a={[0.7, 0.13, 0.04]} cor={q ? A.hex : "#59606E"} b={q ? 0.45 : 0} /><Cb p={[0.72, 0.03, 0]} a={[0.44, 0.13, 0.04]} cor={q ? A.hex : "#8E9096"} b={q ? 0.45 : 0} /></group> : null}</group>; })}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4), w = (a: number, b: number) => prog(t, a, 0.3, ease.out) * (1 - prog(t, b, 0.25));
  const sem = w(-0.5, c.a_papel - 0.6), fo = w(c.a_papel - 0.35, c.d_ruim - 0.6), fim = prog(t, c.d_ruim - 0.35, 0.35, ease.out), st = Math.max(sem, fim);
  const foco = fim > 0.1 ? (t > c.d_sexta - 0.35 ? 4 : 0) : t < c.t_sol - 0.35 ? -1 : t < c.t_chuva - 0.35 ? 0 : t < c.p_vento - 0.6 ? 1 : t < c.p_neblina - 0.3 ? 2 : t < c.a_sexta - 0.45 ? (t > c.v_resolve - 0.9 && t < c.v_perigo - 0.3 ? 1 : 3) : 4;
  const cresce = 1 + 0.75 * prog(t, c.v_perigo - 0.2, 1.4, ease.inOut) * (1 - prog(t, c.a_sexta - 0.6, 0.3)), abre = prog(t, c.d_sexta - 0.3, 0.4), toca = fo > 0.1 && t > c.a_preencha - 0.3;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0.0, 0]} a={[4.8, 0.06, 3.2]} cor="#59606E" />
        {st > 0.02 ? <group scale={[1, st, 1]}>{[0, 1, 2, 3, 4].map((k) => { const x = -1.8 + 0.9 * k, on = foco === k, up = on ? 0.22 : 0, ap = fim > 0.1 ? 1 : prog(t, -0.3 + k * 0.28, 0.3, ease.out), m = !on ? 0 : fim > 0.1 ? (k === 4 ? 1 : -1) : k === 3 || k === 1 ? -1 : 1, kk = fim > 0.1 && k === 0 ? (abre > 0.5 ? 0 : 3) : k; return <group key={k}><DiaB x={x} k={k} up={up} m={fim > 0.1 && k === 0 && abre > 0.5 ? 1 : m} /><group position={[x, 0.53 + up, -0.45]}>{fim > 0.1 && k === 0 && abre < 0.5 ? null : <Oq k={k === 4 ? 3 : k} t={t} />}</group><group position={[x, 1.55 + up + 0.05 * Math.sin(t * 2 + k), -0.45]} scale={ap}>{kk === 3 ? <group position={[0, -0.42, 0]}><Clima k={3} t={t} g={k === 3 ? cresce : 1} /></group> : <Clima k={kk} t={t} on={on || k === 0 ? 1 : 0} />}</group></group>; })}</group> : null}
        <Folha5 p={fo} n={Math.floor(5.3 * prog(t, c.a_certo - 0.4, c.a_errado - c.a_certo + 0.6, ease.linear))} v={t > c.a_preencha + 0.25 ? 1 : t > c.a_vazia - 0.35 ? -1 : 0} />
        {toca && fo > 0.02 ? <group position={[1.72, 0.03, 0.35]} rotation={[0, 0, 0.08 * Math.sin(t * 26) * (1 - prog(t, c.a_dono - 0.2, 0.3))]} scale={1.15}><Cb p={[0, 0.42, 0]} a={[0.44, 0.84, 0.1]} cor="#22252C" /><Cb p={[0, 0.44, 0.06]} a={[0.36, 0.64, 0.02]} cor={A.hex} b={0.5} /><Cb p={[0, 0.5, 0.08]} a={[0.07, 0.24, 0.03]} cor="#22252C" r={[0, 0, 0.5]} /></group> : null}
        <Boneco pos={[fo > 0.1 ? -1.75 : 0, 0.03, fo > 0.1 ? 0.6 : 0.95]} rot={fo > 0.1 ? 0.35 : 0} escala={fo > 0.1 ? 0.78 : 0.62} surge={1} gravata acende={0.55} mat="aceso" pose={(foco === 3 && t > c.v_perigo - 0.3 && t < c.a_sexta - 0.5) || (fim > 0.1 && abre > 0.5) ? "bracos" : fo > 0.1 ? "aponta" : "pe"} />
        <ConeLuz pos={[st > 0.1 && foco >= 0 ? -1.8 + 0.9 * foco : 0, 0.05, 0]} alt={6} raio={st > 0.1 && foco >= 0 ? 0.9 : 1.6} p={0.45 * Math.max(st, fo)} verde={0.6 * Math.max(abre, toca ? 1 : 0)} />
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
    { id: "a1", pos: T, texto: "SEGUNDA A SEXTA", tom: "neutra", p: ate(c.h_semana - 0.5, c.t_sol - 0.5) },
    { id: "b1", pos: T, texto: "SEG · 2 VISITAS CERTAS", tom: "acento", p: ate(c.t_sol - 0.25, c.t_chuva - 0.5) },
    { id: "b2", pos: T, texto: "TER · AUTORIZAÇÃO VENCE", tom: "alerta", p: ate(c.t_chuva - 0.25, c.p_vento - 0.7) },
    { id: "c1", pos: T, texto: "QUA · PROPOSTA PARADA", tom: "neutra", p: ate(c.p_vento - 0.3, c.p_neblina - 0.45) },
    { id: "c2", pos: T, texto: "QUI · NADA MARCADO", tom: "alerta", p: ate(c.p_neblina - 0.2, c.v_resolve - 0.9) },
    { id: "v1", pos: T, texto: "A CHUVA VOCÊ RESOLVE", tom: "acento", p: ate(c.v_resolve - 0.65, c.v_perigo - 0.35) },
    { id: "v2", pos: T, texto: "A NEBLINA NÃO AVISA", tom: "alerta", p: ate(c.v_perigo - 0.1, c.a_sexta - 0.6) },
    { id: "d1", pos: T, texto: "HOJE É SEXTA", tom: "acento", p: ate(c.a_sexta - 0.35, c.a_papel - 0.55) },
    { id: "d2", pos: T, texto: "UMA LINHA POR DIA", tom: "neutra", p: ate(c.a_linhas - 0.5, c.a_certo - 0.5) },
    { id: "d3", pos: T, texto: "O QUE JÁ ESTÁ CERTO", tom: "acento", p: ate(c.a_certo - 0.25, c.a_errado - 0.9) },
    { id: "d4", pos: T, texto: "O QUE PODE DAR ERRADO", tom: "alerta", p: ate(c.a_errado - 0.65, c.a_vazia - 0.5) },
    { id: "d5", pos: T, texto: "LINHA VAZIA?", tom: "alerta", p: ate(c.a_vazia - 0.25, c.a_preencha - 0.15) },
    { id: "d6", pos: T, texto: "PREENCHA AGORA", tom: "acento", p: ate(c.a_preencha + 0.1, c.a_dono - 0.35) },
    { id: "d7", pos: T, texto: "LIGUE PARA UM DONO", tom: "acento", p: ate(c.a_dono - 0.1, c.a_antigo - 0.5) },
    { id: "d8", pos: T, texto: "CLIENTE ANTIGO", tom: "acento", p: ate(c.a_antigo - 0.25, c.a_visita - 0.35) },
    { id: "d9", pos: T, texto: "OU UMA VISITA", tom: "acento", p: ate(c.a_visita - 0.1, c.d_ruim - 0.5) },
    { id: "e1", pos: T, texto: "SEGUNDA RUIM", tom: "alerta", p: ate(c.d_ruim - 0.25, c.d_sexta - 0.55) },
    { id: "e2", pos: T, texto: "COMEÇA NA SEXTA", tom: "acento", p: ate(c.d_sexta - 0.3, c.cta_quer - 0.2) },
  ];
};
