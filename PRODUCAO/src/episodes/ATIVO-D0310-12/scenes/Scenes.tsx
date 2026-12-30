import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0310-12 — "E se o inquilino cobrasse a cozinha?" (grade 10/03/2027 · 12h · E SE…? · Maquete 3D).
 * Cozinha velha vira nova e a conta vai ao dono → pilha de doze mil → cano que estourou → melhoria com autorização → enfeite, não → linha do contrato → marreta parada → três coisas na mensagem → resposta por escrito e desconto → foto de antes e nota → o armário fica ou vai → sim antes da marreta.
 * Hipótese ilustrativa. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Quem <G>paga?</G></> },
  { de: ini(tl, "obra") + 0.1, atm: "neutra", chip: "SEM AVISAR", titulo: <>A <G>cozinha nova</G></> },
  { de: ini(tl, "lei") + 0.1, atm: "explicacao", chip: "DEPENDE DA OBRA", titulo: <>O <G>conserto</G></> },
  { de: c.p_autorizou - 2.7, atm: "dilema", chip: "DEPENDE DA OBRA", titulo: <>A <G>melhoria</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "ANTES DE TUDO", titulo: <>Leia o <G>contrato</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "O COMBINADO", titulo: <>Antes da <G>marreta</G></> },
  { de: c.a_mudar - 1.9, atm: "explicacao", chip: "O INQUILINO MANDA", titulo: <>Três <G>coisas</G></> },
  { de: c.a_paga + 0.75, atm: "solucao", chip: "O DONO RESPONDE", titulo: <>Por <G>escrito</G></> },
  { de: c.a_nota - 1.4, atm: "explicacao", chip: "GUARDE", titulo: <>Foto <G>e nota</G></> },
  { de: c.a_saida - 1.3, atm: "dilema", chip: "NA SAÍDA", titulo: <>Fica <G>ou vai?</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A ORDEM", titulo: <>Primeiro, <G>o sim</G></> },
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
  { t: c.h_inquilino, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_cozinha, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_pia, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_doze, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_cano, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_autorizou, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_enfeite, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_linha, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_marretada, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_mudar, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_paga, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_desconto, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_nota, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_saida, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_leva, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_sim, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_marreta, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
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
/** Cozinha em miniatura (2,4 × 2,1): `nv` 0–1 troca pia, bancada e armário; `arm` desloca o armário. */
export const Coz: React.FC<{ nv: number; arm?: V3 }> = ({ nv, arm = [0, 0, 0] }) => { const n = nv > 0.5, m = n ? PAPEL : "#6E7480"; return <group><Cb p={[0, 1.05, -0.44]} a={[2.4, 2.1, 0.06]} cor="#262C38" b={0.25} />{n ? [0.98, 1.2].map((y) => [-0.9, -0.45, 0, 0.45, 0.9].map((x) => <Cb key={`${x}${y}`} p={[x, y, -0.4]} a={[0.4, 0.18, 0.02]} cor="#8E9096" b={0.35} />)) : null}<Cb p={[0, 0.42, 0]} a={[2.2, 0.8, 0.7]} cor={m} b={n ? 0.5 : 0.15} />{[-0.73, 0, 0.73].map((x) => <Cb key={x} p={[x, 0.42, 0.36]} a={[0.62, 0.6, 0.03]} cor={n ? "#C9CDD4" : "#59606E"} b={0.25} />)}{[-0.5, 0.22, 0.95].map((x) => <Cb key={x} p={[x, 0.55, 0.39]} a={[0.05, 0.2, 0.04]} cor="#262C38" />)}<Cb p={[0, 0.87, 0]} a={[2.36, 0.11, 0.82]} cor={n ? A.hex : "#8E9096"} b={n ? 0.85 : 0.15} /><Cb p={[0.5, 0.935, 0.05]} a={[0.62, 0.03, 0.42]} cor="#262C38" /><Cb p={[0.5, 1.12, -0.24]} a={[0.07, 0.4, 0.07]} cor={n ? PAPEL : "#8E9096"} b={0.5} /><Cb p={[0.5, 1.3, -0.1]} a={[0.07, 0.07, 0.34]} cor={n ? PAPEL : "#8E9096"} b={0.5} /><group position={arm}><Cb p={[-0.5, 1.68, -0.22]} a={[1.15, 0.58, 0.36]} cor={n ? A.hex : "#6E7480"} b={n ? 0.75 : 0.15} /><Cb p={[-0.5, 1.68, -0.03]} a={[0.03, 0.5, 0.02]} cor="#262C38" /></group></group>; };
/** Marreta em pé (1,65 de altura). */
export const Mar: React.FC<{ rot?: number; cor?: string }> = ({ rot = 0, cor = "#8E9096" }) => <group rotation={[0, 0, rot]}><Cb p={[0, 0.7, 0]} a={[0.11, 1.4, 0.11]} cor={PAPEL} b={0.4} /><Cb p={[0, 1.46, 0]} a={[0.8, 0.36, 0.36]} cor={cor} b={0.5} /></group>;
/** Papel em pé (1,2 × 1,6): `ok` linha acesa no meio (cor `co`). */
const Dcr: React.FC<{ ok?: number; cab?: string; co?: string; n?: number }> = ({ ok = 0, cab = "#8E9096", co = A.hex, n = 0 }) => <group><Cb p={[0, 0.83, 0]} a={[1.2, 1.6, 0.08]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.44, 0.05]} a={[1.2, 0.34, 0.03]} cor={cab} b={0.6} />{[1.12, 0.94, 0.5, 0.32].map((y, i) => <Cb key={y} p={[0, y, 0.05]} a={[0.9, 0.07, 0.02]} cor={n > i ? A.hex : "#8E9096"} b={n > i ? 0.9 : 0.2} />)}{ok > 0.03 ? <Cb p={[-0.47 + 0.47 * ok, 0.72, 0.06]} a={[0.94 * ok, 0.19, 0.03]} cor={co} b={1} /> : <Cb p={[0, 0.72, 0.05]} a={[0.9, 0.07, 0.02]} cor="#8E9096" b={0.2} />}</group>;
/** Cano na parede: `e` 0–1 estoura e a água espirra. */
const Can: React.FC<{ t: number; e: number }> = ({ t, e }) => <group><Cb p={[0, 1.0, -0.3]} a={[2.3, 2.0, 0.08]} cor="#59606E" b={0.15} /><Cb p={[-0.35, 1.0, -0.1]} a={[0.24, 1.9, 0.24]} cor="#C9CDD4" b={0.4} /><Cb p={[0.42, 0.55, -0.1]} a={[1.3, 0.24, 0.24]} cor="#C9CDD4" b={0.4} />{[0.35, 1.55].map((y) => <Cb key={y} p={[-0.35, y, -0.1]} a={[0.34, 0.12, 0.34]} cor="#8E9096" b={0.3} />)}{e > 0.03 ? <><Cb p={[-0.35, 1.05, -0.08]} a={[0.3, 0.26 * e, 0.3]} cor={AL} b={1} />{Array.from({ length: 16 }, (_, i) => { const k = (t * 1.15 + i / 16) % 1, a = -0.5 + ((i * 7) % 16) / 10; return <Cb key={i} p={[-0.2 + a * k * 1.1, 1.05 + 0.75 * k - 1.7 * k * k, 0.1 + 0.8 * k]} a={[0.09, 0.13, 0.09]} cor={PAPEL} b={0.9} />; })}</> : null}</group>;
/** Pilha de moedas: `n` quantas. */
const Moe: React.FC<{ n: number }> = ({ n }) => <group>{Array.from({ length: Math.max(0, Math.floor(n)) }, (_, i) => <mesh key={i} position={[0.03 * ((i % 3) - 1), 0.07 + i * 0.14, 0]}><cylinderGeometry args={[0.36, 0.36, 0.11, 34]} /><Mt cor={A.hex} b={0.85} /></mesh>)}</group>;
/** Vaso de enfeite com três folhas. */
const Vas: React.FC = () => <group><mesh position={[0, 0.3, 0]}><cylinderGeometry args={[0.3, 0.2, 0.6, 32]} /><Mt cor={PAPEL} b={0.5} /></mesh>{[-0.45, 0, 0.45].map((r) => <group key={r} position={[0, 0.58, 0]} rotation={[0, 0, r]}><mesh position={[0, 0.34, 0]}><coneGeometry args={[0.13, 0.7, 16]} /><Mt cor="#8E9096" b={0.35} /></mesh></group>)}</group>;
/** Celular em pé (1 × 1,75): `n` 0–3 balões enviados. */
const Tel: React.FC<{ n: number }> = ({ n }) => <group><Cb p={[0, 0.9, 0]} a={[1.05, 1.8, 0.1]} cor="#8E9096" b={0.3} /><Cb p={[0, 0.9, 0.06]} a={[0.93, 1.62, 0.02]} cor="#262C38" b={0.2} />{[0, 1, 2].map((i) => n > i ? <Cb key={i} p={[0.06, 1.4 - i * 0.44, 0.09]} a={[0.72, 0.32, 0.04]} cor={A.hex} b={0.95} /> : <Cb key={i} p={[0.06, 1.4 - i * 0.44, 0.08]} a={[0.72, 0.32, 0.02]} cor="#59606E" b={0.15} />)}</group>;
/** Foto da cozinha antiga num cartão claro. */
const Fto: React.FC = () => <group><Cb p={[0, 0.82, 0]} a={[1.5, 1.6, 0.08]} cor={PAPEL} b={0.6} /><Cb p={[0, 0.95, 0.05]} a={[1.28, 1.12, 0.03]} cor="#262C38" b={0.2} /><group position={[0, 0.48, 0.12]} scale={[0.47, 0.47, 0.12]}><Coz nv={0} /></group></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iO = ini(tl, "obra") - 0.05, iL = ini(tl, "lei") - 0.05, iM = c.p_autorizou - 2.8, iC = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iT = c.a_mudar - 1.95, iR = c.a_paga + 0.65, iG = c.a_nota - 1.45, iS = c.a_saida - 1.35, iF = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iO ? <>
          <group position={[0, 0.08, -0.35]}><Coz nv={t > c.h_cozinha - 0.3 ? 1 : 0} /></group>
          <Boneco pos={[-1.6, 0.08, 0.6]} rot={0.6} escala={1.12} surge={1} gravata={false} acende={0.6} mat="argila" pose="aponta" />
          <Boneco pos={[1.6, 0.08, 0.6]} rot={-0.6} escala={1.12} surge={1} acende={0.4} mat="grafite" pose={t > c.h_cozinha - 0.3 ? "bracos" : "pe"} />
        </> : null}
        {t > iO && t < iL ? <>
          <group position={[-0.35, 0.08, -0.35]}><Coz nv={t > c.t_pia - 0.3 ? 1 : 0} /></group>
          {t > c.t_doze - 0.9 ? <group position={[1.4, 0.08, 0.35]}><Moe n={1 + 11 * prog(t, c.t_doze - 0.8, 0.9, ease.linear)} /></group> : null}
          <Boneco pos={[-1.6, 0.08, 0.75]} rot={0.5} escala={1.08} surge={1} gravata={false} acende={0.6} mat="argila" pose={t > c.t_doze ? "bracos" : "pe"} />
        </> : null}
        {t > iL && t < iM ? <>
          <group position={[0.1, 0.08, 0]}><Can t={t} e={pula(c.p_cano + 0.25)} /></group>
          <Boneco pos={[-1.55, 0.08, 0.55]} rot={0.6} escala={1.1} surge={1} gravata={false} acende={0.6} mat="argila" pose={t > c.p_cano + 0.2 ? "bracos" : "pe"} />
        </> : null}
        {t > iM && t < iC ? <>
          <group position={[-0.75, 0.08, -0.35]} scale={[0.92, 0.92, 0.92]}><Coz nv={1} /></group>
          <group position={[1.15, 0.08, 0.35]}>{t < c.p_enfeite - 0.4 ? <group scale={[0.95, 0.95, 0.95]}><Dcr ok={pula(c.p_autorizou)} cab={A.hex} /></group> : <><group scale={[1.15, 1.15, 1.15]}><Vas /></group>{pula(c.p_enfeite + 0.35) > 0.03 ? <group position={[0, 0.7, 0.45]} scale={pula(c.p_enfeite + 0.35)}><Cb p={[0, 0, 0]} a={[0.2, 1.5, 0.08]} cor={AL} b={1} r={[0, 0, 0.75]} /><Cb p={[0, 0, 0]} a={[0.2, 1.5, 0.08]} cor={AL} b={1} r={[0, 0, -0.75]} /></group> : null}</>}</group>
        </> : null}
        {t > iC && t < iA ? <>
          <group position={[-0.1, 0.08, 0]} scale={[1.28, 1.28, 1.28]}><Dcr ok={prog(t, c.v_linha - 0.3, 0.6)} co={AL} cab="#262C38" /></group>
          <Boneco pos={[1.4, 0.08, 0.5]} rot={-0.6} escala={1.12} surge={1} acende={0.6} mat="aceso" pose="aponta" />
        </> : null}
        {t > iA && t < iT ? <>
          <group position={[0.35, 0.08, -0.4]}><Coz nv={0} /></group>
          <group position={[-1.35, 0.1, 0.55]}><Mar rot={-0.5 + 0.25 * prog(t, c.a_marretada - 0.4, 0.25)} cor={AL} /></group>
        </> : null}
        {t > iT && t < iR ? <>
          <group position={[0, 0.08, 0.1]} scale={[1.18, 1.18, 1.18]}><Tel n={(t > c.a_mudar - 0.3 ? 1 : 0) + (t > c.a_custa - 0.25 ? 1 : 0) + (t > c.a_paga - 0.3 ? 1 : 0)} /></group>
          <Boneco pos={[-1.35, 0.08, 0.4]} rot={0.6} escala={1.12} surge={1} gravata={false} acende={0.6} mat="argila" pose="aponta" />
        </> : null}
        {t > iR && t < iG ? <>
          <group position={[-0.25, 0.08, 0]} scale={[1.15, 1.15, 1.15]}><Dcr ok={pula(c.a_desconto - 2.2)} cab={A.hex} n={t > c.a_desconto - 0.3 ? 4 : 0} /></group>
          <Boneco pos={[-1.5, 0.08, 0.45]} rot={0.6} escala={1.12} surge={1} acende={0.4} mat="grafite" pose="aponta" />
          {t > c.a_desconto - 0.5 ? <group position={[1.2, 0.08, 0.3]}><Moe n={1 + 5 * prog(t, c.a_desconto - 0.4, 0.6, ease.linear)} /></group> : <group position={[1.2, 0.08, 0.3]}><Moe n={1} /></group>}
        </> : null}
        {t > iG && t < iS ? <>
          <group position={[-0.85, 0.08, 0.1]} scale={[1.05, 1.05, 1.05]}><Fto /></group>
          <group position={[0.95, 0.08, 0.1]} scale={[1.05, 1.05, 1.05]}><Dcr ok={pula(c.a_nota)} cab="#262C38" /></group>
        </> : null}
        {t > iS && t < iF ? <>
          <group position={[-0.3, 0.08, -0.35]}><Coz nv={1} arm={[1.75 * prog(t, c.a_leva - 0.7, 0.8, ease.inOut), 0.25 * prog(t, c.a_leva - 0.7, 0.8, ease.inOut), 0.5 * prog(t, c.a_leva - 0.7, 0.8, ease.inOut)]} /></group>
          <Boneco pos={[1.3, 0.08, 0.55]} rot={-0.3} escala={1.15} surge={1} gravata={false} acende={0.6} mat="argila" pose={t > c.a_leva - 0.6 ? "bracos" : "pe"} />
        </> : null}
        {t > iF ? <>
          <group position={[-0.8, 0.08, 0.1]} scale={[1.12, 1.12, 1.12]}><Dcr ok={pula(c.d_sim)} cab={A.hex} /></group>
          <group position={[1.05, 0.08, 0.1]}><Mar rot={0.12} cor={t > c.d_marreta - 0.3 ? A.hex : "#8E9096"} /></group>
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={(t > iR && t < iG) || t > iF ? 0.5 : 0} />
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
  const T: V3 = [0.0, 2.75, -0.4];
  return [
    { id: "a1", pos: T, texto: "O INQUILINO REFORMOU", tom: "neutra", p: ate(0.2, c.h_cozinha - 0.8) },
    { id: "a2", pos: T, texto: "E MANDOU A CONTA", tom: "alerta", p: ate(c.h_cozinha - 0.3, c.t_pia - 0.8) },
    { id: "b1", pos: T, texto: "PIA, PISO E ARMÁRIO", tom: "neutra", p: ate(c.t_pia - 0.3, c.t_doze - 0.8) },
    { id: "b2", pos: T, texto: "12 MIL, SEM AVISAR", tom: "alerta", p: ate(c.t_doze - 0.3, c.p_cano - 2.9) },
    { id: "p1", pos: T, texto: "CANO ESTOUROU: PODE COBRAR", tom: "acento", p: ate(c.p_cano - 0.3, c.p_autorizou - 2.9) },
    { id: "p2", pos: T, texto: "SÓ SE O DONO AUTORIZOU", tom: "alerta", p: ate(c.p_autorizou - 1.4, c.p_enfeite - 0.75) },
    { id: "p3", pos: T, texto: "ENFEITE, NÃO", tom: "alerta", p: ate(c.p_enfeite - 0.25, c.v_linha - 2.4) },
    { id: "v1", pos: T, texto: "UMA LINHA MUDA TUDO", tom: "alerta", p: ate(c.v_linha - 0.4, c.a_marretada - 2.0) },
    { id: "d1", pos: T, texto: "COMBINE ANTES", tom: "acento", p: ate(c.a_marretada - 1.0, c.a_mudar - 2.1) },
    { id: "d2", pos: T, texto: "O QUE VAI MUDAR", tom: "acento", p: ate(c.a_mudar - 0.35, c.a_custa - 0.35) },
    { id: "d3", pos: T, texto: "QUANTO CUSTA", tom: "acento", p: ate(c.a_custa - 0.1, c.a_paga - 0.45) },
    { id: "d4", pos: T, texto: "QUEM PAGA", tom: "acento", p: ate(c.a_paga - 0.2, c.a_paga + 0.6) },
    { id: "d5", pos: T, texto: "PODE OU NÃO PODE", tom: "neutra", p: ate(c.a_desconto - 2.4, c.a_desconto - 0.9) },
    { id: "d6", pos: T, texto: "DESCONTO NO ALUGUEL", tom: "acento", p: ate(c.a_desconto - 0.5, c.a_nota - 1.55) },
    { id: "d7", pos: T, texto: "A FOTO DE ANTES", tom: "neutra", p: ate(c.a_nota - 1.0, c.a_nota - 0.55) },
    { id: "d8", pos: T, texto: "E A NOTA DA OBRA", tom: "acento", p: ate(c.a_nota - 0.3, c.a_saida - 1.45) },
    { id: "d9", pos: T, texto: "A COZINHA FICA?", tom: "neutra", p: ate(c.a_saida - 0.2, c.a_leva - 0.9) },
    { id: "e0", pos: T, texto: "OU LEVA O ARMÁRIO?", tom: "alerta", p: ate(c.a_leva - 0.5, c.d_sim - 0.85) },
    { id: "e1", pos: T, texto: "PRIMEIRO, O SIM", tom: "acento", p: ate(c.d_sim - 0.3, c.d_marreta - 0.6) },
    { id: "e2", pos: T, texto: "DEPOIS, A MARRETA", tom: "acento", p: ate(c.d_marreta - 0.3, c.cta_quer - 0.1) },
  ];
};
