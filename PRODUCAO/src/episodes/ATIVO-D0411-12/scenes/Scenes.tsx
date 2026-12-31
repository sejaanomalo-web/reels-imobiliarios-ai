import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Casa, Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0411-12 — "E se um escorpião aparecesse na sala?" (grade 11/04/2027 · 12h · E SE…? · Maquete 3D).
 * Escorpião no tapete → andar alto → canos e ralo → entradas acesas → tampa → vão → buraco → mato → zelador → veneno → vigilância → hospital → custa pouco → fresta.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "tensao", chip: "HIPÓTESE", titulo: <>E se ele <G>aparecesse?</G></> },
  { de: ini(tl, "alto") + 0.1, atm: "explicacao", chip: "ANDAR ALTO", titulo: <>Limpo <G>e pintado</G></> },
  { de: ini(tl, "canos") + 0.1, atm: "tensao", chip: "O CAMINHO", titulo: <>Sobe <G>por dentro</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A CAUSA", titulo: <>Não é <G>sujeira</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "OLHE 1", titulo: <>A tampa <G>fecha?</G></> },
  { de: c.a_vao - 0.7, atm: "explicacao", chip: "OLHE 2", titulo: <>Vão <G>na porta</G></> },
  { de: c.a_buraco - 1.5, atm: "explicacao", chip: "OLHE 3", titulo: <>Buraco <G>da pia</G></> },
  { de: c.a_mato - 1.3, atm: "explicacao", chip: "OLHE 4", titulo: <>Terreno <G>ao lado</G></> },
  { de: c.a_zelador - 0.8, atm: "dilema", chip: "PERGUNTE", titulo: <>Já apareceu <G>aqui?</G></> },
  { de: c.a_veneno - 0.8, atm: "tensao", chip: "NÃO FAÇA", titulo: <>Nada de <G>veneno</G></> },
  { de: c.a_vigilancia - 0.9, atm: "solucao", chip: "QUEM CHAMAR", titulo: <>Ligue para <G>a prefeitura</G></> },
  { de: c.a_hospital - 2.9, atm: "tensao", chip: "PICOU?", titulo: <>Hospital <G>na hora</G></> },
  { de: c.a_pouco - 2.1, atm: "solucao", chip: "O CONSERTO", titulo: <>Custa <G>pouco</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A LIÇÃO", titulo: <>Basta <G>uma fresta</G></> },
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
  { t: c.h_escorpiao, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_sala, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_pintado, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_alto, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_canos, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_ralo, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_sujeira, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_entrada, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_tampa, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_vao, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_buraco, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_mato, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_zelador, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cliente, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_veneno, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_vigilancia, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_hospital, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_crianca, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_pouco, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_bicho, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_fresta, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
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
/** Escorpião de miniatura (cabeça em +x, base em 0): `k` cor, `t` mexe a cauda. */
export const Esc: React.FC<{ k?: string; t: number }> = ({ k = AL, t }) => <group>{[-0.3, -0.12, 0.08].map((x, i) => <mesh key={x} position={[x, 0.14, 0]} scale={[1, 0.62, 0.9 + i * 0.12]}><sphereGeometry args={[0.15, 20, 16]} /><Mt cor={k} b={0.7} /></mesh>)}{[0, 1, 2, 3, 4].map((i) => { const a = 0.5 + i * 0.52, m = 0.03 * Math.sin(t * 3 + i); return <mesh key={i} position={[-0.42 - 0.3 * Math.sin(a) + (i > 2 ? (i - 2) * 0.13 : 0), 0.16 + i * 0.15 + m, 0]}><sphereGeometry args={[0.118 - i * 0.008, 18, 16]} /><Mt cor={k} b={0.7} /></mesh>; })}<mesh position={[-0.23, 0.8 + 0.03 * Math.sin(t * 3 + 4), 0]} rotation={[0, 0, -2.0]}><coneGeometry args={[0.07, 0.24, 14]} /><Mt cor="#2C3444" b={0.4} /></mesh>{[-1, 1].map((q) => <group key={q}><Cb p={[0.28, 0.12, q * 0.2]} a={[0.26, 0.06, 0.06]} cor={k} b={0.7} r={[0, q * -0.7, 0]} /><mesh position={[0.44, 0.13, q * 0.3]} scale={[1.3, 0.6, 0.8]}><sphereGeometry args={[0.1, 16, 14]} /><Mt cor={k} b={0.7} /></mesh>{[-0.26, -0.1, 0.06].map((x) => <Cb key={x} p={[x, 0.08, q * 0.24]} a={[0.05, 0.05, 0.28]} cor={k} b={0.6} r={[q * 0.35, 0, 0]} />)}</group>)}</group>;
/** Cômodo com duas paredes baixas (piso em 0, 3,4 × 2,2). */
const Cmd: React.FC<{ k?: string }> = ({ k = PAPEL }) => <group><Cb p={[0, 0.03, 0]} a={[3.5, 0.06, 2.3]} cor="#8E9096" b={0.25} /><Cb p={[0, 0.72, -1.1]} a={[3.5, 1.4, 0.1]} cor={k} b={0.35} /><Cb p={[-1.72, 0.72, 0]} a={[0.1, 1.4, 2.2]} cor={k} b={0.25} /></group>;
/** Ralo no piso: `f` 0–1 tampa fechando, `k` cor. */
const Rlo: React.FC<{ f: number; k: string; s?: number }> = ({ f, k, s = 1 }) => <group scale={s}><mesh position={[0, 0.05, 0]}><cylinderGeometry args={[0.44, 0.44, 0.08, 36]} /><Mt cor="#C9CDD4" b={0.4} /></mesh><mesh position={[0, 0.095, 0]}><cylinderGeometry args={[0.33, 0.33, 0.02, 36]} /><Mt cor="#2C3444" b={0.1} /></mesh><group position={[-0.44, 0.12, 0]} rotation={[0, 0, 1.75 * (1 - f)]}><mesh position={[0.44, 0.02, 0]}><cylinderGeometry args={[0.4, 0.4, 0.06, 36]} /><Mt cor={k} b={0.9} /></mesh></group></group>;
/** Porta na parede (base em 0): `v` cor do vão embaixo, `f` 0–1 vedação. */
const Prt: React.FC<{ v: string; f?: number }> = ({ v, f = 0 }) => <group>{[-0.5, 0.5].map((x) => <Cb key={x} p={[x, 0.85, 0]} a={[0.12, 1.7, 0.2]} cor="#C9CDD4" b={0.35} />)}<Cb p={[0, 1.74, 0]} a={[1.12, 0.12, 0.2]} cor="#C9CDD4" b={0.35} /><Cb p={[0, 0.96, 0]} a={[0.86, 1.46, 0.1]} cor="#6E86B0" b={0.4} /><mesh position={[0.3, 0.9, 0.09]}><sphereGeometry args={[0.06, 16, 14]} /><Mt cor="#F4F4F2" b={0.6} /></mesh><Cb p={[0, 0.12, 0]} a={[0.86, 0.18, 0.06]} cor={v} b={1.2} />{f > 0 ? <Cb p={[0, 0.12, 0.1]} a={[0.86 * f, 0.18, 0.08]} cor={A.hex} b={1} /> : null}</group>;
/** Prédio de cinco andares com o cano à vista (base em 0): `h` altura do bicho 0–1. */
const Cor5: React.FC<{ al: string; cn: string }> = ({ al, cn }) => <group>{[0, 1, 2, 3, 4].map((i) => <group key={i} position={[0, 0.2 + i * 0.42, 0]}><Cb p={[0.22, 0, 0]} a={[1.5, 0.38, 1.0]} cor={i === 4 ? al : PAPEL} b={i === 4 && al !== PAPEL ? 0.85 : 0.4} />{[-0.2, 0.22, 0.64].map((x) => <Cb key={x} p={[x, 0.02, 0.505]} a={[0.24, 0.2, 0.03]} cor="#2C3444" b={0.08} />)}</group>)}<Cb p={[0.22, 2.16, 0]} a={[1.6, 0.08, 1.1]} cor="#59606E" b={0.15} /><Cb p={[-0.74, 1.05, 0.2]} a={[0.16, 2.1, 0.16]} cor={cn} b={cn === AL ? 1 : 0.4} /></group>;
/** Prédio com cruz: hospital. */
const Hsp: React.FC<{ k: string }> = ({ k }) => <group><Cb p={[0, 0.65, 0]} a={[1.5, 1.3, 0.9]} cor={PAPEL} b={0.45} /><Cb p={[0, 1.34, 0]} a={[1.6, 0.08, 1.0]} cor="#8E9096" b={0.2} /><Cb p={[0, 0.88, 0.47]} a={[0.16, 0.56, 0.06]} cor={k} b={1.1} /><Cb p={[0, 0.88, 0.475]} a={[0.56, 0.16, 0.06]} cor={k} b={1.1} /><Cb p={[0, 0.2, 0.46]} a={[0.36, 0.4, 0.04]} cor="#2C3444" b={0.2} /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iL = ini(tl, "alto") - 0.05, iC = ini(tl, "canos") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iO = c.a_vao - 0.8, iB = c.a_buraco - 1.6, iM = c.a_mato - 1.4, iZ = c.a_zelador - 0.9, iN = c.a_veneno - 0.9, iG = c.a_vigilancia - 1.0, iP = c.a_hospital - 3.0, iK = c.a_pouco - 2.2, iD = ini(tl, "desfecho") - 0.05;
  const ac = (k: number) => t > k - 0.3;
  const RT: V3 = [0, -0.24, 0];
  const sb = prog(t, iC + 0.5, Math.max(0.8, c.p_ralo - iC - 0.8), ease.inOut);
  const ex = prog(t, c.a_veneno + 0.6, 1.0, ease.out);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iL ? <group position={[0, 0.08, 0]} rotation={RT}><Cmd /><Cb p={[0.1, 0.08, 0.2]} a={[2.2, 0.04, 1.2]} cor="#6E86B0" b={0.35} /><Cb p={[-0.6, 0.36, -0.75]} a={[1.5, 0.3, 0.5]} cor="#C9CDD4" b={0.35} /><Cb p={[-0.6, 0.62, -0.96]} a={[1.5, 0.5, 0.16]} cor="#C9CDD4" b={0.35} /><group position={[-0.5 + 0.7 * prog(t, 0, 2.2, ease.out), 0.1, 0.3]} scale={1.05}><Esc t={t} /></group><Boneco pos={[1.45, 0.06, -0.4]} rot={-0.7} escala={0.9} surge={prog(t, c.h_sala - 0.4, 0.4, ease.out)} acende={0.6} mat="argila" pose="bracos" /></group> : null}
        {t > iL && t < iC ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.3, 0, 0]}><Cor5 al={ac(c.t_alto) ? A.hex : ac(c.t_pintado) ? "#6E86B0" : PAPEL} cn="#C9CDD4" /></group><Boneco pos={[1.45, 0, 0.5]} rot={-0.6} escala={0.95} surge={1} acende={0.6} mat="argila" pose={ac(c.t_alto) ? "aponta" : "pe"} /></group> : null}
        {t > iC && t < iV ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0.35, 0, -0.1]}><Cor5 al={ac(c.p_ralo) ? AL : PAPEL} cn={ac(c.p_canos) ? AL : "#C9CDD4"} /></group><group position={[-0.39, 0.4 + 1.4 * sb, 0.19]} rotation={[Math.PI / 2, 0, 0]} scale={0.72}><group rotation={[0, Math.PI / 2, 0]}><Esc t={t} /></group></group></group> : null}
        {t > iV && t < iA ? <group position={[0, 0.08, 0]} rotation={RT}><Cmd /><group position={[0.75, 0.06, -0.98]} scale={0.72}><Prt v={ac(c.v_entrada) ? AL : "#2C3444"} /></group><group position={[-0.6, 0.06, 0.35]} scale={0.8}><Rlo f={0} k="#C9CDD4" /></group>{ac(c.v_entrada) ? <mesh position={[-0.6, 0.17, 0.35]}><cylinderGeometry args={[0.27, 0.27, 0.03, 32]} /><Mt cor={AL} b={1.3} /></mesh> : null}<mesh position={[-0.9, 0.75, -1.03]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.16, 0.16, 0.06, 28]} /><Mt cor={ac(c.v_entrada) ? AL : "#2C3444"} b={ac(c.v_entrada) ? 1.3 : 0.2} /></mesh><Boneco pos={[1.35, 0.06, 0.65]} rot={-0.8} escala={0.9} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /></group> : null}
        {t > iA && t < iO ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.5, 0, 0.1]}><Rlo f={prog(t, c.a_tampa - 0.2, 0.6, ease.inOut)} k={A.hex} s={1.9} /></group><Boneco pos={[1.5, 0, 0.4]} rot={-0.8} escala={1.05} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /></group> : null}
        {t > iO && t < iB ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.45, 0, -0.3]} scale={1.22}><Prt v={ac(c.a_vao) ? AL : "#2C3444"} /></group><Boneco pos={[1.4, 0, 0.4]} rot={-0.8} escala={1.05} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /></group> : null}
        {t > iB && t < iM ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.95, -0.9]} a={[3.5, 1.9, 0.12]} cor={PAPEL} b={0.35} /><Cb p={[-0.4, 1.3, -0.5]} a={[1.6, 0.14, 0.8]} cor="#C9CDD4" b={0.4} /><Cb p={[-0.4, 1.46, -0.72]} a={[0.08, 0.3, 0.08]} cor="#8E9096" b={0.4} /><mesh position={[-0.4, 0.98, -0.5]}><cylinderGeometry args={[0.08, 0.08, 0.6, 20]} /><Mt cor="#8E9096" b={0.4} /></mesh><mesh position={[-0.4, 0.68, -0.7]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.08, 0.08, 0.5, 20]} /><Mt cor="#8E9096" b={0.4} /></mesh><mesh position={[-0.4, 0.68, -0.82]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.3, 0.3, 0.05, 32]} /><Mt cor={ac(c.a_buraco) ? AL : "#2C3444"} b={ac(c.a_buraco) ? 1.3 : 0.15} /></mesh><Boneco pos={[1.4, 0, 0.4]} rot={-0.8} escala={1.05} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /></group> : null}
        {t > iM && t < iZ ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-1.1, 0, -0.2]} scale={0.8}><Casa pos={[0, 0, 0]} /></group><Cb p={[0.75, 0.04, 0]} a={[2.2, 0.08, 2.3]} cor={ac(c.a_mato) ? AL : "#8E9096"} b={ac(c.a_mato) ? 0.5 : 0.2} />{Array.from({ length: 22 }, (_, i) => <Cb key={i} p={[-0.2 + ((i * 7) % 11) * 0.18, 0.28, -0.95 + ((i * 5) % 9) * 0.23]} a={[0.05, 0.4 + (i % 3) * 0.12, 0.05]} cor="#C9CDD4" b={0.35} r={[0, 0, ((i % 5) - 2) * 0.14]} />)}{[[0.6, 0.2], [0.95, 0.35], [0.78, -0.1]].map(([x, z], i) => <Cb key={i} p={[x, 0.2, z]} a={[0.36, 0.24, 0.28]} cor="#59606E" b={0.3} r={[0.2 * i, 0.5 * i, 0.15]} />)}</group> : null}
        {t > iZ && t < iN ? <group position={[0, 0.08, 0]} rotation={RT}><Boneco pos={[-1.35, 0, 0.35]} rot={0.7} escala={1.12} surge={1} gravata acende={0.95} mat="aceso" pose="aponta" /><Boneco pos={[0.1, 0, 0]} rot={0} escala={1.12} surge={1} acende={0.5} mat="grafite" pose="pe" /><group position={[-0.55, 0, 0.95]} scale={0.6}><Esc t={t} k={ac(c.a_zelador) ? AL : "#8E9096"} /></group>{t > c.a_cliente - 0.4 ? <Boneco pos={[1.45, 0, 0.35]} rot={-0.7} escala={1.05} surge={prog(t, c.a_cliente - 0.4, 0.4, ease.out)} acende={0.6} mat="argila" pose="pe" /> : null}</group> : null}
        {t > iN && t < iG ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-1.15, 0, 0]}><mesh position={[0, 0.55, 0]}><cylinderGeometry args={[0.3, 0.3, 1.1, 32]} /><Mt cor={ac(c.a_veneno) ? AL : "#C9CDD4"} b={0.6} /></mesh><mesh position={[0, 1.2, 0]}><cylinderGeometry args={[0.14, 0.24, 0.2, 28]} /><Mt cor="#8E9096" b={0.4} /></mesh><Cb p={[0.06, 1.38, 0]} a={[0.3, 0.16, 0.16]} cor="#F4F4F2" b={0.5} /></group>{ac(c.a_veneno) ? [0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[-0.72 + i * 0.2, 1.38 + 0.05 * Math.sin(t * 6 + i), 0.02 * i]}><sphereGeometry args={[0.05 + i * 0.022, 16, 12]} /><Mt cor="#C9CDD4" b={0.4} /></mesh>) : null}{[[1.25, 0.75, 0.4], [1.3, -0.75, -0.5], [-0.25, 0.95, 2.4]].map(([x, z, r], i) => <group key={i} position={[0.55 + (x - 0.55) * ex, 0, z * ex]} rotation={[0, r * ex, 0]} scale={0.72}><Esc t={t + i} /></group>)}</group> : null}
        {t > iG && t < iP ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0.75, 0, -0.35]} scale={1.05}><Cb p={[0, 0.6, 0]} a={[1.7, 1.2, 0.9]} cor={PAPEL} b={0.45} /><Cb p={[0, 1.28, 0]} a={[1.9, 0.16, 1.05]} cor={ac(c.a_vigilancia) ? A.hex : "#C9CDD4"} b={0.8} />{[-0.6, -0.2, 0.2, 0.6].map((x) => <mesh key={x} position={[x, 0.6, 0.55]}><cylinderGeometry args={[0.07, 0.07, 1.2, 18]} /><Mt cor="#F4F4F2" b={0.5} /></mesh>)}</group><group position={[-1.2, 0.72, 0.2]} rotation={[-0.1, 0.35, 0]}><Cb p={[0, 0, 0]} a={[0.7, 1.3, 0.1]} cor="#2C3444" b={0.3} /><Cb p={[0, 0, 0.06]} a={[0.6, 1.1, 0.02]} cor={ac(c.a_vigilancia) ? A.hex : "#F4F4F2"} b={0.7} />{[0, 1, 2].map((r) => [0, 1, 2].map((q) => <Cb key={`${r}${q}`} p={[-0.17 + q * 0.17, 0.22 - r * 0.2, 0.08]} a={[0.1, 0.1, 0.02]} cor="#2C3444" b={0.2} />))}</group></group> : null}
        {t > iP && t < iK ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[0.7, 0, -0.35]} scale={1.18}><Hsp k={ac(c.a_hospital) ? A.hex : AL} /></group><Boneco pos={[-1.35 + 0.35 * prog(t, c.a_hospital - 0.4, 0.8, ease.inOut), 0, 0.45]} rot={0.8} escala={1.05} surge={1} acende={0.6} mat="argila" pose="pe" />{ac(c.a_crianca) ? <Boneco pos={[-0.45, 0, 0.8]} rot={0.8} escala={0.62 * Math.max(0.05, prog(t, c.a_crianca - 0.3, 0.35, ease.out))} surge={1} acende={0.95} mat="aceso" pose="bracos" /> : null}</group> : null}
        {t > iK && t < iD ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.95, 0, 0.35]}><Rlo f={prog(t, iK + 0.5, 0.5, ease.inOut)} k={A.hex} s={1.25} /></group><group position={[0.75, 0, -0.35]} scale={1.05}><Prt v="#2C3444" f={prog(t, iK + 1.1, 0.5, ease.out)} /></group>{ac(c.a_pouco) ? [0, 1].map((i) => <mesh key={i} position={[-0.05, 0.08 + i * 0.1, 0.85]}><cylinderGeometry args={[0.24, 0.24, 0.08, 30]} /><Mt cor="#C9CDD4" b={0.7} /></mesh>) : null}</group> : null}
        {t > iD ? <group position={[0, 0.08, 0]} rotation={RT}><Cmd /><group position={[0.6, 0.06, -0.95]} scale={0.86}><Prt v={ac(c.d_fresta) ? A.hex : AL} /></group><group position={[-0.5, 0.06, 0.4]} rotation={[0, 0.5, 0]} scale={0.95}><Esc t={t} k={ac(c.d_bicho) ? AL : "#8E9096"} /></group></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iK ? 0.5 : 0} />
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
    { id: "h1", pos: T, texto: "NA SALA?", tom: "alerta", p: ate(c.h_sala - 0.1, c.t_pintado - 1.3) },
    { id: "t1", pos: T, texto: "LÁ NO ALTO?", tom: "acento", p: ate(c.t_alto - 0.1, c.p_canos - 2.7) },
    { id: "p1", pos: T, texto: "PELO CANO", tom: "alerta", p: ate(c.p_canos - 0.2, c.p_ralo - 0.5) },
    { id: "p2", pos: T, texto: "SAI PELO RALO", tom: "alerta", p: ate(c.p_ralo - 0.2, c.v_sujeira - 0.8) },
    { id: "v1", pos: T, texto: "SÃO ENTRADAS", tom: "alerta", p: ate(c.v_entrada - 0.2, c.a_tampa - 3.0) },
    { id: "a0", pos: T, texto: "RALO QUE FECHA", tom: "acento", p: ate(c.a_tampa, c.a_vao - 1.0) },
    { id: "a1", pos: T, texto: "ENTRA POR BAIXO", tom: "alerta", p: ate(c.a_vao, c.a_buraco - 1.8) },
    { id: "a2", pos: T, texto: "BURACO ABERTO", tom: "alerta", p: ate(c.a_buraco - 0.1, c.a_mato - 1.6) },
    { id: "a3", pos: T, texto: "MATO E ENTULHO", tom: "alerta", p: ate(c.a_mato - 0.1, c.a_zelador - 1.1) },
    { id: "a4", pos: T, texto: "PERGUNTE AO ZELADOR", tom: "acento", p: ate(c.a_zelador - 0.1, c.a_cliente - 0.5) },
    { id: "a5", pos: T, texto: "CONTE AO CLIENTE", tom: "acento", p: ate(c.a_cliente - 0.1, c.a_veneno - 1.1) },
    { id: "a6", pos: T, texto: "PODE ESPALHAR", tom: "alerta", p: ate(c.a_veneno + 0.6, c.a_vigilancia - 1.2) },
    { id: "a7", pos: T, texto: "VIGILÂNCIA EM SAÚDE", tom: "acento", p: ate(c.a_vigilancia - 0.1, c.a_hospital - 3.2) },
    { id: "a8", pos: T, texto: "ÁGUA E SABÃO", tom: "alerta", p: ate(c.a_hospital - 1.7, c.a_hospital - 0.5) },
    { id: "a9", pos: T, texto: "NÃO ESPERE", tom: "alerta", p: ate(c.a_hospital - 0.1, c.a_pouco - 2.4) },
    { id: "b1", pos: T, texto: "TAMPA E VEDA-PORTA", tom: "acento", p: ate(c.a_pouco - 1.4, c.d_bicho - 1.6) },
    { id: "z1", pos: T, texto: "FECHE A FRESTA", tom: "acento", p: ate(c.d_fresta - 0.2, c.cta_quer + 0.1) },
  ];
};
