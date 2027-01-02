import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0418-12 — "E se o prédio não tivesse síndico?" (grade 18/04/2027 · 12h · E SE…? · Maquete 3D).
 * Prédio pequeno e cadeira vazia → seis apartamentos, taxa zero → goteira → três vizinhos → despesa sem combinado → a lei pede um → duas portas → livro de regras → caixa do dinheiro → extintor → escada no telhado → anotar → donos na mesa, um escolhido → venda com advogado → moedas somem, telhado acende.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Sem <G>síndico</G></> },
  { de: ini(tl, "taxa") + 0.1, atm: "explicacao", chip: "SEIS APARTAMENTOS", titulo: <>Taxa <G>zero</G></> },
  { de: c.t_pingar - 1.2, atm: "tensao", chip: "ATÉ QUE UM DIA", titulo: <>O telhado <G>pingou</G></> },
  { de: ini(tl, "goteira") + 0.1, atm: "tensao", chip: "TRÊS VIZINHOS", titulo: <>Ninguém <G>resolve</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "O QUE FALTA", titulo: <>Falta <G>combinado</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "PELA LEI", titulo: <>Precisa <G>de um</G></> },
  { de: c.a_portas - 2.3, atm: "solucao", chip: "ANTES DE ANUNCIAR", titulo: <>Duas <G>portas</G></> },
  { de: c.a_convencao - 0.6, atm: "explicacao", chip: "1 · AS REGRAS", titulo: <>Tem <G>convenção?</G></> },
  { de: c.a_dinheiro - 1.0, atm: "explicacao", chip: "2 · O DINHEIRO", titulo: <>Com <G>quem?</G></> },
  { de: c.a_incendio - 1.5, atm: "tensao", chip: "3 · O SEGURO", titulo: <>Contra <G>incêndio</G></> },
  { de: c.a_conserto - 1.5, atm: "dilema", chip: "4 · O CONSERTO", titulo: <>Quem <G>pagou?</G></> },
  { de: c.a_anote - 0.1, atm: "solucao", chip: "PARA O COMPRADOR", titulo: <>Anote <G>tudo</G></> },
  { de: c.a_reunem - 2.1, atm: "solucao", chip: "DÁ PARA ARRUMAR", titulo: <>Os donos <G>se reúnem</G></> },
  { de: c.a_venda - 1.2, atm: "explicacao", chip: "ANTES DA VENDA", titulo: <>Com <G>advogado</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "tensao", chip: "A LIÇÃO", titulo: <>Zero hoje, <G>e amanhã?</G></> },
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
  { t: c.h_sindico, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_apartamentos, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_zero, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_pingar, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_hoje, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_goteira, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_mora, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_despesa, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_combinado, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_lei, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_portas, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_convencao, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_dinheiro, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_incendio, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_conserto, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_reunem, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_alguem, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_venda, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_zero, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_telhado, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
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
/** Prédio de três andares (base em 0, ~2,2 × 2,5): `n` apartamentos acesos 0–6, `tel` cor do telhado. */
export const Prd: React.FC<{ n: number; tel: string; e?: number; p?: V3 }> = ({ n, tel, e = 1, p = [0, 0, 0] }) => <group position={p} scale={e}><Cb p={[0, 1.05, -0.1]} a={[2.1, 2.1, 1.1]} cor={PAPEL} b={0.28} />{[0, 1, 2].map((i) => <group key={i} position={[0, i * 0.68, 0]}>{[-0.6, 0.6].map((x, j) => <Cb key={x} p={[x, 0.42, 0.46]} a={[0.52, 0.38, 0.05]} cor={n > i * 2 + j ? A.hex : "#6E86B0"} b={n > i * 2 + j ? 0.9 : 0.45} />)}<Cb p={[0, 0.7, 0.46]} a={[2.14, 0.05, 0.06]} cor="#8E9096" b={0.3} /></group>)}<Cb p={[0, 0.27, 0.46]} a={[0.36, 0.54, 0.06]} cor="#59606E" b={0.4} /><Cb p={[0, 2.2, -0.1]} a={[2.5, 0.16, 1.4]} cor={tel} b={tel === AL ? 0.7 : 0.35} /><Cb p={[0, 2.34, -0.1]} a={[2.0, 0.14, 1.0]} cor={tel} b={tel === AL ? 0.7 : 0.35} /></group>;
/** Gota de água. */
const Gt3: React.FC<{ p: V3; e?: number }> = ({ p, e = 1 }) => <group position={p} scale={e}><mesh><sphereGeometry args={[0.12, 24, 24]} /><Mt cor="#6E86B0" b={0.7} /></mesh><mesh position={[0, 0.13, 0]}><coneGeometry args={[0.1, 0.2, 24]} /><Mt cor="#6E86B0" b={0.7} /></mesh></group>;
/** Cadeira vazia (base em 0). */
const Cdr: React.FC<{ p: V3; e?: number; k: string; r?: number }> = ({ p, e = 1, k, r = 0 }) => <group position={p} rotation={[0, r, 0]} scale={e}><Cb p={[0, 0.5, 0]} a={[0.66, 0.1, 0.6]} cor={k} b={0.55} /><Cb p={[0, 1.0, -0.26]} a={[0.66, 0.9, 0.09]} cor={k} b={0.55} />{[-0.27, 0.27].map((x) => [-0.24, 0.24].map((z) => <Cb key={`${x}${z}`} p={[x, 0.23, z]} a={[0.08, 0.46, 0.08]} cor="#59606E" b={0.3} />))}</group>;
/** Pilha de moedas. */
const Pil: React.FC<{ x: number; n: number; k: string; z?: number }> = ({ x, n, k, z = 0.1 }) => <group position={[x, 0, z]}>{Array.from({ length: n }, (_, i) => <mesh key={i} position={[0, 0.07 + i * 0.14, 0]}><cylinderGeometry args={[0.3, 0.3, 0.11, 32]} /><Mt cor={k} b={0.5} /></mesh>)}</group>;
/** Porta com batente (base em 0). */
const Pta: React.FC<{ x: number; k: string }> = ({ x, k }) => <group position={[x, 0, -0.4]}><Cb p={[0, 1.0, 0]} a={[1.1, 2.0, 0.1]} cor="#59606E" b={0.3} /><Cb p={[0, 0.94, 0.07]} a={[0.86, 1.84, 0.08]} cor={k} b={0.5} /><mesh position={[0.28, 0.92, 0.15]}><sphereGeometry args={[0.06, 20, 20]} /><Mt cor="#2C3444" b={0.3} /></mesh></group>;
/** Livro de pé (base em 0): `q` lombada acesa. */
const Lvr: React.FC<{ k: string; s: boolean }> = ({ k, s }) => <group rotation={[-0.12, 0, 0]}><Cb p={[0, 1.05, 0]} a={[1.5, 2.0, 0.34]} cor={k} b={0.5} /><Cb p={[0.06, 1.05, -0.01]} a={[1.5, 1.9, 0.26]} cor={PAPEL} b={0.5} />{[1.55, 1.3].map((y, i) => <Cb key={y} p={[-0.05, y, 0.185]} a={[i ? 0.7 : 1.0, 0.1, 0.02]} cor={PAPEL} b={0.7} />)}{s ? <mesh position={[0.3, 0.55, 0.2]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.24, 0.24, 0.07, 32]} /><Mt cor={PAPEL} b={0.9} /></mesh> : null}</group>;
/** Extintor (base em 0). */
const Ext: React.FC<{ e?: number }> = ({ e = 1 }) => <group scale={e}><mesh position={[0, 0.72, 0]}><cylinderGeometry args={[0.34, 0.34, 1.3, 36]} /><Mt cor={AL} b={0.6} /></mesh><mesh position={[0, 1.38, 0]}><sphereGeometry args={[0.34, 32, 24]} /><Mt cor={AL} b={0.6} /></mesh><Cb p={[0, 1.78, 0]} a={[0.14, 0.24, 0.14]} cor="#2C3444" b={0.3} /><Cb p={[0.16, 1.92, 0]} a={[0.5, 0.08, 0.12]} cor="#2C3444" b={0.3} /><Cb p={[0.44, 1.4, 0]} a={[0.07, 1.0, 0.07]} cor="#2C3444" b={0.3} /><Cb p={[0, 0.8, 0.33]} a={[0.36, 0.46, 0.04]} cor={PAPEL} b={0.8} /></group>;
/** Prancheta em pé (base em 0): `n` linhas prontas 0–4. */
const Pct: React.FC<{ n: number; x?: number }> = ({ n, x = 0 }) => <group position={[x, 0, 0]} rotation={[-0.14, 0, 0]}><Cb p={[0, 1.12, 0]} a={[1.7, 2.24, 0.1]} cor="#A98A6A" b={0.4} /><Cb p={[0, 1.06, 0.07]} a={[1.48, 1.96, 0.04]} cor={PAPEL} b={0.5} /><Cb p={[0, 2.18, 0.1]} a={[0.56, 0.16, 0.12]} cor="#59606E" b={0.4} />{[0, 1, 2, 3].map((i) => <group key={i} position={[0, 1.72 - i * 0.42, 0.11]}><Cb p={[-0.5, 0, 0]} a={[0.22, 0.22, 0.03]} cor={n > i ? A.hex : "#C9CDD4"} b={n > i ? 0.9 : 0.3} /><Cb p={[0.16, 0, 0]} a={[0.8, 0.09, 0.02]} cor="#8E9096" b={0.3} /></group>)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iT = ini(tl, "taxa") - 0.05, iG = ini(tl, "goteira") - 0.05, iV = ini(tl, "virada") - 0.05, iL = ini(tl, "acao") - 0.05, iP = c.a_portas - 2.4, iC = c.a_convencao - 0.7, iD = c.a_dinheiro - 1.1, iI = c.a_incendio - 1.6, iO = c.a_conserto - 1.6, iN = c.a_anote - 0.15, iR = c.a_reunem - 2.2, iS = c.a_venda - 1.3, iF = ini(tl, "desfecho") - 0.05;
  const ac = (k: number) => t > k - 0.3;
  const RT: V3 = [0, -0.2, 0];
  const G0: V3 = [0, 0.08, 0];
  const cai = ((t - c.t_pingar) * 1.1) % 1;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iT ? <group position={G0} rotation={RT}><Prd n={0} tel="#59606E" p={[-0.6, 0, -0.3]} /><Cdr p={[1.25, 0, 0.6]} r={-0.3} k={ac(c.h_sindico) ? A.hex : "#8E9096"} /></group> : null}
        {t > iT && t < iG ? <group position={G0} rotation={RT}><Prd n={Math.floor(6.99 * prog(t, c.t_apartamentos - 0.6, 0.9, ease.linear))} tel={ac(c.t_pingar) ? AL : "#59606E"} p={[0, 0, -0.1]} e={1.05} />{ac(c.t_pingar) ? <group>{[-1.28, 1.28].map((x, i) => <Gt3 key={x} p={[x, 2.1 - 1.9 * ((cai + i * 0.45) % 1), 0.45]} />)}</group> : null}</group> : null}
        {t > iG && t < iV ? <group position={G0} rotation={RT}><Boneco pos={[-1.35, 0, 0.2]} rot={0.3} escala={1.15} surge={1} acende={ac(c.p_hoje) && t < c.p_goteira - 1.2 ? 0.9 : 0.2} mat={ac(c.p_hoje) ? "aceso" : "argila"} pose="aponta" /><Boneco pos={[0.1, 0, 0.2]} rot={0} escala={1.15} surge={1} acende={0.2} mat={ac(c.p_goteira) ? "grafite" : "argila"} pose="bracos" />{t < c.p_mora - 0.2 ? <Boneco pos={[1.5, 0, 0.2]} rot={-0.3} escala={1.15} surge={1 - prog(t, c.p_mora - 0.6, 0.35)} acende={0.1} mat="argila" pose="pe" /> : <Cb p={[1.5, 0.03, 0.2]} a={[0.8, 0.05, 0.8]} cor={AL} b={0.7} />}</group> : null}
        {t > iV && t < iL ? <group position={G0} rotation={RT}><Prd n={0} tel={AL} p={[-0.8, 0, -0.3]} e={0.92} /><Pil x={0.95} n={ac(c.v_despesa) ? 6 : 2} k={ac(c.v_despesa) ? AL : "#C9CDD4"} z={0.5} />{ac(c.v_combinado) ? <Cdr p={[1.65, 0, 0.5]} e={0.84} r={-0.3} k="#8E9096" /> : null}</group> : null}
        {t > iL && t < iP ? <group position={G0} rotation={RT}><Cdr p={[0.55, 0, 0]} e={1.35} r={-0.2} k={ac(c.a_lei + 0.6) ? A.hex : "#8E9096"} /><Boneco pos={[-1.1, 0, 0.2]} rot={0.5} escala={1.2} surge={1} gravata acende={0.2} mat="argila" pose="aponta" /></group> : null}
        {t > iP && t < iC ? <group position={G0} rotation={RT}><Pta x={-0.1} k={ac(c.a_portas - 0.3) ? A.hex : "#C9CDD4"} /><Pta x={1.35} k={ac(c.a_portas + 0.3) ? A.hex : "#C9CDD4"} /><Boneco pos={[-1.45, 0, 0.5]} rot={0.6} escala={1.1} surge={1} gravata acende={0.2} mat="argila" pose="aponta" /></group> : null}
        {t > iC && t < iD ? <group position={G0} rotation={RT}><Lvr k={ac(c.a_convencao) ? A.hex : "#8E9096"} s={ac(c.a_convencao + 1.1)} /></group> : null}
        {t > iD && t < iI ? <group position={G0} rotation={RT}><Cb p={[0, 0.5, 0]} a={[1.9, 1.0, 1.1]} cor="#6E7480" b={0.4} /><Cb p={[0, 1.02, 0]} a={[0.9, 0.06, 0.14]} cor="#2C3444" /><Cb p={[0, 0.52, 0.56]} a={[0.4, 0.3, 0.04]} cor={ac(c.a_dinheiro) ? A.hex : "#C9CDD4"} b={0.8} /><mesh position={[0, 1.15 + 0.6 * (1 - prog(t, c.a_dinheiro - 0.2, 0.7)), 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.32, 0.32, 0.1, 32]} /><Mt cor={A.hex} b={0.6} /></mesh><Boneco pos={[-1.6, 0, 0.3]} rot={0.5} escala={1.0} surge={1} acende={0.2} mat="argila" pose="pe" /><Boneco pos={[1.6, 0, 0.3]} rot={-0.5} escala={1.0} surge={1} acende={0.2} mat="grafite" pose="pe" /></group> : null}
        {t > iI && t < iO ? <group position={G0} rotation={RT}><Prd n={0} tel="#59606E" p={[-0.7, 0, -0.4]} e={0.9} /><group position={[1.2, 0, 0.5]}><Ext e={0.5 + 0.5 * prog(t, c.a_incendio - 1.0, 0.4)} /></group></group> : null}
        {t > iO && t < iN ? <group position={G0} rotation={RT}><Prd n={0} tel={ac(c.a_conserto) ? A.hex : "#59606E"} p={[-0.3, 0, -0.3]} e={0.98} /><group position={[1.15, 0, 0.35]} rotation={[0, 0, 0.16]}>{[-0.2, 0.2].map((x) => <Cb key={x} p={[x, 1.15, 0]} a={[0.07, 2.3, 0.07]} cor="#A98A6A" b={0.5} />)}{[0, 1, 2, 3, 4, 5, 6].map((i) => <Cb key={i} p={[0, 0.3 + i * 0.3, 0]} a={[0.4, 0.06, 0.06]} cor="#A98A6A" b={0.5} />)}</group><Boneco pos={[-1.7, 0, 0.7]} rot={0.6} escala={0.95} surge={1} gravata acende={0.2} mat="argila" pose="aponta" /></group> : null}
        {t > iN && t < iR ? <group position={G0} rotation={RT}><Pct x={-0.45} n={Math.floor(4.99 * prog(t, iN + 0.1, 1.1, ease.linear))} /><Boneco pos={[1.35, 0, 0.3]} rot={-0.5} escala={1.15} surge={1} acende={0.9} mat="aceso" pose="pe" /></group> : null}
        {t > iR && t < iS ? <group position={G0} rotation={RT}><mesh position={[0, 0.62, 0]}><cylinderGeometry args={[1.0, 1.0, 0.1, 44]} /><Mt cor="#A98A6A" b={0.4} /></mesh><Cb p={[0, 0.3, 0]} a={[0.2, 0.6, 0.2]} cor="#59606E" /><Cb p={[0, 0.69, 0.3]} a={[0.5, 0.03, 0.4]} cor={PAPEL} b={0.8} />{[0, 1, 2, 3, 4, 5].map((i) => { const a = Math.PI * (1.04 + i * 0.184), um = i === 3 && ac(c.a_alguem); return <Boneco key={i} pos={[1.72 * Math.cos(a), um ? 0.1 : 0, 1.0 * Math.sin(a) + 0.25]} rot={0} escala={um ? 1.16 : 0.98} surge={prog(t, iR + 0.2 * i, 0.3)} acende={um ? 0.9 : 0.15} mat={um ? "aceso" : "argila"} pose={um ? "bracos" : "pe"} />; })}</group> : null}
        {t > iS && t < iF ? <group position={G0} rotation={RT}><Pct x={0} n={ac(c.a_venda) ? 4 : 2} /><Boneco pos={[-1.5, 0, 0.3]} rot={0.5} escala={1.15} surge={1} gravata acende={0.2} mat="argila" pose="pe" /><Boneco pos={[1.5, 0, 0.3]} rot={-0.5} escala={1.15} surge={prog(t, c.a_venda + 0.3, 0.4)} acende={0.2} mat="grafite" pose="pe" /></group> : null}
        {t > iF ? <group position={G0} rotation={RT}><Prd n={0} tel={ac(c.d_telhado) ? AL : "#59606E"} p={[-0.4, 0.0, -0.2]} e={1.02} />{t < c.d_telhado - 0.3 ? <Cb p={[1.4, 0.03, 0.5]} a={[0.8, 0.05, 0.8]} cor="#C9CDD4" b={0.5} /> : <Pil x={1.4} n={Math.ceil(13 * prog(t, c.d_telhado - 0.3, 0.8, ease.linear))} k={AL} z={0.5} />}</group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iR && t < iS ? 0.5 : 0} />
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
    { id: "t1", pos: T, texto: "NINGUÉM MANDA", tom: "acento", p: ate(c.t_zero + 0.9, c.t_pingar - 1.3) },
    { id: "g1", pos: T, texto: "CONSERTA HOJE!", tom: "acento", p: ate(c.p_hoje - 0.5, c.p_goteira - 1.2) },
    { id: "g2", pos: T, texto: "NÃO É MINHA", tom: "alerta", p: ate(c.p_goteira - 0.1, c.p_mora - 1.0) },
    { id: "g3", pos: T, texto: "NEM MORA LÁ", tom: "alerta", p: ate(c.p_mora - 0.3, c.v_despesa - 2.5) },
    { id: "v1", pos: T, texto: "A DESPESA EXISTE", tom: "alerta", p: ate(c.v_despesa - 0.2, c.v_combinado - 0.7) },
    { id: "a1", pos: T, texto: "REGISTRADA NO CARTÓRIO?", tom: "acento", p: ate(c.a_convencao + 0.7, c.a_dinheiro - 1.2) },
    { id: "a2", pos: T, texto: "EM NOME DE QUEM?", tom: "acento", p: ate(c.a_dinheiro + 0.5, c.a_incendio - 1.7) },
    { id: "a3", pos: T, texto: "É OBRIGATÓRIO", tom: "alerta", p: ate(c.a_incendio + 0.5, c.a_conserto - 1.7) },
    { id: "a5", pos: T, texto: "PODE SER DE FORA", tom: "acento", p: ate(c.a_alguem + 0.4, c.a_venda - 1.4) },
  ];
};
