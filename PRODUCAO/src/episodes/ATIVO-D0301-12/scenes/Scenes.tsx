import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import type { AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, Fluxo, Instituicao, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0301-12 — "E se ele quisesse dar a casa?" (grade 01/03/2027 · 12h · E SE…? · Maquete 3D).
 * Casa com laço → chave e abraço → o cartório continua ligado ao pai → papel, imposto e família → escritura → oito em cem → irmãos → três perguntas → valor e cartório → presente com papel.
 * Hipótese; oito por cento é o teto nacional do imposto. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>E se fosse <G>presente</G>?</> },
  { de: ini(tl, "chave") + 0.1, atm: "dados", chip: "PARECE SIMPLES", titulo: <>Uma chave <G>e pronto</G></> },
  { de: ini(tl, "dono") + 0.1, atm: "tensao", chip: "NO CARTÓRIO", titulo: <>O dono <G>é o mesmo</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "DAR UMA CASA", titulo: <>São <G>três coisas</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "1 · O PAPEL", titulo: <>Escritura <G>de doação</G></> },
  { de: c.a_oito - 2.2, atm: "dados", chip: "2 · O IMPOSTO", titulo: <>É do <G>estado</G></> },
  { de: c.a_heranca - 4.0, atm: "dilema", chip: "3 · A FAMÍLIA", titulo: <>E os <G>irmãos</G>?</> },
  { de: c.a_quantos - 0.9, atm: "explicacao", chip: "ANTES DE RESPONDER", titulo: <>Três <G>perguntas</G></> },
  { de: c.a_ajuda - 1.2, atm: "solucao", chip: "O SEU PAPEL", titulo: <>Ajude <G>com o valor</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "AGORA SIM", titulo: <>Casa <G>de presente</G></> },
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
  { t: c.h_vender, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_filha, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_chave, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_abraco, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_muda, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_cartorio, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_papel, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_imposto, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_familia, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_escritura, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_oito, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_heranca, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_quantos, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_morando, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_vale, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_ajuda, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cartorio, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_presente, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_papel, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Laço de fita sobre a casa (mesma escala da Casa): `p` 0–1. */
export const Lco: React.FC<{ p: number }> = ({ p }) => p < 0.03 ? null : <group><Cb p={[-0.36, 0.5 * p, 0.52]} a={[0.13, 1.0 * p, 0.03]} cor={A.hex} b={0.8} /><Cb p={[0.36, 0.5 * p, 0.52]} a={[0.13, 1.0 * p, 0.03]} cor={A.hex} b={0.8} /><group position={[0, 1.92, 0.1]} scale={[p, p, p]}>{[-1, 1].map((k) => <group key={k}><mesh position={[k * 0.24, 0.07, 0]} rotation={[0, 0, k * (Math.PI / 2 + 0.25)]} scale={[1, 1, 0.55]}><coneGeometry args={[0.2, 0.44, 28]} /><Mt cor={A.hex} b={0.7} /></mesh><mesh position={[k * 0.15, -0.2, 0.05]} rotation={[0, 0, k * 0.45]}><boxGeometry args={[0.1, 0.34, 0.04]} /><Mt cor={A.hex} b={0.6} /></mesh></group>)}<mesh><sphereGeometry args={[0.12, 20, 16]} /><Mt cor={A.hex} b={0.9} /></mesh></group></group>;
/** Chave de argila (~0,9 de altura): `on` acesa. */
export const Chv: React.FC<{ on: number }> = ({ on }) => { const cor = on > 0.5 ? A.hex : "#C9CDD4", b = on > 0.5 ? 0.85 : 0.35; return <group><mesh position={[0, 0.7, 0]}><torusGeometry args={[0.17, 0.055, 14, 36]} /><Mt cor={cor} b={b} /></mesh><Cb p={[0, 0.27, 0]} a={[0.09, 0.54, 0.09]} cor={cor} b={b} /><Cb p={[0.12, 0.08, 0]} a={[0.2, 0.08, 0.08]} cor={cor} b={b} /><Cb p={[0.1, 0.24, 0]} a={[0.15, 0.08, 0.08]} cor={cor} b={b} /></group>; };
/** Documento em pé com linhas e selo: `on` selo aceso. */
export const Dcm: React.FC<{ on: number }> = ({ on }) => <group rotation={[-0.12, 0, 0]}><Cb p={[0, 0.62, 0]} a={[0.92, 1.2, 0.05]} cor={PAPEL} b={0.55} />{[0, 1, 2].map((i) => <Cb key={i} p={[-0.06 - (i === 2 ? 0.1 : 0), 1.0 - i * 0.19, 0.035]} a={[i === 2 ? 0.42 : 0.62, 0.06, 0.02]} cor="#59606E" b={0.2} />)}<mesh position={[0.2, 0.3, 0.05]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.15, 0.15, 0.05, 28]} /><Mt cor={on > 0.5 ? A.hex : "#8E9096"} b={on > 0.5 ? 0.9 : 0.25} /></mesh></group>;
/** Quadro de cem cubos, com `n` acesos. */
export const Cem: React.FC<{ n: number }> = ({ n }) => <group>{Array.from({ length: 100 }, (_, i) => { const a = i % 10, b = Math.floor(i / 10), on = i < n; return <Cb key={i} p={[-0.81 + a * 0.18, 0.12 + b * 0.18, on ? 0.05 : 0]} a={[0.145, 0.145, on ? 0.24 : 0.14]} cor={on ? A.hex : "#8E9096"} b={on ? 0.9 : 0.22} />; })}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iD0 = ini(tl, "dono") - 0.1, iV = ini(tl, "virada") - 0.1, iC = ini(tl, "acao"), iO = c.a_oito - 2.3, iH = c.a_heranca - 4.1, iQ = c.a_quantos - 1.0, iV2 = c.a_vale - 0.8, iF = c.a_cartorio - 0.6, iD = ini(tl, "desfecho");
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const passa = prog(t, c.t_chave - 0.2, 0.7, ease.inOut), abr = prog(t, c.t_abraco - 0.4, 0.45, ease.inOut);
  const per = t > iQ && t < iF, fim = t > iF;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0.1]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iD0 ? <>
          <group position={[-0.95, 0.08, -0.45]} scale={[1.12, 1.12, 1.12]}><Casa pos={[0, 0, 0]} surge={1} acende={0.35} mat="argila" /><Lco p={prog(t, c.h_filha - 1.3, 0.45, ease.out)} /></group>
          <Boneco pos={[0.3 + 0.18 * abr, 0.08, 0.5]} rot={0.7} escala={0.86} surge={1} acende={0.5} mat="argila" pose={t < c.h_filha || abr > 0.5 ? "bracos" : "aponta"} />
          <Boneco pos={[1.35 - 0.42 * abr, 0.08, 0.5]} rot={-0.7} escala={0.7 * Math.max(0.02, pula(c.h_filha))} surge={t > c.h_filha - 0.4 ? 1 : 0} gravata={false} acende={0.5} mat={abr > 0.5 ? "aceso" : "argila"} pose={abr > 0.5 ? "bracos" : "pe"} />
          {t > c.t_chave - 1.1 ? <group position={[0.3 + 1.05 * passa - 0.32 * abr, 0.95 + 0.45 * Math.sin(Math.PI * passa) + 0.45 * abr, 0.95]} scale={[0.7, 0.7, 0.7]}><Chv on={1} /></group> : null}
        </> : null}
        {t > iD0 && t < iV ? <>
          <group position={[-1.15, 0.08, -0.5]}><Instituicao pos={[0, 0, 0]} escala={0.68} surge={prog(t, iD0, 0.4, ease.out)} acende={0.25 + 0.5 * prog(t, c.p_cartorio - 0.3, 0.3)} /></group>
          <Boneco pos={[0.35, 0.08, 0.55]} rot={-0.3} escala={0.86} surge={1} acende={0.6} mat="aceso" pose="pe" />
          <Boneco pos={[1.4, 0.08, 0.55]} rot={-0.4} escala={0.7} surge={1} gravata={false} acende={0.3} mat="grafite" pose="aponta" />
          <group position={[1.12, 0.62, 1.0]} scale={[0.6, 0.6, 0.6]}><Chv on={0} /></group>
          <Fluxo de={[-1.1, 1.1, 0.1]} para={[0.35, 1.6, 0.55]} altura={0.55} p={prog(t, c.p_muda - 0.2, 0.9, ease.inOut)} n={16} mat="aceso" />
        </> : null}
        {t > iV && t < iC ? <>
          {[-1.3, 0, 1.3].map((x, i) => <Cb key={i} p={[x, 0.17, 0.2]} a={[1.05, 0.2, 1.05]} cor="#8E9096" b={0.2} />)}
          {pula(c.v_papel) > 0.03 ? <group position={[-1.3, 0.27, 0.1]} scale={[0.88, 0.88 * pula(c.v_papel), 0.88]}><Dcm on={1} /></group> : null}
          {pula(c.v_imposto) > 0.03 ? <group position={[0, 0.27, 0.2]} scale={[1, pula(c.v_imposto), 1]}>{[0, 1, 2, 3, 4, 5].map((i) => <mesh key={i} position={[(i % 2) * 0.03, 0.06 + i * 0.13, 0]}><cylinderGeometry args={[0.3, 0.3, 0.1, 36]} /><Mt cor={i === 5 ? A.hex : PAPEL} b={i === 5 ? 0.8 : 0.4} /></mesh>)}</group> : null}
          {pula(c.v_familia) > 0.03 ? [[-0.26, 0.6], [0.05, 0.48], [0.32, 0.4]].map(([x, e], i) => <Boneco key={i} pos={[1.3 + x!, 0.27, 0.2 + i * 0.1]} rot={0} escala={e! * pula(c.v_familia)} surge={1} gravata={i === 0} acende={0.5} mat={i ? "aceso" : "argila"} pose="pe" />) : null}
        </> : null}
        {t > iC && t < iO ? <>
          <group position={[-0.95, 0.08, 0.1]} scale={[1.25, 1.25 * prog(t, iC, 0.4, ease.out), 1.25]}><Dcm on={prog(t, c.a_escritura + 0.9, 0.3)} /></group>
          <group position={[1.08, 0.08, -0.35]}><Instituicao pos={[0, 0, 0]} escala={0.7} surge={prog(t, iC + 0.1, 0.4, ease.out)} acende={0.7} /></group>
          <Boneco pos={[-0.02, 0.08, 0.9]} rot={-0.4} escala={0.74} surge={1} acende={0.5} mat="argila" pose="aponta" />
        </> : null}
        {t > iO && t < iH ? <>
          <group position={[0.35, 0.08, 0]}><Cem n={Math.round(8 * prog(t, c.a_oito - 0.5, 0.8))} /></group>
          <Boneco pos={[-1.25, 0.08, 0.5]} rot={0.5} escala={0.86} surge={1} acende={0.5} mat="argila" pose="aponta" />
        </> : null}
        {t > iH && t < iQ ? <>
          <group position={[-0.95, 0.08, -0.45]} scale={[1.05, 1.05, 1.05]}><Casa pos={[0, 0, 0]} surge={1} acende={0.5} mat="argila" /><Lco p={1} /></group>
          {[0, 1, 2].map((i) => { const k = i === 0 ? 1 : prog(t, iH + 0.7 + i * 0.35, 0.35, ease.out), her = prog(t, c.a_heranca - 0.4, 0.3) > 0.5; return k < 0.03 ? null : <Boneco key={i} pos={[0.2 + i * 0.68, 0.08, 0.55]} rot={-0.2} escala={(0.78 - i * 0.05) * k} surge={1} gravata={false} acende={0.5} mat={i === 0 || her ? "aceso" : "grafite"} pose={her ? "bracos" : "pe"} />; })}
          {t > c.a_heranca - 0.5 ? <>{[0, 1, 2].map((i) => <Fluxo key={i} de={[-0.6, 1.6, -0.2]} para={[0.2 + i * 0.68, 1.5, 0.55]} altura={0.35 + i * 0.12} p={prog(t, c.a_heranca - 0.4, 0.6, ease.inOut)} n={12} mat="aceso" />)}</> : null}
        </> : null}
        {per || fim ? <>
          {t < iD ? <><Boneco pos={[0.15, 0.08, 0.8]} rot={0.5} escala={0.84} surge={1} acende={0.5} mat="argila" pose={t > c.a_ajuda - 0.3 ? "bracos" : "aponta"} /></> : null}
          <group position={[-0.95, 0.08, -0.45]} scale={[1.12, 1.12, 1.12]}><Casa pos={[0, 0, 0]} surge={1} acende={t > iD ? 1 : t > c.a_morando - 0.4 && t < iV2 ? 0.9 : 0.35} mat={t > iD || (t > c.a_morando - 0.4 && t < iV2) ? "aceso" : "argila"} /><Lco p={t > iD ? prog(t, c.d_presente - 0.4, 0.35, ease.out) : 0} /></group>
          {t < c.a_morando - 0.6 ? [0, 1, 2].map((i) => { const k = prog(t, iQ + 0.2 + i * 0.25, 0.3, ease.out); return k < 0.03 ? null : <Boneco key={i} pos={[0.85 + i * 0.44, 0.08, 0.35]} rot={-0.4} escala={0.5 * k} surge={1} gravata={false} acende={0.5} mat="aceso" pose="pe" />; }) : t < iV2 ? <Boneco pos={[1.15, 0.08, 0.6]} rot={-0.6} escala={0.84} surge={1} gravata={false} acende={0.5} mat="argila" pose="pe" /> : t < iF ? <group position={[1.15, 0.5, 0.4]} scale={[prog(t, iV2, 0.35, ease.out) + 0.001, prog(t, iV2, 0.35, ease.out) + 0.001, 1]}><Cb p={[0, 0.45, 0]} a={[1.15, 0.7, 0.1]} cor={t > c.a_ajuda - 0.3 ? A.hex : PAPEL} b={0.7} /><Cb p={[0, 0.0, 0]} a={[0.09, 0.9, 0.09]} cor="#8E9096" b={0.2} />{[-0.26, 0, 0.26].map((x, i) => <mesh key={i} position={[x, 0.45, 0.08]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.1, 0.1, 0.05, 24]} /><Mt cor="#59606E" b={0.2} /></mesh>)}</group> : null}
          {t > iF && t < iD ? <group position={[1.1, 0.08, -0.4]}><Instituicao pos={[0, 0, 0]} escala={0.62} surge={prog(t, iF, 0.35, ease.out)} acende={0.8} /></group> : null}
          {t > iD ? <><Boneco pos={[0.18, 0.08, 0.6]} rot={0.3} escala={0.84} surge={1} acende={0.6} mat="argila" pose="aponta" /><Boneco pos={[0.72, 0.08, 0.75]} rot={-0.2} escala={0.7} surge={1} gravata={false} acende={0.6} mat="aceso" pose="bracos" />{t > c.d_papel - 0.6 ? <group position={[1.4, 0.08, 0.1]} scale={[0.95, 0.95 * prog(t, c.d_papel - 0.55, 0.35, ease.out), 0.95]}><Dcm on={1} /></group> : null}</> : null}
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > c.a_ajuda - 0.3 ? 0.6 : 0} />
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
  const T: V3 = [0.0, 2.78, -0.4];
  return [
    { id: "a1", pos: T, texto: "VENDER?", tom: "neutra", p: ate(c.h_vender - 0.8, c.h_filha - 1.6) },
    { id: "a2", pos: T, texto: "DAR PARA A FILHA", tom: "acento", p: ate(c.h_filha - 1.0, c.t_chave - 1.3) },
    { id: "b1", pos: T, texto: "ENTREGA A CHAVE", tom: "neutra", p: ate(c.t_chave - 0.8, c.p_muda - 1.6) },
    { id: "c1", pos: T, texto: "A CHAVE NÃO MUDA O DONO", tom: "alerta", p: ate(c.p_muda - 0.8, c.v_papel - 2.2) },
    { id: "v1", pos: T, texto: "PAPEL, IMPOSTO E FAMÍLIA", tom: "acento", p: ate(c.v_papel - 0.5, c.a_escritura - 1.2) },
    { id: "d1", pos: T, texto: "ESCRITURA E REGISTRO", tom: "acento", p: ate(c.a_escritura - 0.4, c.a_oito - 2.6) },
    { id: "d2", pos: T, texto: "ATÉ 8% DO VALOR", tom: "alerta", p: ate(c.a_oito - 0.6, c.a_heranca - 4.4) },
    { id: "d3", pos: T, texto: "TEM OUTROS FILHOS?", tom: "neutra", p: ate(c.a_heranca - 3.6, c.a_heranca - 1.4) },
    { id: "d4", pos: T, texto: "CONTA COMO HERANÇA", tom: "alerta", p: ate(c.a_heranca - 0.9, c.a_quantos - 1.3) },
    { id: "d5", pos: T, texto: "QUANTOS FILHOS?", tom: "acento", p: ate(c.a_quantos - 0.6, c.a_morando - 0.9) },
    { id: "d6", pos: T, texto: "CONTINUA MORANDO LÁ?", tom: "acento", p: ate(c.a_morando - 0.4, c.a_vale - 1.0) },
    { id: "d7", pos: T, texto: "QUANTO VALE HOJE?", tom: "acento", p: ate(c.a_vale - 0.5, c.a_ajuda - 0.5) },
    { id: "d8", pos: T, texto: "O RESTO: CARTÓRIO", tom: "neutra", p: ate(c.a_cartorio - 0.9, c.d_presente - 0.7) },
    { id: "e1", pos: T, texto: "PRESENTE COM PAPEL", tom: "acento", p: ate(c.d_presente - 0.1, c.cta_quer - 0.2) },
  ];
};
