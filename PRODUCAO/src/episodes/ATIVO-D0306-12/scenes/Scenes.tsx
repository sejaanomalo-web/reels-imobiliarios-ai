import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, Instituicao, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0306-12 — "E se a chácara não pudesse ter escritura?" (grade 06/03/2027 · 12h · E SE…? · Maquete 3D).
 * Chácara e papel apagado → pomar, lago e contrato → tamanho mínimo da zona rural → cartório não registra → matrícula da fazenda e o pedaço → prefeitura → cartório → anunciar ou não → cerca e papel.
 * Hipótese ilustrativa. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>E sem <G>escritura?</G></> },
  { de: ini(tl, "sonho") + 0.1, atm: "neutra", chip: "MIL METROS", titulo: <>Um <G>sonho</G></> },
  { de: ini(tl, "minimo") + 0.1, atm: "dados", chip: "ZONA RURAL", titulo: <>Tem <G>tamanho mínimo</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "EM REGRA", titulo: <>Não <G>registra</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "ANTES DA VISITA", titulo: <>Peça a <G>matrícula</G></> },
  { de: c.a_prefeitura - 1.0, atm: "explicacao", chip: "NA PREFEITURA", titulo: <>Urbana <G>ou rural?</G></> },
  { de: c.a_cartorio - 1.0, atm: "dados", chip: "NO CARTÓRIO", titulo: <>Dá para <G>registrar?</G></> },
  { de: c.a_anuncie - 0.65, atm: "solucao", chip: "A RESPOSTA", titulo: <>Anuncie <G>ou não</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "dilema", chip: "CERCA E PAPEL", titulo: <>Quem <G>divide?</G></> },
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
  { t: c.h_chacara, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_escritura, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_pomar, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_lago, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_contrato, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_depois, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_rural, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_minimo, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_vinte, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_cartorio, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sol, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_matricula, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_fazenda, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_pedaco, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_prefeitura, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_aprovada, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cartorio, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_anuncie, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_nem, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_cerca, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_cartorio, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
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
/** Árvore de bola (~0,9 de altura): `on` 0–1 acende a copa. */
const Arv: React.FC<{ pos: V3; s?: number; on?: number }> = ({ pos, s = 1, on = 0 }) => <group position={pos} scale={[s, s, s]}><Cb p={[0, 0.2, 0]} a={[0.1, 0.4, 0.1]} cor="#59606E" b={0.2} /><mesh position={[0, 0.62, 0]}><sphereGeometry args={[0.28, 22, 16]} /><Mt cor={on > 0.5 ? A.hex : "#8E9096"} b={on > 0.5 ? 0.85 : 0.3} /></mesh></group>;
/** Cerca de mourões ao longo de x: `l` comprimento. */
const Cer: React.FC<{ pos: V3; l: number; r?: number; cor?: string; b?: number }> = ({ pos, l, r = 0, cor = "#C9CDD4", b = 0.4 }) => { const n = Math.max(2, Math.round(l / 0.36) + 1); return <group position={pos} rotation={[0, r, 0]}>{Array.from({ length: n }, (_, i) => <Cb key={i} p={[-l / 2 + (i * l) / (n - 1), 0.2, 0]} a={[0.07, 0.4, 0.07]} cor={cor} b={b} />)}{[0.14, 0.3].map((y) => <Cb key={y} p={[0, y, 0]} a={[l, 0.045, 0.045]} cor={cor} b={b} />)}</group>; };
/** Chácara (2,6 × 1,7): casa, pomar, lago e cerca. `pom` e `lag` 0–1 acendem. */
export const Chc: React.FC<{ s?: number; pom?: number; lag?: number; ac?: number }> = ({ s = 1, pom = 0, lag = 0, ac = 0.5 }) => <group scale={[s, s, s]}><Cb p={[0, 0.05, 0]} a={[2.7, 0.1, 1.8]} cor="#3A3F4A" b={0.25} /><group position={[-0.55, 0.1, -0.3]}><Casa pos={[0, 0, 0]} escala={0.72} surge={1} acende={ac} duasAguas /></group>{([[0.35, -0.62], [0.78, -0.4], [1.12, -0.68]] as [number, number][]).map(([x, z], i) => <Arv key={i} pos={[x, 0.1, z]} s={0.85} on={pom > (i + 0.5) / 3 ? 1 : 0} />)}<mesh position={[0.66, 0.12, 0.34]} scale={[1, 0.08, 0.62]}><sphereGeometry args={[0.46, 30, 18]} /><Mt cor={lag > 0.5 ? "#6E8FC9" : "#3B4E78"} b={0.3 + 0.6 * lag} /></mesh><Cer pos={[0, 0.1, 0.86]} l={2.6} /><Cer pos={[-1.31, 0.1, 0]} l={1.7} r={Math.PI / 2} /><Cer pos={[1.31, 0.1, 0]} l={1.7} r={Math.PI / 2} /></group>;
/** Papel em pé (1,1 × 1,5) com linhas; `cor` da faixa; `ap` apagado. */
export const Ppl: React.FC<{ cor?: string; ap?: number }> = ({ cor = A.hex, ap = 0 }) => <group><Cb p={[0, 0.78, 0]} a={[1.1, 1.5, 0.08]} cor={ap > 0.5 ? "#59606E" : PAPEL} b={ap > 0.5 ? 0.12 : 0.55} /><Cb p={[0, 1.4, 0.05]} a={[1.1, 0.26, 0.03]} cor={ap > 0.5 ? "#8E9096" : cor} b={ap > 0.5 ? 0.1 : 0.85} />{[1.1, 0.92, 0.74].map((y, i) => <Cb key={y} p={[i > 1 ? -0.16 : 0, y, 0.05]} a={[i > 1 ? 0.5 : 0.82, 0.07, 0.02]} cor="#8E9096" b={0.2} />)}</group>;
/** Visto em V (~0,7 de largura) e xis (~0,7). */
const Vst: React.FC<{ cor?: string }> = ({ cor = A.hex }) => <group><Cb p={[-0.19, -0.125, 0]} a={[0.42, 0.13, 0.1]} r={[0, 0, -0.849]} cor={cor} b={0.95} /><Cb p={[0.135, 0.025, 0]} a={[0.78, 0.13, 0.1]} r={[0, 0, 0.907]} cor={cor} b={0.95} /></group>;
const Xis: React.FC = () => <group><Cb p={[0, 0, 0]} a={[0.86, 0.15, 0.1]} r={[0, 0, 0.785]} cor={AL} b={0.95} /><Cb p={[0, 0, 0]} a={[0.86, 0.15, 0.1]} r={[0, 0, -0.785]} cor={AL} b={0.95} /></group>;
/** Moldura tracejada no chão (l × f): o tamanho mínimo. */
const Mol: React.FC<{ l: number; f: number; cor?: string }> = ({ l, f, cor = A.hex }) => { const nx = Math.round(l / 0.4), nz = Math.round(f / 0.4); return <group>{[-f / 2, f / 2].map((z) => Array.from({ length: nx }, (_, i) => <Cb key={`${z}${i}`} p={[-l / 2 + ((i + 0.5) * l) / nx, 0.05, z]} a={[(l / nx) * 0.62, 0.09, 0.09]} cor={cor} b={0.9} />))}{[-l / 2, l / 2].map((x) => Array.from({ length: nz }, (_, i) => <Cb key={`${x}${i}`} p={[x, 0.05, -f / 2 + ((i + 0.5) * f) / nz]} a={[0.09, 0.09, (f / nz) * 0.62]} cor={cor} b={0.9} />))}</group>; };

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iS = ini(tl, "sonho") - 0.1, iC = c.t_contrato - 0.9, iM = ini(tl, "minimo") - 0.1, iV = ini(tl, "virada") - 0.1, iA = ini(tl, "acao") - 0.05, iT = c.a_matricula - 0.7, iP = c.a_prefeitura - 1.0, iR = c.a_cartorio - 1.0, iN = c.a_anuncie - 0.65, iE = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const esc = pula(c.h_escritura), mol = pula(c.p_minimo), no = pula(c.v_cartorio), faz = pula(c.a_fazenda), ped = pula(c.a_pedaco), apr = pula(c.a_aprovada), sim = pula(c.a_cartorio + 0.4), nem = pula(c.a_nem), dc = pula(c.d_cartorio);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0.1]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iS ? <>
          <group position={[-0.45, 0.08, -0.15]}><Chc s={1.05} ac={0.35 + 0.4 * pula(c.h_chacara)} /></group>
          <group position={[1.35, 0.08, 0.75]} rotation={[0, -0.15, 0]} scale={[0.9, 0.9, 0.9]}><Ppl ap={1} />{esc > 0.03 ? <group position={[0, 0.72, 0.12]} scale={[esc, esc, 1]}><Xis /></group> : null}</group>
        </> : null}
        {t > iS && t < iC ? <group position={[0, 0.08, 0]}><Chc s={1.32} pom={prog(t, c.t_pomar - 0.5, 0.6)} lag={pula(c.t_lago)} ac={0.6} /></group> : null}
        {t > iC && t < iM ? <>
          <group position={[-0.7, 0.08, -0.45]}><Chc s={0.85} pom={1} lag={1} ac={0.5} /></group>
          <Boneco pos={[0.35, 0.08, 0.8]} rot={0.2} escala={1.0} surge={1} gravata={false} acende={0.5} mat="argila" pose="aponta" />
          <group position={[1.25, 0.08 - 0.4 * (1 - pula(c.t_contrato)), 0.35]} scale={[1, Math.max(0.05, pula(c.t_contrato)), 1]}><Ppl cor="#8E9096" />{t > c.t_depois - 0.5 ? <Cb p={[0, 0.38, 0.06]} a={[0.86, 0.2, 0.03]} cor={AL} b={0.85} /> : null}</group>
        </> : null}
        {t > iM && t < iV ? <>
          <Cb p={[0, 0.1, 0.1]} a={[3.7, 0.05, 2.5]} cor="#3A3F4A" b={0.2} />
          {mol > 0.03 ? <group position={[0, 0.12, 0.1]} scale={[0.3 + 0.7 * mol, 1, 0.3 + 0.7 * mol]}><Mol l={3.5} f={2.3} /></group> : null}
          <group position={[-0.95, 0.12, 0.55]}><Chc s={0.36} pom={1} lag={1} ac={0.8} /></group>
          {t > c.p_vinte - 0.4 ? [0, 1, 2, 3].map((i) => { const q = prog(t, c.p_vinte - 0.4 + i * 0.12, 0.25, ease.out); return q < 0.04 ? null : <Arv key={i} pos={[-0.1 + (i % 2) * 0.75, 0.12, -0.55 + Math.floor(i / 2) * 0.8]} s={1.1 * q} />; }) : null}
        </> : null}
        {t > iV && t < iA ? <>
          <Instituicao pos={[-0.35, 0.08, -0.5]} escala={1.05} surge={1} acende={0.3} />
          <group position={[1.35, 0.08, 0.5]}><Chc s={0.4} pom={1} lag={1} ac={0.6} /></group>
          {no > 0.03 ? <group position={[-0.35, 0.95, 0.75]} scale={[1.5 * no, 1.5 * no, 1]}><Xis /></group> : null}
        </> : null}
        {t > iA && t < iT ? <>
          <group position={[0.35, 0.08, -0.2]}><Chc s={1.05} pom={1} lag={1} ac={0.6} /></group>
          <mesh position={[-1.15, 1.75 - 0.25 * prog(t, iA, 2.2), -0.9]}><sphereGeometry args={[0.34, 28, 20]} /><Mt cor={PAPEL} b={1.1} /></mesh>
          <Boneco pos={[-1.5, 0.08, 0.75]} rot={0.4} escala={0.95} surge={1} acende={0.6} mat="aceso" pose="aponta" />
        </> : null}
        {t > iT && t < iP ? <>
          <group position={[-0.15, 0.08, -0.1]}><Cb p={[0, 1.05, 0]} a={[2.5, 2.0, 0.1]} cor={PAPEL} b={0.5} /><Cb p={[0, 1.92, 0.06]} a={[2.5, 0.26, 0.03]} cor={A.hex} b={0.9} /><Cb p={[0, 0.94, 0.07]} a={[2.1, 1.4, 0.04]} cor={faz > 0.5 ? AL : "#8E9096"} b={faz > 0.5 ? 0.7 : 0.2} />{[-0.55, 0.35].map((x) => <Cb key={x} p={[x, 0.94, 0.1]} a={[0.03, 1.4, 0.02]} cor="#262C38" b={0.1} />)}<Cb p={[0, 1.02, 0.1]} a={[2.1, 0.03, 0.02]} cor="#262C38" b={0.1} />{ped > 0.03 ? <group position={[0.72, 0.52, 0.14]}><Cb p={[0, 0, 0]} a={[0.44, 0.34, 0.06]} cor="#262C38" b={0.1} />{[-0.2, 0.2].map((x) => <Cb key={x} p={[x, 0, 0.03]} a={[0.05, 0.38, 0.05]} cor={PAPEL} b={0.9} />)}{[-0.17, 0.17].map((y) => <Cb key={y} p={[0, y, 0.03]} a={[0.44, 0.05, 0.05]} cor={PAPEL} b={0.9} />)}</group> : null}</group>
          <Boneco pos={[1.6, 0.08, 0.85]} rot={-0.6} escala={0.9} surge={1} acende={0.6} mat="aceso" pose="aponta" />
        </> : null}
        {t > iP && t < iR ? <>
          <Instituicao pos={[0, 0.08, -0.85]} escala={0.85} surge={1} acende={0.3 + 0.6 * pula(c.a_prefeitura)} />
          <Cb p={[-1.02, 0.12, 0.65]} a={[1.7, 0.08, 1.3]} cor={A.hex} b={0.35} /><Cb p={[1.02, 0.12, 0.65]} a={[1.7, 0.08, 1.3]} cor="#8E9096" b={0.3} />
          <Predio pos={[-1.35, 0.16, 0.6]} andares={3} escala={0.42} surge={1} acende={0.6} /><group position={[-0.72, 0.16, 0.75]}><Casa pos={[0, 0, 0]} escala={0.45} surge={1} acende={0.6} duasAguas /></group>
          <Arv pos={[0.7, 0.16, 0.5]} s={0.9} /><Arv pos={[1.4, 0.16, 0.45]} s={0.9} /><Cer pos={[1.05, 0.16, 1.05]} l={1.3} />
          {apr > 0.03 ? <group position={[0, 1.15, 0.95]} scale={[1.25 * apr, 1.25 * apr, 1]}><Vst /></group> : null}
        </> : null}
        {t > iR && t < iN ? <>
          <Instituicao pos={[-0.6, 0.08, -0.5]} escala={0.95} surge={1} acende={0.3 + 0.7 * pula(c.a_cartorio)} />
          <group position={[1.2, 0.08, 0.4]}><Ppl />{sim > 0.03 ? <group position={[0, 0.42, 0.12]} scale={[0.8 * sim, 0.8 * sim, 1]}><Vst cor="#262C38" /></group> : null}</group>
        </> : null}
        {t > iN && t < iE ? <>
          {[-0.98, 0.98].map((x, i) => { const on = i ? nem : pula(c.a_anuncie); return <group key={x} position={[x, 0.08, 0.05]}><Cb p={[0, 1.0, 0]} a={[1.6, 1.8, 0.1]} cor={i ? "#59606E" : PAPEL} b={i ? 0.15 : 0.5} /><Cb p={[0, 0.02, 0.1]} a={[1.7, 0.14, 0.4]} cor={i ? "#8E9096" : A.hex} b={i ? 0.2 : 0.9} /><group position={[0, 0.72, 0.06]} scale={[1, 1, 0.3]}><Casa pos={[0, 0, 0]} escala={0.62} surge={1} acende={i ? 0.1 : 0.8} duasAguas mat={i ? "grafite" : "argila"} /></group><Cb p={[0, 0.42, 0.07]} a={[1.1, 0.1, 0.02]} cor="#8E9096" b={0.2} />{on > 0.03 ? <group position={[0.5, 1.6, 0.3]} scale={[0.85 * on, 0.85 * on, 1]}>{i ? <Xis /> : <Vst />}</group> : null}</group>; })}
        </> : null}
        {t > iE ? <>
          <group position={[-0.95, 0.08, 0.1]}><Cb p={[0, 0.05, 0]} a={[1.75, 0.1, 1.9]} cor="#3A3F4A" b={0.25} /><Cer pos={[0, 0.1, 0]} l={1.75} cor={dc > 0.5 ? "#8E9096" : PAPEL} b={dc > 0.5 ? 0.25 : 0.8} /><Arv pos={[-0.45, 0.1, -0.55]} s={1.1} /><Arv pos={[0.4, 0.1, -0.5]} s={0.95} /><Arv pos={[0.1, 0.1, 0.55]} s={0.8} /></group>
          <group position={[1.05, 0.08, 0]} scale={[1.15, 1.15, 1.15]}><Ppl ap={dc > 0.5 ? 0 : 1} />{dc > 0.03 ? <group position={[0, 0.42, 0.12]} scale={[0.85 * dc, 0.85 * dc, 1]}><Vst cor="#262C38" /></group> : null}</group>
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iR && t < iE ? 0.6 : 0} />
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
    { id: "a1", pos: T, texto: "A CHÁCARA DOS SONHOS", tom: "neutra", p: ate(0.2, c.h_escritura - 0.6) },
    { id: "a2", pos: T, texto: "SEM ESCRITURA", tom: "alerta", p: ate(c.h_escritura - 0.2, c.t_pomar - 0.8) },
    { id: "b1", pos: T, texto: "POMAR", tom: "neutra", p: ate(c.t_pomar - 0.3, c.t_lago - 0.35) },
    { id: "b2", pos: T, texto: "E UM LAGO NO FUNDO", tom: "neutra", p: ate(c.t_lago, c.t_contrato - 1.0) },
    { id: "b3", pos: T, texto: "SÓ UM CONTRATO", tom: "neutra", p: ate(c.t_contrato - 0.2, c.t_depois - 0.8) },
    { id: "b4", pos: T, texto: "A ESCRITURA SAI DEPOIS", tom: "alerta", p: ate(c.t_depois - 0.4, c.p_rural - 1.4) },
    { id: "p1", pos: T, texto: "CADA CIDADE TEM O SEU", tom: "neutra", p: ate(c.p_rural - 0.2, c.p_vinte - 0.6) },
    { id: "p2", pos: T, texto: "EM MUITAS: 20 MIL m²", tom: "acento", p: ate(c.p_vinte - 0.2, c.v_cartorio - 1.6) },
    { id: "v1", pos: T, texto: "MENOR QUE O MÍNIMO", tom: "alerta", p: ate(c.v_cartorio - 0.9, c.a_sol - 2.6) },
    { id: "d0", pos: T, texto: "ANTES DO PÔR DO SOL", tom: "neutra", p: ate(c.a_sol - 1.0, c.a_matricula - 0.7) },
    { id: "d1", pos: T, texto: "SÓ DA CHÁCARA?", tom: "neutra", p: ate(c.a_matricula, c.a_fazenda - 0.5) },
    { id: "d2", pos: T, texto: "OU DA FAZENDA INTEIRA", tom: "alerta", p: ate(c.a_fazenda - 0.1, c.a_pedaco - 0.5) },
    { id: "d3", pos: T, texto: "O PEDAÇO NÃO EXISTE", tom: "alerta", p: ate(c.a_pedaco - 0.1, c.a_prefeitura - 1.2) },
    { id: "d4", pos: T, texto: "URBANA OU RURAL?", tom: "neutra", p: ate(c.a_prefeitura - 0.2, c.a_aprovada - 0.7) },
    { id: "d5", pos: T, texto: "DIVISÃO APROVADA?", tom: "acento", p: ate(c.a_aprovada - 0.3, c.a_cartorio - 1.1) },
    { id: "d6", pos: T, texto: "PERGUNTE NO CARTÓRIO", tom: "acento", p: ate(c.a_cartorio - 0.3, c.a_anuncie - 0.7) },
    { id: "d7", pos: T, texto: "DÁ? ANUNCIE", tom: "acento", p: ate(c.a_anuncie - 0.2, c.a_nem - 0.5) },
    { id: "d8", pos: T, texto: "NÃO DÁ? NEM PONHA NO AR", tom: "alerta", p: ate(c.a_nem - 0.15, c.d_cerca - 0.7) },
    { id: "e1", pos: T, texto: "A CERCA DIVIDE O PASTO", tom: "neutra", p: ate(c.d_cerca - 0.2, c.d_cartorio - 1.0) },
    { id: "e2", pos: T, texto: "O CARTÓRIO, A PROPRIEDADE", tom: "acento", p: ate(c.d_cartorio - 0.6, c.cta_quer - 0.2) },
  ];
};
