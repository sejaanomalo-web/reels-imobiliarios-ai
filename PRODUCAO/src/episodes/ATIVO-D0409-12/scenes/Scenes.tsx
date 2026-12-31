import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0409-12 — "E se uma visita fosse dormir aí hoje?" (grade 09/04/2027 · 12h · E SE…? · Maquete 3D).
 * Tia na porta → sofá aberto trava a cozinha → banheiro dentro do quarto → onde dorme → pergunta → marca no chão e passagem → caminho do banheiro → luz do poste → café → escritório → verdade → domingo e segunda.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Chegou <G>visita</G></> },
  { de: ini(tl, "sofa") + 0.1, atm: "tensao", chip: "NA SALA", titulo: <>Ninguém <G>passa</G></> },
  { de: ini(tl, "madrugada") + 0.1, atm: "tensao", chip: "TRÊS DA MANHÃ", titulo: <>E o <G>banheiro?</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "NA VISITA", titulo: <>Onde ela <G>dorme?</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "PERGUNTE", titulo: <>Quem dorme <G>aí?</G></> },
  { de: c.a_aberto - 0.9, atm: "explicacao", chip: "TESTE 1", titulo: <>O sofá <G>aberto</G></> },
  { de: c.a_banheiro - 1.7, atm: "explicacao", chip: "TESTE 2", titulo: <>O caminho <G>no escuro</G></> },
  { de: c.a_poste - 1.9, atm: "explicacao", chip: "TESTE 3", titulo: <>A luz <G>da rua</G></> },
  { de: c.a_cafe - 1.4, atm: "explicacao", chip: "TESTE 4", titulo: <>O café <G>das seis</G></> },
  { de: c.a_escritorio - 2.2, atm: "solucao", chip: "OUTRO CANTO", titulo: <>Um quarto <G>de reserva</G></> },
  { de: c.a_verdade - 1.0, atm: "dilema", chip: "NÃO COUBE?", titulo: <>Conte <G>a verdade</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A DIFERENÇA", titulo: <>Até <G>segunda</G></> },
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
  { t: c.h_noite, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_mala, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_noites, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_sofa, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_cozinha, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_banheiro, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_quarto, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_senta, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_dorme, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_teste, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_aberto, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_chao, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_passar, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_banheiro, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_poste, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cafe, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_escritorio, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_verdade, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_domingo, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_segunda, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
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
/** Sofá que vira cama (costas em z 0, 1,7 de largura): `p` 0–1 aberto, `k` cor do colchão. */
export const Sof: React.FC<{ p: number; k?: string; cor?: string }> = ({ p, k = PAPEL, cor = "#6E86B0" }) => <group><Cb p={[0, 0.46, 0.1]} a={[1.7, 0.7, 0.2]} cor={cor} b={0.45} /><Cb p={[0, 0.2, 0.42]} a={[1.4, 0.34, 0.6]} cor={cor} b={0.45} />{[-0.78, 0.78].map((x) => <Cb key={x} p={[x, 0.3, 0.42]} a={[0.18, 0.54, 0.64]} cor={cor} b={0.5} />)}{p > 0.02 ? <group><Cb p={[0, 0.3, 0.42 + 0.56 * p]} a={[1.36, 0.16, 0.5 + 1.1 * p]} cor={k} b={0.7} /><Cb p={[-0.32, 0.43, 0.42]} a={[0.5, 0.12, 0.3]} cor="#F4F4F2" b={0.8} /><Cb p={[0.32, 0.43, 0.42]} a={[0.5, 0.12, 0.3]} cor="#F4F4F2" b={0.8} />{[-0.58, 0.58].map((x) => <Cb key={x} p={[x, 0.11, 0.62 + 1.0 * p]} a={[0.06, 0.22, 0.06]} cor="#8E9096" b={0.4} />)}</group> : <Cb p={[0, 0.41, 0.42]} a={[1.36, 0.1, 0.58]} cor={cor} b={0.6} />}</group>;
/** Paredes da sala (fundo e lado esquerdo) com janela: `jk` cor da janela. */
const Par: React.FC<{ jk?: string; lado?: boolean }> = ({ jk = "#2C3444", lado = true }) => <group><Cb p={[0, 0.8, -1.2]} a={[3.8, 1.6, 0.1]} cor={PAPEL} b={0.3} />{lado ? <Cb p={[-1.88, 0.8, -0.35]} a={[0.1, 1.6, 1.7]} cor="#C9CDD4" b={0.25} /> : null}<Cb p={[-0.75, 1.02, -1.13]} a={[0.86, 0.66, 0.05]} cor={jk} b={jk === "#2C3444" ? 0.12 : 1} /></group>;
/** Cozinha: bancada, fogão e geladeira (base em 0): `x` xícara. */
const Coz: React.FC<{ x?: number; k?: string }> = ({ x = 0, k = "#C9CDD4" }) => <group><Cb p={[0, 0.36, 0]} a={[1.1, 0.72, 0.46]} cor={k} b={0.4} /><Cb p={[0, 0.75, 0]} a={[1.16, 0.06, 0.5]} cor="#59606E" b={0.3} /><Cb p={[0.86, 0.66, 0]} a={[0.46, 1.32, 0.46]} cor="#F4F4F2" b={0.5} /><Cb p={[0.7, 0.74, 0.25]} a={[0.05, 0.4, 0.04]} cor="#8E9096" b={0.5} />{x > 0.02 ? <group position={[-0.2, 0.78, 0.02]} scale={x}><mesh position={[0, 0.13, 0]}><cylinderGeometry args={[0.15, 0.12, 0.26, 22]} /><Mt cor={A.hex} b={0.9} /></mesh><mesh position={[0.18, 0.13, 0]}><torusGeometry args={[0.08, 0.025, 10, 20]} /><Mt cor={A.hex} b={0.9} /></mesh></group> : null}</group>;
/** Porta com batente (base em 0): `a` 0–1 aberta, `k` cor da folha. */
const Pta: React.FC<{ a: number; k: string }> = ({ a, k }) => <group>{[-0.36, 0.36].map((x) => <Cb key={x} p={[x, 0.68, 0]} a={[0.08, 1.36, 0.12]} cor="#8E9096" b={0.4} />)}<Cb p={[0, 1.38, 0]} a={[0.8, 0.08, 0.12]} cor="#8E9096" b={0.4} /><group position={[-0.32, 0, 0]} rotation={[0, -1.25 * a, 0]}><Cb p={[0.32, 0.67, 0]} a={[0.62, 1.32, 0.06]} cor={k} b={0.7} /></group></group>;
/** Mala com alça (base em 0). */
const Mla: React.FC<{ k: string }> = ({ k }) => <group><Cb p={[0, 0.36, 0]} a={[0.44, 0.6, 0.24]} cor={k} b={0.8} />{[-0.12, 0, 0.12].map((x) => <Cb key={x} p={[x, 0.36, 0.13]} a={[0.03, 0.5, 0.02]} cor="#59606E" b={0.3} />)}{[-0.1, 0.1].map((x) => <Cb key={x} p={[x, 0.78, 0]} a={[0.03, 0.26, 0.03]} cor="#C9CDD4" b={0.6} />)}<Cb p={[0, 0.91, 0]} a={[0.24, 0.04, 0.04]} cor="#C9CDD4" b={0.6} /></group>;
/** Cama de casal (cabeceira em z 0). */
const Cma: React.FC = () => <group><Cb p={[0, 0.42, 0]} a={[1.2, 0.76, 0.1]} cor="#59606E" b={0.3} /><Cb p={[0, 0.2, 0.66]} a={[1.14, 0.28, 1.2]} cor="#C9CDD4" b={0.4} />{[-0.28, 0.28].map((x) => <Cb key={x} p={[x, 0.4, 0.26]} a={[0.44, 0.12, 0.28]} cor="#F4F4F2" b={0.7} />)}</group>;
/** Trilha de pontos no chão entre dois lugares: `p` 0–1, `k` cor. */
const Tri: React.FC<{ de: V3; ate: V3; n: number; p: number; k: string }> = ({ de, ate, n, p, k }) => <group>{Array.from({ length: n }, (_, i) => { const u = i / (n - 1); return p > u - 0.01 && p > 0.01 ? <Cb key={i} p={[de[0] + (ate[0] - de[0]) * u, de[1] + (ate[1] - de[1]) * u, de[2] + (ate[2] - de[2]) * u]} a={[0.16, 0.05, 0.16]} cor={k} b={1} /> : null; })}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iS = ini(tl, "sofa") - 0.05, iM = ini(tl, "madrugada") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iO = c.a_aberto - 1.0, iB = c.a_banheiro - 1.8, iP = c.a_poste - 2.0, iC = c.a_cafe - 1.5, iE = c.a_escritorio - 2.3, iT = c.a_verdade - 1.1, iD = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const mx = (v: number) => Math.max(0.001, v);
  const ac = (k: number) => t > k - 0.3;
  const RT: V3 = [0, -0.24, 0];
  const abre = prog(t, c.t_sofa - 0.3, 0.7, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iS ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[-1.2, 0.8, -0.5]} a={[1.5, 1.6, 0.1]} cor={PAPEL} b={0.3} /><Cb p={[1.2, 0.8, -0.5]} a={[1.5, 1.6, 0.1]} cor={PAPEL} b={0.3} /><Cb p={[0, 1.53, -0.5]} a={[0.9, 0.14, 0.1]} cor={PAPEL} b={0.3} /><group position={[0, 0, -0.5]}><Pta a={prog(t, c.h_noite - 0.2, 0.6)} k={A.hex} /></group><Boneco pos={[0.08, 0, 0.35]} rot={0.2} escala={1.02} surge={prog(t, c.h_noite, 0.4, ease.out)} acende={0.7} mat="argila" pose="aponta" /><group position={[0.82, 0, 0.55]} scale={mx(pula(c.h_mala))}><Mla k={AL} /></group><Boneco pos={[-1.2, 0, 0.6]} rot={0.6} escala={1.02} surge={1} acende={0.95} mat="aceso" pose="bracos" /></group> : null}
        {t > iS && t < iM ? <group position={[0, 0.08, 0]} rotation={RT}><Par /><group position={[-0.62, 0, -1.05]}><Sof p={abre} k={ac(c.t_cozinha) ? AL : PAPEL} /></group><group position={[1.05, 0, -0.85]}><Coz /></group>{t > c.t_noites - 0.1 ? <group position={[-1.6, 0, 0.75]} scale={0.8}><Mla k={AL} /></group> : null}<Boneco pos={[-0.55 + 0.1 * Math.sin(t * 6), 0, 1.0]} rot={0.9} escala={0.86} surge={1} acende={0.95} mat="aceso" pose={ac(c.t_cozinha) ? "bracos" : "pe"} />{ac(c.t_cozinha) ? <Cb p={[0.35, 0.03, 0.1]} a={[0.16, 0.05, 1.5]} cor={AL} b={1} /> : null}</group> : null}
        {t > iM && t < iV ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.8, -1.2]} a={[3.8, 1.6, 0.1]} cor={PAPEL} b={0.25} /><Cb p={[-0.5, 0.55, -0.55]} a={[0.1, 1.1, 1.2]} cor="#C9CDD4" b={0.25} /><group position={[0.35, 0, -1.1]} scale={0.9}><Cma /></group><group position={[1.42, 0, -1.08]}><Pta a={0} k={ac(c.p_banheiro) ? A.hex : "#59606E"} /></group><group position={[-1.25, 0, -1.05]} scale={0.8}><Sof p={1} /></group><Tri de={[-0.9, 0.03, 0.75]} ate={[1.42, 0.03, 0.3]} n={9} p={prog(t, c.p_banheiro - 0.2, 1.6)} k={ac(c.p_quarto) ? AL : "#F4F4F2"} /><Tri de={[1.42, 0.03, 0.05]} ate={[1.42, 0.03, -0.75]} n={4} p={prog(t, c.p_banheiro + 1.4, 0.5)} k={ac(c.p_quarto) ? AL : "#F4F4F2"} /><Boneco pos={[-0.95 + 1.5 * prog(t, c.p_banheiro - 0.2, 2.2, ease.inOut), 0, 0.95]} rot={0.9} escala={0.8} surge={1} acende={0.7} mat="argila" pose="aponta" /></group> : null}
        {t > iV && t < iA ? <group position={[0, 0.08, 0]} rotation={RT}><Par jk={ac(c.v_dorme) ? "#2C3444" : "#F4F4F2"} /><group position={[0, 0, -0.9]} scale={1.12}><Sof p={prog(t, c.v_dorme - 0.4, 0.5, ease.inOut)} k={A.hex} /></group>{[-1.5, 1.35].map((x, i) => <Boneco key={x} pos={[x, 0, 0.4]} rot={i ? -0.7 : 0.7} escala={0.86} surge={1} acende={i ? 0.6 : 0.95} mat={i ? "argila" : "aceso"} pose={i ? "bracos" : "aponta"} />)}</group> : null}
        {t > iA && t < iO ? <group position={[0, 0.08, 0]} rotation={RT}><Par /><group position={[0, 0, -1.05]}><Sof p={0} /></group><Boneco pos={[-0.85, 0, 0.6]} rot={0.7} escala={1.05} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /><Boneco pos={[0.85, 0, 0.6]} rot={-0.7} escala={1.05} surge={1} acende={0.6} mat="argila" pose="pe" /></group> : null}
        {t > iO && t < iB ? <group position={[0, 0.08, 0]} rotation={RT}><Par lado={false} /><group position={[-0.62, 0, -1.05]}><Sof p={prog(t, iO + 0.1, 0.5)} k={PAPEL} /></group>{ac(c.a_chao) ? <group position={[-0.62, 0.03, 0.02]}>{[[-0.86, 0, 0.09, 2.1], [0.86, 0, 0.09, 2.1], [0, 1.02, 1.8, 0.09]].map(([x, z, l, h]) => <Cb key={`${x}${z}`} p={[x, 0, z]} a={[l, 0.05, h]} cor={A.hex} b={1} />)}</group> : null}<group position={[1.35, 0, -0.85]} scale={0.8}><Coz /></group><Boneco pos={[0.75, 0, 1.0 - 1.1 * prog(t, c.a_passar - 0.4, 1.0, ease.inOut)]} rot={2.9} escala={0.8} surge={1} gravata acende={0.95} mat="aceso" pose="pe" /></group> : null}
        {t > iB && t < iP ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.8, -1.2]} a={[3.8, 1.6, 0.1]} cor={PAPEL} b={0.25} /><Cb p={[0.35, 0.5, -0.75]} a={[0.1, 1.0, 0.8]} cor="#C9CDD4" b={0.25} /><group position={[-1.05, 0, -1.05]} scale={0.95}><Sof p={1} /></group><group position={[1.25, 0, -1.08]}><Pta a={0.2} k={A.hex} /></group><Tri de={[-0.2, 0.03, 0.75]} ate={[1.25, 0.03, 0.55]} n={6} p={prog(t, c.a_banheiro - 0.7, 0.7)} k={A.hex} /><Tri de={[1.25, 0.03, 0.28]} ate={[1.25, 0.03, -0.75]} n={5} p={prog(t, c.a_banheiro, 0.4)} k={A.hex} /><Boneco pos={[-0.35 + 1.1 * prog(t, c.a_banheiro - 0.7, 1.2, ease.inOut), 0, 1.0]} rot={0.9} escala={0.86} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /></group> : null}
        {t > iP && t < iC ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.8, -0.75]} a={[3.0, 1.6, 0.1]} cor={PAPEL} b={0.3} /><Cb p={[-0.1, 1.02, -0.68]} a={[1.1, 0.8, 0.05]} cor={ac(c.a_poste) ? "#F4F4F2" : "#2C3444"} b={ac(c.a_poste) ? 1.5 : 0.12} /><group position={[-0.1, 0, -0.62]}><Sof p={1} k={ac(c.a_poste) ? AL : PAPEL} /></group><Cb p={[1.72, 0.95, -0.95]} a={[0.09, 1.9, 0.09]} cor="#8E9096" b={0.4} /><Cb p={[1.5, 1.9, -0.95]} a={[0.52, 0.08, 0.09]} cor="#8E9096" b={0.4} /><mesh position={[1.28, 1.8, -0.95]}><sphereGeometry args={[0.15, 20, 14]} /><Mt cor="#F4F4F2" b={ac(c.a_poste) ? 2 : 0.4} /></mesh></group> : null}
        {t > iC && t < iE ? <group position={[0, 0.08, 0]} rotation={RT}><Par /><group position={[-0.85, 0, -1.05]} scale={0.98}><Sof p={1} k={ac(c.a_cafe + 1.0) ? AL : PAPEL} /></group><group position={[0.85, 0, -0.8]} scale={1.08}><Coz x={pula(c.a_cafe)} /></group><Boneco pos={[0.75, 0, 0.45]} rot={3.0} escala={0.9} surge={1} acende={0.95} mat="aceso" pose="aponta" /></group> : null}
        {t > iE && t < iT ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0.35, 0.8, -1.0]} a={[2.7, 1.6, 0.1]} cor={PAPEL} b={0.3} /><Cb p={[1.68, 0.8, -0.2]} a={[0.1, 1.6, 1.6]} cor="#C9CDD4" b={0.25} /><group position={[-0.62, 0, -0.93]}><Pta a={0.75} k={A.hex} /></group><Cb p={[1.12, 0.62, -0.7]} a={[0.9, 0.06, 0.42]} cor="#A98A6A" b={0.5} />{[0.74, 1.5].map((x) => <Cb key={x} p={[x, 0.3, -0.7]} a={[0.06, 0.6, 0.36]} cor="#A98A6A" b={0.4} />)}<Cb p={[1.12, 0.84, -0.78]} a={[0.42, 0.3, 0.04]} cor="#2C3444" b={0.4} />{[0, 1, 2].map((i) => <group key={i} position={[0.52, 0.09, -0.35 + i * 0.52]} rotation={[-(1 - prog(t, c.a_escritorio + 0.2 + i * 0.25, 0.4)) * 1.2 * (i ? 1 : 0), 0, 0]}><Cb p={[0, 0, 0]} a={[0.86, 0.16, 0.5]} cor={ac(c.a_escritorio) ? A.hex : "#C9CDD4"} b={0.7} /></group>)}<Boneco pos={[-1.4, 0, 0.6]} rot={0.8} escala={0.98} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /></group> : null}
        {t > iT && t < iD ? <group position={[0, 0.08, 0]} rotation={RT}><Par /><group position={[0.35, 0, -1.05]}><Sof p={1} k={AL} /></group><Boneco pos={[-1.15, 0, 0.55]} rot={0.6} escala={0.98} surge={1} gravata acende={0.95} mat="aceso" pose="bracos" /><Boneco pos={[1.5, 0, 0.7]} rot={-0.6} escala={0.98} surge={1} acende={0.6} mat="argila" pose="pe" /></group> : null}
        {t > iD ? <group position={[0, 0.08, 0]} rotation={RT}><Par jk={ac(c.d_segunda) ? A.hex : "#F4F4F2"} /><group position={[0, 0, -1.0]} scale={1.1}><Sof p={prog(t, c.d_segunda - 0.7, 0.5, ease.inOut)} k={A.hex} /></group>{[[-1.5, 0.4, 0.7], [1.45, 0.4, -0.7]].map(([x, z, r], i) => <Boneco key={x} pos={[x, 0, z]} rot={r} escala={0.9} surge={1} acende={i ? 0.6 : 0.95} mat={i ? "argila" : "aceso"} pose="bracos" />)}</group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iE && !(t > iT && t < iD) ? 0.5 : 0} />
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
    { id: "h1", pos: T, texto: "TRÊS NOITES", tom: "alerta", p: ate(c.h_mala - 0.1, c.t_noites + 0.9) },
    { id: "t1", pos: T, texto: "COZINHA TRAVADA", tom: "alerta", p: ate(c.t_cozinha - 0.1, c.p_banheiro - 1.6) },
    { id: "p1", pos: T, texto: "DENTRO DO SEU QUARTO", tom: "alerta", p: ate(c.p_quarto - 0.1, c.v_senta - 2.0) },
    { id: "v1", pos: T, texto: "SENTAR: SIM", tom: "acento", p: ate(c.v_senta - 0.1, c.v_dorme - 0.9) },
    { id: "v2", pos: T, texto: "DORMIR: E AÍ?", tom: "alerta", p: ate(c.v_dorme - 0.3, c.a_teste - 0.3) },
    { id: "a0", pos: T, texto: "QUEM VEM, E QUANTO TEMPO?", tom: "acento", p: ate(c.a_teste + 0.9, c.a_aberto - 1.2) },
    { id: "a1", pos: T, texto: "MARQUE NO CHÃO", tom: "acento", p: ate(c.a_chao - 0.2, c.a_passar - 0.2) },
    { id: "a2", pos: T, texto: "DÁ PARA PASSAR?", tom: "acento", p: ate(c.a_passar, c.a_banheiro - 2.0) },
    { id: "a3", pos: T, texto: "SEM ENTRAR EM QUARTO", tom: "acento", p: ate(c.a_banheiro - 0.1, c.a_poste - 2.2) },
    { id: "a4", pos: T, texto: "BATE NO SOFÁ?", tom: "alerta", p: ate(c.a_poste - 0.1, c.a_cafe - 1.7) },
    { id: "a5", pos: T, texto: "ACORDA QUEM DORME?", tom: "alerta", p: ate(c.a_cafe + 0.7, c.a_escritorio - 2.5) },
    { id: "a6", pos: T, texto: "PORTA E COLCHÃO", tom: "acento", p: ate(c.a_escritorio + 0.1, c.a_verdade - 1.3) },
    { id: "a7", pos: T, texto: "DORME APERTADO", tom: "alerta", p: ate(c.a_verdade - 0.1, c.d_domingo - 1.6) },
    { id: "z1", pos: T, texto: "DOMINGO", tom: "acento", p: ate(c.d_domingo - 0.2, c.d_segunda - 0.8) },
    { id: "z2", pos: T, texto: "ATÉ SEGUNDA", tom: "acento", p: ate(c.d_segunda - 0.4, c.cta_quer + 0.1) },
  ];
};
