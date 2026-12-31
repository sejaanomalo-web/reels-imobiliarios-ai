import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0329-12 — "E se o telhado do seu prédio pagasse aluguel?" (grade 29/03/2027 · 12h · E SE…? · Maquete 3D).
 * Prédio com o topo aceso e moedas → antena e taxa menor → contrato com prazo e conta que volta → pilha baixa e quem ajudava → síndico → quanto e até quando → taxa ou cofre → mãos levantadas → conta sem a antena → cobertura → laudo do peso → painel e loja → a diferença à mostra.
 * Hipótese ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Telhado <G>com aluguel</G></> },
  { de: ini(tl, "antena") + 0.1, atm: "solucao", chip: "TODO MÊS", titulo: <>A taxa <G>fica leve</G></> },
  { de: ini(tl, "prazo") + 0.1, atm: "tensao", chip: "SÓ QUE", titulo: <>O contrato <G>acaba</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "NA VERDADE", titulo: <>Alguém <G>ajudava</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "4 PERGUNTAS", titulo: <>Fale com <G>o síndico</G></> },
  { de: c.a_sem - 0.85, atm: "solucao", chip: "A CONTA", titulo: <>Sem a <G>antena</G></> },
  { de: c.a_cobertura - 0.45, atm: "explicacao", chip: "ÚLTIMO ANDAR", titulo: <>Suba e <G>escute</G></> },
  { de: c.a_laudo - 0.9, atm: "explicacao", chip: "PEÇA CÓPIA", titulo: <>Laudo <G>do peso</G></> },
  { de: c.a_outdoor - 0.55, atm: "solucao", chip: "VALE PARA", titulo: <>Painel <G>e loja</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>Quem paga <G>o resto?</G></> },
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
  { t: c.h_telhado, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_aluguel, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_antena, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_leve, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_contrato, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_moradores, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_baixo, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_ajudando, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sindico, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_mes, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_dinheiro, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_assembleia, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sem, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cobertura, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_laudo, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_outdoor, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_baixo, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_diferenca, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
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
/** Prédio (base em 0, 1,2 × 1,45): `k` topo; `u` último andar; `l` loja no térreo. */
export const Prd: React.FC<{ k?: string; u?: string; l?: string }> = ({ k = "#59606E", u = PAPEL, l }) => <group>{[0, 1, 2, 3].map((i) => <group key={i} position={[0, 0.17 + i * 0.33, 0]}><Cb p={[0, 0, 0]} a={[1.2, 0.3, 1.0]} cor={i === 3 ? u : i === 0 && l ? l : PAPEL} b={(i === 3 && u !== PAPEL) || (i === 0 && l) ? 0.85 : 0.45} />{[-0.4, 0, 0.4].map((x) => <Cb key={x} p={[x, 0.02, 0.505]} a={[0.22, 0.17, 0.03]} cor="#2C3444" b={0.08} />)}<Cb p={[0, 0.165, 0]} a={[1.28, 0.04, 1.08]} cor="#8E9096" b={0.2} /></group>)}<Cb p={[0, 1.4, 0]} a={[1.3, 0.1, 1.1]} cor={k} b={k === "#59606E" ? 0.12 : 0.95} /></group>;
/** Antena no topo (base em 0, ~0,75): `k` painéis; `h` altura. */
export const Ant: React.FC<{ k: string; h?: number }> = ({ k, h = 1 }) => h < 0.03 ? null : <group scale={[1, h, 1]}><mesh position={[0, 0.34, 0]}><cylinderGeometry args={[0.035, 0.05, 0.68, 16]} /><Mt cor="#C9CDD4" b={0.5} /></mesh>{[0, 1, 2].map((i) => <group key={i} rotation={[0, (i * Math.PI * 2) / 3 + 0.5, 0]}><Cb p={[0, 0.52, 0.16]} a={[0.13, 0.34, 0.07]} cor={k} b={0.9} /><mesh position={[0, 0.1, 0.11]} rotation={[0.8, 0, 0]}><cylinderGeometry args={[0.018, 0.018, 0.3, 10]} /><Mt cor="#C9CDD4" b={0.4} /></mesh></group>)}</group>;
/** Pilha de moedas: `n` moedas; `r` raio. */
const Moe: React.FC<{ n: number; k: string; r?: number }> = ({ n, k, r = 0.27 }) => <group>{Array.from({ length: Math.max(0, Math.round(n)) }, (_, i) => <mesh key={i} position={[(i % 2) * 0.03, 0.07 + i * 0.13, 0]}><cylinderGeometry args={[r, r, 0.11, 32]} /><Mt cor={k} b={0.8} /></mesh>)}</group>;
/** Folha em pé (~1,0 × 1,34): `k` faixa. */
const Flh: React.FC<{ k: string; children?: React.ReactNode }> = ({ k, children }) => <group><Cb p={[0, 0.68, 0]} a={[1.0, 1.34, 0.06]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.22, 0.04]} a={[1.0, 0.26, 0.03]} cor={k} b={k === "#C9CDD4" ? 0.35 : 0.95} />{[0.94, 0.8].map((y) => <Cb key={y} p={[0, y, 0.04]} a={[0.72, 0.05, 0.02]} cor="#8E9096" b={0.2} />)}{children}</group>;
/** Ampulheta pequena colada na folha. */
const Amp: React.FC<{ k: string }> = ({ k }) => <group position={[0, 0.36, 0.08]}><mesh position={[0, 0.13, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.17, 0.26, 24]} /><Mt cor={k} b={0.85} /></mesh><mesh position={[0, -0.13, 0]}><coneGeometry args={[0.17, 0.26, 24]} /><Mt cor={k} b={0.85} /></mesh>{[0.27, -0.27].map((y) => <Cb key={y} p={[0, y, 0]} a={[0.42, 0.05, 0.12]} cor="#59606E" b={0.15} />)}</group>;
/** Cofre com porta redonda. */
const Cof: React.FC<{ k: string }> = ({ k }) => <group><Cb p={[0, 0.45, 0]} a={[0.95, 0.9, 0.8]} cor="#59606E" b={0.15} /><mesh position={[0, 0.45, 0.42]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.3, 0.3, 0.06, 36]} /><Mt cor={k} b={k === "#C9CDD4" ? 0.35 : 0.9} /></mesh>{[0, 1].map((i) => <mesh key={i} position={[0, 0.45, 0.47]} rotation={[0, 0, i * (Math.PI / 2) + 0.5]}><boxGeometry args={[0.4, 0.05, 0.04]} /><Mt cor="#2C3444" b={0.1} /></mesh>)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iN = ini(tl, "antena") - 0.05, iP = ini(tl, "prazo") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iM = c.a_mes - 0.75, iD = c.a_dinheiro + 0.25, iS = c.a_assembleia - 0.75, iC = c.a_sem - 0.9, iU = c.a_cobertura - 0.5, iL = c.a_laudo - 0.95, iO = c.a_outdoor - 0.6, iF = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const ac = (k: number) => t > k - 0.3;
  const kk = (k: number) => (ac(k) ? A.hex : "#C9CDD4");
  const RT: V3 = [0, -0.24, 0];
  const vai = prog(t, c.p_contrato + 1.4, 1.0, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iN ? <group position={[0, 0.08, 0]} rotation={RT}><group scale={1.12}><Prd k={ac(c.h_telhado) ? A.hex : undefined} /></group>{[-0.3, 0.3].map((x, i) => <group key={x} position={[x, 1.63, 0.1]}><Moe n={(3 - i) * pula(c.h_aluguel + i * 0.15)} k={A.hex} r={0.2} /></group>)}</group> : null}
        {t > iN && t < iP ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.7, 0, 0]}><Prd /><group position={[0, 1.44, 0]}><Ant h={pula(c.t_antena)} k={A.hex} /></group></group><group position={[1.05, 0, 0.25]}><Moe n={9 - 5 * prog(t, c.t_leve - 0.8, 0.9, ease.inOut)} k={kk(c.t_leve)} r={0.36} /></group></group> : null}
        {t > iP && t < iV ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-1.25, 0, 0.1]} scale={1.02}><Flh k={ac(c.p_contrato) ? AL : "#C9CDD4"}><Amp k={ac(c.p_contrato) ? AL : "#C9CDD4"} /></Flh></group><group position={[0.1, 0, -0.1]} scale={0.92}><Prd /><group position={[0, 1.44, 0]}><Ant h={1 - vai} k="#C9CDD4" /></group></group><group position={[1.35, 0, 0.3]}><Moe n={4 + 6 * prog(t, c.p_moradores - 0.9, 0.9, ease.inOut)} k={ac(c.p_moradores) ? AL : "#C9CDD4"} r={0.33} /></group></group> : null}
        {t > iV && t < iA ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.75, 0, 0.1]}><Moe n={5} k={kk(c.v_baixo)} r={0.42} /></group><group position={[0.75, 0, 0]}><Moe n={7} k={ac(c.v_ajudando) ? AL : "#59606E"} r={0.42} /><group position={[0, 0.96, 0]} scale={1.15}><Ant k={ac(c.v_ajudando) ? AL : "#8E9096"} /></group></group></group> : null}
        {t > iA && t < iM ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0.6, 0, -0.1]}><Prd /><group position={[0, 1.44, 0]}><Ant k="#C9CDD4" /></group></group><Boneco pos={[-0.85, 0, 0.4]} rot={0.5} escala={1.15} surge={1} acende={ac(c.a_sindico) ? 1 : 0.4} mat={ac(c.a_sindico) ? "aceso" : "argila"} pose="aponta" /></group> : null}
        {t > iM && t < iD ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.85, 0, 0.1]}><Moe n={7} k={kk(c.a_mes)} r={0.42} /></group><group position={[0.75, 0, 0]} scale={1.32}><Flh k={kk(c.a_contrato)}><Amp k={kk(c.a_contrato)} /></Flh></group></group> : null}
        {t > iD && t < iS ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.85, 0, 0]}><group scale={0.96}><Prd k={ac(iD + 0.7) ? A.hex : undefined} /></group></group><group position={[0.95, 0, 0.1]} scale={1.15}><Cof k={kk(iD + 1.7)} /></group><group position={[0.02, 0, 0.75]}><Moe n={3} k={A.hex} r={0.22} /></group></group> : null}
        {t > iS && t < iC ? <group position={[0, 0.08, 0]} rotation={RT}>{[-1.4, -0.7, 0, 0.7, 1.4].map((x, i) => <Boneco key={x} pos={[x, 0, i % 2 ? -0.45 : 0.25]} rot={0.1} escala={1.0} surge={1} gravata={false} acende={t > c.a_assembleia - 0.4 + i * 0.12 ? 1 : 0.4} mat={t > c.a_assembleia - 0.4 + i * 0.12 ? "aceso" : "argila"} pose="bracos" />)}</group> : null}
        {t > iC && t < iU ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-1.2, 0, 0.2]}><Moe n={5} k="#C9CDD4" r={0.34} /></group><group position={[0, 0, -0.2]} scale={0.96}><Prd /></group><group position={[1.2, 0, 0.2]}><Moe n={5 + 6 * prog(t, c.a_sem + 0.3, 0.8, ease.inOut)} k={kk(c.a_sem)} r={0.34} /></group></group> : null}
        {t > iU && t < iL ? <group position={[0, 0.08, 0]} rotation={RT}><group scale={1.02}><Prd u={ac(c.a_cobertura) ? A.hex : PAPEL} /><group position={[-0.34, 1.44, 0]}><Ant k={ac(c.a_cobertura + 1.6) ? A.hex : "#C9CDD4"} /></group><Boneco pos={[0.3, 1.45, 0.15]} rot={-0.5} escala={0.52} surge={1} gravata={false} acende={0.8} mat="aceso" pose="pe" /></group></group> : null}
        {t > iL && t < iO ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.6, 0, 0]} scale={1.38}><Flh k={kk(c.a_laudo)}><Cb p={[0, 0.38, 0.05]} a={[0.36, 0.3, 0.04]} cor={kk(c.a_laudo)} b={0.8} /></Flh></group><group position={[0.95, 0, 0.2]}><Cb p={[0, 0.3, 0]} a={[0.8, 0.6, 0.8]} cor={kk(c.a_laudo)} b={0.8} /><mesh position={[0, 0.68, 0]}><torusGeometry args={[0.18, 0.05, 14, 28, Math.PI]} /><Mt cor="#C9CDD4" b={0.5} /></mesh></group></group> : null}
        {t > iO && t < iF ? <group position={[0, 0.08, 0]} rotation={RT}><Prd l={ac(c.a_outdoor + 1.0) ? A.hex : undefined} />{[-0.4, 0.4].map((x) => <Cb key={x} p={[x, 1.55, 0]} a={[0.06, 0.24, 0.06]} cor="#8E9096" b={0.2} />)}<Cb p={[0, 1.88, 0]} a={[1.3, 0.5, 0.08]} cor={kk(c.a_outdoor)} b={0.9} /></group> : null}
        {t > iF ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.75, 0, -0.1]}><Prd /><group position={[0, 1.44, 0]}><Ant k={ac(c.d_diferenca) ? A.hex : "#C9CDD4"} /></group></group><group position={[1.0, 0, 0.2]}><Moe n={5} k={ac(c.d_baixo) ? PAPEL : "#59606E"} r={0.38} /><group position={[0, 0.66, 0]}><Moe n={5 * pula(c.d_diferenca)} k={A.hex} r={0.38} /></group></group></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={(t > iN && t < iP) || t > iC ? 0.5 : 0} />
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
  const T: V3 = [0.0, 2.85, -0.4];
  return [
    { id: "b1", pos: T, texto: "1 ANTENA", tom: "acento", p: ate(c.t_antena - 0.1, c.t_leve - 1.6) },
    { id: "b2", pos: T, texto: "TAXA MENOR", tom: "acento", p: ate(c.t_leve - 0.4, c.p_contrato - 1.5) },
    { id: "p1", pos: T, texto: "TEM PRAZO", tom: "alerta", p: ate(c.p_contrato + 0.2, c.p_moradores - 1.3) },
    { id: "p2", pos: T, texto: "A CONTA VOLTA", tom: "alerta", p: ate(c.p_moradores - 0.6, c.v_baixo - 1.1) },
    { id: "v1", pos: T, texto: "A ANTENA PAGAVA", tom: "alerta", p: ate(c.v_ajudando + 0.1, c.v_ajudando + 1.5) },
    { id: "d1", pos: T, texto: "QUANTO ENTRA?", tom: "acento", p: ate(c.a_mes - 0.5, c.a_mes + 0.6) },
    { id: "d2", pos: T, texto: "ATÉ QUANDO?", tom: "acento", p: ate(c.a_mes + 0.85, c.a_dinheiro + 0.1) },
    { id: "d3", pos: T, texto: "PARA ONDE VAI?", tom: "acento", p: ate(c.a_dinheiro + 0.45, c.a_assembleia - 0.95) },
    { id: "d4", pos: T, texto: "FOI APROVADO?", tom: "acento", p: ate(c.a_assembleia - 0.5, c.a_sem - 1.05) },
    { id: "d5", pos: T, texto: "MOSTRE AS DUAS", tom: "acento", p: ate(c.a_sem + 1.2, c.a_cobertura - 0.7) },
    { id: "d6", pos: T, texto: "FAZ BARULHO?", tom: "neutra", p: ate(c.a_cobertura + 1.4, c.a_laudo - 1.15) },
    { id: "d7", pos: T, texto: "A DIFERENÇA", tom: "acento", p: ate(c.d_diferenca - 0.2, c.cta_quer - 0.5) },
  ];
};
