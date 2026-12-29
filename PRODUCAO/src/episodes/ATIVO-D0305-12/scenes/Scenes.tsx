import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, Instituicao, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0305-12 — "E se o telhado ainda tivesse boleto?" (grade 05/03/2027 · 12h · E SE…? · Maquete 3D).
 * Casa com placas solares e boleto no telhado → vantagem no anúncio → mudança e três anos de parcelas → placa não é igual a pago → três papéis → banco → proposta com as placas quitadas → chave e nome na luz → sol e telhado.
 * Hipótese ilustrativa. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>E esse <G>telhado?</G></> },
  { de: ini(tl, "placas") + 0.1, atm: "solucao", chip: "NO ANÚNCIO", titulo: <>Virou <G>vantagem</G></> },
  { de: ini(tl, "surpresa") + 0.1, atm: "tensao", chip: "DEPOIS DA MUDANÇA", titulo: <>Chegou <G>boleto</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dados", chip: "NÃO É IGUAL", titulo: <>Está lá. <G>Pagou?</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "ANTES DO ANÚNCIO", titulo: <>Peça <G>três papéis</G></> },
  { de: c.a_parcela - 0.7, atm: "neutra", chip: "TEM PARCELA?", titulo: <>Quem <G>paga?</G></> },
  { de: c.a_proposta - 1.0, atm: "solucao", chip: "NA PROPOSTA", titulo: <>Deixe <G>escrito</G></> },
  { de: c.a_chave - 0.45, atm: "solucao", chip: "CHAVE NA MÃO", titulo: <>Troque <G>o nome</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "dilema", chip: "OLHE PARA CIMA", titulo: <>Sol e <G>telhado</G></> },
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
  { t: c.h_casa, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_telhado, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_placas, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_anuncio, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_baixinha, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_mudanca, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_financiou, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_tres, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_placa, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_paga, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_titulo, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_nota, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_financiament, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_luz, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_parcela, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_banco, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_proposta, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_quitadas, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_chave, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_troca, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_sol, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_telhado, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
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
/** Conjunto de placas solares (1,16 × 0,8, em pé no plano xy): `on` 0–1 acende as bordas. */
const Pls: React.FC<{ on?: number }> = ({ on = 0 }) => <group><Cb p={[0, 0, 0]} a={[1.18, 0.84, 0.05]} cor={on > 0.5 ? A.hex : "#C9CDD4"} b={on > 0.5 ? 0.9 : 0.5} />{[0, 1, 2, 3, 4, 5].map((i) => <group key={i} position={[-0.38 + (i % 3) * 0.38, i > 2 ? -0.2 : 0.2, 0.035]}><Cb p={[0, 0, 0]} a={[0.33, 0.35, 0.03]} cor="#22314F" b={0.55} /><Cb p={[0, 0, 0.018]} a={[0.02, 0.35, 0.01]} cor="#C9CDD4" b={0.25} /><Cb p={[0, 0, 0.018]} a={[0.33, 0.02, 0.01]} cor="#C9CDD4" b={0.25} /></group>)}</group>;
/** Casa de duas águas com placas no telhado da frente. */
export const Csl: React.FC<{ s?: number; on?: number; ac?: number; mat?: "argila" | "aceso" }> = ({ s = 1, on = 0, ac = 0.5, mat = "argila" }) => <group scale={[s, s, s]}><Casa pos={[0, 0, 0]} escala={1} surge={1} acende={ac} mat={mat} duasAguas /><group position={[0, 1.47, 0.34]} rotation={[-0.5236, 0, 0]}><Pls on={on} /></group></group>;
/** Boleto em pé (0,9 × 1,15): `cor` da faixa. */
export const Blt: React.FC<{ cor?: string; ac?: number }> = ({ cor = AL, ac = 0.6 }) => <group><Cb p={[0, 0.58, 0]} a={[0.9, 1.15, 0.07]} cor={PAPEL} b={ac} /><Cb p={[0, 1.0, 0.045]} a={[0.9, 0.24, 0.03]} cor={cor} b={0.85} /><Cb p={[-0.08, 0.76, 0.045]} a={[0.6, 0.07, 0.02]} cor="#8E9096" b={0.2} /><Cb p={[-0.16, 0.62, 0.045]} a={[0.44, 0.07, 0.02]} cor="#8E9096" b={0.2} />{Array.from({ length: 9 }, (_, i) => <Cb key={i} p={[-0.32 + i * 0.08, 0.28, 0.045]} a={[i % 3 ? 0.03 : 0.05, 0.32, 0.02]} cor="#262C38" b={0.1} />)}</group>;
/** Sol: bola e raios. `on` 0–1 abre os raios. */
export const Sol: React.FC<{ on?: number; g?: number }> = ({ on = 1, g = 0 }) => <group><mesh><sphereGeometry args={[0.3, 28, 20]} /><Mt cor={PAPEL} b={1.1} /></mesh>{on > 0.05 ? Array.from({ length: 8 }, (_, i) => { const a = g + (i * Math.PI) / 4, r = 0.42 + 0.12 * on; return <Cb key={i} p={[Math.cos(a) * r, Math.sin(a) * r, 0]} a={[0.2 * on, 0.06, 0.06]} r={[0, 0, a]} cor={PAPEL} b={1.0} />; }) : null}</group>;
/** Visto em V (~0,7 de largura). */
const Vst: React.FC<{ cor?: string }> = ({ cor = A.hex }) => <group><Cb p={[-0.19, -0.125, 0]} a={[0.42, 0.13, 0.1]} r={[0, 0, -0.849]} cor={cor} b={0.95} /><Cb p={[0.135, 0.025, 0]} a={[0.78, 0.13, 0.1]} r={[0, 0, 0.907]} cor={cor} b={0.95} /></group>;
/** Lâmpada da conta de luz (~0,9 de altura). */
const Rai: React.FC<{ cor?: string }> = ({ cor = A.hex }) => <group><mesh position={[0, 0.14, 0]}><sphereGeometry args={[0.3, 26, 20]} /><Mt cor={cor} b={0.95} /></mesh><Cb p={[0, -0.2, 0]} a={[0.26, 0.16, 0.16]} cor={cor} b={0.95} /><Cb p={[0, -0.33, 0]} a={[0.3, 0.06, 0.18]} cor="#8E9096" b={0.3} /><Cb p={[0, -0.43, 0]} a={[0.22, 0.06, 0.16]} cor="#8E9096" b={0.3} /></group>;
/** Papel em pé com ícone: 0 nota das placas · 1 financiamento · 2 conta de luz. `on` 0–1. */
const Ppi: React.FC<{ i: number; on: number }> = ({ i, on }) => <group><Cb p={[0, 0.78, 0]} a={[1.05, 1.5, 0.08]} cor={on > 0.5 ? PAPEL : "#8E9096"} b={on > 0.5 ? 0.6 : 0.12} /><Cb p={[0, 1.4, 0.05]} a={[1.05, 0.26, 0.03]} cor={on > 0.5 ? A.hex : "#59606E"} b={on > 0.5 ? 0.9 : 0.1} /><group position={[0, 0.82, 0.08]} scale={[0.72, 0.72, 0.72]}>{i === 0 ? <Pls /> : i === 1 ? <group>{[0, 1, 2].map((k) => <Cb key={k} p={[-0.34 + k * 0.34, -0.16 + 0.1 * (2 - k), 0]} a={[0.24, 0.76 - k * 0.2, 0.08]} cor="#262C38" b={0.15} />)}</group> : <Rai cor={A.hex} />}</group>{[0, 1].map((k) => <Cb key={k} p={[k ? -0.14 : 0, 0.34 - k * 0.15, 0.05]} a={[k ? 0.5 : 0.78, 0.06, 0.02]} cor="#59606E" b={0.15} />)}</group>;
/** Chave deitada de frente (~1,2 de largura). */
const Chv: React.FC = () => <group><mesh position={[-0.38, 0, 0]}><torusGeometry args={[0.22, 0.08, 14, 28]} /><Mt cor={A.hex} b={0.9} /></mesh><Cb p={[0.24, 0, 0]} a={[0.86, 0.13, 0.12]} cor={A.hex} b={0.9} /><Cb p={[0.42, -0.14, 0]} a={[0.11, 0.2, 0.12]} cor={A.hex} b={0.9} /><Cb p={[0.61, -0.14, 0]} a={[0.11, 0.2, 0.12]} cor={A.hex} b={0.9} /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iP = ini(tl, "placas") - 0.1, iS = ini(tl, "surpresa") - 0.1, iV = ini(tl, "virada") - 0.1, iA = ini(tl, "acao") - 0.05, iQ = c.a_parcela - 0.7, iW = c.a_proposta - 1.0, iC = c.a_chave - 0.5, iE = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const cai = pula(c.h_telhado), cai2 = pula(c.d_telhado + 0.3);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0.1]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iP ? <>
          <group position={[-0.25, 0.08, -0.25]}><Csl s={1.3} ac={0.35 + 0.4 * pula(c.h_casa)} /></group>
          {cai > 0.03 ? <group position={[0.42, 1.32 + 1.1 * (1 - cai), 0.72]} rotation={[-0.12, 0, 0.07 * Math.sin(t * 3)]}><Blt /></group> : null}
          <Boneco pos={[1.45, 0.08, 0.7]} rot={-0.6} escala={0.95} surge={1} gravata={false} acende={0.5} mat="argila" pose={t > c.h_telhado - 0.3 ? "aponta" : "pe"} />
        </> : null}
        {t > iP && t < iS ? <>
          <group position={[-0.75, 0.08, -0.35]}><Csl s={1.15} on={pula(c.t_placas)} ac={0.6} /></group>
          <group position={[-1.5, 2.15, -0.5]}><Sol on={pula(c.t_placas - 0.4)} g={t * 0.3} /></group>
          <group position={[1.28, 0.08, 0.05]}>{[0, 1, 2, 3].map((i) => { const h = [1.35, 1.0, 0.65, 0.32][i]!, q = prog(t, c.t_baixinha - 1.0 + i * 0.22, 0.25, ease.out); return q < 0.04 ? null : <Cb key={i} p={[-0.45 + i * 0.32, (h * q) / 2, 0]} a={[0.24, h * q, 0.3]} cor={i === 3 ? A.hex : "#C9CDD4"} b={i === 3 ? 0.9 : 0.35} />; })}</group>
          <Boneco pos={[0.2, 0.08, 0.75]} rot={0.2} escala={0.95} surge={1} acende={0.6} mat="aceso" pose={t > c.t_anuncio - 0.4 && t < c.t_baixinha - 0.6 ? "bracos" : "pe"} />
        </> : null}
        {t > iS && t < iV ? <>
          <group position={[-0.95, 0.08, -0.45]}><Csl s={1.1} ac={0.4} /></group>
          <Boneco pos={[-1.45, 0.08, 0.75]} rot={0.5} escala={0.95} surge={1} gravata={false} acende={0.5} mat="argila" pose={t > c.p_financiou - 0.3 ? "bracos" : "pe"} />
          {t < c.p_financiou - 0.45 ? [0, 1, 2].map((i) => <Cb key={i} p={[0.55 + (i % 2) * 0.62, 0.3 + (i > 1 ? 0.44 : 0), 0.3]} a={[0.55, 0.42, 0.5]} cor="#C9CDD4" b={0.35} />) : [0, 1, 2].map((i) => { const q = i ? pula(c.p_tres - 0.1 + i * 0.22) : pula(c.p_financiou - 0.1); return q < 0.04 ? null : <group key={i} position={[0.05 + i * 0.72, 0.08 - 0.5 * (1 - q), 0.55 - i * 0.28]} scale={[0.8, 0.8 * q, 0.8]}><Blt /></group>; })}
        </> : null}
        {t > iV && t < iA ? <>
          <group position={[-1.2, 0.95, 0.1]} rotation={[-0.18, 0, 0]}><Pls on={pula(c.v_placa)} /></group>
          <Cb p={[-1.2, 0.3, 0]} a={[0.12, 0.5, 0.12]} cor="#8E9096" b={0.3} />
          <group position={[0, 0.98, 0.2]}><Cb p={[0, 0.13, 0]} a={[0.52, 0.12, 0.12]} cor={AL} b={0.9} /><Cb p={[0, -0.13, 0]} a={[0.52, 0.12, 0.12]} cor={AL} b={0.9} /><Cb p={[0, 0, 0]} a={[0.11, 0.8, 0.13]} r={[0, 0, -0.45]} cor={AL} b={0.9} /></group>
          <group position={[1.2, 0.08, 0.1]}><Cb p={[0, 0.85, 0]} a={[1.1, 1.5, 0.09]} cor={PAPEL} b={0.5} /><Cb p={[0, 1.42, 0.05]} a={[0.8, 0.12, 0.03]} cor="#8E9096" b={0.2} />{t > c.v_paga - 0.35 ? <group position={[0, 0.78, 0.1]} scale={[pula(c.v_paga), pula(c.v_paga), 1]}><Vst /></group> : null}</group>
        </> : null}
        {t > iA && t < iQ ? <>
          {[c.a_nota, c.a_financiament, c.a_luz].map((k, i) => <group key={i} position={[-1.28 + i * 1.28, 0.08 + 0.1 * pula(k), 0.0]}><Ppi i={i} on={pula(k)} /></group>)}
          <Boneco pos={[1.75, 0.08, 1.05]} rot={-0.6} escala={0.75} surge={1} acende={0.6} mat="aceso" pose="aponta" />
        </> : null}
        {t > iQ && t < iW ? <>
          <Instituicao pos={[0, 0.08, -0.75]} escala={0.95} surge={1} acende={0.2 + 0.7 * pula(c.a_banco)} />
          <Boneco pos={[-1.3, 0.08, 0.6]} rot={0.7} escala={1.0} surge={1} gravata={false} acende={0.5} mat="grafite" pose="bracos" />
          <Boneco pos={[1.3, 0.08, 0.6]} rot={-0.7} escala={1.0} surge={1} gravata={false} acende={0.5} mat="argila" pose={t > c.a_banco - 0.3 ? "aponta" : "bracos"} />
          <group position={[0, 0.08, 0.75]} scale={[0.85, 0.85, 0.85]}><Blt /></group>
        </> : null}
        {t > iW && t < iC ? <>
          <group position={[0.75, 0.08, -0.2]}><Cb p={[0, 1.0, 0]} a={[1.75, 1.9, 0.1]} cor={PAPEL} b={0.55} />{[1.7, 1.5, 1.3].map((y, i) => <Cb key={y} p={[i ? 0 : -0.25, y, 0.06]} a={[i ? 1.4 : 0.9, 0.09, 0.02]} cor="#8E9096" b={0.2} />)}<Cb p={[0, 0.98, 0.06]} a={[1.5, 0.22, 0.04]} cor={t > c.a_proposta ? A.hex : "#8E9096"} b={t > c.a_proposta ? 0.9 : 0.2} />{t > c.a_quitadas - 0.35 ? <group position={[0.1, 0.46, 0.12]} scale={[pula(c.a_quitadas), pula(c.a_quitadas), 1]}><Vst /></group> : null}</group>
          <group position={[-1.05, 0.08, -0.25]}><Csl s={0.95} on={pula(c.a_proposta)} ac={0.5} /></group>
        </> : null}
        {t > iC && t < iE ? <>
          <group position={[-0.85, 0.08, -0.35]}><Csl s={1.15} on={1} ac={0.4 + 0.6 * pula(c.a_troca)} mat={t > c.a_troca - 0.2 ? "aceso" : "argila"} /></group>
          <Boneco pos={[0.45, 0.08, 0.7]} rot={0.1} escala={1.0} surge={1} gravata={false} acende={0.5} mat="argila" pose="bracos" />
          {t < c.a_troca - 0.4 ? <group position={[1.3, 0.95, 0.5]}><Chv /></group> : <group position={[1.35, 0.08, 0.35]}><Cb p={[0, 0.78, 0]} a={[1.05, 1.5, 0.08]} cor={PAPEL} b={0.55} /><group position={[0, 0.98, 0.1]} scale={[0.85, 0.85, 1]}><Rai /></group><Cb p={[0, 0.34, 0.05]} a={[0.8, 0.16, 0.03]} cor={A.hex} b={0.9} /></group>}
        </> : null}
        {t > iE ? <>
          <group position={[-0.1, 0.08, -0.35]}><Csl s={1.35} on={1} ac={0.6} /></group>
          <group position={[1.55, 2.0, -0.4]}><Sol on={pula(c.d_sol)} g={t * 0.3} /></group>
          {cai2 > 0.03 ? <group position={[-0.4, 1.3 + 0.9 * (1 - cai2), 0.72]} rotation={[-0.12, 0, 0.06 * Math.sin(t * 3)]}><Blt /></group> : null}
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iW && t < iE ? 0.6 : 0} />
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
    { id: "a1", pos: T, texto: "A CASA É SUA", tom: "neutra", p: ate(0.2, c.h_telhado - 0.6) },
    { id: "a2", pos: T, texto: "BOLETO NO TELHADO?", tom: "alerta", p: ate(c.h_telhado - 0.2, c.t_placas - 0.9) },
    { id: "b1", pos: T, texto: "ENERGIA SOLAR", tom: "acento", p: ate(c.t_placas - 0.1, c.t_baixinha - 1.0) },
    { id: "b3", pos: T, texto: "CONTA DE LUZ BAIXINHA", tom: "acento", p: ate(c.t_baixinha - 0.5, c.p_mudanca - 1.1) },
    { id: "p1", pos: T, texto: "MUDOU HOJE", tom: "neutra", p: ate(c.p_mudanca - 0.3, c.p_financiou - 0.8) },
    { id: "p2", pos: T, texto: "PLACAS FINANCIADAS", tom: "alerta", p: ate(c.p_financiou - 0.2, c.p_tres - 0.6) },
    { id: "p3", pos: T, texto: "FALTAM 3 ANOS", tom: "alerta", p: ate(c.p_tres - 0.1, c.v_placa - 0.9) },
    { id: "v1", pos: T, texto: "PLACA NO TELHADO ≠ PAGA", tom: "alerta", p: ate(c.v_paga - 0.6, c.a_titulo - 1.9) },
    { id: "d1", pos: T, texto: "1 · NOTA DAS PLACAS", tom: "acento", p: ate(c.a_nota - 0.2, c.a_financiament - 0.5) },
    { id: "d2", pos: T, texto: "2 · FINANCIAMENTO", tom: "acento", p: ate(c.a_financiament - 0.1, c.a_luz - 0.6) },
    { id: "d3", pos: T, texto: "3 · CONTA DE LUZ", tom: "acento", p: ate(c.a_luz - 0.2, c.a_parcela - 0.9) },
    { id: "d4", pos: T, texto: "COMBINEM QUEM PAGA", tom: "neutra", p: ate(c.a_parcela + 0.3, c.a_banco - 0.6) },
    { id: "d5", pos: T, texto: "FALEM COM O BANCO", tom: "acento", p: ate(c.a_banco - 0.2, c.a_proposta - 1.2) },
    { id: "d6", pos: T, texto: "AS PLACAS FICAM", tom: "neutra", p: ate(c.a_proposta - 0.2, c.a_quitadas - 0.6) },
    { id: "d7", pos: T, texto: "E SÃO ENTREGUES QUITADAS", tom: "acento", p: ate(c.a_quitadas - 0.2, c.a_chave - 0.6) },
    { id: "d8", pos: T, texto: "NOME DO NOVO DONO", tom: "acento", p: ate(c.a_troca - 0.2, c.d_sol - 1.2) },
    { id: "e1", pos: T, texto: "O SOL NÃO COBRA", tom: "neutra", p: ate(c.d_sol - 0.2, c.d_telhado - 0.4) },
    { id: "e2", pos: T, texto: "O TELHADO PODE", tom: "alerta", p: ate(c.d_telhado, c.cta_quer - 0.2) },
  ];
};
