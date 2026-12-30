import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0321-12 — "E se tiver dinheiro na parede?" (grade 21/03/2027 · 12h · E SE…? · Maquete 3D).
 * Parede que abre e deixa cair os maços → casa com escritura → baú antigo → mala com nome que volta para a família → casa × caixa esquecida → última volta com o dono → forro, armário e garagem → joia, foto e documento → família da herança → recibo da chave → obra parada → casa que mudou × caixa que volta.
 * Hipótese ilustrativa; cédulas sem valor nem desenho real. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>E se <G>tiver dinheiro?</G></> },
  { de: ini(tl, "escritura") + 0.1, atm: "explicacao", chip: "ESTÁ NO PAPEL", titulo: <>A casa <G>é dele</G></> },
  { de: ini(tl, "lei") + 0.1, atm: "dilema", chip: "NA LEI", titulo: <>O que é <G>tesouro?</G></> },
  { de: c.p_familia - 3.3, atm: "explicacao", chip: "DÁ PARA SABER?", titulo: <>Tem <G>um nome</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "SÃO DUAS COISAS", titulo: <>Casa <G>e caixa</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "solucao", chip: "ANTES DA CHAVE", titulo: <>A última <G>volta</G></> },
  { de: c.a_forro - 1.75, atm: "explicacao", chip: "COM O DONO", titulo: <>Abra <G>tudo</G></> },
  { de: c.a_joia - 0.4, atm: "dilema", chip: "APARECEU?", titulo: <>Devolva <G>na hora</G></> },
  { de: c.a_heranca - 1.15, atm: "explicacao", chip: "SE FOR HERANÇA", titulo: <>Chame <G>a família</G></> },
  { de: c.a_recibo - 1.2, atm: "solucao", chip: "NA ENTREGA", titulo: <>Escreva <G>no recibo</G></> },
  { de: c.a_obra - 1.95, atm: "tensao", chip: "E SE FOR DEPOIS?", titulo: <>Pare <G>e fotografe</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>O que <G>mudou</G></> },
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
  { t: c.h_parede, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_dinheiro, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_comprou, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_certo, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_antiga, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_lembra, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_familia, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_compra, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_esqueceu, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_volta, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_forro, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_garagem, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_joia, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_heranca, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_recibo, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_obra, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_crime, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_mudou, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_esquecido, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Folha em pé (0,85 × 1,15): `k` cor do cabeçalho. */
const Flh: React.FC<{ k?: string }> = ({ k = "#8E9096" }) => <group><Cb p={[0, 0.6, 0]} a={[0.85, 1.15, 0.06]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.06, 0.04]} a={[0.85, 0.22, 0.03]} cor={k} b={k === "#8E9096" ? 0.2 : 0.9} />{[0.8, 0.64, 0.48, 0.34].map((y) => <Cb key={y} p={[0, y, 0.04]} a={[0.62, 0.05, 0.02]} cor="#8E9096" b={0.2} />)}</group>;
/** Maço de notas com cinta (0,42 × 0,13). */
export const Mac: React.FC<{ p: V3; r?: V3; s?: number }> = ({ p, r = [0, 0, 0], s = 1 }) => <group position={p} rotation={r} scale={s}><Cb p={[0, 0.07, 0]} a={[0.44, 0.13, 0.24]} cor={A.hex} b={0.75} /><Cb p={[0, 0.07, 0]} a={[0.11, 0.145, 0.255]} cor={PAPEL} b={0.7} /></group>;
/** Parede de tijolos (2,5 × 1,9): `ab` 0–1 abre o buraco. */
export const Par: React.FC<{ ab: number }> = ({ ab }) => <group>{Array.from({ length: 8 }, (_, j) => Array.from({ length: 6 }, (_, i) => { const x = -1.05 + i * 0.42 + (j % 2 ? 0.1 : -0.1), y = 0.12 + j * 0.235, fura = Math.abs(x) < 0.55 && j >= 3 && j <= 5; const d = fura ? ab : 0; return d > 0.98 ? null : <Cb key={`${i}${j}`} p={[x, y - d * 0.5, d * 0.9]} a={[0.395 * (1 - 0.6 * d), 0.21 * (1 - 0.6 * d), 0.3 * (1 - 0.6 * d)]} cor={(i + j) % 3 === 0 ? "#A3A8B2" : "#8E9096"} b={0.16} />; }))}<Cb p={[0, 1.0, -0.2]} a={[1.5, 0.85, 0.06]} cor="#2C3444" b={0.05} /></group>;
/** Baú antigo (1,3 × 0,95): `ab` 0–1 abre a tampa. */
const Bau: React.FC<{ ab: number; k: string }> = ({ ab, k }) => <group><Cb p={[0, 0.34, 0]} a={[1.35, 0.66, 0.8]} cor="#6E7480" b={0.18} />{[-0.52, 0, 0.52].map((x) => <Cb key={x} p={[x, 0.34, 0.405]} a={[0.1, 0.66, 0.03]} cor="#C9CDD4" b={0.35} />)}{ab > 0.3 ? <Cb p={[0, 0.68, 0]} a={[1.2, 0.08, 0.66]} cor={k} b={0.95} /> : null}<group position={[0, 0.68, -0.4]} rotation={[-1.15 * ab, 0, 0]}><Cb p={[0, 0.16, 0.4]} a={[1.35, 0.3, 0.8]} cor="#8E9096" b={0.18} /><Cb p={[0, 0.06, 0.82]} a={[0.22, 0.24, 0.05]} cor={PAPEL} b={0.7} /></group></group>;
/** Mala com etiqueta de nome: `k` cor da etiqueta. */
const Mal: React.FC<{ k: string }> = ({ k }) => <group><Cb p={[0, 0.45, 0]} a={[1.15, 0.85, 0.36]} cor="#8E9096" b={0.16} /><Cb p={[0, 0.98, 0]} a={[0.42, 0.07, 0.1]} cor="#C9CDD4" />{[-0.18, 0.18].map((x) => <Cb key={x} p={[x, 0.92, 0]} a={[0.06, 0.14, 0.1]} cor="#C9CDD4" />)}<Cb p={[0, 0.46, 0.2]} a={[0.74, 0.42, 0.03]} cor={k} b={0.85} /><Cb p={[0, 0.54, 0.22]} a={[0.54, 0.06, 0.02]} cor="#2C3444" /><Cb p={[-0.08, 0.41, 0.22]} a={[0.38, 0.06, 0.02]} cor="#2C3444" /></group>;
/** Caixa esquecida, fechada com fita. */
const Cxe: React.FC<{ k: string; b?: number }> = ({ k, b = 0.8 }) => <group><Cb p={[0, 0.36, 0]} a={[0.95, 0.7, 0.75]} cor={k} b={b} /><Cb p={[0, 0.72, 0]} a={[0.2, 0.03, 0.76]} cor={PAPEL} b={0.7} /><Cb p={[0, 0.58, 0.385]} a={[0.2, 0.28, 0.02]} cor={PAPEL} b={0.7} /></group>;
/** Forro com alçapão e escada: `on` acende. */
const Frr: React.FC<{ on: boolean; ab: number }> = ({ on, ab }) => <group><Cb p={[0, 1.45, 0]} a={[1.15, 0.12, 0.9]} cor="#C9CDD4" b={0.25} /><Cb p={[0, 1.38, 0.1]} a={[0.55, 0.05, 0.55]} cor={on ? A.hex : "#59606E"} b={on ? 1 : 0.1} />{ab > 0.05 ? [0, 1, 2, 3, 4].map((i) => <Cb key={i} p={[0, 0.2 + i * 0.24, 0.25]} a={[0.42 * ab, 0.05, 0.08]} cor={on ? A.hex : "#8E9096"} b={0.6} />) : null}{[-0.22, 0.22].map((x) => <Cb key={x} p={[x, 0.68, 0.25]} a={[0.06, 1.3, 0.08]} cor="#8E9096" b={0.2} />)}</group>;
/** Armário aberto: `on` fundo aceso. */
const Arm: React.FC<{ on: boolean; ab: number }> = ({ on, ab }) => <group><Cb p={[0, 0.76, -0.1]} a={[0.95, 1.5, 0.4]} cor="#6E7480" b={0.15} /><Cb p={[0, 0.76, 0.11]} a={[0.82, 1.36, 0.03]} cor={on ? A.hex : "#2C3444"} b={on ? 0.8 : 0.08} />{[0.45, 0.85, 1.2].map((y) => <Cb key={y} p={[0, y, 0.15]} a={[0.82, 0.04, 0.1]} cor="#C9CDD4" b={0.3} />)}{[-1, 1].map((l) => <group key={l} position={[l * 0.47, 0.76, 0.14]} rotation={[0, l * 1.9 * ab, 0]}><Cb p={[-l * 0.23, 0, 0.03]} a={[0.45, 1.46, 0.05]} cor="#A3A8B2" b={0.2} /></group>)}</group>;
/** Garagem com portão que sobe. */
const Gar: React.FC<{ on: boolean; ab: number }> = ({ on, ab }) => <group>{[-0.52, 0.52].map((x) => <Cb key={x} p={[x, 0.65, 0]} a={[0.12, 1.3, 0.2]} cor="#C9CDD4" b={0.3} />)}<Cb p={[0, 1.36, 0]} a={[1.18, 0.14, 0.22]} cor={on ? A.hex : "#8E9096"} b={on ? 0.9 : 0.15} />{[0, 1, 2, 3, 4].map((i) => { const y = 0.14 + i * 0.24 + ab * 0.85; return y > 1.25 ? null : <Cb key={i} p={[0, y, 0]} a={[0.92, 0.19, 0.06]} cor={on ? A.hex : "#8E9096"} b={on ? 0.6 : 0.15} />; })}</group>;
/** Anel com pedra, em pé. */
const Anl: React.FC<{ on: boolean }> = ({ on }) => <group position={[0, 0.5, 0]}><mesh><torusGeometry args={[0.36, 0.07, 18, 44]} /><Mt cor={on ? A.hex : "#8E9096"} b={on ? 0.85 : 0.2} /></mesh><mesh position={[0, 0.52, 0]} rotation={[0, 0.6, 0]}><octahedronGeometry args={[0.2]} /><Mt cor={PAPEL} b={0.95} /></mesh></group>;
/** Porta-retrato com duas silhuetas. */
const Fto: React.FC<{ on: boolean }> = ({ on }) => <group><Cb p={[0, 0.5, 0]} a={[1.05, 0.95, 0.08]} cor={on ? A.hex : "#8E9096"} b={on ? 0.8 : 0.18} /><Cb p={[0, 0.5, 0.05]} a={[0.84, 0.74, 0.03]} cor={PAPEL} b={0.6} />{[-0.18, 0.18].map((x) => <group key={x}><mesh position={[x, 0.62, 0.09]}><sphereGeometry args={[0.1, 18, 14]} /><Mt cor="#59606E" b={0.1} /></mesh><Cb p={[x, 0.36, 0.08]} a={[0.26, 0.3, 0.04]} cor="#59606E" b={0.1} /></group>)}</group>;
/** Chave deitada de frente. */
const Key: React.FC<{ k: string }> = ({ k }) => <group><mesh position={[-0.28, 0, 0]}><torusGeometry args={[0.18, 0.06, 16, 36]} /><Mt cor={k} b={0.85} /></mesh><Cb p={[0.2, 0, 0]} a={[0.62, 0.1, 0.1]} cor={k} b={0.85} /><Cb p={[0.44, -0.12, 0]} a={[0.09, 0.18, 0.1]} cor={k} b={0.85} /><Cb p={[0.27, -0.1, 0]} a={[0.08, 0.14, 0.1]} cor={k} b={0.85} /></group>;
/** Cavalete de obra parada. */
const Cav: React.FC = () => <group>{[-0.55, 0.55].map((x) => <Cb key={x} p={[x, 0.35, 0]} a={[0.09, 0.7, 0.3]} cor="#C9CDD4" b={0.3} />)}<Cb p={[0, 0.58, 0.1]} a={[1.4, 0.26, 0.07]} cor={AL} b={0.85} />{[-0.45, 0, 0.45].map((x) => <Cb key={x} p={[x, 0.58, 0.145]} a={[0.16, 0.26, 0.02]} cor={PAPEL} b={0.8} r={[0, 0, -0.5]} />)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iE = ini(tl, "escritura") - 0.05, iL = ini(tl, "lei") - 0.05, iM = c.p_familia - 3.35, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iF = c.a_forro - 1.8, iJ = c.a_joia - 0.45, iH = c.a_heranca - 1.2, iR = c.a_recibo - 1.25, iO = c.a_obra - 2.0, iD = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const ac = (k: number) => t > k - 0.3;
  const vai = prog(t, c.p_familia - 0.9, 0.9, ease.inOut), sai = prog(t, c.d_esquecido - 0.7, 1.0, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iE || (t > iO && t < iD) ? <>
          <group position={[0.25, 0.1, -0.45]}><Par ab={t > iO ? 1 : prog(t, c.h_parede - 0.5, 0.7, ease.out)} /></group>
          {[[-0.1, 0], [0.45, 0.25], [0.2, 0.5], [0.72, 0.7]].map(([x, d], i) => { const q = t > iO ? 1 : prog(t, c.h_dinheiro - 0.9 + d, 0.6, ease.linear); return q < 0.03 ? null : <Mac key={i} p={[x + 0.15, 1.0 - 0.88 * q * q + (i === 2 ? 0.14 * q : 0), -0.35 + 0.85 * q]} r={[0, i * 0.7, (1 - q) * 2]} s={1.15} />; })}
          <Boneco pos={[-1.45, 0.1, 0.45]} rot={0.7} escala={1.12} surge={1} gravata={false} acende={0.7} mat="argila" pose={t > iO ? "pe" : ac(c.h_dinheiro) ? "bracos" : "aponta"} />
          {t > iO ? <group position={[1.15, 0.1, 0.85]} scale={Math.max(0.001, pula(c.a_obra))}><Cav /></group> : null}
        </> : null}
        {t > iE && t < iL ? <>
          <Casa pos={[0.75, 0.1, -0.3]} escala={1.3} rot={-0.25} surge={1} acende={ac(c.t_comprou) ? 1 : 0.3} mat={ac(c.t_comprou) ? "aceso" : "argila"} />
          <Boneco pos={[-0.55, 0.1, 0.5]} rot={0.6} escala={1.15} surge={1} gravata={false} acende={0.7} mat="argila" pose={ac(c.t_certo) ? "bracos" : "pe"} />
          <group position={[-1.4, 0.1, 0.1]} rotation={[0, 0.2, 0]} scale={1.05 + 0.15 * pula(c.t_comprou + 1.2)}><Flh k={ac(c.t_comprou + 1.2) ? A.hex : undefined} /></group>
        </> : null}
        {t > iL && t < iM ? <group position={[0, 0.1, 0]} rotation={[0, -0.28, 0]} scale={1.5}><Bau ab={0.15 + 0.85 * prog(t, c.p_antiga - 0.5, 0.7, ease.out)} k={ac(c.p_lembra) ? A.hex : PAPEL} /></group> : null}
        {t > iM && t < iV ? <>
          <group position={[-1.0 + 0.95 * vai, 0.1 + 0.3 * Math.sin(vai * Math.PI), 0.35]} scale={1.05}><Mal k={A.hex} /></group>
          {[[0.95, -0.2, 1.15], [1.5, 0.35, 0.8]].map(([x, z, e], i) => <Boneco key={i} pos={[x, 0.1, z]} rot={-0.7} escala={e} surge={1} gravata={false} acende={0.8} mat={ac(c.p_familia) ? "aceso" : "argila"} pose={ac(c.p_familia) ? "bracos" : "pe"} />)}
        </> : null}
        {t > iV && t < iA ? <>
          <Casa pos={[-0.95, 0.1, -0.2]} escala={1.3} rot={0.2} surge={1} acende={ac(c.v_compra) ? 1 : 0.3} mat={ac(c.v_compra) ? "aceso" : "argila"} />
          <group position={[1.05, 0.1, 0.25]} rotation={[0, -0.3, 0]} scale={1.15 + 0.15 * pula(c.v_esqueceu)}><Cxe k={ac(c.v_esqueceu) ? AL : "#8E9096"} b={ac(c.v_esqueceu) ? 0.85 : 0.15} /></group>
        </> : null}
        {t > iA && t < iF ? <>
          <Casa pos={[0.95, 0.1, -0.45]} escala={1.3} rot={-0.3} surge={1} acende={0.6} mat="argila" />
          <Boneco pos={[-1.3 + 0.5 * prog(t, iA, 3.2, ease.linear), 0.1, 0.55]} rot={0.8} escala={1.2} surge={1} acende={0.8} mat="aceso" pose={ac(c.a_volta) ? "aponta" : "pe"} />
          <Boneco pos={[-0.45 + 0.5 * prog(t, iA, 3.2, ease.linear), 0.1, 0.7]} rot={0.8} escala={1.12} surge={1} gravata={false} acende={0.6} mat="grafite" pose="pe" />
        </> : null}
        {t > iF && t < iJ ? <>
          <group position={[-1.3, 0.1, 0]} scale={1.02}><Frr on={ac(c.a_forro)} ab={prog(t, c.a_forro - 0.3, 0.4, ease.out)} /></group>
          <group position={[0, 0.1, 0]} scale={1.02}><Arm on={ac(c.a_forro + 1.1)} ab={prog(t, c.a_forro + 0.8, 0.45, ease.out)} /></group>
          <group position={[1.32, 0.1, 0.05]} scale={1.02}><Gar on={ac(c.a_garagem)} ab={prog(t, c.a_garagem - 0.3, 0.5, ease.inOut)} /></group>
        </> : null}
        {t > iJ && t < iH ? <>
          <group position={[-1.25, 0.1, 0.1]} scale={1.15 + 0.1 * pula(c.a_joia)}><Anl on={ac(c.a_joia)} /></group>
          <group position={[0.02, 0.1, 0]} scale={1.1}><Fto on={ac(c.a_joia + 0.75)} /></group>
          <group position={[1.3, 0.1, 0.05]} rotation={[0, -0.15, 0]} scale={1.1}><Flh k={ac(c.a_joia + 1.45) ? A.hex : undefined} /></group>
        </> : null}
        {t > iH && t < iR ? <>
          <Casa pos={[-1.05, 0.1, -0.35]} escala={1.25} rot={0.25} surge={1} acende={ac(c.a_heranca) ? 0.9 : 0.2} mat="grafite" />
          {[[0.15, 0.4, 1.1], [0.85, 0.1, 1.25], [1.5, 0.45, 0.95]].map(([x, z, e], i) => <Boneco key={i} pos={[x, 0.1, z]} rot={-0.4} escala={e} surge={1} gravata={false} acende={0.8} mat={ac(c.a_heranca + 0.9 + i * 0.15) ? "aceso" : "argila"} pose="pe" />)}
        </> : null}
        {t > iR && t < iO ? <>
          <group position={[-0.65, 0.1, 0]} rotation={[0, 0.15, 0]} scale={1.65}><Flh k={ac(c.a_recibo) ? A.hex : undefined} />{ac(c.a_recibo + 2.2) ? <group position={[0.2, 0.28, 0.08]}><Cb p={[-0.09, 0, 0]} a={[0.06, 0.2, 0.04]} cor={A.hex} b={1} r={[0, 0, 0.8]} /><Cb p={[0.07, 0.07, 0]} a={[0.06, 0.34, 0.04]} cor={A.hex} b={1} r={[0, 0, -0.6]} /></group> : null}</group>
          <group position={[1.05, 0.9 + 0.05 * Math.sin(t * 2), 0.3]} rotation={[0, -0.25, 0.15]} scale={1.45}><Key k={ac(c.a_recibo + 0.5) ? A.hex : "#C9CDD4"} /></group>
        </> : null}
        {t > iD ? <>
          <Casa pos={[-0.6, 0.1, -0.35]} escala={1.3} rot={0.1} surge={1} acende={ac(c.d_mudou) ? 1 : 0.3} mat={ac(c.d_mudou) ? "aceso" : "argila"} />
          <Boneco pos={[-1.55, 0.1, 0.6]} rot={0.5} escala={1.05} surge={1} gravata={false} acende={0.8} mat="argila" pose={ac(c.d_mudou) ? "bracos" : "pe"} />
          <group position={[0.35 + 0.5 * sai, 0.1, 0.7]} scale={0.85}><Cxe k={ac(c.d_esquecido) ? AL : "#8E9096"} b={ac(c.d_esquecido) ? 0.85 : 0.15} /></group>
          <Boneco pos={[1.55, 0.1, 0.3]} rot={-0.7} escala={1.1} surge={1} gravata={false} acende={0.6} mat="grafite" pose={ac(c.d_esquecido) ? "bracos" : "pe"} />
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={(t > iE && t < iL) || (t > iF && t < iH) || (t > iR && t < iO) ? 0.5 : 0} />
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
    { id: "a1", pos: T, texto: "QUEBROU A PAREDE", tom: "neutra", p: ate(c.h_parede - 0.5, c.h_dinheiro - 0.75) },
    { id: "a2", pos: T, texto: "TINHA DINHEIRO", tom: "acento", p: ate(c.h_dinheiro - 0.35, c.t_comprou - 0.5) },
    { id: "b1", pos: T, texto: "ELE COMPROU A CASA", tom: "acento", p: ate(c.t_comprou - 0.1, c.t_certo - 0.75) },
    { id: "b2", pos: T, texto: "ENTÃO É DELE?", tom: "alerta", p: ate(c.t_certo - 0.4, c.p_antiga - 2.0) },
    { id: "p1", pos: T, texto: "COISA ANTIGA", tom: "neutra", p: ate(c.p_antiga - 0.4, c.p_lembra - 0.75) },
    { id: "p2", pos: T, texto: "NINGUÉM LEMBRA DO DONO", tom: "acento", p: ate(c.p_lembra - 0.35, c.p_familia - 3.4) },
    { id: "p3", pos: T, texto: "SE TEM DONO", tom: "neutra", p: ate(c.p_familia - 3.0, c.p_familia - 0.85) },
    { id: "p4", pos: T, texto: "VOLTA PARA A FAMÍLIA", tom: "acento", p: ate(c.p_familia - 0.45, c.v_compra - 0.6) },
    { id: "v1", pos: T, texto: "COMPROU A CASA", tom: "acento", p: ate(c.v_compra - 0.2, c.v_esqueceu - 0.75) },
    { id: "v2", pos: T, texto: "ISTO, NÃO", tom: "alerta", p: ate(c.v_esqueceu - 0.35, c.a_volta - 1.9) },
    { id: "d1", pos: T, texto: "ANTES DE DAR A CHAVE", tom: "acento", p: ate(c.a_volta - 0.7, c.a_forro - 1.85) },
    { id: "d2", pos: T, texto: "O FORRO", tom: "acento", p: ate(c.a_forro - 0.35, c.a_forro + 0.55) },
    { id: "d3", pos: T, texto: "FUNDO DO ARMÁRIO", tom: "acento", p: ate(c.a_forro + 0.85, c.a_garagem - 0.6) },
    { id: "d4", pos: T, texto: "A GARAGEM", tom: "acento", p: ate(c.a_garagem - 0.25, c.a_joia - 0.5) },
    { id: "d5", pos: T, texto: "NÃO É SEU", tom: "alerta", p: ate(c.a_joia - 0.2, c.a_joia + 1.7) },
    { id: "d6", pos: T, texto: "DEVOLVA NA HORA", tom: "acento", p: ate(c.a_joia + 2.05, c.a_heranca - 1.25) },
    { id: "d7", pos: T, texto: "QUEM GUARDOU SE FOI", tom: "neutra", p: ate(c.a_heranca - 0.5, c.a_heranca + 0.65) },
    { id: "d8", pos: T, texto: "CHAME A FAMÍLIA", tom: "acento", p: ate(c.a_heranca + 1.0, c.a_recibo - 1.3) },
    { id: "d9", pos: T, texto: "RECIBO DA CHAVE", tom: "neutra", p: ate(c.a_recibo - 0.4, c.a_recibo + 1.0) },
    { id: "d10", pos: T, texto: "CONFERIDA E VAZIA", tom: "acento", p: ate(c.a_recibo + 1.4, c.a_obra - 2.05) },
    { id: "d11", pos: T, texto: "PARE A OBRA", tom: "alerta", p: ate(c.a_obra - 0.4, c.a_obra + 0.9) },
    { id: "d12", pos: T, texto: "CHAME UM ADVOGADO", tom: "neutra", p: ate(c.a_obra + 1.25, c.a_crime - 1.3) },
    { id: "d13", pos: T, texto: "PODE SER CRIME", tom: "alerta", p: ate(c.a_crime - 0.9, c.d_mudou - 0.75) },
    { id: "e1", pos: T, texto: "A CASA MUDOU", tom: "acento", p: ate(c.d_mudou - 0.25, c.d_esquecido - 0.8) },
    { id: "e2", pos: T, texto: "O ESQUECIDO, NÃO", tom: "alerta", p: ate(c.d_esquecido - 0.4, c.cta_quer - 0.1) },
  ];
};
