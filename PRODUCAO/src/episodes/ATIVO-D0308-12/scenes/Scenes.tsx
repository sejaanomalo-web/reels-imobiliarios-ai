import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0308-12 — "E se o terreno vazio trocasse de dono?" (grade 08/03/2027 · 12h · E SE…? · Maquete 3D).
 * Lote vazio com a placa do dono girando → vizinho limpa, cerca, planta e constrói → usucapião em 15, 10 ou 5 anos → o dono não apareceu → lote parado na carteira → quatro cantos → cerca → imposto → permissão no papel → desconhecido → aviso ao dono e advogado → outro dono.
 * Hipótese ilustrativa. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Trocou <G>de dono?</G></> },
  { de: ini(tl, "vizinho") + 0.1, atm: "neutra", chip: "NUNCA MAIS VOLTOU", titulo: <>O vizinho <G>cuidou</G></> },
  { de: ini(tl, "anos") + 0.1, atm: "dados", chip: "TEM NOME", titulo: <>Isso é <G>usucapião</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "SEM INVASÃO", titulo: <>Cadê <G>o dono?</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dilema", chip: "NA SUA CARTEIRA", titulo: <>Tem <G>lote parado?</G></> },
  { de: c.a_cantos - 1.05, atm: "explicacao", chip: "FOTO COM DATA", titulo: <>Os <G>quatro cantos</G></> },
  { de: c.a_cerca - 0.55, atm: "explicacao", chip: "CONFIRA", titulo: <>A cerca <G>no lugar</G></> },
  { de: c.a_imposto - 1.7, atm: "solucao", chip: "TODO ANO", titulo: <>Imposto <G>em dia</G></> },
  { de: c.a_papel - 2.0, atm: "solucao", chip: "DEIXOU USAR?", titulo: <>Ponha <G>no papel</G></> },
  { de: c.a_desconhecido - 1.2, atm: "tensao", chip: "ACHOU ALGUÉM?", titulo: <>Não <G>discuta</G></> },
  { de: c.a_avise - 0.5, atm: "explicacao", chip: "NO MESMO DIA", titulo: <>Avise <G>o dono</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "dilema", chip: "NINGUÉM OLHOU", titulo: <>Outro <G>dono</G></> },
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
  { t: c.h_terreno, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_vender, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_lote, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_mato, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_cerca, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_casinha, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_usucapiao, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_propriedade, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_quinze, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_cinco, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_dono, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_parado, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cantos, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cerca, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_imposto, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_papel, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_desconhecido, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_avise, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_advogado, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_olha, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_outro, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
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
/** Placa do dono em poste (~1,5 de altura): `g` ângulo do giro, `cor` do quadro. */
export const Pla: React.FC<{ g: number; cor: string }> = ({ g, cor }) => <group><Cb p={[0, 0.55, 0]} a={[0.1, 1.1, 0.1]} cor="#8E9096" b={0.3} /><group position={[0, 1.25, 0]} rotation={[0, g, 0]}><Cb p={[0, 0, 0]} a={[1.15, 0.62, 0.09]} cor={cor} b={0.9} />{[1, -1].map((k) => <group key={k}><mesh position={[-0.3, 0.09, 0.06 * k]}><sphereGeometry args={[0.1, 18, 12]} /><Mt cor={PAPEL} b={0.6} /></mesh><Cb p={[-0.3, -0.12, 0.055 * k]} a={[0.3, 0.17, 0.03]} cor={PAPEL} b={0.6} /><Cb p={[0.22, 0.08, 0.055 * k]} a={[0.42, 0.09, 0.03]} cor={PAPEL} b={0.6} /><Cb p={[0.16, -0.1, 0.055 * k]} a={[0.3, 0.09, 0.03]} cor={PAPEL} b={0.6} /></group>)}</group></group>;
/** Quatro marcos do lote (3,2 × 2,0): `n` acesos. */
export const Mrc: React.FC<{ n: number }> = ({ n }) => <group>{([[-1.6, 1.0], [1.6, 1.0], [1.6, -1.0], [-1.6, -1.0]] as [number, number][]).map(([x, z], i) => <group key={i} position={[x, 0, z]}><Cb p={[0, 0.2, 0]} a={[0.17, 0.4, 0.17]} cor={n > i ? A.hex : "#C9CDD4"} b={n > i ? 1 : 0.4} /></group>)}</group>;
/** Mato (tufos): `s` 0–1 altura. */
const Mto: React.FC<{ s: number }> = ({ s }) => s < 0.04 ? null : <group>{Array.from({ length: 26 }, (_, i) => { const x = -1.4 + ((i * 0.61) % 2.8), z = -0.8 + ((i * 0.37) % 1.6), h = (0.3 + 0.22 * ((i * 7) % 3)) * s; return <group key={i} position={[x, 0, z]}><Cb p={[0, h / 2, 0]} a={[0.05, h, 0.05]} r={[0, 0, 0.16 * ((i % 3) - 1)]} cor="#8E9096" b={0.35} /><Cb p={[0.07, h * 0.36, 0]} a={[0.04, h * 0.72, 0.04]} r={[0, 0, -0.3]} cor="#8E9096" b={0.35} /></group>; })}</group>;
/** Cerca em volta do lote: `n` 0–1 levanta; `d` desloca o lado direito (cor de alerta). */
const Cra: React.FC<{ n: number; d?: number }> = ({ n, d = 0 }) => { const lado = (k: string, pts: [number, number][], cor: string) => <group key={k}>{pts.map(([x, z], i) => <Cb key={i} p={[x, 0.27 * n, z]} a={[0.09, 0.54 * n, 0.09]} cor={cor} b={0.45} />)}</group>; if (n < 0.04) return null; const c2 = d > 0.03 ? AL : PAPEL; return <group>{lado("t", [-1.6, -0.96, -0.32, 0.32, 0.96].map((x) => [x, -1.0] as [number, number]), PAPEL)}{lado("e", [-0.5, 0, 0.5, 1.0].map((z) => [-1.6, z] as [number, number]), PAPEL)}{lado("d", [-1.0, -0.5, 0, 0.5, 1.0].map((z) => [1.6 - d, z] as [number, number]), c2)}{[0.2, 0.42].map((y) => <group key={y}><Cb p={[0, y * n, -1.0]} a={[3.2, 0.05, 0.05]} cor={PAPEL} b={0.45} /><Cb p={[-1.6, y * n, 0]} a={[0.05, 0.05, 2.0]} cor={PAPEL} b={0.45} /><Cb p={[1.6 - d, y * n, 0]} a={[0.05, 0.05, 2.0]} cor={c2} b={0.45} /></group>)}</group>; };
/** Horta: `n` 0–8 mudas. */
const Hrt: React.FC<{ n: number }> = ({ n }) => <group><Cb p={[0, 0.03, 0]} a={[1.05, 0.06, 0.7]} cor="#262C38" b={0.1} />{Array.from({ length: 8 }, (_, i) => n > i ? <mesh key={i} position={[-0.38 + (i % 4) * 0.25, 0.14, i > 3 ? 0.18 : -0.18]}><sphereGeometry args={[0.1, 14, 10]} /><Mt cor={A.hex} b={0.8} /></mesh> : null)}</group>;
/** Ampulheta (1,9 de altura): `p` 0–1 areia que já desceu. */
const Amp: React.FC<{ p: number }> = ({ p }) => { const c1 = Math.max(0.05, 1 - p), c2 = Math.max(0.05, p); return <group>{[0.06, 1.84].map((y) => <mesh key={y} position={[0, y, 0]}><cylinderGeometry args={[0.6, 0.6, 0.12, 40]} /><Mt cor="#8E9096" b={0.3} /></mesh>)}{[0, 1, 2].map((i) => <Cb key={i} p={[Math.cos(i * 2.094 + 0.5) * 0.52, 0.95, Math.sin(i * 2.094 + 0.5) * 0.52]} a={[0.06, 1.7, 0.06]} cor="#8E9096" b={0.3} />)}<mesh position={[0, 0.95 + 0.39 * c1, 0]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.42 * c1, 0.78 * c1, 36]} /><Mt cor={A.hex} b={0.85} /></mesh><mesh position={[0, 0.12 + 0.36 * c2, 0]}><coneGeometry args={[0.45, 0.72 * c2, 36]} /><Mt cor={A.hex} b={0.85} /></mesh></group>; };
/** Papel em pé (1,2 × 1,6): `ok` 0–1 visto; `as` 0–2 assinaturas. */
const Ppl: React.FC<{ ok?: number; as?: number }> = ({ ok = 0, as = 0 }) => <group><Cb p={[0, 0.83, 0]} a={[1.2, 1.6, 0.08]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.46, 0.05]} a={[1.2, 0.3, 0.03]} cor={ok > 0.5 || as > 1 ? A.hex : "#8E9096"} b={ok > 0.5 || as > 1 ? 0.9 : 0.2} />{[1.14, 0.96].map((y) => <Cb key={y} p={[0, y, 0.05]} a={[0.9, 0.07, 0.02]} cor="#8E9096" b={0.2} />)}{ok > 0.03 ? <group position={[0, 0.5, 0.09]} scale={[0.8 * ok, 0.8 * ok, 1]}><Vst /></group> : null}{as > 0 ? <Cb p={[-0.29, 0.4, 0.05]} a={[0.44, 0.13, 0.03]} cor={A.hex} b={0.9} /> : null}{as > 1 ? <Cb p={[0.29, 0.4, 0.05]} a={[0.44, 0.13, 0.03]} cor={A.hex} b={0.9} /> : null}</group>;
/** Visto em V (~0,7). */
const Vst: React.FC = () => <group><Cb p={[-0.19, -0.125, 0]} a={[0.42, 0.13, 0.1]} r={[0, 0, -0.849]} cor={A.hex} b={0.95} /><Cb p={[0.135, 0.025, 0]} a={[0.78, 0.13, 0.1]} r={[0, 0, 0.907]} cor={A.hex} b={0.95} /></group>;
/** Celular em pé (0,8 × 1,45) com chamada. */
const Tel: React.FC = () => <group><Cb p={[0, 0.75, 0]} a={[0.8, 1.45, 0.12]} cor="#C9CDD4" b={0.4} /><Cb p={[0, 0.8, 0.065]} a={[0.66, 1.16, 0.02]} cor="#262C38" b={0.1} /><mesh position={[0, 1.02, 0.09]}><sphereGeometry args={[0.15, 22, 16]} /><Mt cor={PAPEL} b={0.6} /></mesh><Cb p={[0, 0.48, 0.09]} a={[0.42, 0.18, 0.04]} cor={A.hex} b={1} /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iV = ini(tl, "vizinho") - 0.1, iN = ini(tl, "anos") - 0.1, iD = ini(tl, "virada") - 0.1, iA = ini(tl, "acao") - 0.05, iK = c.a_cantos - 1.1, iC = c.a_cerca - 0.6, iI = c.a_imposto - 1.75, iP = c.a_papel - 2.05, iX = c.a_desconhecido - 1.25, iL = c.a_avise - 0.55, iE = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const vira = prog(t, c.h_vender - 0.7, 0.7, ease.inOut), fim = prog(t, c.d_outro - 0.5, 0.5, ease.inOut), cs = pula(c.t_casinha), adv = pula(c.a_advogado);
  const anos = t > c.p_cinco - 0.35 ? 5 : t > c.p_dez - 0.25 ? 10 : 15;
  const chale = (x: number, z: number, e: number, k: number, m: "grafite" | "argila" | "aceso") => k < 0.04 ? null : <group position={[x, 0.08, z]} scale={[k, k, k]}><Casa pos={[0, 0, 0]} escala={e} surge={1} acende={0.5} mat={m} duasAguas /></group>;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iV ? <group position={[0, 0.08, 0]}>
          <Mrc n={0} /><Mto s={0.45 * prog(t, -0.2, 0.8)} />
          <group position={[0, 0, 0.25]} scale={[1.45, 1.45, 1.45]}><Pla g={Math.PI * 2 * vira} cor={vira > 0.5 ? AL : A.hex} /></group>
        </group> : null}
        {t > iV && t < iN ? <>
          <group position={[0, 0.08, 0]}><Mrc n={0} /><Mto s={1 - prog(t, c.t_mato - 0.4, 0.6)} /><Cra n={pula(c.t_cerca)} />{t > c.t_cerca + 0.25 ? <group position={[-0.8, 0, 0.55]}><Hrt n={8 * prog(t, c.t_cerca + 0.3, 0.6, ease.linear)} /></group> : null}</group>
          {chale(0.75, -0.35, 0.85, cs, "argila")}
          <Boneco pos={[t > c.t_casinha - 0.4 ? -0.2 : -0.1 + 0.5 * Math.sin(t * 1.3), 0.08, 0.35]} rot={0.2} escala={0.95} surge={1} gravata={false} acende={0.5} mat="argila" pose={t > c.t_casinha - 0.2 ? "bracos" : "pe"} />
        </> : null}
        {t > iN && t < iD ? <>
          <group position={[-0.75, 0.08, -0.3]} scale={[0.62, 0.62, 0.62]}><Cra n={1} /></group>{chale(-0.75, -0.3, 0.75, 1, t > c.p_propriedade - 0.3 ? "aceso" : "argila")}
          {t > c.p_propriedade - 0.3 ? <group position={[-1.55, 0.08, 0.62]} scale={[0.62, 0.62, 0.62]}><Pla g={0} cor={A.hex} /></group> : null}
          <group position={[1.15, 0.08, -0.2]}><Amp p={Math.min(1, 0.06 + prog(t, iN, 10, ease.linear))} /></group>
          {t > c.p_quinze - 0.4 ? Array.from({ length: 15 }, (_, i) => <Cb key={i} p={[-1.68 + i * 0.24, 0.17, 1.15]} a={[0.18, 0.18, 0.26]} cor={i < anos ? A.hex : "#8E9096"} b={i < anos ? 0.9 : 0.1} />) : null}
        </> : null}
        {t > iD && t < iA ? <>
          <group position={[0, 0.08, 0]}><Cra n={1} /></group>{chale(0.85, -0.35, 0.85, 1, "argila")}
          {Array.from({ length: 12 }, (_, i) => <Cb key={i} p={[-0.65 + Math.cos((i * Math.PI) / 6) * 0.42, 0.12, 0.5 + Math.sin((i * Math.PI) / 6) * 0.42]} a={[0.15, 0.06, 0.07]} r={[0, -(i * Math.PI) / 6 + Math.PI / 2, 0]} cor={AL} b={0.95} />)}
          <group position={[-0.65, 0.12, 0.5]} rotation={[0, 0, 0.42]}><Pla g={0} cor="#8E9096" /></group>
        </> : null}
        {t > iA && t < iK ? <>
          {[-1.25, 0, 1.25].map((x, i) => <group key={x} position={[x, 0.1, 0]}><Cb p={[0, 0.03, 0]} a={[1.0, 0.1, 1.7]} cor={i === 1 ? "#8E9096" : "#C9CDD4"} b={0.25} />{i === 1 ? <group scale={[0.33, 0.7, 0.8]}><Mto s={1} /></group> : <group position={[0, 0.06, 0]}><Casa pos={[0, 0, 0]} escala={0.6} surge={1} acende={0.7} mat="grafite" duasAguas /></group>}</group>)}
          {pula(c.a_parado) > 0.03 ? <group position={[0, 0.12, 0.55]} scale={[pula(c.a_parado), pula(c.a_parado), pula(c.a_parado)]}><Pla g={0} cor={AL} /></group> : null}
        </> : null}
        {t > iK && t < iC ? <>
          <group position={[0, 0.08, 0]}><Mrc n={Math.floor(4 * prog(t, c.a_cantos - 0.6, 1.0, ease.linear) + 0.01)} /><Mto s={0.4} /></group>
          <Boneco pos={[0, 0.08, 0.3]} rot={0.3 * Math.sin(t * 2)} escala={1.05} surge={1} acende={0.6} mat="aceso" pose="aponta" />
        </> : null}
        {t > iC && t < iI ? <>
          <group position={[0, 0.08, 0]}><Mrc n={4} /><Cra n={1} d={0.6 * (1 - prog(t, c.a_cerca + 0.3, 0.8, ease.inOut))} /></group>
          <Boneco pos={[-0.3, 0.08, 0.25]} rot={0.7} escala={1.0} surge={1} acende={0.6} mat="aceso" pose="aponta" />
        </> : null}
        {t > iI && t < iP ? <>
          <group position={[-0.55, 0.08, 0.1]} scale={[1.1, 1.1, 1.1]}><Ppl ok={pula(c.a_imposto + 0.35)} /></group>
          <Boneco pos={[1.0, 0.08, 0.4]} rot={-0.5} escala={1.05} surge={1} gravata={false} acende={0.5} mat="argila" pose="aponta" />
        </> : null}
        {t > iP && t < iX ? <>
          <group position={[0, 0.08, -0.05]} scale={[1.05, 1.05, 1.05]}><Ppl as={(t > c.a_papel + 0.5 ? 1 : 0) + (t > c.a_papel + 1.2 ? 1 : 0)} /></group>
          <Boneco pos={[-1.25, 0.08, 0.4]} rot={0.6} escala={1.02} surge={1} gravata={false} acende={0.5} mat="argila" pose="aponta" /><Boneco pos={[1.25, 0.08, 0.4]} rot={-0.6} escala={1.02} surge={1} gravata={false} acende={0.4} mat="grafite" pose="bracos" />
        </> : null}
        {t > iX && t < iL ? <>
          <group position={[0, 0.08, 0]}><Cra n={1} /></group>{chale(0.85, -0.4, 0.8, 1, "argila")}
          <Boneco pos={[0.35, 0.08, 0.3]} rot={-0.5} escala={1.0} surge={pula(c.a_desconhecido - 0.2)} gravata={false} acende={0.4} mat="grafite" pose="bracos" />
          <Boneco pos={[-1.05 - 0.2 * prog(t, c.a_desconhecido + 0.3, 0.6, ease.inOut), 0.08, 0.7]} rot={0.5} escala={1.0} surge={1} acende={0.6} mat="aceso" pose="pe" />
        </> : null}
        {t > iL && t < iE ? <>
          {adv < 0.03 ? <><group position={[0.1, 0.08, 0.1]} rotation={[0, 0, 0.04 * Math.sin(t * 22)]}><Tel /></group><Boneco pos={[-1.2, 0.08, 0.4]} rot={0.5} escala={1.02} surge={1} acende={0.6} mat="aceso" pose="aponta" /><Boneco pos={[1.3, 0.08, 0.4]} rot={-0.5} escala={1.02} surge={1} gravata={false} acende={0.5} mat="argila" pose={t > c.a_avise + 0.6 ? "bracos" : "pe"} /></> : <>
            <Cb p={[0.35, 0.62, 0.25]} a={[1.8, 0.12, 0.9]} cor="#C9CDD4" b={0.35} />{[-0.4, 1.1].map((x) => <Cb key={x} p={[x, 0.32, 0.25]} a={[0.14, 0.5, 0.7]} cor="#8E9096" b={0.2} />)}<group position={[0.75, 0.68, 0.3]} scale={[0.5, 0.5, 0.5]}><Ppl ok={1} /></group>
            <Boneco pos={[0.2, 0.08, -0.6]} rot={0} escala={1.12} surge={1} acende={0.7} mat="aceso" pose="bracos" /><Boneco pos={[-1.35, 0.08, 0.6]} rot={0.8} escala={1.0} surge={1} gravata={false} acende={0.5} mat="argila" pose="pe" /></>}
        </> : null}
        {t > iE ? <>
          <group position={[0, 0.08, 0]}><Mrc n={0} />{fim < 0.3 ? <Mto s={0.8} /> : <Cra n={(fim - 0.3) / 0.7} />}</group>
          {chale(0.95, -0.35, 0.8, Math.max(0, (fim - 0.3) / 0.7), "argila")}
          <group position={[-0.55, 0.08, 0.35]} scale={[1.35, 1.35, 1.35]}><Pla g={Math.PI * 2 * fim} cor={fim > 0.5 ? AL : A.hex} /></group>
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > c.p_propriedade - 0.4 && t < iD ? 0.5 : 0} />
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
    { id: "a1", pos: T, texto: "UM TERRENO VAZIO", tom: "neutra", p: ate(0.2, c.h_vender - 0.9) },
    { id: "a2", pos: T, texto: "SEM NINGUÉM VENDER", tom: "alerta", p: ate(c.h_vender - 0.4, c.t_lote - 1.1) },
    { id: "b1", pos: T, texto: "COMPROU E ESQUECEU", tom: "neutra", p: ate(c.t_lote - 0.3, c.t_mato - 1.2) },
    { id: "b2", pos: T, texto: "O VIZINHO LIMPOU", tom: "neutra", p: ate(c.t_mato - 0.6, c.t_cerca - 0.45) },
    { id: "b3", pos: T, texto: "CERCOU E PLANTOU", tom: "neutra", p: ate(c.t_cerca - 0.1, c.t_casinha - 0.8) },
    { id: "b4", pos: T, texto: "E CONSTRUIU", tom: "alerta", p: ate(c.t_casinha - 0.4, c.p_usucapiao - 0.9) },
    { id: "p1", pos: T, texto: "CUIDAR COMO DONO, POR ANOS", tom: "neutra", p: ate(c.p_usucapiao - 0.1, c.p_propriedade - 1.0) },
    { id: "p2", pos: T, texto: "PODE PEDIR A PROPRIEDADE", tom: "acento", p: ate(c.p_propriedade - 0.5, c.p_quinze - 0.65) },
    { id: "p3", pos: T, texto: "EM GERAL, 15 ANOS", tom: "neutra", p: ate(c.p_quinze - 0.3, c.p_dez - 0.25) },
    { id: "p4", pos: T, texto: "10, SE MORA ALI", tom: "neutra", p: ate(c.p_dez + 0.05, c.p_cinco - 0.9) },
    { id: "p5", pos: T, texto: "EM ALGUNS CASOS, 5", tom: "alerta", p: ate(c.p_cinco - 0.4, c.v_dono - 2.0) },
    { id: "v1", pos: T, texto: "O DONO NUNCA APARECEU", tom: "alerta", p: ate(c.v_dono - 1.4, c.a_parado - 1.0) },
    { id: "d1", pos: T, texto: "UM LOTE PARADO", tom: "alerta", p: ate(c.a_parado - 0.3, c.a_cantos - 1.2) },
    { id: "d2", pos: T, texto: "FOTO DOS 4 CANTOS", tom: "acento", p: ate(c.a_cantos - 0.7, c.a_cerca - 0.7) },
    { id: "d3", pos: T, texto: "A CERCA SAIU DO LUGAR?", tom: "neutra", p: ate(c.a_cerca - 0.2, c.a_imposto - 1.8) },
    { id: "d4", pos: T, texto: "IPTU EM DIA", tom: "acento", p: ate(c.a_imposto - 0.8, c.a_papel - 2.1) },
    { id: "d5", pos: T, texto: "AS DUAS ASSINATURAS", tom: "acento", p: ate(c.a_papel - 0.4, c.a_desconhecido - 1.3) },
    { id: "d6", pos: T, texto: "UM DESCONHECIDO", tom: "alerta", p: ate(c.a_desconhecido - 0.3, c.a_avise - 0.6) },
    { id: "d7", pos: T, texto: "LIGUE HOJE", tom: "acento", p: ate(c.a_avise - 0.1, c.a_advogado - 0.7) },
    { id: "d8", pos: T, texto: "ELE CHAMA O ADVOGADO", tom: "neutra", p: ate(c.a_advogado - 0.3, c.a_advogado + 0.7) },
    { id: "e1", pos: T, texto: "NINGUÉM OLHOU", tom: "neutra", p: ate(c.d_olha - 0.6, c.d_outro - 0.65) },
    { id: "e2", pos: T, texto: "OUTRO DONO", tom: "alerta", p: ate(c.d_outro - 0.25, c.cta_quer - 0.1) },
  ];
};
