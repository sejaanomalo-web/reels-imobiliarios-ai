import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0330-12 — "E se o prédio perder um processo?" (grade 30/03/2027 · 12h · E SE…? · Maquete 3D).
 * Prédio e conta na porta → pedaço da fachada cai → martelo e cofre vazio → apartamento cobrado, comprado depois → acidente × matrícula → três papéis → seguro na calçada → revestimento solto → laudo e data → conversa aberta → parte do apartamento → pouco × muda a proposta → apartamento e prédio inteiro.
 * Caso real contado sem pessoas nem endereço; maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>E se o prédio <G>perder?</G></> },
  { de: ini(tl, "fachada") + 0.1, atm: "tensao", chip: "JÁ ACONTECEU", titulo: <>A fachada <G>caiu</G></> },
  { de: ini(tl, "moradora") + 0.1, atm: "tensao", chip: "E ENTÃO", titulo: <>Cobraram <G>dela</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "NA VERDADE", titulo: <>Estava <G>na matrícula</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "NA ADMINISTRADORA", titulo: <>Peça <G>três papéis</G></> },
  { de: c.a_rua - 0.8, atm: "explicacao", chip: "DO OUTRO LADO", titulo: <>Olhe <G>para cima</G></> },
  { de: c.a_esconda - 1.6, atm: "solucao", chip: "ACHOU UM?", titulo: <>Mostre <G>a conta</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>O prédio <G>vem junto</G></> },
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
  { t: c.h_predio, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_porta, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_fachada, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_condenado, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_cobrar, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_comprado, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_acidente, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_matricula, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_papeis, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_processos, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_reserva, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_seguro, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_rua, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_revestimento, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_laudo, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_esconda, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_parte, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_proposta, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_apartamento, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_inteiro, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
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
/** Prédio (base em 0, 1,2 × 1,45): `k` topo; `u` cor de um apartamento; `all` prédio inteiro; `s` placa solta (0–1). */
export const Prd: React.FC<{ k?: string; u?: string; all?: string; s?: number }> = ({ k = "#59606E", u, all, s = 0 }) => <group>{[0, 1, 2, 3].map((i) => <group key={i} position={[0, 0.17 + i * 0.33, 0]}><Cb p={[0, 0, 0]} a={[1.2, 0.3, 1.0]} cor={all ?? PAPEL} b={all ? 0.8 : 0.45} />{[-0.4, 0, 0.4].map((x) => <Cb key={x} p={[x, 0.02, 0.505]} a={[0.22, 0.17, 0.03]} cor="#2C3444" b={0.08} />)}<Cb p={[0, 0.165, 0]} a={[1.28, 0.04, 1.08]} cor="#8E9096" b={0.2} /></group>)}{u ? <group position={[0.4, 0.83, 0.3]}><Cb p={[0, 0, 0]} a={[0.44, 0.31, 0.46]} cor={u} b={0.95} /><Cb p={[0, 0.02, 0.24]} a={[0.22, 0.17, 0.03]} cor="#2C3444" b={0.08} /></group> : null}{s > 0 ? <Cb p={[-0.3, 1.16, 0.6]} a={[0.44, 0.34, 0.09]} cor={AL} b={0.9} r={[0.16 * s, 0, 0.2 * s]} /> : null}<Cb p={[0, 1.4, 0]} a={[1.3, 0.1, 1.1]} cor={k} b={k === "#59606E" ? 0.12 : 0.95} /></group>;
/** Pilha de moedas: `n` moedas; `r` raio. */
const Moe: React.FC<{ n: number; k: string; r?: number }> = ({ n, k, r = 0.27 }) => <group>{Array.from({ length: Math.max(0, Math.round(n)) }, (_, i) => <mesh key={i} position={[(i % 2) * 0.03, 0.07 + i * 0.13, 0]}><cylinderGeometry args={[r, r, 0.11, 32]} /><Mt cor={k} b={0.8} /></mesh>)}</group>;
/** Folha em pé (~1,0 × 1,34): `k` faixa. */
export const Flh: React.FC<{ k: string; children?: React.ReactNode }> = ({ k, children }) => <group><Cb p={[0, 0.68, 0]} a={[1.0, 1.34, 0.06]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.22, 0.04]} a={[1.0, 0.26, 0.03]} cor={k} b={k === "#C9CDD4" ? 0.35 : 0.95} />{[0.94, 0.8].map((y) => <Cb key={y} p={[0, y, 0.04]} a={[0.72, 0.05, 0.02]} cor="#8E9096" b={0.2} />)}{children}</group>;
/** Martelo do juiz (centro em 0, ~1,1): `k` cabeça. */
const Mrt: React.FC<{ k: string }> = ({ k }) => <group rotation={[0, 0, -0.5]}><mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.24, 0.24, 0.74, 32]} /><Mt cor={k} b={0.85} /></mesh>{[-0.3, 0.3].map((x) => <mesh key={x} position={[x, 0, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.27, 0.27, 0.07, 32]} /><Mt cor="#59606E" b={0.2} /></mesh>)}<mesh position={[0, -0.56, 0]}><cylinderGeometry args={[0.06, 0.07, 0.8, 20]} /><Mt cor={PAPEL} b={0.45} /></mesh></group>;
/** Guarda-chuva aberto (cabo em 0, ~1,3 de altura): `k` tecido. */
const Gch: React.FC<{ k: string }> = ({ k }) => <group><mesh position={[0, 0.6, 0]}><cylinderGeometry args={[0.03, 0.03, 1.2, 14]} /><Mt cor={PAPEL} b={0.4} /></mesh><mesh position={[0, 1.22, 0]}><coneGeometry args={[0.72, 0.4, 8]} /><Mt cor={k} b={0.85} /></mesh></group>;
/** Cofre com porta redonda. */
const Cof: React.FC<{ k: string }> = ({ k }) => <group><Cb p={[0, 0.45, 0]} a={[0.95, 0.9, 0.8]} cor="#59606E" b={0.15} /><mesh position={[0, 0.45, 0.42]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.3, 0.3, 0.06, 36]} /><Mt cor={k} b={k === "#C9CDD4" ? 0.35 : 0.9} /></mesh>{[0, 1].map((i) => <mesh key={i} position={[0, 0.45, 0.47]} rotation={[0, 0, i * (Math.PI / 2) + 0.5]}><boxGeometry args={[0.4, 0.05, 0.04]} /><Mt cor="#2C3444" b={0.1} /></mesh>)}</group>;
/** Porta com batente (base em 0, ~0,8 × 1,5). */
const Pta: React.FC = () => <group><Cb p={[0, 0.75, 0]} a={[0.95, 1.5, 0.1]} cor="#59606E" b={0.15} /><Cb p={[0, 0.7, 0.04]} a={[0.74, 1.36, 0.08]} cor={PAPEL} b={0.4} /><mesh position={[0.26, 0.68, 0.12]}><sphereGeometry args={[0.05, 18, 18]} /><Mt cor="#2C3444" b={0.1} /></mesh></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iF = ini(tl, "fachada") - 0.05, iC = c.t_condenado - 1.0, iM = ini(tl, "moradora") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iS = c.a_seguro + 0.8, iR = c.a_rua - 0.8, iL = c.a_laudo - 0.95, iE = c.a_esconda - 1.6, iP = c.a_parte - 0.95, iX = c.a_proposta - 2.7, iZ = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const ac = (k: number) => t > k - 0.3;
  const kk = (k: number) => (ac(k) ? A.hex : "#C9CDD4");
  const RT: V3 = [0, -0.24, 0];
  const cai = prog(t, c.t_fachada - 0.1, 0.55, ease.in);
  const bate = 0.35 * Math.max(0, Math.sin((t - c.t_condenado + 0.35) * 8)) * (1 - prog(t, c.t_condenado + 0.5, 0.2));
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iF ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.75, 0, -0.1]}><Prd k={ac(c.h_predio) ? AL : undefined} /></group><group position={[1.05, 0, 0.1]}><Pta />{pula(c.h_porta) > 0.03 ? <group position={[-0.08, 0.86, 0.14 + 0.6 * (1 - pula(c.h_porta))]} scale={0.42}><Flh k={AL} /></group> : null}</group></group> : null}
        {t > iF && t < iC ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.3, 0, -0.35]} scale={1.1}><Prd /></group><Cb p={[-0.62, 1.32 - 1.24 * cai, 0.34 + 0.56 * cai]} a={[0.5, 0.36, 0.1]} cor={AL} b={0.9} r={[1.45 * cai, 0.3 * cai, 0.1]} />{[-1.25, 0.1].map((x, i) => pula(c.t_fachada + 1.0 + i * 0.15) > 0.03 ? <group key={x} position={[x, 0, 1.0]} scale={pula(c.t_fachada + 1.0 + i * 0.15)}><mesh position={[0, 0.2, 0]}><coneGeometry args={[0.14, 0.4, 24]} /><Mt cor={PAPEL} b={0.6} /></mesh><Cb p={[0, 0.02, 0]} a={[0.34, 0.04, 0.34]} cor="#8E9096" b={0.2} /></group> : null)}</group> : null}
        {t > iC && t < iM ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.8, 1.12, 0.1]} rotation={[0, 0, bate]} scale={1.1}><Mrt k={ac(c.t_condenado) ? AL : "#C9CDD4"} /></group><Cb p={[-0.95, 0.08, 0.1]} a={[1.1, 0.16, 0.7]} cor="#C9CDD4" b={0.3} /><group position={[0.95, 0, 0.1]} scale={1.2}><Cof k={ac(c.t_pagou) ? AL : "#C9CDD4"} /></group></group> : null}
        {t > iM && t < iV ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.55, 0, -0.1]} scale={1.14}><Prd u={ac(c.p_cobrar) ? AL : "#C9CDD4"} /></group><Boneco pos={[1.15, 0, 0.35]} rot={-0.4} escala={1.0} surge={1} gravata={false} acende={0.6} mat="argila" pose="pe" />{pula(c.p_comprado) > 0.03 ? <group position={[0.35, 0, 0.95]} scale={0.55 * pula(c.p_comprado)}><Flh k={A.hex} /></group> : null}</group> : null}
        {t > iV && t < iA ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.95, 0, 0.2]}><Cb p={[0, 0.1, 0]} a={[0.8, 0.14, 0.55]} cor={ac(c.v_acidente) ? AL : "#8E9096"} b={0.8} r={[0.1, 0.4, 0.12]} />{[-0.5, 0.45].map((x) => <mesh key={x} position={[x, 0.2, 0.35]}><coneGeometry args={[0.13, 0.38, 24]} /><Mt cor={PAPEL} b={0.6} /></mesh>)}</group><group position={[0.8, 0, 0]} scale={1.32}><Flh k={kk(c.v_matricula)}><Cb p={[0, 0.46, 0.05]} a={[0.74, 0.2, 0.03]} cor={kk(c.v_matricula)} b={0.9} /></Flh></group></group> : null}
        {t > iA && t < iS ? <group position={[0, 0.08, 0]} rotation={RT}>{[c.a_processos, c.a_reserva, c.a_seguro].map((q, i) => <group key={i} position={[-1.32 + i * 1.32, 0.12 * pula(q), 0.05]} scale={1.12 * Math.max(0.001, prog(t, c.a_papeis - 0.9 + i * 0.18, 0.3, ease.out))}><Flh k={kk(q)}>{i === 0 ? <group position={[0.02, 0.5, 0.1]} scale={0.42}><Mrt k={kk(q)} /></group> : i === 1 ? <group position={[0, 0.14, 0.16]}><Moe n={ac(q) ? 4 : 2} k={kk(q)} r={0.2} /></group> : <group position={[0, 0.14, 0.12]} scale={0.42}><Gch k={kk(q)} /></group>}</Flh></group>)}</group> : null}
        {t > iS && t < iR ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.7, 0, -0.2]}><Prd /></group><Boneco pos={[0.95, 0, 0.45]} rot={-0.3} escala={0.95} surge={1} gravata={false} acende={0.6} mat="argila" pose="pe" /><group position={[1.12, 0.35 + 0.35 * (1 - prog(t, iS + 0.15, 0.4, ease.out)), 0.45]} scale={1.12}><Gch k={A.hex} /></group></group> : null}
        {t > iR && t < iL ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.5, 0, -0.35]} scale={1.18}><Prd s={ac(c.a_revestimento) ? 1 : 0} /></group><Boneco pos={[1.2, 0, 0.6]} rot={-0.6} escala={1.05} surge={1} acende={ac(c.a_rua) ? 1 : 0.4} mat={ac(c.a_rua) ? "aceso" : "argila"} pose="aponta" /></group> : null}
        {t > iL && t < iE ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.7, 0, 0]} scale={1.34}><Flh k={kk(c.a_laudo)}><mesh position={[0.2, 0.36, 0.06]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.17, 0.17, 0.05, 32]} /><Mt cor={kk(c.a_laudo)} b={0.9} /></mesh></Flh></group><group position={[1.0, 0, 0.1]}><Cb p={[0, 0.6, 0]} a={[1.05, 1.05, 0.14]} cor={PAPEL} b={0.5} /><Cb p={[0, 1.04, 0.03]} a={[1.05, 0.22, 0.16]} cor={kk(c.a_laudo + 0.9)} b={0.85} />{[0, 1, 2, 3, 4, 5].map((i) => <Cb key={i} p={[-0.32 + (i % 3) * 0.32, 0.7 - Math.floor(i / 3) * 0.34, 0.09]} a={[0.22, 0.22, 0.04]} cor={i === 4 ? kk(c.a_laudo + 0.9) : "#8E9096"} b={i === 4 ? 0.9 : 0.2} />)}</group></group> : null}
        {t > iE && t < iP ? <group position={[0, 0.08, 0]} rotation={RT}><Boneco pos={[-1.25, 0, 0.2]} rot={0.6} escala={1.08} surge={1} acende={ac(c.a_esconda) ? 1 : 0.4} mat={ac(c.a_esconda) ? "aceso" : "argila"} pose="aponta" /><group position={[0.05, 0, 0.15]} scale={1.1}><Flh k={ac(c.a_esconda) ? A.hex : "#C9CDD4"}><group position={[0.02, 0.5, 0.1]} scale={0.42}><Mrt k={ac(c.a_esconda) ? A.hex : "#C9CDD4"} /></group></Flh></group><Boneco pos={[1.3, 0, 0.2]} rot={-0.6} escala={1.08} surge={1} gravata={false} acende={0.6} mat="argila" pose="pe" /></group> : null}
        {t > iP && t < iX ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.75, 0, -0.1]} scale={1.08}><Prd u={kk(c.a_parte)} /></group><group position={[0.75, 0, 0.1]}><Moe n={9} k="#C9CDD4" r={0.36} /></group><group position={[1.45, 0, 0.55]}><Moe n={ac(c.a_parte) ? 1 : 0} k={A.hex} r={0.3} /></group></group> : null}
        {t > iX && t < iZ ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.85, 0, 0.1]}><Moe n={2 * prog(t, iX + 0.1, 0.3) + 0.4} k={A.hex} r={0.46} /></group><group position={[0.85, 0, 0.1]}><Moe n={2 + 10 * prog(t, c.a_proposta - 1.2, 1.0, ease.inOut)} k={ac(c.a_proposta - 0.8) ? AL : "#8E9096"} r={0.46} /></group></group> : null}
        {t > iZ ? <group position={[0, 0.08, 0]} rotation={RT}><group scale={1.24}><Prd u={kk(c.d_apartamento)} all={ac(c.d_inteiro) ? A.hex : undefined} k={ac(c.d_inteiro) ? A.hex : undefined} /></group></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iE ? 0.5 : 0} />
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
    { id: "h1", pos: T, texto: "A CONTA CHEGOU", tom: "alerta", p: ate(c.h_porta - 0.2, c.t_fachada - 1.6) },
    { id: "t1", pos: T, texto: "CONDENADO", tom: "alerta", p: ate(c.t_condenado - 0.2, c.t_pagou - 0.35) },
    { id: "t2", pos: T, texto: "NÃO PAGOU", tom: "alerta", p: ate(c.t_pagou - 0.1, c.p_cobrar - 1.3) },
    { id: "p1", pos: T, texto: "UMA MORADORA", tom: "alerta", p: ate(c.p_cobrar - 0.1, c.p_comprado - 0.7) },
    { id: "p2", pos: T, texto: "COMPROU DEPOIS", tom: "neutra", p: ate(c.p_comprado - 0.3, c.v_acidente - 1.4) },
    { id: "d1", pos: T, texto: "1 · PROCESSOS", tom: "acento", p: ate(c.a_processos - 0.6, c.a_reserva - 1.0) },
    { id: "d2", pos: T, texto: "2 · RESERVA", tom: "acento", p: ate(c.a_reserva - 0.6, c.a_seguro - 0.55) },
    { id: "d3", pos: T, texto: "3 · SEGURO", tom: "acento", p: ate(c.a_seguro - 0.25, c.a_seguro + 0.6) },
    { id: "d4", pos: T, texto: "VALE NA CALÇADA?", tom: "acento", p: ate(c.a_seguro + 1.1, c.a_rua - 1.0) },
    { id: "d5", pos: T, texto: "ESTÁ SOLTO?", tom: "alerta", p: ate(c.a_revestimento - 0.1, c.a_laudo - 1.1) },
    { id: "d6", pos: T, texto: "LAUDO E DATA", tom: "acento", p: ate(c.a_laudo - 0.2, c.a_esconda - 1.8) },
    { id: "d7", pos: T, texto: "NÃO ESCONDA", tom: "acento", p: ate(c.a_esconda - 0.6, c.a_parte - 1.1) },
    { id: "d8", pos: T, texto: "A PARTE DELE", tom: "acento", p: ate(c.a_parte - 0.2, c.a_proposta - 2.9) },
    { id: "d9", pos: T, texto: "POUCO OU MUITO?", tom: "neutra", p: ate(c.a_proposta - 2.3, c.d_apartamento - 1.2) },
  ];
};
