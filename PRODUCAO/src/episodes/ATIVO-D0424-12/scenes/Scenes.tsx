import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0424-12 — "E se ele tocasse bateria?" (grade 24/04/2027 · 12h · E SE…? · Maquete 3D).
 * Prédio em corte com a bateria → pedido de desculpa → fone e pedal → o chão vira teto → casa, térreo, garagem → quarto sem parede dividida → regra → teste do pé → espuma → conversa → outros barulhos → chão certo.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Ele toca <G>bateria</G></> },
  { de: ini(tl, "desculpa") + 0.1, atm: "explicacao", chip: "FIM DA VISITA", titulo: <>Já pede <G>desculpa</G></> },
  { de: ini(tl, "pedal") + 0.1, atm: "tensao", chip: "COM FONE", titulo: <>O pé <G>no pedal</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "LÁ EMBAIXO", titulo: <>Ouve <G>o chão</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "solucao", chip: "1 · O CHÃO", titulo: <>Teto <G>de ninguém</G></> },
  { de: c.a_quarto - 0.7, atm: "explicacao", chip: "2 · O QUARTO", titulo: <>Qual <G>quarto?</G></> },
  { de: c.a_regra - 1.0, atm: "explicacao", chip: "3 · A REGRA", titulo: <>Até que <G>horas?</G></> },
  { de: c.a_teste - 0.8, atm: "dilema", chip: "4 · O TESTE", titulo: <>Bata <G>o pé</G></> },
  { de: c.a_espuma - 1.0, atm: "solucao", chip: "AJUDA", titulo: <>Base <G>de espuma</G></> },
  { de: c.a_combina - 3.2, atm: "solucao", chip: "ANTES DA MUDANÇA", titulo: <>Combine <G>a hora</G></> },
  { de: c.a_costura - 1.5, atm: "explicacao", chip: "SERVE TAMBÉM", titulo: <>Outros <G>barulhos</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A LIÇÃO", titulo: <>O chão <G>certo</G></> },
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
  { t: c.h_bateria, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_baixinho, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_desculpa, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_fone, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_pedal, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_chao, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_musica, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_chao, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_silencio, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_teto, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_casa, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_terreo, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_garagem, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_quarto, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_planta, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_regra, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_teste, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_desce, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_espuma, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_combina, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_costura, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_pula, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_barulho, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_certo, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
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
const AZ = "#6E86B0";
/** Bateria de frente (base em 0, ~0,9 de largura): `k` cor dos tambores. */
const Bat: React.FC<{ p: V3; e?: number; k: string; rot?: number }> = ({ p, e = 1, k, rot = 0 }) => <group position={p} scale={e} rotation={[0, rot, 0]}><mesh position={[0, 0.27, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.27, 0.27, 0.3, 36]} /><Mt cor={k} b={0.8} /></mesh><mesh position={[0, 0.27, 0.14]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.22, 0.22, 0.06, 36]} /><Mt cor={PAPEL} b={0.9} /></mesh>{[-0.17, 0.17].map((x) => <mesh key={x} position={[x, 0.64, 0]} rotation={[0.35, 0, 0]}><cylinderGeometry args={[0.15, 0.15, 0.16, 28]} /><Mt cor={k} b={0.8} /></mesh>)}{[-0.44, 0.44].map((x) => <group key={x} position={[x, 0, -0.05]}><Cb p={[0, 0.42, 0]} a={[0.03, 0.84, 0.03]} cor="#C9CDD4" b={0.5} /><mesh position={[0, 0.85, 0]} rotation={[0.3, 0, x > 0 ? 0.2 : -0.2]}><cylinderGeometry args={[0.2, 0.2, 0.03, 32]} /><Mt cor="#A98A6A" b={0.9} /></mesh></group>)}</group>;
/** Dois andares em corte: `k` laje do meio, `b` o que tem embaixo. */
export const Cor: React.FC<{ k: string; d: string; b: "cama" | "carro" | "vazio"; e?: number }> = ({ k, d, b, e = 1 }) => <group scale={e}><Cb p={[0, 0.05, -0.1]} a={[3.0, 0.1, 1.5]} cor="#8E9096" b={0.4} /><Cb p={[0, 1.32, -0.82]} a={[3.0, 2.5, 0.08]} cor={PAPEL} b={0.5} />{[-1.46, 1.46].map((x) => <Cb key={x} p={[x, 1.32, -0.1]} a={[0.08, 2.5, 1.5]} cor="#C9CDD4" b={0.4} />)}<Cb p={[0, 1.3, -0.1]} a={[3.0, 0.14, 1.52]} cor={k} b={0.9} /><Cb p={[0, 2.6, -0.42]} a={[3.1, 0.1, 0.92]} cor="#59606E" b={0.4} /><Bat p={[0.5, 1.37, 0.15]} e={0.9} k={d} />{b === "cama" ? <group><Cb p={[0.4, 0.24, -0.3]} a={[1.3, 0.26, 0.8]} cor={AZ} b={0.7} /><Cb p={[0.86, 0.4, -0.3]} a={[0.3, 0.12, 0.6]} cor={PAPEL} b={0.9} /></group> : b === "carro" ? <group position={[0.1, 0.1, -0.1]}><Cb p={[0, 0.28, 0]} a={[1.5, 0.3, 0.66]} cor="#7A5C5C" b={0.6} /><Cb p={[0.05, 0.54, 0]} a={[0.82, 0.26, 0.58]} cor={AZ} b={0.7} />{[-0.46, 0.46].map((x) => <mesh key={x} position={[x, 0.15, 0.3]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.15, 0.15, 0.12, 24]} /><Mt cor="#2C3444" b={0.4} /></mesh>)}</group> : null}</group>;
/** Ondas que descem da laje. */
const Ond: React.FC<{ t: number; p: V3; q: number }> = ({ t, p, q }) => q < 0.02 ? null : <group position={p}>{[0, 1, 2].map((i) => { const u = (t * 0.9 + i / 3) % 1; return <mesh key={i} position={[0, -0.75 * u, 0]} rotation={[Math.PI / 2, 0, 0]}><torusGeometry args={[0.14 + 0.3 * u, 0.025, 12, 40]} /><Mt cor={AL} b={1} /></mesh>; })}</group>;
/** Pedal grande no chão, com o pé (base em 0): `u` 0–1 desce; `e` com espuma. */
const Ped: React.FC<{ u: number; k: string; esp: boolean }> = ({ u, k, esp }) => <group><Cb p={[0, 0.1, 0]} a={[3.2, 0.2, 1.9]} cor={k} b={0.8} />{esp ? <Cb p={[0, 0.34, 0]} a={[2.3, 0.28, 1.3]} cor={A.hex} b={0.9} /> : null}<group position={[0, esp ? 0.48 : 0.2, 0]}><Cb p={[0, 0.06, 0]} a={[1.7, 0.1, 0.7]} cor="#59606E" b={0.4} /><group position={[-0.8, 0.14, 0]} rotation={[0, 0, 0.42 - 0.36 * u]}><Cb p={[0.8, 0, 0]} a={[1.6, 0.08, 0.5]} cor="#C9CDD4" b={0.6} /><mesh position={[0.86, 0.2, 0]} scale={[1.5, 0.5, 0.62]}><sphereGeometry args={[0.36, 28, 20]} /><Mt cor="#7A5C5C" b={0.7} /></mesh><mesh position={[0.5, 0.56, 0]}><capsuleGeometry args={[0.16, 0.6, 8, 18]} /><Mt cor={AZ} b={0.7} /></mesh></group></group></group>;
/** Casinha, prédio com térreo ou prédio sobre garagem (base em 0). */
const Opc: React.FC<{ p: V3; n: 0 | 1 | 2; k: string }> = ({ p, n, k }) => <group position={p}>{n === 0 ? <group><Cb p={[0, 0.36, 0]} a={[0.86, 0.72, 0.8]} cor={k} b={0.8} /><mesh position={[0, 0.96, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[0.7, 0.5, 4]} /><Mt cor="#59606E" b={0.4} /></mesh><Cb p={[0, 0.24, 0.41]} a={[0.22, 0.46, 0.03]} cor="#2C3444" b={0.3} /></group> : <group>{[0, 1, 2, 3].map((i) => { const on = n === 1 ? i === 0 : i === 1; const g = n === 2 && i === 0; return <group key={i} position={[0, 0.26 + i * 0.52, 0]}><Cb p={[0, 0, 0]} a={[0.94, 0.5, 0.8]} cor={on ? k : g ? "#2C3444" : PAPEL} b={on ? 0.9 : 0.5} />{g ? <group><Cb p={[0, -0.1, 0.42]} a={[0.6, 0.16, 0.04]} cor="#7A5C5C" b={0.6} /><Cb p={[0, 0.03, 0.42]} a={[0.34, 0.12, 0.04]} cor={AZ} b={0.7} /></group> : [-0.22, 0.22].map((x) => <Cb key={x} p={[x, 0, 0.41]} a={[0.22, 0.24, 0.03]} cor={AZ} b={0.5} />)}</group>; })}<Cb p={[0, 2.12, 0]} a={[1.02, 0.07, 0.88]} cor="#59606E" b={0.4} /></group>}</group>;
/** Planta do andar deitada: dois apartamentos; `m` parede dividida, `q` quarto certo. */
const Pla: React.FC<{ m: boolean; q: boolean }> = ({ m, q }) => <group position={[0, 0.06, 0]}><Cb p={[0, 0.05, 0]} a={[3.5, 0.1, 2.0]} cor={PAPEL} b={0.6} />{([[0, -0.98, 3.5, 0.06], [0, 0.98, 3.5, 0.06]] as [number, number, number, number][]).map(([x, z, a, d], i) => <Cb key={i} p={[x, 0.3, z]} a={[a, 0.5, d]} cor="#C9CDD4" b={0.5} />)}{[-1.72, 1.72, -0.86].map((x) => <Cb key={x} p={[x, 0.3, 0]} a={[0.06, 0.5, 2.0]} cor="#C9CDD4" b={0.5} />)}<Cb p={[0.1, 0.38, 0]} a={[0.12, 0.66, 2.0]} cor={m ? AL : "#C9CDD4"} b={0.9} /><Cb p={[-1.29, 0.12, 0]} a={[0.78, 0.06, 1.86]} cor={q ? A.hex : "#8E9096"} b={0.9} /><Cb p={[0.92, 0.12, 0]} a={[1.5, 0.06, 1.86]} cor="#8E9096" b={0.4} />{q ? <Bat p={[-1.29, 0.16, 0.1]} e={0.66} k={AZ} /> : null}<Boneco pos={[0.95, 0.15, 0.1]} rot={-0.3} escala={0.5} surge={1} acende={0.2} mat="argila" pose="pe" /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iD = ini(tl, "desculpa") - 0.05, iP = ini(tl, "pedal") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iO = c.a_casa - 0.7, iQ = c.a_quarto - 0.8, iR = c.a_regra - 1.1, iT = c.a_teste - 0.9, iE = c.a_espuma - 1.1, iC = c.a_combina - 3.3, iS = c.a_costura - 1.6, iF = ini(tl, "desfecho") - 0.05;
  const ac = (k: number) => t > k - 0.3;
  const RT: V3 = [0, -0.2, 0];
  const G0: V3 = [0, 0.08, 0];
  const bate = Math.pow(Math.max(0, Math.sin(t * 6.5)), 3), pula = Math.abs(Math.sin(t * 5));
  const corte = t < iD || (t > iV && t < iO) || (t > iT && t < iE) || t > iF;
  const laje = t < iD ? "#8E9096" : t > iF ? A.hex : t > iA && t < iO ? (ac(c.a_teto) ? AL : "#8E9096") : t > iT && t < iE ? (ac(c.a_desce) ? AL : "#8E9096") : ac(c.v_chao) ? AL : "#8E9096";
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {corte ? <group position={G0} rotation={RT}><Cor k={laje} d={t < iD && !ac(c.h_bateria) ? "#8E9096" : t > iF ? A.hex : t < iD ? A.hex : AZ} b={t > iF ? "carro" : "cama"} />
          <Boneco pos={[-0.55, 1.37 + (t > iT && t < iE ? 0.07 * pula : 0), 0.25]} rot={0.3} escala={0.52} surge={1} acende={t > iF ? 0.9 : 0.5} mat={t > iF || t < iD ? "aceso" : "argila"} pose={t > iT && t < iE ? "pe" : "bracos"} />
          {t < iF ? <Boneco pos={[-0.7, 0.1, 0.2]} rot={0.3} escala={0.52} surge={1} gravata={t > iT} acende={0.2} mat="argila" pose={(t > iV && t < iO) || (t > iT && ac(c.a_desce)) ? "aponta" : "pe"} /> : null}
          {(t > iV && t < iA && ac(c.v_chao)) || (t > iT && t < iE && ac(c.a_desce)) ? <Ond t={t} p={[0.45, 1.16, 0.3]} q={1} /> : null}
        </group> : null}
        {t > iD && t < iP ? <group position={G0} rotation={RT}><Boneco pos={[-1.1, 0.02, 0.2]} rot={0.5} escala={1.0} surge={1} gravata acende={0.2} mat="argila" pose="pe" /><Boneco pos={[1.1, 0.02, 0.2]} rot={-0.5} escala={1.0} surge={1} acende={ac(c.t_baixinho) ? 0.9 : 0.2} mat={ac(c.t_baixinho) ? "aceso" : "argila"} pose="pe" />{ac(c.t_desculpa) ? <Bat p={[0, 0.02, 0.35]} e={0.95} k={AL} /> : null}</group> : null}
        {(t > iP && t < iV) || (t > iE && t < iC) ? <group position={G0} rotation={RT}><Ped u={bate} k={t > iE ? "#8E9096" : ac(c.p_chao) ? AL : "#8E9096"} esp={t > iE && ac(c.a_espuma)} />{t < iV && ac(c.p_fone) ? <group position={[1.15, 1.9, -0.3]}><mesh><torusGeometry args={[0.42, 0.06, 16, 48, Math.PI]} /><Mt cor={PAPEL} b={0.9} /></mesh>{[-0.42, 0.42].map((x) => <mesh key={x} position={[x, -0.08, 0]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.2, 0.2, 0.14, 28]} /><Mt cor={A.hex} b={0.8} /></mesh>)}</group> : null}</group> : null}
        {t > iO && t < iQ ? <group position={G0} rotation={RT}><Opc p={[-1.25, 0.02, 0]} n={0} k={ac(c.a_casa) ? A.hex : "#8E9096"} /><Opc p={[0, 0.02, 0]} n={1} k={ac(c.a_terreo) ? A.hex : "#8E9096"} /><Opc p={[1.25, 0.02, 0]} n={2} k={ac(c.a_garagem) ? A.hex : "#8E9096"} /></group> : null}
        {t > iQ && t < iR ? <group position={[0, 0.3, 0]} rotation={[0.5, -0.2, 0]}><Pla m={ac(c.a_quarto + 1.2)} q={ac(c.a_planta)} /></group> : null}
        {t > iR && t < iT ? <group position={G0} rotation={RT}><Cb p={[-0.45, 1.3, -0.2]} a={[1.9, 2.5, 0.12]} cor={PAPEL} b={0.7} /><Cb p={[-0.45, 2.24, -0.12]} a={[1.5, 0.28, 0.05]} cor={A.hex} b={0.9} />{[0.72, 0.5, 0.28].map((y, i) => <Cb key={y} p={[-0.45 - (i === 2 ? 0.25 : 0), y, -0.12]} a={[i === 2 ? 1.0 : 1.5, 0.09, 0.04]} cor="#8E9096" b={0.5} />)}<group position={[-0.45, 1.44, -0.08]}><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.5, 0.5, 0.1, 44]} /><Mt cor={ac(c.a_regra) ? A.hex : "#8E9096"} b={0.9} /></mesh><mesh position={[0, 0, 0.04]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.41, 0.41, 0.08, 44]} /><Mt cor={PAPEL} b={1} /></mesh><Cb p={[0, 0.15, 0.1]} a={[0.05, 0.3, 0.03]} cor="#2C3444" b={0.3} /><group rotation={[0, 0, Math.PI / 3]}><Cb p={[0, 0.1, 0.11]} a={[0.07, 0.22, 0.03]} cor="#2C3444" b={0.3} /></group></group><Boneco pos={[1.2, 0.02, 0.3]} rot={-0.6} escala={0.98} surge={1} gravata acende={0.2} mat="argila" pose="aponta" /></group> : null}
        {t > iC && t < iS ? <group position={G0} rotation={RT}><Cb p={[0, 1.15, -0.6]} a={[3.0, 2.2, 0.1]} cor={PAPEL} b={0.5} /><Cb p={[0.75, 0.9, -0.52]} a={[0.9, 1.7, 0.08]} cor="#7A5C5C" b={0.5} /><Boneco pos={[-0.7, 0.02, 0.35]} rot={0.7} escala={0.96} surge={1} acende={0.9} mat="aceso" pose="bracos" /><Boneco pos={[0.75, 0.02, 0.15]} rot={-0.7} escala={0.96} surge={1} acende={0.2} mat="argila" pose={ac(c.a_combina) ? "bracos" : "pe"} /></group> : null}
        {t > iS && t < iF ? <group position={G0} rotation={RT}>{[-1.25, 0, 1.25].map((x, i) => <Cb key={x} p={[x, 0.16, 0]} a={[1.05, 0.28, 1.1]} cor={ac([c.a_costura, c.a_costura + 0.7, c.a_pula][i]) ? A.hex : "#8E9096"} b={0.8} />)}<group position={[-1.25, 0.3, 0]}><Cb p={[0, 0.08, 0]} a={[0.8, 0.14, 0.4]} cor={PAPEL} b={0.7} /><Cb p={[0.28, 0.38, 0]} a={[0.18, 0.5, 0.26]} cor={PAPEL} b={0.7} /><Cb p={[-0.02, 0.6, 0]} a={[0.76, 0.18, 0.26]} cor={PAPEL} b={0.7} /><Cb p={[-0.3, 0.4, 0]} a={[0.06, 0.34, 0.06]} cor="#59606E" b={0.4} /></group><group position={[0, 0.3, 0]}><Cb p={[0, 0.1, 0.05]} a={[0.5, 0.14, 0.95]} cor="#59606E" b={0.4} /><Cb p={[0, 0.66, -0.38]} a={[0.5, 0.08, 0.08]} cor="#C9CDD4" b={0.5} />{[-0.23, 0.23].map((x) => <Cb key={x} p={[x, 0.4, -0.4]} a={[0.05, 0.56, 0.05]} cor="#C9CDD4" b={0.5} />)}<Boneco pos={[0, 0.17, 0.06]} rot={0.2} escala={0.62} surge={1} acende={0.2} mat="argila" pose="aponta" /></group><Boneco pos={[1.25, 0.3 + 0.35 * pula, 0]} rot={-0.2} escala={0.5} surge={1} acende={0.2} mat="argila" pose="bracos" /></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iF ? 0.5 : 0} />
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
  const T: V3 = [0.0, 3.06, -0.4];
  return [
    { id: "p1", pos: T, texto: "FONE NÃO RESOLVE", tom: "alerta", p: ate(c.p_chao - 0.6, c.v_musica - 0.9) },
    { id: "v1", pos: T, texto: "É O TETO DELE", tom: "alerta", p: ate(c.v_chao - 0.2, c.a_silencio - 0.9) },
    { id: "a0", pos: T, texto: "NINGUÉM EMBAIXO", tom: "acento", p: ate(c.a_casa - 0.2, c.a_terreo - 0.1) },
    { id: "a1", pos: T, texto: "O TÉRREO", tom: "acento", p: ate(c.a_terreo + 0.1, c.a_garagem - 0.7) },
    { id: "a2", pos: T, texto: "SOBRE A GARAGEM", tom: "acento", p: ate(c.a_garagem - 0.5, c.a_quarto - 0.9) },
    { id: "a3", pos: T, texto: "LONGE DA PAREDE", tom: "acento", p: ate(c.a_planta - 0.2, c.a_regra - 1.2) },
    { id: "a4", pos: T, texto: "DESÇA E ESCUTE", tom: "alerta", p: ate(c.a_desce - 0.2, c.a_espuma - 1.2) },
    { id: "a5", pos: T, texto: "NÃO FAZ MILAGRE", tom: "alerta", p: ate(c.a_espuma + 1.0, c.a_combina - 3.4) },
    { id: "d1", pos: T, texto: "GARAGEM EMBAIXO", tom: "acento", p: ate(c.d_certo - 0.4, c.cta_quer - 0.3) },
  ];
};
