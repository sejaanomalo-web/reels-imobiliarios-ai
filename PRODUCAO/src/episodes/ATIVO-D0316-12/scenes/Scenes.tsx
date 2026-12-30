import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, Instituicao, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0316-12 — "E se ele quiser abrir uma padaria?" (grade 16/03/2027 · 12h · E SE…? · Maquete 3D).
 * Casa ganha toldo e um X → esquina com movimento e forno → dois quarteirões com regras diferentes → padaria trancada → morar ou trabalhar → forno × mesa → prefeitura e consulta → resposta junto da proposta → aluguel e prédio → esquina e prefeitura.
 * Hipótese ilustrativa. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>E se for <G>padaria?</G></> },
  { de: ini(tl, "esquina") + 0.1, atm: "explicacao", chip: "O PONTO", titulo: <>A esquina <G>perfeita</G></> },
  { de: ini(tl, "regra") + 0.1, atm: "neutra", chip: "A REGRA", titulo: <>Muda de <G>rua em rua</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "O PROBLEMA", titulo: <>A padaria <G>não abre</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "solucao", chip: "PERGUNTE", titulo: <>Morar ou <G>trabalhar?</G></> },
  { de: c.a_certo - 1.35, atm: "explicacao", chip: "QUAL NEGÓCIO", titulo: <>O nome <G>certo</G></> },
  { de: c.a_viabilidade - 3.0, atm: "solucao", chip: "CONSULTE", titulo: <>Na <G>prefeitura</G></> },
  { de: c.a_proposta - 0.85, atm: "explicacao", chip: "ESCREVA", titulo: <>Na <G>proposta</G></> },
  { de: c.a_aluguel - 0.35, atm: "neutra", chip: "VALE TAMBÉM", titulo: <>Aluguel e <G>prédio</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>Quem diz <G>se pode</G></> },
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
  { t: c.h_padaria, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_nao, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_esquina, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_forno, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_regra, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_loja, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_moradia, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_autorizacao, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_casa, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_morar, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_certo, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_forno, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_escritorio, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_viabilidade, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_resposta, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_proposta, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_aluguel, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_convencao, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_perfeita, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_prefeitura, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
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
/** Folha em pé (0,85 × 1,15): `k` cor do cabeçalho; `nm` 0–1 acende a linha do meio; `se` selo. */
export const Flh: React.FC<{ k?: string; nm?: number; se?: boolean }> = ({ k = "#8E9096", nm = 0, se }) => <group><Cb p={[0, 0.6, 0]} a={[0.85, 1.15, 0.06]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.06, 0.04]} a={[0.85, 0.22, 0.03]} cor={k} b={k === "#8E9096" ? 0.2 : 0.9} />{[0.8, 0.48, 0.34].map((y) => <Cb key={y} p={[0, y, 0.04]} a={[0.62, 0.05, 0.02]} cor="#8E9096" b={0.2} />)}<Cb p={[0, 0.64, 0.04]} a={[0.66, 0.05 + 0.09 * nm, 0.02 + 0.02 * nm]} cor={nm > 0.4 ? A.hex : "#8E9096"} b={0.2 + 0.7 * nm} />{se ? <mesh position={[0.24, 0.17, 0.06]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.12, 0.12, 0.05, 24]} /><Mt cor={A.hex} b={1} /></mesh> : null}</group>;
/** Toldo listrado (1,3 de largura): `p` 0–1 desce; `off` apaga a cor. */
export const Tld: React.FC<{ p: number; off?: boolean }> = ({ p, off }) => p < 0.03 ? null : <group rotation={[1.25 - 0.75 * p, 0, 0]}>{[0, 1, 2, 3, 4, 5].map((i) => <group key={i} position={[-0.575 + i * 0.23, 0, 0]}><Cb p={[0, 0, 0.26]} a={[0.22, 0.05, 0.54]} cor={i % 2 ? PAPEL : off ? "#59606E" : A.hex} b={i % 2 ? 0.5 : off ? 0.1 : 0.85} /><Cb p={[0, -0.07, 0.52]} a={[0.22, 0.16, 0.05]} cor={i % 2 ? PAPEL : off ? "#59606E" : A.hex} b={i % 2 ? 0.5 : off ? 0.1 : 0.85} /></group>)}</group>;
/** Casa de esquina com toldo (`p`). */
export const Pad: React.FC<{ p: number; off?: boolean; ac?: number }> = ({ p, off, ac = 0.6 }) => <group><Casa pos={[0, 0, 0]} escala={1.15} surge={1} acende={ac} mat="argila" duasAguas /><group position={[0, 1.0, 0.56]}><Tld p={p} off={off} /></group></group>;
/** Xis de reprovado (`p` 0–1). */
const Xis: React.FC<{ p: number; s?: number }> = ({ p, s = 1 }) => p < 0.03 ? null : <group scale={s * p}>{[0.78, -0.78].map((r) => <Cb key={r} p={[0, 0, 0]} a={[1.35, 0.22, 0.12]} cor={AL} b={0.95} r={[0, 0, r]} />)}</group>;
/** Forno (0,95 × 1,0): `f` acende a boca. */
const Frn: React.FC<{ f: number }> = ({ f }) => <group><Cb p={[0, 0.5, 0]} a={[0.95, 1.0, 0.8]} cor="#C9CDD4" b={0.3} /><Cb p={[0, 0.4, 0.41]} a={[0.62, 0.44, 0.04]} cor={f > 0.3 ? AL : "#59606E"} b={0.1 + 0.9 * f} /><Cb p={[0, 0.82, 0.42]} a={[0.7, 0.1, 0.05]} cor="#8E9096" b={0.2} /><Cb p={[0.24, 1.2, -0.15]} a={[0.2, 0.44, 0.2]} cor="#8E9096" b={0.2} />{[-0.16, 0.12].map((x) => <mesh key={x} position={[x, 0.28, 0.46]} scale={[1, 0.6, 0.6]}><sphereGeometry args={[0.12, 20, 16]} /><Mt cor={PAPEL} b={0.7} /></mesh>)}</group>;
/** Mesa de escritório com notebook: `f` acende a tela. */
const Msa: React.FC<{ f: number }> = ({ f }) => <group><Cb p={[0, 0.62, 0]} a={[1.2, 0.08, 0.7]} cor={PAPEL} b={0.5} />{[-0.52, 0.52].map((x) => <Cb key={x} p={[x, 0.3, 0]} a={[0.08, 0.6, 0.6]} cor="#8E9096" b={0.2} />)}<Cb p={[0, 0.69, 0.05]} a={[0.6, 0.04, 0.36]} cor="#59606E" b={0.2} /><Cb p={[0, 0.92, -0.16]} a={[0.6, 0.42, 0.04]} cor={f > 0.4 ? A.hex : "#59606E"} b={0.1 + 0.9 * f} /></group>;
/** Tela do site em pé (1,5 × 1,1): `p` acende o botão e `r` a resposta. */
const Tsi: React.FC<{ p: number; r: number }> = ({ p, r }) => <group><Cb p={[0, 0.85, 0]} a={[1.5, 1.15, 0.08]} cor="#59606E" b={0.15} /><Cb p={[0, 0.88, 0.045]} a={[1.36, 0.98, 0.03]} cor={PAPEL} b={0.6} /><Cb p={[0, 1.24, 0.07]} a={[1.36, 0.2, 0.03]} cor="#8E9096" b={0.2} />{[1.02, 0.9].map((y) => <Cb key={y} p={[0, y, 0.07]} a={[1.05, 0.05, 0.02]} cor="#C9CDD4" b={0.2} />)}<Cb p={[0, 0.62, 0.08]} a={[0.9 + 0.12 * p, 0.24, 0.05]} cor={p > 0.4 ? A.hex : "#C9CDD4"} b={0.2 + 0.8 * p} />{r > 0.05 ? <group position={[0.62, 1.32, 0.16]} scale={r}><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.26, 0.26, 0.08, 30]} /><Mt cor={A.hex} b={1} /></mesh><Cb p={[-0.06, -0.03, 0.06]} a={[0.14, 0.05, 0.04]} cor={DS.cor.acento.ink} b={0.1} r={[0, 0, -0.8]} /><Cb p={[0.05, 0.02, 0.06]} a={[0.24, 0.05, 0.04]} cor={DS.cor.acento.ink} b={0.1} r={[0, 0, 0.85]} /></group> : null}<Cb p={[0, 0.16, 0]} a={[0.16, 0.3, 0.1]} cor="#8E9096" b={0.2} /><Cb p={[0, 0.03, 0]} a={[0.7, 0.06, 0.4]} cor="#8E9096" b={0.2} /></group>;
/** Cadeado (~0,5 de largura). */
const Cad: React.FC = () => <group><Cb p={[0, 0, 0]} a={[0.5, 0.42, 0.16]} cor={AL} b={0.9} /><mesh position={[0, 0.22, 0]}><torusGeometry args={[0.16, 0.045, 14, 28, Math.PI]} /><Mt cor="#C9CDD4" b={0.5} /></mesh><Cb p={[0, -0.02, 0.09]} a={[0.07, 0.16, 0.03]} cor="#59606E" b={0.1} /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iS = ini(tl, "esquina") - 0.05, iR = ini(tl, "regra") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iN = c.a_certo - 1.4, iC = c.a_viabilidade - 3.05, iP = c.a_proposta - 0.9, iL = c.a_aluguel - 0.4, iF = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iS ? <>
          <group position={[-0.5, 0.08, -0.4]} scale={1.04}><Pad p={prog(t, c.h_padaria - 0.6, 0.6, ease.out)} off={t > c.h_nao - 0.2} /></group>
          <Boneco pos={[1.25, 0.08, 0.6]} rot={-0.5} escala={1.1} surge={1} gravata={false} acende={0.6} mat="argila" pose={t > c.h_nao - 0.2 ? "pe" : "aponta"} />
          <group position={[-0.45, 0.85, 0.75]}><Xis p={pula(c.h_nao)} /></group>
        </> : null}
        {t > iS && t < iR ? <>
          <group position={[-0.75, 0.08, -0.6]} scale={1.04}><Pad p={1} /></group>
          <Cb p={[0, 0.1, 0.95]} a={[3.9, 0.04, 0.75]} cor="#8E9096" b={0.1} />
          {[0, 1, 2, 3].map((i) => { const x = -1.75 + ((t * 0.55 + i * 0.92) % 3.5); return <Boneco key={i} pos={[x, 0.11, 0.75 + (i % 2) * 0.4]} rot={1.3} escala={0.72} surge={1} gravata={i === 1} acende={0.4} mat={i % 2 ? "grafite" : "argila"} pose="pe" />; })}
          {pula(c.t_forno) > 0.03 ? <group position={[1.15, 0.08, -0.45]} scale={1.1 * pula(c.t_forno)}><Frn f={pula(c.t_forno + 0.3)} /></group> : null}
        </> : null}
        {t > iR && t < iV ? <>
          <Cb p={[0, 0.1, 0]} a={[0.42, 0.05, 2.7]} cor="#8E9096" b={0.1} />
          {[-0.9, -0.3, 0.3, 0.9].map((z) => <Cb key={z} p={[0, 0.135, z]} a={[0.06, 0.02, 0.3]} cor={PAPEL} b={0.6} />)}
          <Cb p={[-1.1, 0.11, 0]} a={[1.7, 0.07, 2.4]} cor={pula(c.p_loja) > 0.5 ? A.hex : "#8E9096"} b={0.1 + 0.5 * pula(c.p_loja)} />
          <Cb p={[1.1, 0.11, 0]} a={[1.7, 0.07, 2.4]} cor={pula(c.p_moradia) > 0.5 ? AL : "#8E9096"} b={0.1 + 0.5 * pula(c.p_moradia)} />
          <group position={[-1.1, 0.14, -0.15]} scale={0.98}><Pad p={prog(t, c.p_loja - 0.5, 0.45, ease.out)} /></group>
          <group position={[1.1, 0.14, -0.15]} scale={0.98}><Pad p={0} /></group>
          <group position={[1.1, 1.05, 0.7]}><Xis p={pula(c.p_moradia + 0.5)} s={0.55} /></group>
        </> : null}
        {t > iV && t < iA ? <>
          <group position={[-0.75, 0.08, -0.4]} scale={1.04}><Pad p={1} off ac={0.1 + 0.5 * pula(c.v_casa)} /></group>
          <group position={[-0.75, 0.58, 0.72]} scale={0.6 + 0.5 * pula(c.v_autorizacao)}><Cad /></group>
          <Boneco pos={[0.4, 0.08, 0.75]} rot={-0.2} escala={1.05} surge={1} gravata={false} acende={0.4} mat="argila" pose="bracos" />
          {pula(c.v_casa) > 0.03 ? <group position={[1.4, 0.08, 0.2]} scale={1.15 * pula(c.v_casa)}><Flh k={AL} /></group> : null}
        </> : null}
        {t > iA && t < iN ? <>
          <group position={[-1.15, 0.08, -0.45]} scale={0.84 + 0.1 * pula(c.a_morar)}><Pad p={0} ac={0.3 + 0.5 * pula(c.a_morar)} /></group>
          <group position={[1.15, 0.08, -0.45]} scale={0.84 + 0.1 * pula(c.a_morar + 0.9)}><Pad p={1} off={t < c.a_morar + 0.55} ac={0.3 + 0.5 * pula(c.a_morar + 0.9)} /></group>
          <Boneco pos={[0, 0.08, 0.85]} rot={0} escala={0.95} surge={1} acende={0.8} mat="aceso" pose="aponta" />
        </> : null}
        {t > iN && t < iC ? <>
          <group position={[-0.95, 0.08, 0]} scale={1.05 + 0.25 * pula(c.a_forno)}><Frn f={pula(c.a_forno)} /></group>
          <group position={[1.0, 0.08, 0.05]} scale={1.0 + 0.2 * pula(c.a_escritorio)}><Msa f={pula(c.a_escritorio)} /></group>
        </> : null}
        {t > iC && t < iP ? <>
          <Instituicao pos={[-1.0, 0.08, -0.55]} escala={0.82} surge={1} acende={0.3 + 0.6 * pula(c.a_viabilidade)} />
          <group position={[0.95, 0.08, 0.05]} scale={1.15}><Tsi p={pula(c.a_viabilidade)} r={pula(c.a_resposta + 0.5)} /></group>
          <Boneco pos={[-0.35, 0.08, 0.85]} rot={0.6} escala={0.95} surge={1} acende={0.8} mat="aceso" pose="aponta" />
        </> : null}
        {t > iP && t < iL ? <>
          <group position={[-0.8, 0.08, 0.05]} rotation={[0, 0.12, 0]} scale={1.35}><Flh k={A.hex} se /></group>
          <group position={[0.8, 0.08, 0.05]} rotation={[0, -0.12, 0]} scale={1.35}><Flh k="#C9CDD4" nm={pula(c.a_proposta + 0.9)} /></group>
          <Cb p={[0, 0.85, 0.05]} a={[0.42 * prog(t, c.a_proposta + 0.4, 0.4), 0.1, 0.1]} cor={A.hex} b={0.9} />
        </> : null}
        {t > iL && t < iF ? <>
          <group position={[-1.1, 0.08, -0.35]} scale={0.98}><Pad p={1} ac={0.6} /></group>
          <group position={[-0.3, 0.08, 0.75]} scale={0.85}><Flh k={A.hex} se={pula(c.a_aluguel + 1.4) > 0.5} /></group>
          <Predio pos={[1.05, 0.08, -0.5]} andares={3} escala={1.1} surge={0.4 + 0.6 * prog(t, c.a_convencao - 2.0, 0.6, ease.out)} acende={0.15 + 0.8 * pula(c.a_convencao)} />
          {pula(c.a_convencao) > 0.03 ? <group position={[1.35, 0.08, 0.75]} scale={0.85 * pula(c.a_convencao)}><Flh k="#C9CDD4" nm={1} /></group> : null}
        </> : null}
        {t > iF ? <>
          <group position={[-1.0, 0.08, -0.3]} scale={1.1}><Pad p={1} off={t < c.d_perfeita - 0.3} ac={0.3 + 0.5 * pula(c.d_perfeita)} /></group>
          <Instituicao pos={[1.05, 0.08, -0.45]} escala={0.8} surge={1} acende={0.15 + 0.8 * pula(c.d_prefeitura)} />
          <group position={[0.75, 0.08, 0.8]} scale={0.7 + 0.25 * pula(c.d_prefeitura)}><Flh k={pula(c.d_prefeitura) > 0.4 ? A.hex : "#8E9096"} se={pula(c.d_prefeitura) > 0.4} /></group>
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={(t > iA && t < iN) || (t > iC && t < iP) || t > iF ? 0.5 : 0} />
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
    { id: "a1", pos: T, texto: "UMA PADARIA AQUI", tom: "neutra", p: ate(0.2, c.h_nao - 0.55) },
    { id: "a2", pos: T, texto: "E SE NÃO PUDER?", tom: "alerta", p: ate(c.h_nao - 0.1, c.t_esquina - 0.4) },
    { id: "b1", pos: T, texto: "PASSA GENTE O DIA TODO", tom: "neutra", p: ate(c.t_esquina + 0.1, c.t_forno - 0.95) },
    { id: "b2", pos: T, texto: "JÁ TEM ATÉ O FORNO", tom: "neutra", p: ate(c.t_forno - 0.45, c.p_regra - 1.8) },
    { id: "p1", pos: T, texto: "AQUI, PODE LOJA", tom: "acento", p: ate(c.p_loja - 0.35, c.p_moradia - 0.6) },
    { id: "p2", pos: T, texto: "ALI, SÓ MORADIA", tom: "alerta", p: ate(c.p_moradia - 0.15, c.v_autorizacao - 1.0) },
    { id: "v1", pos: T, texto: "SEM AUTORIZAÇÃO", tom: "alerta", p: ate(c.v_autorizacao - 0.4, c.v_casa - 0.8) },
    { id: "v2", pos: T, texto: "E A CASA JÁ É DELE", tom: "neutra", p: ate(c.v_casa - 0.3, c.a_morar - 2.4) },
    { id: "d1", pos: T, texto: "PERGUNTE NO COMEÇO", tom: "acento", p: ate(c.a_morar - 1.6, c.a_certo - 1.5) },
    { id: "d2", pos: T, texto: "QUE TIPO DE NEGÓCIO?", tom: "neutra", p: ate(c.a_certo - 0.7, c.a_forno - 0.45) },
    { id: "d3", pos: T, texto: "FORNO É UMA COISA", tom: "neutra", p: ate(c.a_forno - 0.0, c.a_escritorio - 0.45) },
    { id: "d4", pos: T, texto: "ESCRITÓRIO É OUTRA", tom: "neutra", p: ate(c.a_escritorio, c.a_viabilidade - 3.15) },
    { id: "d5", pos: T, texto: "CONSULTA DE VIABILIDADE", tom: "acento", p: ate(c.a_viabilidade - 0.9, c.a_resposta - 0.3) },
    { id: "d6", pos: T, texto: "ANTES DA COMPRA", tom: "acento", p: ate(c.a_resposta + 0.15, c.a_proposta - 1.0) },
    { id: "d7", pos: T, texto: "DEPENDE DESSE SIM", tom: "acento", p: ate(c.a_proposta - 0.3, c.a_aluguel - 0.5) },
    { id: "d8", pos: T, texto: "ANTES DE ASSINAR", tom: "neutra", p: ate(c.a_aluguel - 0.05, c.a_convencao - 1.3) },
    { id: "d9", pos: T, texto: "LEIA A CONVENÇÃO", tom: "acento", p: ate(c.a_convencao - 0.8, c.d_perfeita - 1.2) },
    { id: "e1", pos: T, texto: "ESQUINA PERFEITA", tom: "neutra", p: ate(c.d_perfeita - 0.5, c.d_prefeitura - 1.1) },
    { id: "e2", pos: T, texto: "QUEM DIZ É ELA", tom: "acento", p: ate(c.d_prefeitura - 0.6, c.cta_quer - 0.1) },
  ];
};
