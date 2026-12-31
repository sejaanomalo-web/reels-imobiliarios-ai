import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0415-12 — "E se os pombos já morassem lá?" (grade 15/04/2027 · 12h · E SE…? · Maquete 3D).
 * Fachada com aparelho e três aves → seis da manhã → ninho e varal → elas saem, ficam as marcas → parapeito, caixa, chão → mancha, pena, graveto → não varrer → molhar → fechar o vão com tela → comida → síndico → orçamento → canto aberto.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Eles <G>já moravam</G></> },
  { de: ini(tl, "manha") + 0.1, atm: "explicacao", chip: "DIA 1 · 6H", titulo: <>Que <G>barulho</G> é esse?</> },
  { de: ini(tl, "ninho") + 0.1, atm: "tensao", chip: "TEM MAIS", titulo: <>Ninho <G>e sujeira</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "NA VISITA", titulo: <>Tinham <G>saído</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "1 · PARAPEITO", titulo: <>Olhe <G>por fora</G></> },
  { de: c.a_caixa - 0.6, atm: "explicacao", chip: "2 · CAIXA DO AR", titulo: <>Olhe <G>em cima</G></> },
  { de: c.a_chao - 0.6, atm: "explicacao", chip: "3 · VARANDA", titulo: <>Olhe <G>os cantos</G></> },
  { de: c.a_mancha - 0.5, atm: "dilema", chip: "OS SINAIS", titulo: <>Procure <G>isto</G></> },
  { de: c.a_varra - 0.5, atm: "tensao", chip: "CUIDADO", titulo: <>Não varra <G>a seco</G></> },
  { de: c.a_molhe - 0.4, atm: "solucao", chip: "O JEITO CERTO", titulo: <>Molhe <G>antes</G></> },
  { de: c.a_entram - 1.3, atm: "solucao", chip: "FECHE", titulo: <>Ache <G>o vão</G></> },
  { de: c.a_comida - 1.1, atm: "explicacao", chip: "PERGUNTE", titulo: <>Alguém dá <G>comida?</G></> },
  { de: c.a_sindico - 1.8, atm: "explicacao", chip: "APARECE FORA?", titulo: <>Fale com <G>o síndico</G></> },
  { de: c.a_orcamento - 0.7, atm: "solucao", chip: "NA PROPOSTA", titulo: <>Leve <G>o orçamento</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A LIÇÃO", titulo: <>Feche <G>o canto</G></> },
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
  { t: c.h_pombos, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_vender, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_manha, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_barulho, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_tres, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_ninho, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_varal, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_saido, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_sinais, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_parapeito, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_caixa, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_chao, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_mancha, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_varra, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_molhe, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_entram, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_tela, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_comida, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sindico, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_orcamento, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_imovel, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_canto, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Pombo de argila (pés em 0): `a` abertura das asas 0–1, `r` giro. */
export const Pmb: React.FC<{ p: V3; r?: number; e?: number; a?: number }> = ({ p, r = 0, e = 1, a = 0 }) => <group position={p} rotation={[0, r, 0]} scale={e}><mesh position={[0, 0.17, 0]} scale={[1.45, 0.95, 1]}><sphereGeometry args={[0.14, 26, 26]} /><Mt cor="#8E9096" b={0.35} /></mesh><mesh position={[0.19, 0.33, 0]}><sphereGeometry args={[0.085, 22, 22]} /><Mt cor="#6E86B0" b={0.45} /></mesh><mesh position={[0.3, 0.32, 0]} rotation={[0, 0, -Math.PI / 2]}><coneGeometry args={[0.03, 0.09, 12]} /><Mt cor={AL} b={0.6} /></mesh><Cb p={[-0.25, 0.17, 0]} a={[0.2, 0.05, 0.13]} cor="#59606E" b={0.3} r={[0, 0, -0.2]} />{[-1, 1].map((k) => <group key={k}><Cb p={[-0.02, 0.2 + 0.16 * a, k * (0.13 + 0.13 * a)]} a={[0.24, 0.05, 0.1 + 0.26 * a]} cor="#C9CDD4" b={0.4} r={[-k * 0.7 * a, 0, 0]} /><Cb p={[0.02, 0.03, k * 0.05]} a={[0.025, 0.07, 0.025]} cor={AL} b={0.4} /></group>)}</group>;
/** Marcas brancas espalhadas (centro em 0). */
const Mrc: React.FC<{ p: V3; k: string; w?: number }> = ({ p, k, w = 1 }) => <group position={p}>{[[-0.34, 0.09], [-0.12, 0.06], [0.1, 0.1], [0.36, 0.07]].map(([x, r], i) => <mesh key={i} position={[x * w, 0.012, (i % 2 ? 0.05 : -0.04)]}><cylinderGeometry args={[r, r, 0.025, 22]} /><Mt cor={k} b={0.8} /></mesh>)}</group>;
/** Ninho (centro em 0). */
const Nin: React.FC<{ p: V3 }> = ({ p }) => <group position={p}><mesh rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.17, 0.065, 12, 30]} /><Mt cor="#A98A6A" b={0.35} /></mesh>{[0, 1].map((i) => <mesh key={i} position={[-0.05 + i * 0.1, 0.04, 0]}><sphereGeometry args={[0.062, 18, 18]} /><Mt cor={PAPEL} b={0.7} /></mesh>)}</group>;
/** Fachada com janela, parapeito, aparelho de ar e varanda (base em 0): `par`/`cai`/`cha`/`vao` cores, `m` marcas, `ni` ninho, `te` tela 0–1. */
export const Fac: React.FC<{ par?: string; cai?: string; cha?: string; vao?: string; m?: string; ni?: boolean; te?: number; children?: React.ReactNode }> = ({ par = "#59606E", cai = "#C9CDD4", cha = "#59606E", vao = "#2C3444", m, ni, te = 0, children }) => <group><Cb p={[0, 1.18, -0.62]} a={[3.5, 2.28, 0.12]} cor={PAPEL} b={0.32} /><Cb p={[0, 0.05, 0.05]} a={[3.5, 0.1, 1.3]} cor={cha} b={0.25} /><Cb p={[-0.85, 1.32, -0.54]} a={[1.16, 0.98, 0.08]} cor="#8E9096" b={0.3} /><Cb p={[-0.85, 1.32, -0.49]} a={[0.98, 0.8, 0.05]} cor="#6E86B0" b={0.55} /><Cb p={[-0.85, 1.32, -0.45]} a={[0.05, 0.8, 0.04]} cor="#8E9096" /><Cb p={[-0.85, 0.79, -0.38]} a={[1.36, 0.08, 0.42]} cor={par} b={0.4} /><Cb p={[0.9, 1.5, -0.55]} a={[1.12, 0.62, 0.05]} cor={vao} b={0.5} /><Cb p={[0.9, 1.14, -0.22]} a={[1.02, 0.58, 0.6]} cor={cai} b={0.45} /><mesh position={[0.74, 1.14, 0.1]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.2, 0.2, 0.04, 36]} /><Mt cor="#59606E" /></mesh>{[0, 1, 2].map((i) => <Cb key={i} p={[1.2, 1.02 + i * 0.12, 0.09]} a={[0.26, 0.04, 0.03]} cor="#59606E" />)}{m ? <group><Mrc p={[-0.85, 0.84, -0.34]} k={m} /><Mrc p={[0.9, 1.44, -0.08]} k={m} w={0.9} /><Mrc p={[-1.2, 0.11, 0.46]} k={m} /></group> : null}{ni ? <Nin p={[1.18, 1.48, -0.3]} /> : null}{te > 0.01 ? <group scale={[1, te, 1]} position={[0.9, 1.44, 0]}>{Array.from({ length: 9 }, (_, i) => <Cb key={i} p={[-0.52 + i * 0.13, 0.32, -0.08]} a={[0.022, 0.64, 0.022]} cor={A.hex} b={1} />)}{[0, 0.16, 0.32, 0.48, 0.64].map((y) => <Cb key={y} p={[0, y, -0.08]} a={[1.08, 0.022, 0.022]} cor={A.hex} b={1} />)}</group> : null}{children}</group>;
/** Folha em pé (base em 0): `k` cor do selo. */
const Pol: React.FC<{ k: string; l?: number }> = ({ k, l = 4 }) => <group position={[0, 0.84, 0]} rotation={[-0.1, 0.18, 0]}><Cb p={[0, 0, 0]} a={[1.15, 1.56, 0.08]} cor={PAPEL} b={0.6} />{[0.52, 0.29, 0.06, -0.17].slice(0, l).map((y, i) => <Cb key={y} p={[i % 2 ? -0.1 : 0, y, 0.05]} a={[i % 2 ? 0.62 : 0.84, 0.07, 0.02]} cor="#8E9096" b={0.3} />)}<mesh position={[0.24, -0.5, 0.07]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.17, 0.17, 0.05, 30]} /><Mt cor={k} b={1} /></mesh></group>;
/** Pena (base em 0). */
const Pna: React.FC<{ k: string }> = ({ k }) => <group rotation={[0, 0, -0.4]}><Cb p={[0, 0.46, 0]} a={[0.035, 0.92, 0.035]} cor="#59606E" b={0.4} /><mesh position={[0, 0.58, 0]} scale={[0.36, 1, 0.12]}><sphereGeometry args={[0.38, 26, 26]} /><Mt cor={k} b={0.7} /></mesh></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iM = ini(tl, "manha") - 0.05, iN = ini(tl, "ninho") - 0.05, iV = ini(tl, "virada") - 0.05, iP = ini(tl, "acao") - 0.05, iC = c.a_caixa - 0.7, iF = c.a_chao - 0.7, iS = c.a_mancha - 0.6, iW = c.a_varra - 0.55, iL = c.a_molhe - 0.5, iE = c.a_entram - 1.4, iJ = c.a_comida - 1.2, iY = c.a_sindico - 1.9, iO = c.a_orcamento - 0.8, iD = ini(tl, "desfecho") - 0.05;
  const ac = (k: number) => t > k - 0.3;
  const RT: V3 = [0, -0.2, 0];
  const G0: V3 = [0, 0.08, 0];
  const pu = (i: number) => 0.05 * Math.abs(Math.sin(t * 6 + i * 2));
  const TOPO: V3[] = [[0.55, 1.43, -0.02], [0.92, 1.43, 0.0], [1.28, 1.43, -0.04]];
  const vo = prog(t, c.v_saido - 1.1, 1.4, ease.in);
  const nT = [c.t_barulho - 0.4, c.t_barulho + 0.8, c.t_tres - 0.4];
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iM ? <group position={G0} rotation={RT}><Fac cai={ac(c.h_vender) ? AL : "#C9CDD4"}>{TOPO.map((p, i) => <Pmb key={i} p={[p[0], p[1] + pu(i), p[2]]} r={-0.6 + i * 0.7} e={1.18} />)}</Fac></group> : null}
        {t > iM && t < iN ? <group position={G0} rotation={RT}><mesh position={[-1.75, 2.45, -1.0]}><sphereGeometry args={[0.26, 30, 30]} /><Mt cor={PAPEL} b={1} /></mesh><Fac cai={ac(c.t_barulho) ? AL : "#C9CDD4"}>{TOPO.map((p, i) => { const q = prog(t, nT[i], 0.5); return q > 0.01 ? <Pmb key={i} p={[p[0] + 0.9 * (1 - q), p[1] + pu(i) + 0.9 * (1 - q), p[2]]} r={-0.6 + i * 0.7} e={1.18} a={1 - q} /> : null; })}</Fac></group> : null}
        {t > iN && t < iV ? <group position={G0} rotation={RT}><Fac ni m={PAPEL} cai={ac(c.p_ninho) ? AL : "#C9CDD4"}><Pmb p={[0.6, 1.43 + pu(0), -0.02]} r={-0.4} e={1.18} /><group position={[-0.85, 0.1, 0.45]}>{[-0.75, 0.75].map((x) => <Cb key={x} p={[x, 0.5, 0]} a={[0.05, 1.0, 0.05]} cor="#8E9096" b={0.3} />)}<Cb p={[0, 0.96, 0]} a={[1.5, 0.025, 0.025]} cor="#C9CDD4" b={0.5} /><Cb p={[-0.36, 0.72, 0]} a={[0.44, 0.46, 0.05]} cor={ac(c.p_varal) ? AL : "#6E86B0"} b={0.5} /><Cb p={[0.26, 0.66, 0]} a={[0.5, 0.58, 0.05]} cor={ac(c.p_varal) ? AL : "#C9CDD4"} b={0.5} /></group></Fac></group> : null}
        {t > iV && t < iP ? <group position={G0} rotation={RT}><Fac m={ac(c.v_sinais) ? AL : PAPEL}>{vo < 0.98 ? TOPO.map((p, i) => <Pmb key={i} p={[p[0] - (0.7 + 0.5 * i) * vo, p[1] + 1.2 * vo, p[2] + 0.5 * vo]} r={Math.PI - 0.5 + i * 0.3} e={1.18 * (1 - 0.7 * vo)} a={Math.min(1, vo * 4) * (0.6 + 0.4 * Math.sin(t * 26))} />) : null}</Fac></group> : null}
        {t > iP && t < iC ? <group position={G0} rotation={RT}><Fac m={PAPEL} par={ac(c.a_parapeito) ? A.hex : "#59606E"} /></group> : null}
        {t > iC && t < iF ? <group position={G0} rotation={RT}><Fac m={PAPEL} ni cai={ac(c.a_caixa) ? A.hex : "#C9CDD4"} /></group> : null}
        {t > iF && t < iS ? <group position={G0} rotation={RT}><Fac m={PAPEL} cha={ac(c.a_chao) ? A.hex : "#59606E"} /></group> : null}
        {t > iS && t < iW ? <group position={G0} rotation={RT}>{[-1.25, 0, 1.25].map((x, i) => { const o = t > c.a_mancha - 0.3 + i * 0.55; return <group key={x} position={[x, 0, 0]}><mesh position={[0, 0.3, 0]}><cylinderGeometry args={[0.5, 0.54, 0.6, 40]} /><Mt cor={o ? A.hex : "#6E7480"} b={0.35} /></mesh><group position={[0, 0.62, 0]}>{i === 0 ? <group><mesh position={[0, 0.3, 0]}><cylinderGeometry args={[0.36, 0.36, 0.5, 34]} /><Mt cor="#2C3444" b={0.3} /></mesh><Mrc p={[0, 0.56, 0.02]} k={PAPEL} w={0.7} /></group> : i === 1 ? <Pna k={PAPEL} /> : <group>{[-0.5, 0.1, 0.6].map((q, j) => <Cb key={q} p={[0, 0.12 + j * 0.12, 0.04 * j]} a={[0.82, 0.07, 0.07]} cor="#A98A6A" b={0.35} r={[0, q, 0.12 - j * 0.12]} />)}</group>}</group></group>; })}</group> : null}
        {t > iW && t < iL ? <group position={G0} rotation={RT}><Mrc p={[0.6, 0.05, 0.4]} k={PAPEL} w={1.4} /><group position={[0.15 + 0.35 * Math.sin(t * 5), 0, 0.2]} rotation={[0, 0, 0.32]}><Cb p={[0, 1.2, 0]} a={[0.08, 1.7, 0.08]} cor="#A98A6A" b={0.35} /><Cb p={[0, 0.3, 0]} a={[0.62, 0.42, 0.22]} cor="#C9CDD4" b={0.4} /></group>{Array.from({ length: 12 }, (_, i) => { const p = (t * 0.7 + i / 12) % 1; return <mesh key={i} position={[0.7 + 0.6 * Math.sin(i * 2.4) * (0.4 + p), 0.2 + 1.35 * p, 0.35 + 0.2 * Math.cos(i * 3)]}><sphereGeometry args={[0.07 + 0.15 * p, 18, 18]} /><meshStandardMaterial color={AL} emissive={AL} emissiveIntensity={0.5} transparent opacity={0.75 * (1 - p)} /></mesh>; })}</group> : null}
        {t > iL && t < iE ? <group position={G0} rotation={RT}><Mrc p={[0.85, 0.05, 0.35]} k={PAPEL} w={1.2} /><mesh position={[-0.75, 0.55, 0]}><cylinderGeometry args={[0.36, 0.44, 1.1, 40]} /><Mt cor={ac(c.a_molhe) ? A.hex : "#8E9096"} b={0.5} /></mesh><Cb p={[-0.7, 1.24, 0]} a={[0.24, 0.3, 0.24]} cor="#C9CDD4" b={0.4} /><Cb p={[-0.5, 1.42, 0]} a={[0.6, 0.18, 0.22]} cor="#C9CDD4" b={0.4} /><Cb p={[-0.42, 1.2, 0]} a={[0.07, 0.3, 0.12]} cor="#59606E" r={[0, 0, 0.35]} />{Array.from({ length: 14 }, (_, i) => { const p = (t * 1.1 + i / 14) % 1; return <mesh key={i} position={[-0.15 + 1.1 * p, 1.42 - 1.28 * p * p + 0.16 * Math.sin(i * 2.1) * p, 0.1 + 0.24 * Math.cos(i * 1.7) * p]}><sphereGeometry args={[0.05, 14, 14]} /><Mt cor="#6E86B0" b={1} /></mesh>; })}{t > c.a_molhe + 1.0 ? <group position={[1.35, 0, -0.35]}><Cb p={[0, 0.42, 0]} a={[0.44, 0.5, 0.16]} cor={PAPEL} b={0.6} />{[-0.15, -0.05, 0.05, 0.15].map((x) => <Cb key={x} p={[x, 0.82, 0]} a={[0.08, 0.36, 0.13]} cor={PAPEL} b={0.6} />)}<Cb p={[-0.28, 0.52, 0]} a={[0.09, 0.3, 0.13]} cor={PAPEL} b={0.6} r={[0, 0, 0.5]} /></group> : null}</group> : null}
        {t > iE && t < iJ ? <group position={G0} rotation={RT}><Fac vao={ac(c.a_entram) && !ac(c.a_tela) ? AL : "#2C3444"} te={prog(t, c.a_tela - 0.3, 0.6)} /></group> : null}
        {t > iJ && t < iY ? <group position={G0} rotation={RT}><Boneco pos={[-1.1, 0, 0.1]} rot={0.7} escala={1.25} surge={1} acende={0.2} mat="grafite" pose="aponta" />{[0, 1, 2].map((i) => <Pmb key={i} p={[0.1 + i * 0.62, pu(i), 0.35 - 0.35 * (i % 2)]} r={Math.PI + 0.3 * i} e={1.5} />)}{Array.from({ length: 10 }, (_, i) => <mesh key={i} position={[-0.35 + i * 0.2, 0.04, 0.72 + 0.12 * Math.sin(i * 3)]}><sphereGeometry args={[0.045, 12, 12]} /><Mt cor={ac(c.a_comida) ? AL : "#A98A6A"} b={0.8} /></mesh>)}</group> : null}
        {t > iY && t < iO ? <group position={G0} rotation={RT}><group position={[0, 0, -0.35]}><Fac te={1} /></group><Boneco pos={[-0.95, 0.1, 0.55]} rot={0.6} escala={0.95} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /><Boneco pos={[0.15, 0.1, 0.6]} rot={-0.7} escala={0.95} surge={1} acende={ac(c.a_sindico) ? 0.9 : 0.2} mat={ac(c.a_sindico) ? "aceso" : "grafite"} pose="pe" /></group> : null}
        {t > iO && t < iD ? <group position={G0} rotation={RT}><group position={[-0.75, 0, 0]} scale={1.16}><Pol k={ac(c.a_orcamento) ? A.hex : "#C9CDD4"} l={Math.floor(1 + 3.4 * prog(t, iO, 1.2, ease.linear))} /></group>{[0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[1.05, 0.1 + i * 0.18, 0.1]}><cylinderGeometry args={[0.46, 0.46, 0.14, 40]} /><Mt cor={t > c.a_orcamento + 0.9 && i === 4 ? AL : A.hex} b={0.45} /></mesh>)}</group> : null}
        {t > iD ? <group position={G0} rotation={RT}><Fac vao={ac(c.d_canto) ? AL : "#2C3444"} te={prog(t, c.d_canto + 0.8, 0.5)}>{t < c.d_canto + 0.7 ? <Pmb p={[0.6 + 0.5 * prog(t, c.d_imovel, 0.8), 1.43 + pu(1), -0.02]} r={0} e={1.18} /> : null}</Fac></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iE && t < iJ ? 0.5 : 0} />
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
    { id: "h1", pos: T, texto: "NO SEU IMÓVEL", tom: "alerta", p: ate(c.h_vender - 0.2, c.t_manha - 0.4) },
    { id: "t1", pos: T, texto: "SÃO TRÊS", tom: "alerta", p: ate(c.t_tres - 0.1, c.p_ninho - 0.3) },
    { id: "p1", pos: T, texto: "NEM O VARAL ESCAPA", tom: "alerta", p: ate(c.p_varal - 0.2, c.v_saido - 1.2) },
    { id: "v1", pos: T, texto: "MAS DEIXARAM MARCAS", tom: "alerta", p: ate(c.v_sinais - 0.2, c.a_parapeito - 1.1) },
    { id: "a3", pos: T, texto: "MANCHA, PENA, GRAVETO", tom: "acento", p: ate(c.a_mancha + 0.8, c.a_varra - 0.6) },
    { id: "a4", pos: T, texto: "O PÓ FAZ MAL", tom: "alerta", p: ate(c.a_varra + 0.8, c.a_molhe - 0.6) },
    { id: "a5", pos: T, texto: "LUVA E MÁSCARA", tom: "acento", p: ate(c.a_molhe + 0.9, c.a_entram - 1.5) },
    { id: "a6", pos: T, texto: "TELA NO VÃO", tom: "acento", p: ate(c.a_tela + 0.1, c.a_comida - 1.3) },
    { id: "a7", pos: T, texto: "ANTES DE INSTALAR", tom: "acento", p: ate(c.a_sindico - 0.2, c.a_orcamento - 0.9) },
    { id: "a8", pos: T, texto: "ENTRA NO PREÇO", tom: "acento", p: ate(c.a_orcamento + 0.9, c.d_imovel - 1.4) },
    { id: "z1", pos: T, texto: "NINGUÉM FECHOU", tom: "alerta", p: ate(c.d_canto - 0.1, c.cta_quer + 0.1) },
  ];
};
