import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, Instituicao, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0309-12 — "E se a prefeitura quisesse a casa?" (grade 09/03/2027 · 12h · E SE…? · Maquete 3D).
 * Casa e prefeitura → pista em cima da sala → decreto e ampulheta → moedas da indenização → perito → mudança na calçada → duas buscas → balcão com mapa → recuo na frente → diário oficial → resposta por escrito → a rua muda o preço.
 * Hipótese ilustrativa. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Querem <G>a casa?</G></> },
  { de: ini(tl, "avenida") + 0.1, atm: "neutra", chip: "NO DESENHO", titulo: <>Uma <G>avenida nova</G></> },
  { de: ini(tl, "decreto") + 0.1, atm: "tensao", chip: "SAIU O DECRETO", titulo: <>É <G>desapropriação</G></> },
  { de: c.p_indenizacao - 0.65, atm: "dados", chip: "O DONO RECEBE", titulo: <>Tem <G>indenização</G></> },
  { de: c.p_justica - 1.5, atm: "dados", chip: "ACHOU POUCO?", titulo: <>O perito <G>avalia</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "TARDE DEMAIS", titulo: <>Na <G>mudança</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "ANTES DA PROPOSTA", titulo: <>Duas <G>buscas</G></> },
  { de: c.a_projeto - 2.0, atm: "explicacao", chip: "PRIMEIRA", titulo: <>Pergunte <G>do projeto</G></> },
  { de: c.a_recuo - 1.1, atm: "explicacao", chip: "PERGUNTE TAMBÉM", titulo: <>O <G>recuo</G></> },
  { de: c.a_diario - 2.0, atm: "explicacao", chip: "SEGUNDA", titulo: <>O <G>diário oficial</G></> },
  { de: c.a_escrito - 1.7, atm: "solucao", chip: "ACHOU?", titulo: <>Mostre <G>ao cliente</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "dilema", chip: "A RUA CONTA", titulo: <>Muda <G>o preço</G></> },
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
  { t: c.h_prefeitura, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_vender, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_avenida, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_sala, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_decreto, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_cinco, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_indenizacao, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_justica, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_perito, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_mudanca, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_buscas, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_projeto, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_recuo, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_calcada, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_diario, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_escrito, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sabendo, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_mapa, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_preco, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Avenida deitada (3,9 de comprimento) que avança da esquerda: `p` 0–1; `al` projeto em cor de alerta. */
export const Ave: React.FC<{ p: number; al?: boolean }> = ({ p, al = false }) => { const l = 3.9 * p; return l < 0.05 ? null : <group><Cb p={[-1.95 + l / 2, 0.03, 0]} a={[l, 0.06, 0.95]} cor={al ? AL : "#262C38"} b={al ? 0.8 : 0.1} />{[-0.43, 0.43].map((z) => <Cb key={z} p={[-1.95 + l / 2, 0.07, z]} a={[l, 0.03, 0.05]} cor={PAPEL} b={0.5} />)}{Array.from({ length: 8 }, (_, i) => { const x = -1.72 + i * 0.49; return x < -1.95 + l - 0.15 ? <Cb key={i} p={[x, 0.075, 0]} a={[0.28, 0.03, 0.07]} cor={PAPEL} b={0.6} /> : null; })}</group>; };
/** Papel em pé (1,2 × 1,6): `sel` selo embaixo; `ok` linha acesa no meio. */
const Dcr: React.FC<{ sel?: number; ok?: number; cab?: string }> = ({ sel = 0, ok = 0, cab = "#8E9096" }) => <group><Cb p={[0, 0.83, 0]} a={[1.2, 1.6, 0.08]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.44, 0.05]} a={[1.2, 0.34, 0.03]} cor={cab} b={0.6} />{[1.12, 0.94].map((y) => <Cb key={y} p={[0, y, 0.05]} a={[0.9, 0.07, 0.02]} cor="#8E9096" b={0.2} />)}{ok > 0.03 ? <Cb p={[-0.45 + 0.45 * ok, 0.72, 0.06]} a={[0.9 * ok, 0.17, 0.03]} cor={A.hex} b={1} /> : <Cb p={[0, 0.72, 0.05]} a={[0.9, 0.07, 0.02]} cor="#8E9096" b={0.2} />}{sel > 0.03 ? <mesh position={[0.3, 0.32, 0.07]} rotation={[Math.PI / 2, 0, 0]} scale={[sel, 1, sel]}><cylinderGeometry args={[0.19, 0.19, 0.05, 28]} /><Mt cor={AL} b={0.9} /></mesh> : null}</group>;
/** Ampulheta (1,9 de altura): `p` 0–1 areia que já desceu. */
const Amp: React.FC<{ p: number }> = ({ p }) => { const c1 = Math.max(0.05, 1 - p), c2 = Math.max(0.05, p); return <group>{[0.06, 1.84].map((y) => <mesh key={y} position={[0, y, 0]}><cylinderGeometry args={[0.6, 0.6, 0.12, 40]} /><Mt cor="#8E9096" b={0.3} /></mesh>)}{[0, 1, 2].map((i) => <Cb key={i} p={[Math.cos(i * 2.094 + 0.5) * 0.52, 0.95, Math.sin(i * 2.094 + 0.5) * 0.52]} a={[0.06, 1.7, 0.06]} cor="#8E9096" b={0.3} />)}<mesh position={[0, 0.95 + 0.39 * c1, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.42 * c1, 0.78 * c1, 36]} /><Mt cor={PAPEL} b={0.7} /></mesh><mesh position={[0, 0.12 + 0.36 * c2, 0]}><coneGeometry args={[0.45, 0.72 * c2, 36]} /><Mt cor={PAPEL} b={0.7} /></mesh></group>; };
/** Pilha de moedas: `n` quantas. */
const Moe: React.FC<{ n: number }> = ({ n }) => <group>{Array.from({ length: Math.max(0, Math.floor(n)) }, (_, i) => <mesh key={i} position={[0.03 * ((i % 3) - 1), 0.07 + i * 0.14, 0]}><cylinderGeometry args={[0.36, 0.36, 0.11, 34]} /><Mt cor={A.hex} b={0.85} /></mesh>)}</group>;
/** Caixa de mudança. */
const Cxa: React.FC<{ e?: number }> = ({ e = 1 }) => <group scale={[e, e, e]}><Cb p={[0, 0.2, 0]} a={[0.5, 0.4, 0.42]} cor="#C9CDD4" b={0.35} /><Cb p={[0, 0.405, 0]} a={[0.1, 0.02, 0.43]} cor="#8E9096" b={0.2} /></group>;
/** Mapa da rua inclinado no balcão (1,5 × 1,1): `p` 0–1 acende a pista. */
const Mpa: React.FC<{ p: number }> = ({ p }) => <group rotation={[-0.62, 0, 0]}><Cb p={[0, 0, 0]} a={[1.7, 0.05, 1.2]} cor={PAPEL} b={0.6} />{[-0.55, 0, 0.55].map((x) => [-0.33, 0.36].map((z) => <Cb key={`${x}${z}`} p={[x, 0.04, z]} a={[0.34, 0.04, 0.24]} cor="#8E9096" b={0.25} />))}{p > 0.03 ? <Cb p={[-0.8 + 0.8 * p, 0.05, 0.01]} a={[1.6 * p, 0.05, 0.17]} cor={AL} b={1} /> : null}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iV = ini(tl, "avenida") - 0.05, iN = ini(tl, "decreto") - 0.05, iM = c.p_indenizacao - 0.7, iJ = c.p_justica - 1.55, iD = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iP = c.a_projeto - 2.05, iR = c.a_recuo - 1.15, iO = c.a_diario - 2.05, iE = c.a_escrito - 1.75, iF = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const casa = (x: number, z: number, e: number, m: "grafite" | "argila" | "aceso", rot = 0) => <group position={[x, 0.08, z]}><Casa pos={[0, 0, 0]} escala={e} rot={rot} surge={1} acende={0.6} mat={m} duasAguas /></group>;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iV ? <>
          <group position={[-1.0, 0.08, -0.4]}><Instituicao pos={[0, 0, 0]} escala={0.68} surge={1} acende={0.4 + 0.6 * pula(c.h_prefeitura)} /></group>
          {casa(1.0, -0.1, 0.95, t > c.h_vender - 0.3 ? "aceso" : "argila")}
          <group position={[0, 0.08, 0.95]} scale={[1, 1, 0.55]}><Ave p={0.62 * prog(t, c.h_prefeitura - 0.2, 2.4, ease.inOut)} al /></group>
        </> : null}
        {t > iV && t < iN ? <>
          <group position={[0, 0.08, 0.1]}><Ave p={0.35 + 0.65 * prog(t, c.t_avenida - 0.5, Math.max(1, c.t_sala - c.t_avenida + 0.2), ease.inOut)} al /></group>
          {casa(0.75, 0.1, 1.15, "argila")}
          {casa(-1.2, -0.95, 0.6, "grafite")}{casa(-0.2, -0.95, 0.6, "grafite")}
          {pula(c.t_sala) > 0.03 ? <Cb p={[0.75, 0.42, 0.1]} a={[2.3 * pula(c.t_sala), 0.12, 1.5]} cor={AL} b={1} /> : null}
        </> : null}
        {t > iN && t < iM ? <>
          <group position={[-0.8, 0.08 + 2.4 * (1 - prog(t, c.p_decreto - 0.6, 0.45, ease.in)), 0.1]} scale={[1.12, 1.12, 1.12]}><Dcr sel={pula(c.p_decreto + 0.3)} cab={AL} /></group>
          <group position={[1.0, 0.08, -0.1]}><Amp p={0.08 + 0.7 * prog(t, iN, 7, ease.linear)} /></group>
          {Array.from({ length: 5 }, (_, i) => <Cb key={i} p={[-0.72 + i * 0.36, 0.17, 1.15]} a={[0.28, 0.18, 0.26]} cor={t > c.p_cinco - 0.5 + i * 0.12 ? AL : "#8E9096"} b={t > c.p_cinco - 0.5 + i * 0.12 ? 0.9 : 0.1} />)}
        </> : null}
        {t > iM && t < iJ ? <>
          {casa(-1.15, -0.3, 0.8, "grafite")}
          <group position={[0.1, 0.08, 0.25]}><Moe n={1 + 7 * prog(t, c.p_indenizacao - 0.5, 0.8, ease.linear)} /></group>
          <Boneco pos={[1.15, 0.08, 0.3]} rot={-0.5} escala={1.1} surge={1} gravata={false} acende={0.5} mat="argila" pose={t > c.p_indenizacao + 0.3 ? "bracos" : "pe"} />
        </> : null}
        {t > iJ && t < iD ? <>
          {casa(0.1, -0.3, 1.0, t > c.p_perito - 0.3 ? "aceso" : "argila")}
          <Boneco pos={[-1.25, 0.08, 0.45]} rot={0.6} escala={1.05} surge={1} gravata={false} acende={0.4} mat="argila" pose="pe" />
          {pula(c.p_perito) > 0.03 ? <Boneco pos={[1.25, 0.08, 0.45]} rot={-0.6} escala={1.1} surge={pula(c.p_perito)} acende={0.6} mat="aceso" pose="aponta" /> : null}
          <group position={[-0.55, 0.08, 0.95]} scale={[0.75, 0.75, 0.75]}><Moe n={3} /></group>
        </> : null}
        {t > iD && t < iA ? <>
          <group position={[0, 0.08, 0.1]}><Ave p={1} al /></group>{casa(0.75, 0.1, 1.15, "argila")}
          <group position={[-1.25, 0.08, 0.95]}><Cxa /></group><group position={[-1.25, 0.48, 0.95]}><Cxa e={0.8} /></group><group position={[-0.62, 0.08, 1.05]}><Cxa e={0.85} /></group>
          <Boneco pos={[-0.1, 0.08, 0.85]} rot={0.3} escala={1.05} surge={1} gravata={false} acende={0.5} mat="argila" pose={t > c.v_mudanca ? "bracos" : "pe"} />
        </> : null}
        {t > iA && t < iP ? <>
          <group position={[-0.95, 0.08, 0]}><Instituicao pos={[0, 0, 0]} escala={0.66} surge={1} acende={t > c.a_buscas - 0.6 ? 1 : 0.2} /></group>
          <group position={[1.05, 0.08, 0.1]} scale={[1.05, 1.05, 1.05]}><Dcr ok={pula(c.a_buscas + 0.4)} /></group>
        </> : null}
        {t > iP && t < iR ? <>
          <Cb p={[0, 0.42, 0.35]} a={[2.3, 0.7, 0.55]} cor="#8E9096" b={0.25} /><Cb p={[0, 0.79, 0.35]} a={[2.45, 0.08, 0.7]} cor="#C9CDD4" b={0.4} />
          <group position={[0, 1.32, 0.2]}><Mpa p={prog(t, c.a_projeto - 0.3, 0.5)} /></group>
          <Boneco pos={[-1.5, 0.08, 0.7]} rot={0.7} escala={1.1} surge={1} acende={0.6} mat="aceso" pose="aponta" /><Boneco pos={[1.35, 0.08, -0.4]} rot={-0.5} escala={1.1} surge={1} acende={0.4} mat="grafite" pose="pe" />
        </> : null}
        {t > iR && t < iO ? <>
          <group position={[0, 0.08, 1.12]} scale={[1, 1, 0.5]}><Ave p={1} /></group>
          {casa(0.5, -0.55, 1.05, "argila")}
          <Cb p={[0, 0.12, 0.62 - 0.12 * pula(c.a_calcada)]} a={[3.6, 0.08, 0.34 + 0.24 * pula(c.a_calcada)]} cor={t > c.a_recuo - 0.4 ? AL : "#8E9096"} b={t > c.a_recuo - 0.4 ? 0.95 : 0.2} />
          <Boneco pos={[-1.15, 0.08, -0.2]} rot={0.4} escala={1.05} surge={1} acende={0.6} mat="aceso" pose="aponta" />
        </> : null}
        {t > iO && t < iE ? <>
          <group position={[-0.1, 0.08, 0]}><group scale={[1.25, 1.15, 1.2]}><Cb p={[0.72, 0.8, -0.06]} a={[1.1, 1.5, 0.07]} cor="#C9CDD4" b={0.4} />{[1.3, 1.08, 0.86, 0.64, 0.42].map((y) => <Cb key={y} p={[0.75, y, -0.01]} a={[0.8, 0.07, 0.02]} cor="#8E9096" b={0.2} />)}<group position={[-0.25, 0, 0]}><Dcr ok={prog(t, c.a_diario - 0.3, 0.5)} cab="#262C38" /></group></group></group>
          <Boneco pos={[-1.5, 0.08, 0.55]} rot={0.6} escala={1.08} surge={1} acende={0.6} mat="aceso" pose="aponta" />
        </> : null}
        {t > iE && t < iF ? <>
          <group position={[0, 0.08, 0]}><Dcr ok={pula(c.a_escrito)} cab={A.hex} /></group>
          <Boneco pos={[-1.2, 0.08, 0.4]} rot={0.6} escala={1.08} surge={1} acende={0.6} mat="aceso" pose="aponta" /><Boneco pos={[1.2, 0.08, 0.4]} rot={-0.6} escala={1.08} surge={1} gravata={false} acende={0.5} mat="argila" pose={t > c.a_sabendo - 1.4 ? "bracos" : "pe"} />
        </> : null}
        {t > iF ? <>
          <group position={[0, 0.08, 0.55]}><Ave p={0.35 + 0.65 * prog(t, c.d_mapa - 0.4, 0.9, ease.inOut)} /></group>
          {casa(0.55, -0.55, 1.1, t > c.d_preco - 0.4 ? "aceso" : "argila")}{casa(-1.15, -0.6, 0.72, "grafite")}
          {pula(c.d_preco) > 0.03 ? <group position={[1.62, 0.08, -0.5]} scale={[0.8, 0.8 * pula(c.d_preco), 0.8]}><Moe n={7} /></group> : null}
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iE && t < iF ? 0.5 : 0} />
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
    { id: "a1", pos: T, texto: "A PREFEITURA QUER", tom: "neutra", p: ate(0.2, c.h_vender - 0.9) },
    { id: "a2", pos: T, texto: "A CASA JÁ VENDIDA", tom: "alerta", p: ate(c.h_vender - 0.4, c.t_avenida - 1.2) },
    { id: "b1", pos: T, texto: "A PISTA AVANÇA", tom: "neutra", p: ate(c.t_avenida - 0.5, c.t_sala - 0.9) },
    { id: "b2", pos: T, texto: "EM CIMA DA SALA", tom: "alerta", p: ate(c.t_sala - 0.5, c.p_decreto - 1.6) },
    { id: "p1", pos: T, texto: "O DECRETO", tom: "alerta", p: ate(c.p_decreto - 0.4, c.p_cinco - 0.7) },
    { id: "p2", pos: T, texto: "PODE VALER 5 ANOS", tom: "alerta", p: ate(c.p_cinco - 0.3, c.p_indenizacao - 0.8) },
    { id: "p3", pos: T, texto: "O DONO RECEBE", tom: "acento", p: ate(c.p_indenizacao - 0.3, c.p_justica - 1.65) },
    { id: "p4", pos: T, texto: "DISCUTE NA JUSTIÇA", tom: "neutra", p: ate(c.p_justica - 0.9, c.p_perito - 0.4) },
    { id: "p5", pos: T, texto: "O PERITO AVALIA", tom: "acento", p: ate(c.p_perito - 0.05, c.v_mudanca - 2.1) },
    { id: "v1", pos: T, texto: "COM A MUDANÇA NA CALÇADA", tom: "alerta", p: ate(c.v_mudanca - 0.8, c.a_buscas - 1.1) },
    { id: "d1", pos: T, texto: "SÃO SÓ DUAS", tom: "acento", p: ate(c.a_buscas - 0.4, c.a_projeto - 2.15) },
    { id: "d2", pos: T, texto: "TEM PROJETO PARA A RUA?", tom: "acento", p: ate(c.a_projeto - 0.6, c.a_recuo - 1.25) },
    { id: "d3", pos: T, texto: "A FAIXA DA FRENTE", tom: "neutra", p: ate(c.a_recuo - 0.4, c.a_calcada - 0.8) },
    { id: "d4", pos: T, texto: "PODE VIRAR CALÇADA", tom: "alerta", p: ate(c.a_calcada - 0.4, c.a_diario - 2.15) },
    { id: "d5", pos: T, texto: "PROCURE O NOME DA RUA", tom: "acento", p: ate(c.a_diario - 1.5, c.a_escrito - 1.85) },
    { id: "d6", pos: T, texto: "POR ESCRITO", tom: "acento", p: ate(c.a_escrito - 0.3, c.a_sabendo - 1.8) },
    { id: "d7", pos: T, texto: "COMPRA SABENDO", tom: "acento", p: ate(c.a_sabendo - 1.3, c.d_mapa - 0.9) },
    { id: "e1", pos: T, texto: "A RUA DO MAPA", tom: "neutra", p: ate(c.d_mapa - 0.4, c.d_preco - 0.6) },
    { id: "e2", pos: T, texto: "MUDA O PREÇO", tom: "acento", p: ate(c.d_preco - 0.2, c.cta_quer - 0.1) },
  ];
};
