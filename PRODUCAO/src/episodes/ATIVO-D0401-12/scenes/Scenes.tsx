import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0401-12 — "E se o sofá da foto não existisse?" (grade 01/04/2027 · 12h · E SE…? · Maquete 3D).
 * Cliente na porta e sofá que some → tapete, planta e luz somem → computador mobiliando a sala → enfeitar × mudar a parede → aviso na foto → foto cheia e foto vazia → sofá medido na parede → mancha, poste e coluna → mensagem antes da visita → cliente imaginando → sofá no tamanho × sofá gigante.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>E se não <G>existisse?</G></> },
  { de: ini(tl, "vazia") + 0.1, atm: "tensao", chip: "NA VISITA", titulo: <>Só uma <G>sala vazia</G></> },
  { de: ini(tl, "computador") + 0.1, atm: "explicacao", chip: "JÁ ACONTECE", titulo: <>Feito <G>em segundos</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "O LIMITE", titulo: <>Enfeitar <G>ou mudar?</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "REGRA 1", titulo: <>Avise <G>na foto</G></> },
  { de: c.a_vazia - 1.8, atm: "explicacao", chip: "REGRA 2", titulo: <>Mostre <G>a vazia</G></> },
  { de: c.a_tamanho - 1.1, atm: "explicacao", chip: "REGRA 3", titulo: <>O tamanho <G>é real</G></> },
  { de: c.a_mancha - 1.0, atm: "tensao", chip: "NÃO APAGUE", titulo: <>Isso <G>fica</G></> },
  { de: c.a_visita - 0.9, atm: "solucao", chip: "ANTES DA VISITA", titulo: <>Avise <G>de novo</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>Sofá pode, <G>tamanho não</G></> },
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
  { t: c.h_porta, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_sofa, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_tapete, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_vazia, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_computador, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_linda, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_enfeitar, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_enganar, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_avise, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_vazia, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_tamanho, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_caiba, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_mancha, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_poste, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_coluna, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_visita, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_imaginar, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_pode, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_tamanho, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Sofá (base em 0, ~1,5 × 0,75): `k` cor. */
export const Sfa: React.FC<{ k: string; b?: number }> = ({ k, b = 0.6 }) => <group><Cb p={[0, 0.22, 0.06]} a={[1.2, 0.24, 0.6]} cor={k} b={b} /><Cb p={[0, 0.5, -0.2]} a={[1.3, 0.5, 0.2]} cor={k} b={b} />{[-0.7, 0.7].map((x) => <Cb key={x} p={[x, 0.32, 0]} a={[0.2, 0.46, 0.66]} cor={k} b={b} />)}{[-0.6, 0.6].map((x) => <Cb key={x} p={[x, 0.05, 0.2]} a={[0.1, 0.1, 0.1]} cor="#2C3444" b={0.1} />)}</group>;
/** Sala: fundo e lateral (largura 2,7 × altura 1,9), janela opcional. */
export const Sla: React.FC<{ jan?: string; k?: string }> = ({ jan = "#6E86B0", k = PAPEL }) => <group><Cb p={[0, 0.95, -0.7]} a={[2.7, 1.9, 0.1]} cor={k} b={0.4} /><Cb p={[-1.35, 0.95, 0]} a={[0.1, 1.9, 1.5]} cor={k} b={0.3} /><Cb p={[0.72, 1.2, -0.63]} a={[0.8, 0.8, 0.04]} cor="#59606E" b={0.15} /><Cb p={[0.72, 1.2, -0.61]} a={[0.68, 0.68, 0.04]} cor={jan} b={0.55} /><Cb p={[0.72, 1.2, -0.58]} a={[0.05, 0.68, 0.03]} cor="#59606E" b={0.15} /></group>;
/** Tapete, planta e luminária: `n` quantos ainda existem (3 → 0). */
const Enf: React.FC<{ n: number }> = ({ n }) => <group>{n > 2 ? <Cb p={[-0.2, 0.02, 0.35]} a={[1.7, 0.04, 0.8]} cor="#8E9096" b={0.5} /> : null}{n > 1 ? <group position={[1.12, 0, -0.35]}><mesh position={[0, 0.14, 0]}><cylinderGeometry args={[0.16, 0.12, 0.28, 20]} /><Mt cor={PAPEL} b={0.5} /></mesh>{[-0.5, 0, 0.5].map((r) => <Cb key={r} p={[r * 0.34, 0.52, 0]} a={[0.1, 0.56, 0.06]} cor={A.hex} b={0.7} r={[0, 0, -r]} />)}</group> : null}{n > 0 ? <group position={[-1.1, 0, -0.35]}><Cb p={[0, 0.6, 0]} a={[0.05, 1.2, 0.05]} cor="#59606E" b={0.2} /><mesh position={[0, 1.24, 0]}><cylinderGeometry args={[0.12, 0.22, 0.26, 24]} /><Mt cor="#F4F4F2" b={1} /></mesh></group> : null}</group>;
/** Moldura de foto em pé (~1,5 × 1,2) com a sala dentro: `m` com móvel, `f` cor da faixa de aviso. */
const Fto: React.FC<{ m?: string; f?: string; k?: string }> = ({ m, f, k = "#59606E" }) => <group><Cb p={[0, 0.68, 0]} a={[1.56, 1.26, 0.1]} cor={k} b={k === "#59606E" ? 0.15 : 0.9} /><Cb p={[0, 0.68, 0.05]} a={[1.4, 1.1, 0.05]} cor={PAPEL} b={0.45} /><Cb p={[0, 0.26, 0.09]} a={[1.4, 0.26, 0.03]} cor="#8E9096" b={0.25} /><Cb p={[0.4, 0.88, 0.09]} a={[0.36, 0.4, 0.03]} cor="#6E86B0" b={0.4} />{m ? <group position={[-0.24, 0.3, 0.18]} scale={0.5}><Sfa k={m} b={0.8} /></group> : null}{f ? <Cb p={[0, 1.36, 0.1]} a={[1.56, 0.24, 0.12]} cor={f} b={0.9} /> : null}</group>;
/** Computador (base em 0, ~1,9 × 1,6): `n` móveis na tela (0–3). */
const Tla: React.FC<{ n: number; k: string }> = ({ n, k }) => <group><Cb p={[0, 0.05, 0]} a={[0.7, 0.08, 0.42]} cor="#8E9096" b={0.2} /><Cb p={[0, 0.2, 0]} a={[0.14, 0.3, 0.1]} cor="#8E9096" b={0.2} /><Cb p={[0, 0.98, 0]} a={[2.0, 1.32, 0.1]} cor={k} b={k === "#59606E" ? 0.15 : 0.9} /><Cb p={[0, 0.98, 0.05]} a={[1.82, 1.14, 0.05]} cor={PAPEL} b={0.5} /><Cb p={[0, 0.54, 0.09]} a={[1.82, 0.26, 0.03]} cor="#8E9096" b={0.25} />{n > 0 ? <group position={[-0.2, 0.56, 0.2]} scale={0.62}><Sfa k={A.hex} b={0.8} /></group> : null}{n > 1 ? <Cb p={[0.56, 1.24, 0.09]} a={[0.42, 0.34, 0.04]} cor="#6E86B0" b={0.6} /> : null}{n > 2 ? <group position={[0.66, 0.56, 0.16]} scale={0.62}><mesh position={[0, 0.14, 0]}><cylinderGeometry args={[0.16, 0.12, 0.28, 20]} /><Mt cor="#59606E" b={0.3} /></mesh>{[-0.5, 0, 0.5].map((r) => <Cb key={r} p={[r * 0.34, 0.5, 0]} a={[0.1, 0.5, 0.06]} cor={A.hex} b={0.7} r={[0, 0, -r]} />)}</group> : null}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iV = ini(tl, "vazia") - 0.05, iC = ini(tl, "computador") - 0.05, iW = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iF = c.a_vazia - 1.8, iT = c.a_tamanho - 1.1, iM = c.a_mancha - 1.0, iS = c.a_visita - 0.9, iI = c.a_imaginar - 1.7, iZ = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const ac = (k: number) => t > k - 0.3;
  const kk = (k: number) => (ac(k) ? A.hex : "#C9CDD4");
  const al = (k: number) => (ac(k) ? AL : "#C9CDD4");
  const RT: V3 = [0, -0.24, 0];
  const some = 1 - prog(t, c.h_sofa + 0.55, 0.45, ease.in);
  const larg = prog(t, c.v_enganar - 1.1, 0.7, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iV ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.35, 0, 0]}><Sla /><Enf n={3} />{some > 0.02 ? <group position={[-0.25, 0, -0.1]} scale={some}><Sfa k={ac(c.h_sofa) ? AL : A.hex} b={0.8} /></group> : <Cb p={[-0.25, 0.05, -0.1]} a={[1.5, 0.03, 0.66]} cor={AL} b={0.9} />}</group><Boneco pos={[1.45, 0, 0.6]} rot={-0.7} escala={1.02} surge={pula(c.h_porta)} acende={0.6} mat="argila" pose="aponta" /></group> : null}
        {t > iV && t < iC ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.35, 0, 0]}><Sla jan={t > c.t_tapete + 2.2 ? "#2C3444" : "#6E86B0"} /><Enf n={3 - (t > c.t_tapete - 0.1 ? 1 : 0) - (t > c.t_tapete + 0.8 ? 1 : 0) - (t > c.t_tapete + 1.8 ? 1 : 0)} /></group><Boneco pos={[1.3 - 1.0 * prog(t, c.t_vazia - 1.4, 1.2, ease.inOut), 0, 0.5]} rot={-0.5} escala={1.02} surge={1} acende={0.6} mat="argila" pose="pe" /></group> : null}
        {t > iC && t < iW ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.4, 0, -0.1]} scale={1.12}><Tla n={(ac(c.p_computador) ? 1 : 0) + (ac(c.p_computador + 0.6) ? 1 : 0) + (ac(c.p_computador + 1.2) ? 1 : 0)} k={ac(c.p_linda) ? A.hex : "#59606E"} /></group><Boneco pos={[1.45, 0, 0.6]} rot={-0.7} escala={1.02} surge={1} gravata acende={1} mat="aceso" pose="aponta" /></group> : null}
        {t > iW && t < iA ? <group position={[0, 0.08, 0]} rotation={RT}>{[0, 1].map((i) => { const k = i ? c.v_enganar - 0.7 : c.v_enfeitar; return <group key={i} position={[-1.0 + i * 1.95, 0, 0]}><Cb p={[i ? 0.16 * larg : 0, 0.75, -0.5]} a={[1.5 + (i ? 0.5 * larg : 0), 1.5, 0.1]} cor={i ? al(k) : PAPEL} b={i && ac(k) ? 0.85 : 0.4} /><group position={[0, 0, -0.05]} scale={0.8}><Sfa k={i ? "#C9CDD4" : kk(k)} b={0.8} /></group>{i && ac(k) ? <Cb p={[0.86 * larg + 0.1, 0.3, 0.4]} a={[0.5, 0.07, 0.07]} cor={AL} b={1} /> : null}</group>; })}</group> : null}
        {t > iA && t < iF ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.4, 0, 0]} scale={1.36}><Fto m="#C9CDD4" f={ac(c.a_avise + 0.9) ? A.hex : undefined} /></group><Boneco pos={[1.35, 0, 0.5]} rot={-0.7} escala={1.06} surge={1} gravata acende={ac(c.a_avise) ? 1 : 0.4} mat={ac(c.a_avise) ? "aceso" : "argila"} pose="aponta" /></group> : null}
        {t > iF && t < iT ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.95, 0, 0.05]} scale={1.1}><Fto m="#C9CDD4" f={A.hex} /></group><group position={[0.95, 0, 0.05]} scale={[1.1, 1.1 * Math.max(0.001, pula(c.a_vazia - 0.3)), 1.1]}><Fto k={ac(c.a_vazia) ? A.hex : "#59606E"} /></group></group> : null}
        {t > iT && t < iM ? <group position={[0, 0.08, 0]} rotation={RT}><Cb p={[0, 0.85, -0.6]} a={[3.2, 1.7, 0.1]} cor={PAPEL} b={0.4} /><Cb p={[0, 1.36, -0.45]} a={[3.0 * prog(t, c.a_tamanho - 0.3, 0.8, ease.inOut) + 0.02, 0.07, 0.07]} cor={kk(c.a_tamanho)} b={0.95} />{[-1.5, 1.5].map((x) => <Cb key={x} p={[x, 1.36, -0.45]} a={[0.07, 0.34, 0.08]} cor={kk(c.a_tamanho)} b={0.95} />)}<group position={[0, 0.9 * (1 - pula(c.a_caiba)), 0]} scale={1.4}><Sfa k={kk(c.a_caiba)} b={0.8} /></group></group> : null}
        {t > iM && t < iS ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-1.3, 0, 0]}><Cb p={[0, 0.8, -0.2]} a={[1.05, 1.6, 0.1]} cor={PAPEL} b={0.4} />{([[0, 1.0, 0.26], [0.2, 0.86, 0.17], [-0.18, 1.18, 0.15]] as V3[]).map(([x, y, r], i) => <mesh key={i} position={[x, y, -0.14]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[r, r, 0.03, 28]} /><Mt cor={al(c.a_mancha)} b={0.8} /></mesh>)}</group><group position={[0, 0, 0]}><Cb p={[0, 0.8, -0.2]} a={[1.05, 1.6, 0.1]} cor="#59606E" b={0.15} /><Cb p={[0, 0.84, -0.15]} a={[0.86, 1.3, 0.05]} cor="#6E86B0" b={0.5} /><Cb p={[0.08, 0.8, -0.06]} a={[0.13, 1.24, 0.08]} cor={al(c.a_poste)} b={0.85} /><Cb p={[0.08, 1.34, -0.06]} a={[0.44, 0.07, 0.08]} cor={al(c.a_poste)} b={0.85} /><Cb p={[0.08, 1.16, -0.06]} a={[0.62, 0.07, 0.08]} cor={al(c.a_poste)} b={0.85} />{[1.42, 1.24].map((y) => <Cb key={y} p={[0, y, -0.09]} a={[0.86, 0.022, 0.03]} cor="#0E1116" b={0.2} />)}</group><group position={[1.3, 0, 0]}><Cb p={[0, 0.8, -0.2]} a={[1.05, 1.6, 0.1]} cor={PAPEL} b={0.4} /><Cb p={[0, 0.8, 0.1]} a={[0.34, 1.6, 0.34]} cor={al(c.a_coluna)} b={0.85} /></group></group> : null}
        {t > iS && t < iI ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.6, 0, 0.05]}><Cb p={[0, 0.98, 0]} a={[1.1, 1.92, 0.14]} cor="#59606E" b={0.15} /><Cb p={[0, 0.98, 0.07]} a={[0.94, 1.66, 0.05]} cor={PAPEL} b={0.5} /><Cb p={[0.06, 1.42, 0.12]} a={[0.7, 0.42, 0.06]} cor={kk(c.a_visita)} b={0.9} />{ac(c.a_visita + 1.6) ? <group position={[0, 0.3, 0.12]} scale={0.5}><Fto m="#C9CDD4" f={A.hex} /></group> : null}</group><Boneco pos={[1.1, 0, 0.45]} rot={-0.6} escala={1.1} surge={1} gravata acende={1} mat="aceso" pose="aponta" /></group> : null}
        {t > iI && t < iZ ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-0.35, 0, 0]}><Sla />{ac(c.a_imaginar) ? <group position={[-0.25, 0.02 + 0.04 * Math.sin(t * 3), -0.1]} scale={pula(c.a_imaginar)}><Sfa k={A.hex} b={0.8} /></group> : <Cb p={[-0.25, 0.05, -0.1]} a={[1.5, 0.03, 0.66]} cor={A.hex} b={0.8} />}</group><Boneco pos={[1.4, 0, 0.6]} rot={-0.7} escala={1.02} surge={1} acende={1} mat="argila" pose="bracos" /></group> : null}
        {t > iZ ? <group position={[0, 0.08, 0]} rotation={RT}><group position={[-1.05, 0, 0.1]} scale={0.98}><Sfa k={kk(c.d_pode - 0.6)} b={0.85} /></group><group position={[0.95, 0, 0]} scale={[1.36, 1.0 + 0.95 * prog(t, c.d_tamanho - 0.1, 0.5, ease.out), 1.3]}><Sfa k={al(c.d_tamanho)} b={0.8} /></group></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iS ? 0.5 : 0} />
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
    { id: "h1", pos: T, texto: "CADÊ O SOFÁ?", tom: "alerta", p: ate(c.h_sofa + 0.9, c.t_tapete - 0.6) },
    { id: "t1", pos: T, texto: "MENOR DO QUE PARECIA", tom: "alerta", p: ate(c.t_vazia - 0.2, c.p_computador - 1.7) },
    { id: "p1", pos: T, texto: "A FOTO FICA LINDA", tom: "acento", p: ate(c.p_linda - 0.8, c.v_enfeitar - 0.2) },
    { id: "v0", pos: T, texto: "ENFEITAR PODE", tom: "acento", p: ate(c.v_enfeitar + 0.1, c.v_enganar - 1.3) },
    { id: "v1", pos: T, texto: "MUDAR É ENGANAR", tom: "alerta", p: ate(c.v_enganar - 0.9, c.a_avise - 1.8) },
    { id: "d1", pos: T, texto: "MÓVEIS ILUSTRATIVOS", tom: "acento", p: ate(c.a_avise + 0.9, c.a_vazia - 2.0) },
    { id: "d2", pos: T, texto: "DO MESMO CANTO", tom: "acento", p: ate(c.a_vazia + 0.3, c.a_tamanho - 1.3) },
    { id: "d3", pos: T, texto: "MEÇA A PAREDE", tom: "neutra", p: ate(c.a_tamanho + 0.2, c.a_caiba - 0.5) },
    { id: "d4", pos: T, texto: "TEM QUE CABER", tom: "acento", p: ate(c.a_caiba - 0.1, c.a_mancha - 1.2) },
    { id: "d5", pos: T, texto: "MANCHA · POSTE · COLUNA", tom: "alerta", p: ate(c.a_mancha - 0.1, c.a_visita - 1.0) },
    { id: "d6", pos: T, texto: "A SALA ESTÁ VAZIA", tom: "acento", p: ate(c.a_visita + 0.7, c.a_imaginar - 1.9) },
    { id: "d7", pos: T, texto: "ELE CHEGA SABENDO", tom: "acento", p: ate(c.a_imaginar - 0.2, c.d_pode - 1.2) },
  ];
};
