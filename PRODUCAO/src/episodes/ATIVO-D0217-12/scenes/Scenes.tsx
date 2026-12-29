import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0217-12 — "E se tudo no anúncio tivesse que existir?" (grade 17/02/2027 · 12h · E SE…? · Maquete 3D).
 * Quadro do anúncio ao lado do prédio → linhas somem → sacada, vaga e piscina → vira contrato → marca, corta, escreve a metade → o anúncio cabe no imóvel.
 * Hipótese autoral; prédio e itens ilustrativos. Regra da oferta: CDC, art. 30, na relação de consumo.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Tudo <G>tem que existir</G></> },
  { de: ini(tl, "some") + 0.1, atm: "explicacao", chip: "NA VISITA", titulo: <>O que falta, <G>some</G></> },
  { de: ini(tl, "itens") + 0.1, atm: "tensao", chip: "CONFERINDO", titulo: <>Cadê a <G>varanda?</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dados", chip: "NA LEI", titulo: <>Já vale <G>hoje</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "ANTES DO CLIENTE", titulo: <>Faça <G>o teste</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>Cabe <G>no imóvel</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.1, 1.35), fov: 40 },
  { t: c.h_anuncio, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.h_existir, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_entra, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_some, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_gourmet, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_sacada, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_vagas, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_vizinho, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_piscina, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_fechada, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_imaginacao, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_consumo, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_contrato, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_teste, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_ande, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_marca, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_corta, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_metade, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_documento, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.d_cabe, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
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
/** Quadro do anúncio em pé (1,5 × 2,1): `r` estado de cada linha: 0 normal, 1 verde, 2 vermelha, 3 metade verde; `v` presença 0–1; `selo` 0–1. */
export const Qdr: React.FC<{ r: number[]; v?: number[]; selo?: number }> = ({ r, v = [1, 1, 1, 1, 1], selo = 0 }) => { const cor = (k: number) => k === 1 || k === 3 ? A.hex : k === 2 ? DS.cor.alerta.hex : "#59606E"; return <group><Cb p={[0, 1.2, -0.05]} a={[1.62, 2.24, 0.08]} cor="#1B2433" /><Cb p={[0, 1.2, 0]} a={[1.5, 2.12, 0.04]} cor={PAPEL} b={0.25} />{[-0.55, 0.55].map((x) => <Cb key={x} p={[x, 0.06, 0]} a={[0.1, 0.12, 0.4]} cor="#59606E" />)}<Cb p={[0, 2.08, 0.03]} a={[1.3, 0.2, 0.03]} cor="#3A4A60" />{r.map((k, i) => { const y = 1.74 - i * 0.33, q = Math.max(0.001, v[i] ?? 1); return <group key={i} position={[0, y, 0.04]} scale={[q, q, 1]}><Cb p={[-0.55, 0, 0]} a={[0.2, 0.2, 0.03]} cor={cor(k)} b={k ? 0.7 : 0} /><Cb p={[k === 3 ? -0.08 : 0.12, 0, 0]} a={[k === 3 ? 0.5 : 0.9, 0.13, 0.03]} cor={cor(k)} b={k ? 0.6 : 0} /></group>; })}{selo > 0.01 ? <group position={[0.5, 0.36, 0.1]} scale={selo}><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.24, 0.24, 0.06, 36]} /><meshStandardMaterial color={A.hex} emissive={A.hex} emissiveIntensity={0.7} /></mesh><Cb p={[-0.05, -0.03, 0.05]} a={[0.05, 0.13, 0.03]} cor="#1B2433" r={[0, 0, 0.7]} /><Cb p={[0.05, 0.02, 0.05]} a={[0.05, 0.22, 0.03]} cor="#1B2433" r={[0, 0, -0.7]} /></group> : null}</group>; };
/** Carro de argila (~0,9 de largura). */
const Car: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <group><Cb p={[0, 0.2, 0]} a={[0.9, 0.2, 0.42]} cor={cor} b={b} /><Cb p={[-0.04, 0.38, 0]} a={[0.5, 0.2, 0.36]} cor={cor} b={b} /><Cb p={[-0.04, 0.38, 0.19]} a={[0.4, 0.12, 0.01]} cor="#1B2433" />{[-0.28, 0.28].map((x) => <Cb key={x} p={[x, 0.09, 0.18]} a={[0.18, 0.18, 0.1]} cor="#1B2433" />)}</group>;
/** Prédio com sacadas (`n` andares, 1,1 de largura): `on` janelas verdes. */
export const Pd2: React.FC<{ n: number; on?: boolean }> = ({ n, on = false }) => <group><Cb p={[0, 0.27 * n + 0.1, 0]} a={[1.1, 0.54 * n + 0.2, 0.8]} cor={PAPEL} b={0.08} /><Cb p={[0, 0.54 * n + 0.24, 0]} a={[1.2, 0.08, 0.9]} cor="#59606E" />{Array.from({ length: n }, (_, i) => <group key={i} position={[0, 0.54 * i + 0.4, 0.4]}><Cb p={[-0.3, 0.02, 0.01]} a={[0.26, 0.28, 0.02]} cor={on ? A.hex : "#3A4A60"} b={on ? 0.7 : 0} />{i > 0 ? <group position={[0.24, -0.08, 0.1]}><Cb p={[0, 0.12, -0.09]} a={[0.34, 0.34, 0.02]} cor={on ? A.hex : "#3A4A60"} b={on ? 0.7 : 0} /><Cb p={[0, 0, 0.02]} a={[0.46, 0.2, 0.18]} cor="#C9CDD4" /></group> : <Cb p={[0.24, -0.08, 0.01]} a={[0.26, 0.42, 0.02]} cor="#1B2433" />}</group>)}</group>;
/** Sacada com tomada: `on` tomada acesa. */
export const Saca: React.FC<{ on: boolean }> = ({ on }) => <group><Cb p={[0, 0.62, -0.3]} a={[1.05, 1.24, 0.12]} cor={PAPEL} b={0.08} /><Cb p={[0.12, 0.6, -0.23]} a={[0.42, 0.84, 0.02]} cor="#3A4A60" /><Cb p={[0, 0.1, 0]} a={[1.05, 0.12, 0.6]} cor="#C9CDD4" />{[-0.46, -0.23, 0, 0.23, 0.46].map((x) => <Cb key={x} p={[x, 0.33, 0.27]} a={[0.04, 0.36, 0.04]} cor="#8E9096" />)}<Cb p={[0, 0.52, 0.27]} a={[1.05, 0.05, 0.06]} cor="#8E9096" /><group position={[-0.33, 0.8, -0.22]} scale={on ? 1.5 : 1}><Cb p={[0, 0, 0]} a={[0.2, 0.2, 0.03]} cor={on ? DS.cor.alerta.hex : "#C9CDD4"} b={on ? 0.7 : 0} />{[-0.04, 0.04].map((x) => <Cb key={x} p={[x, 0, 0.02]} a={[0.03, 0.05, 0.02]} cor="#1B2433" />)}</group></group>;
/** Duas vagas no chão: `v` carro do vizinho 0–1. */
export const Vagas: React.FC<{ v: number }> = ({ v }) => <group><Cb p={[0, 0.03, 0]} a={[1.2, 0.05, 1.7]} cor="#3A4A60" />{[-0.82, 0, 0.82].map((z) => <Cb key={z} p={[0, 0.07, z]} a={[1.1, 0.02, 0.05]} cor={PAPEL} b={0.4} />)}<group position={[0, 0.06, -0.42]}><Car cor="#C9CDD4" /></group>{v > 0.01 ? <group position={[-1.2 * (1 - v), 0.06, 0.42]} scale={Math.max(0.001, v)}><Car cor={DS.cor.alerta.hex} b={0.35} /></group> : null}</group>;
/** Piscina: `f` 0–1 tampa fechando. */
export const Pisc: React.FC<{ f: number }> = ({ f }) => <group><Cb p={[0, 0.08, 0]} a={[1.24, 0.16, 1.5]} cor="#C9CDD4" /><Cb p={[0, 0.165, 0]} a={[1.0, 0.02, 1.26]} cor="#3A4A60" b={0.4} />{[-0.3, 0, 0.3].map((z) => <Cb key={z} p={[0.1 * Math.sign(z + 0.1), 0.18, z]} a={[0.5, 0.01, 0.04]} cor={PAPEL} b={0.4} />)}{f > 0.01 ? <group position={[0, 0.2, 0]}><Cb p={[-0.52 + 0.52 * f, 0, 0]} a={[1.04 * f, 0.05, 1.3]} cor="#59606E" />{f > 0.9 ? [0.72, -0.72].map((r) => <Cb key={r} p={[0, 0.05, 0]} a={[1.2, 0.05, 0.1]} cor={DS.cor.alerta.hex} b={0.6} r={[0, r, 0]} />) : null}</group> : null}</group>;
/** Documento em pé: `on` linha verde. */
export const Doc: React.FC<{ on: boolean }> = ({ on }) => <group><Cb p={[0, 0.62, 0]} a={[0.86, 1.2, 0.05]} cor={PAPEL} b={0.25} /><Cb p={[0, 1.06, 0.03]} a={[0.66, 0.12, 0.02]} cor="#3A4A60" />{[0, 1, 2, 3].map((i) => <Cb key={i} p={[0, 0.84 - i * 0.18, 0.03]} a={[0.66, 0.08, 0.02]} cor={on && i < 2 ? A.hex : "#8E9096"} b={on && i < 2 ? 0.7 : 0} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const g = (a: number, b: number) => prog(t, a, 0.35, ease.out) * (1 - prog(t, b - 0.2, 0.25));
  const iP = c.p_gourmet - 0.6, iV = c.v_imaginacao - 1.1, iA = c.a_teste - 0.7, iD = c.d_cabe - 0.9;
  const s1 = 1 - prog(t, iP - 0.2, 0.25), s2 = g(iP, iV), s3 = g(iV, iA), s4 = g(iA, iD), s5 = prog(t, iD, 0.4, ease.out);
  const som = (i: number) => 1 - prog(t, c.t_some - 0.35 + i * 0.22, 0.3), ex = t > c.h_existir - 0.3 && t < c.t_some - 0.5;
  const f = [c.p_gourmet - 0.5, c.p_vagas - 0.6, c.p_piscina - 0.3], foco = t > f[2] ? 2 : t > f[1] ? 1 : 0;
  const mk = t > c.a_marca - 0.2, ct = prog(t, c.a_corta - 0.1, 0.35), mt = t > c.a_metade - 0.2, dc = t > c.a_documento - 1.6;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0.0, 0]} a={[4.8, 0.06, 3.4]} cor="#59606E" />
        {s1 > 0.01 ? <group scale={[1, s1, 1]}><group position={[-0.95, 0.03, -0.35]} rotation={[0, 0.12, 0]}><Qdr r={ex ? [1, 1, 1, 1, 1] : [0, 0, 0, 0, 0]} v={[1, som(0), som(1), 1, som(2)]} /></group><group position={[1.05, 0.03, -0.45]}><Pd2 n={3} on={ex} /></group><Boneco pos={[0.2 + 0.25 * prog(t, c.t_entra - 0.5, 1.2, ease.inOut), 0.03, 0.85]} rot={0} escala={0.66} surge={1} gravata={false} acende={0.5} mat="argila" pose={t > c.t_some - 0.3 ? "bracos" : "pe"} /></group> : null}
        {s2 > 0.01 ? <group scale={[1, s2, 1]}>{[-1.55, 0, 1.55].map((x, i) => { const u = foco === i ? 1 : 0; return <group key={x} position={[x, 0.03, -0.2]}><Cb p={[0, 0.06 + 0.06 * u, 0]} a={[1.4, 0.12 + 0.12 * u, 2.0]} cor={u ? "#8E9096" : "#3A4A60"} b={0.05} /><group position={[0, 0.12 + 0.12 * u, 0]} scale={0.96}>{i === 0 ? <Saca on={t > c.p_sacada + 0.1} /> : i === 1 ? <Vagas v={prog(t, c.p_vizinho - 0.4, 0.4, ease.out)} /> : <Pisc f={prog(t, c.p_fechada - 0.25, 0.4, ease.inOut)} />}</group></group>; })}<Boneco pos={[-1.05 + 1.05 * (foco === 0 ? 0 : foco === 1 ? prog(t, f[1], 0.5, ease.inOut) : 1 + prog(t, f[2], 0.5, ease.inOut)), 0.03, 1.4]} rot={Math.PI} escala={0.5} surge={1} gravata={false} acende={0.5} mat="argila" pose="pe" /></group> : null}
        {s3 > 0.01 ? <group scale={[1, s3, 1]}><group position={[0, 0.03, -0.35]} scale={1.1}><Qdr r={t > c.v_consumo - 0.2 ? [1, 1, 1, 1, 1] : [0, 0, 0, 0, 0]} selo={prog(t, c.v_contrato - 0.25, 0.35, ease.out)} /></group><Boneco pos={[-1.4, 0.03, 0.45]} rot={0.5} escala={0.72} surge={1} gravata={false} acende={0.5} mat="argila" pose={t > c.v_contrato - 0.3 ? "aponta" : "pe"} /><Boneco pos={[1.4, 0.03, 0.45]} rot={-0.5} escala={0.72} surge={1} gravata acende={0.5} mat="aceso" pose="pe" /></group> : null}
        {s4 > 0.01 ? <group scale={[1, s4, 1]}><group position={[-0.95, 0.03, -0.35]} rotation={[0, 0.12, 0]}><Qdr r={[mk ? 1 : 0, mt ? 3 : 0, mk ? 1 : 0, ct > 0 ? 2 : 0, mk ? 1 : 0]} v={[1, 1, 1, 1 - ct, 1]} /></group><group position={[1.2, 0.03, -0.55]} scale={[1, dc ? 1 : 1, 1]}><Pd2 n={3} on={mk} /></group>{dc ? <group position={[0.42, 0.03, 0.55]} scale={0.95 * prog(t, c.a_documento - 1.6, 0.35, ease.out) + 0.001}><Doc on={t > c.a_documento - 0.3} /></group> : null}<Boneco pos={[dc ? 1.3 : -0.1 + 1.3 * prog(t, c.a_ande - 0.3, 2.4, ease.inOut), 0.03, 0.95]} rot={dc ? -0.5 : 0.2} escala={0.62} surge={1} gravata acende={0.5} mat="aceso" pose="aponta" /></group> : null}
        {s5 > 0.01 ? <group scale={[1, s5, 1]}><group position={[0, 0.03, -0.6]}><Cb p={[0, 1.35, -0.25]} a={[2.3, 2.7, 0.1]} cor="#3A4A60" b={0.05} />{[-1.15, 1.15].map((x) => <Cb key={x} p={[x, 1.35, 0.1]} a={[0.12, 2.7, 0.8]} cor={PAPEL} b={0.08} />)}<Cb p={[0, 2.74, 0.1]} a={[2.56, 0.12, 0.94]} cor="#59606E" /><group position={[0, 0.02, 0.12 + 0.9 * (1 - prog(t, c.d_cabe - 0.6, 0.6, ease.inOut))]}><Qdr r={[1, 3, 1, 1]} /></group></group><Boneco pos={[-1.6, 0.03, 0.55]} rot={0.4} escala={0.72} surge={1} gravata={false} acende={0.6} mat="aceso" pose="bracos" /><Boneco pos={[1.6, 0.03, 0.55]} rot={-0.4} escala={0.72} surge={1} gravata acende={0.5} mat="aceso" pose="aponta" /></group> : null}
        <ConeLuz pos={[0, 0.05, 0.2]} alt={6} raio={2.0} p={0.4} verde={s5 > 0.5 ? 0.6 : 0} />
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
  const T: V3 = [0.0, 3.05, -0.6];
  return [
    { id: "a1", pos: T, texto: "O ANÚNCIO E O IMÓVEL", tom: "neutra", p: ate(0.1, c.t_entra - 0.6) },
    { id: "b1", pos: T, texto: "ENTRA COM O ANÚNCIO NA MÃO", tom: "neutra", p: ate(c.t_entra - 0.4, c.t_some - 0.7) },
    { id: "b2", pos: T, texto: "NÃO ACHOU, SOME", tom: "alerta", p: ate(c.t_some - 0.5, c.p_gourmet - 0.8) },
    { id: "c1", pos: T, texto: "SACADA COM TOMADA", tom: "alerta", p: ate(c.p_gourmet - 0.5, c.p_vagas - 0.7) },
    { id: "c2", pos: T, texto: "UMA É DO VIZINHO", tom: "alerta", p: ate(c.p_vagas - 0.5, c.p_piscina - 0.35) },
    { id: "c3", pos: T, texto: "PISCINA FECHADA", tom: "alerta", p: ate(c.p_piscina - 0.15, c.v_imaginacao - 1.3) },
    { id: "v1", pos: T, texto: "NÃO É SÓ IMAGINAÇÃO", tom: "neutra", p: ate(c.v_imaginacao - 0.8, c.v_consumo - 0.8) },
    { id: "v2", pos: T, texto: "NA RELAÇÃO DE CONSUMO", tom: "neutra", p: ate(c.v_consumo - 0.6, c.v_contrato - 0.8) },
    { id: "v3", pos: T, texto: "VALE COMO CONTRATO", tom: "acento", p: ate(c.v_contrato - 0.6, c.a_teste - 0.9) },
    { id: "d1", pos: T, texto: "ANDE COM O ANÚNCIO ABERTO", tom: "neutra", p: ate(c.a_teste - 0.4, c.a_marca - 0.6) },
    { id: "d2", pos: T, texto: "ACHOU? MARCA", tom: "acento", p: ate(c.a_marca - 0.4, c.a_corta - 0.6) },
    { id: "d3", pos: T, texto: "NÃO ACHOU? CORTA", tom: "alerta", p: ate(c.a_corta - 0.4, c.a_metade - 0.75) },
    { id: "d4", pos: T, texto: "METADE? ESCREVE A METADE", tom: "acento", p: ate(c.a_metade - 0.55, c.a_documento - 2.0) },
    { id: "d5", pos: T, texto: "VAGA E ÁREA: NO DOCUMENTO", tom: "acento", p: ate(c.a_documento - 1.8, c.d_cabe - 1.1) },
    { id: "e1", pos: T, texto: "CABE DENTRO DO IMÓVEL", tom: "acento", p: ate(c.d_cabe - 0.7, c.cta_quer - 0.2) },
  ];
};
