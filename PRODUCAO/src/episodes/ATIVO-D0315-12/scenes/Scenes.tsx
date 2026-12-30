import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, Instituicao, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0315-12 — "E se quem vende for uma empresa?" (grade 15/03/2027 · 12h · E SE…? · Maquete 3D).
 * Sócio na porta e prédio ao fundo → matrícula no nome da empresa → caneta sem mão → dois sócios ou só o administrador → contrato social com duas linhas → certidões da empresa → sinal na conta da empresa, desvio barrado → advogado → captação antes do anúncio → porta e papel.
 * Hipótese ilustrativa. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>E se for <G>empresa?</G></> },
  { de: ini(tl, "socio") + 0.1, atm: "explicacao", chip: "NA PORTA", titulo: <>De quem é a <G>casa?</G></> },
  { de: ini(tl, "caneta") + 0.1, atm: "neutra", chip: "QUEM VENDE", titulo: <>Quem <G>assina?</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "CUIDADO", titulo: <>Pode não ser <G>ele</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "ONDE ESTÁ", titulo: <>Contrato <G>social</G></> },
  { de: c.a_certidoes - 0.75, atm: "neutra", chip: "PEÇA TAMBÉM", titulo: <>Certidões da <G>empresa</G></> },
  { de: c.a_sinal - 1.35, atm: "solucao", chip: "O SINAL", titulo: <>Conta da <G>empresa</G></> },
  { de: c.a_captacao - 1.1, atm: "explicacao", chip: "QUANDO", titulo: <>Na <G>captação</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>Quem <G>pode vender?</G></> },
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
  { t: c.h_pessoa, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_empresa, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_porta, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_minha, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_matricula, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_vende, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_caneta, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_dois, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_administrado, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_social, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_versao, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sozinho, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_certidoes, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sinal, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_advogado, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_captacao, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_porta, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_papel, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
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
/** Folha em pé (0,85 × 1,15): `k` cor do cabeçalho; `nm` 0–1 acende a linha do nome; `se` selo. */
export const Flh: React.FC<{ k?: string; nm?: number; nc?: string; se?: boolean }> = ({ k = "#8E9096", nm = 0, nc = A.hex, se }) => <group><Cb p={[0, 0.6, 0]} a={[0.85, 1.15, 0.06]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.06, 0.04]} a={[0.85, 0.22, 0.03]} cor={k} b={k === "#8E9096" ? 0.2 : 0.9} /><Cb p={[0, 0.8, 0.04]} a={[0.66, 0.05 + 0.09 * nm, 0.02 + 0.02 * nm]} cor={nm > 0.4 ? nc : "#8E9096"} b={0.2 + 0.7 * nm} />{[0.62, 0.48, 0.34].map((y) => <Cb key={y} p={[0, y, 0.04]} a={[0.62, 0.05, 0.02]} cor="#8E9096" b={0.2} />)}{se ? <mesh position={[0.24, 0.17, 0.06]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.12, 0.12, 0.05, 24]} /><Mt cor={A.hex} b={1} /></mesh> : null}</group>;
/** Contrato social (1,3 × 1,7 em pé): `a` e `b` 0–1 acendem as duas linhas que importam. */
const Cts: React.FC<{ a: number; b: number }> = ({ a, b }) => <group><Cb p={[0, 0.9, 0]} a={[1.3, 1.7, 0.07]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.6, 0.045]} a={[1.3, 0.28, 0.03]} cor="#8E9096" b={0.2} />{[1.3, 1.14, 0.7, 0.54, 0.22].map((y) => <Cb key={y} p={[0, y, 0.045]} a={[1.0, 0.055, 0.02]} cor="#C9CDD4" b={0.2} />)}{([[0.94, a], [0.38, b]] as [number, number][]).map(([y, v]) => <Cb key={y} p={[0, y, 0.05 + 0.03 * v]} a={[1.0 + 0.14 * v, 0.07 + 0.13 * v, 0.04]} cor={v > 0.4 ? A.hex : "#8E9096"} b={0.2 + 0.8 * v} />)}</group>;
/** Caneta em pé, ponta para baixo (~1,5 de altura). */
const Cnn: React.FC<{ cor?: string }> = ({ cor = "#C9CDD4" }) => <group><mesh position={[0, 0.12, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.11, 0.26, 22]} /><Mt cor={PAPEL} b={0.7} /></mesh><mesh position={[0, 0.8, 0]}><cylinderGeometry args={[0.12, 0.12, 1.12, 24]} /><Mt cor={cor} b={0.4} /></mesh><mesh position={[0, 1.42, 0]}><cylinderGeometry args={[0.09, 0.12, 0.14, 24]} /><Mt cor={A.hex} b={0.9} /></mesh><Cb p={[0.15, 1.12, 0]} a={[0.05, 0.5, 0.07]} cor={A.hex} b={0.8} /></group>;
/** Moeda em pé (raio 0,24). */
const Moe: React.FC<{ cor?: string }> = ({ cor = A.hex }) => <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.24, 0.24, 0.08, 30]} /><Mt cor={cor} b={0.9} /></mesh>;
/** Placa de anúncio em haste: `ok` acende. */
const Anu: React.FC<{ ok: number }> = ({ ok }) => <group><Cb p={[0, 0.55, 0]} a={[0.09, 1.1, 0.09]} cor="#C9CDD4" b={0.4} /><Cb p={[0, 1.3, 0]} a={[1.05, 0.66, 0.08]} cor={ok > 0.5 ? A.hex : "#59606E"} b={0.1 + 0.8 * ok} />{[1.42, 1.2].map((y) => <Cb key={y} p={[0, y, 0.06]} a={[0.7, 0.08, 0.03]} cor={ok > 0.5 ? DS.cor.acento.ink : "#8E9096"} b={0.2} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iS = ini(tl, "socio") - 0.05, iP = ini(tl, "caneta") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iC = c.a_certidoes - 0.8, iM = c.a_sinal - 1.4, iK = c.a_captacao - 1.15, iF = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const vai = prog(t, c.a_sinal + 0.3, 1.3, ease.inOut), des = prog(t, c.a_advogado - 2.3, 0.7, ease.out);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iS ? <>
          <Casa pos={[-0.85, 0.08, -0.35]} escala={1.15} surge={1} acende={0.6} mat="argila" duasAguas />
          <Boneco pos={[-0.15, 0.08, 0.75]} rot={0.2} escala={1.05} surge={1} gravata={false} acende={0.6 - 0.3 * pula(c.h_empresa)} mat="argila" pose="bracos" />
          <Predio pos={[1.3, 0.08, -0.55]} andares={3} escala={1.05} surge={0.35 + 0.65 * prog(t, c.h_pessoa - 0.5, 1.1, ease.out)} acende={0.1 + 0.9 * pula(c.h_empresa)} />
        </> : null}
        {t > iS && t < iP ? <>
          <Casa pos={[-0.95, 0.08, -0.5]} escala={1.2} surge={1} acende={0.4 + 0.4 * pula(c.t_porta)} mat="argila" duasAguas />
          <Boneco pos={[-0.55, 0.08, 0.7]} rot={0.3} escala={1.05} surge={1} gravata={false} acende={0.6} mat="argila" pose={t > c.t_minha - 0.5 && t < c.t_matricula - 0.6 ? "aponta" : "bracos"} />
          <group position={[1.15, 0.08, 0.2]} scale={0.95 + 0.4 * pula(c.t_matricula)}><Flh k="#C9CDD4" nm={pula(c.t_matricula)} nc={AL} /></group>
        </> : null}
        {t > iP && t < iV ? <>
          <Predio pos={[-1.05, 0.08, -0.5]} andares={3} escala={1.15} surge={1} acende={0.3 + 0.7 * pula(c.p_vende)} />
          <group position={[0.75, 0.22, 0.45]} rotation={[0.35, 0, 0]}><Cb p={[0, 0, 0]} a={[1.5, 0.07, 1.15]} cor={PAPEL} b={0.5} />{[-0.35, -0.15, 0.05].map((z) => <Cb key={z} p={[0, 0.045, z]} a={[1.1, 0.02, 0.06]} cor="#8E9096" b={0.2} />)}<Cb p={[0, 0.045, 0.36]} a={[1.1, 0.02, 0.05]} cor={AL} b={0.9} /></group>
          <group position={[0.75, 0.62 + 0.08 * Math.sin(t * 2.2), 0.35]} rotation={[0, 0, -0.35]} scale={0.95}><Cnn cor={pula(c.p_caneta) > 0.5 ? AL : "#C9CDD4"} /></group>
        </> : null}
        {t > iV && t < iA ? <>
          <group position={[0, 0.08, -0.35]} scale={1.45}><Flh k="#8E9096" /></group>
          <Boneco pos={[-1.3, 0.08, 0.35]} rot={0.6} escala={1.15} surge={1} gravata={false} acende={t < c.v_administrado - 0.5 ? 0.3 + 0.6 * pula(c.v_dois) : 0.15} mat={t < c.v_administrado - 0.5 ? (pula(c.v_dois) > 0.5 ? "aceso" : "argila") : "grafite"} pose="aponta" />
          <Boneco pos={[1.3, 0.08, 0.35]} rot={-0.6} escala={1.15} surge={1} acende={0.3 + 0.6 * pula(c.v_dois)} mat={pula(c.v_dois) > 0.5 ? "aceso" : "argila"} pose="aponta" />
        </> : null}
        {t > iA && t < iC ? <>
          <Instituicao pos={[-0.95, 0.08, -0.55]} escala={0.8} surge={1} acende={0.15 + 0.75 * pula(c.a_versao + 0.8)} />
          <Boneco pos={[-0.55, 0.08, 0.75]} rot={0.5} escala={1.0} surge={1} acende={0.6} mat="aceso" pose="aponta" />
          <group position={[1.0, 0.08, 0.1]} scale={1.12}><Cts a={pula(c.a_sozinho - 1.9)} b={pula(c.a_sozinho)} /></group>
        </> : null}
        {t > iC && t < iM ? <>
          <Predio pos={[-1.15, 0.08, -0.5]} andares={3} escala={1.1} surge={1} acende={0.9} />
          {[0, 1, 2].map((i) => { const v = pula(c.a_certidoes + i * 0.35); return v > 0.03 ? <group key={i} position={[-0.15 + i * 0.62, 0.08, 0.35 - i * 0.28]} scale={0.95 * v}><Flh k={A.hex} se /></group> : null; })}
          <Boneco pos={[1.65, 0.08, 0.75]} rot={-0.5} escala={0.95} surge={1} gravata={false} acende={0.25} mat="grafite" />
        </> : null}
        {t > iM && t < iK ? <>
          <Predio pos={[1.05, 0.08, -0.45]} andares={3} escala={1.15} surge={1} acende={0.25 + 0.75 * pula(c.a_sinal + 0.9)} />
          <Boneco pos={[-1.5, 0.08, 0.5]} rot={0.6} escala={1.0} surge={1} gravata={false} acende={0.5} mat="argila" pose="aponta" />
          {vai < 0.98 ? <group position={[-1.0 + 1.9 * vai, 0.42 + 0.7 * Math.sin(vai * Math.PI), 0.55 - 0.4 * vai]}><Moe /></group> : null}
          {des > 0.03 ? <><Boneco pos={[-0.25, 0.08, -0.55]} rot={0} escala={1.0 * des} surge={1} gravata={false} acende={0.3} mat="grafite" pose="bracos" /><group position={[-0.25, 0.75, 0.15]} rotation={[0, 0, 0.6]}><Cb p={[0, 0, 0]} a={[1.0 * des, 0.16, 0.08]} cor={AL} b={0.95} /></group><group position={[-0.25, 0.75, 0.15]} rotation={[0, 0, -0.6]}><Cb p={[0, 0, 0]} a={[1.0 * des, 0.16, 0.08]} cor={AL} b={0.95} /></group></> : null}
          {pula(c.a_advogado - 0.4) > 0.03 ? <Boneco pos={[0.35, 0.08, 0.85]} rot={-0.2} escala={1.05 * pula(c.a_advogado - 0.4)} surge={1} acende={0.9} mat="aceso" pose="aponta" /> : null}
        </> : null}
        {t > iK && t < iF ? <>
          <Casa pos={[-0.95, 0.08, -0.45]} escala={1.15} surge={1} acende={0.6} mat="argila" duasAguas />
          <Boneco pos={[-0.1, 0.08, 0.75]} rot={0.3} escala={1.0} surge={1} acende={0.7} mat="aceso" pose="aponta" />
          <group position={[0.55, 0.08, 0.35]} scale={1.05 * Math.max(0.6, pula(c.a_captacao))}><Flh k={A.hex} se /></group>
          <group position={[1.45, 0.08, -0.3]}><Anu ok={pula(c.a_captacao + 1.8)} /></group>
        </> : null}
        {t > iF ? <>
          <Casa pos={[-1.0, 0.08, -0.45]} escala={1.2} surge={1} acende={0.3 + 0.5 * pula(c.d_porta)} mat="argila" duasAguas />
          <Boneco pos={[-0.65, 0.08, 0.75]} rot={0.3} escala={1.05} surge={1} gravata={false} acende={0.5} mat="argila" pose="bracos" />
          <group position={[1.0, 0.08, 0.15]} scale={1.05 + 0.4 * pula(c.d_papel)}><Flh k={pula(c.d_papel) > 0.4 ? A.hex : "#8E9096"} nm={pula(c.d_papel)} se={pula(c.d_papel) > 0.4} /></group>
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={(t > iA && t < iC) || (t > iM && t < c.a_advogado - 2.3) || t > iF ? 0.5 : 0} />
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
    { id: "a1", pos: T, texto: "O DONO DA CASA?", tom: "neutra", p: ate(0.2, c.h_empresa - 0.65) },
    { id: "a2", pos: T, texto: "É UMA EMPRESA", tom: "alerta", p: ate(c.h_empresa - 0.2, c.t_porta - 0.95) },
    { id: "b1", pos: T, texto: "QUEM ABRE É O SÓCIO", tom: "neutra", p: ate(c.t_porta - 0.3, c.t_minha - 1.1) },
    { id: "b2", pos: T, texto: "A CASA É MINHA", tom: "neutra", p: ate(c.t_minha - 0.6, c.t_matricula - 0.55) },
    { id: "b3", pos: T, texto: "NA MATRÍCULA, NÃO", tom: "alerta", p: ate(c.t_matricula - 0.1, c.p_vende - 1.3) },
    { id: "p1", pos: T, texto: "QUEM VENDE É ELA", tom: "neutra", p: ate(c.p_vende - 0.5, c.p_caneta - 0.6) },
    { id: "p2", pos: T, texto: "ALGUÉM ASSINA POR ELA", tom: "alerta", p: ate(c.p_caneta - 0.1, c.v_dois - 3.4) },
    { id: "v1", pos: T, texto: "OS DOIS SÓCIOS?", tom: "neutra", p: ate(c.v_dois - 0.6, c.v_administrado - 0.75) },
    { id: "v2", pos: T, texto: "SÓ O ADMINISTRADOR?", tom: "acento", p: ate(c.v_administrado - 0.3, c.a_social - 1.5) },
    { id: "d1", pos: T, texto: "LEIA O CONTRATO SOCIAL", tom: "neutra", p: ate(c.a_social - 0.4, c.a_versao - 0.5) },
    { id: "d2", pos: T, texto: "A ÚLTIMA VERSÃO", tom: "acento", p: ate(c.a_versao, c.a_sozinho - 2.7) },
    { id: "d3", pos: T, texto: "QUEM ADMINISTRA?", tom: "neutra", p: ate(c.a_sozinho - 2.2, c.a_sozinho - 0.9) },
    { id: "d4", pos: T, texto: "VENDE SOZINHO?", tom: "acento", p: ate(c.a_sozinho - 0.45, c.a_certidoes - 0.85) },
    { id: "d5", pos: T, texto: "NO NOME DA EMPRESA", tom: "acento", p: ate(c.a_certidoes + 0.1, c.a_sinal - 1.5) },
    { id: "d6", pos: T, texto: "O SINAL ENTRA AQUI", tom: "acento", p: ate(c.a_sinal - 0.4, c.a_advogado - 2.8) },
    { id: "d7", pos: T, texto: "NA CONTA DELE? PARE", tom: "alerta", p: ate(c.a_advogado - 2.3, c.a_advogado - 0.85) },
    { id: "d8", pos: T, texto: "CHAME O ADVOGADO", tom: "neutra", p: ate(c.a_advogado - 0.4, c.a_captacao - 1.25) },
    { id: "d9", pos: T, texto: "ANTES DO ANÚNCIO", tom: "acento", p: ate(c.a_captacao - 0.2, c.d_porta - 1.3) },
    { id: "e1", pos: T, texto: "QUEM MORA ABRE", tom: "neutra", p: ate(c.d_porta - 0.4, c.d_papel - 1.2) },
    { id: "e2", pos: T, texto: "QUEM VENDE, ASSINA", tom: "acento", p: ate(c.d_papel - 0.6, c.cta_quer - 0.1) },
  ];
};
