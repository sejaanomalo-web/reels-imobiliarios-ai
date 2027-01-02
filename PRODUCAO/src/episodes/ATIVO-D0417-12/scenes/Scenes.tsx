import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0417-12 — "E se o elevador parasse por dois meses?" (grade 17/04/2027 · 12h · E SE…? · Maquete 3D).
 * Cabine parada no térreo → oitavo andar, vista e reforma → só tem um → mudança, compra e mãe na escada → cabine como cômodo → quantos servem → idade → data da troca → tempo parado → subir a pé e contar → descanso e luz → conte ao cliente → mudança antes → parcelas → cabine nova → caminho até a vista.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Dois meses <G>parado</G></> },
  { de: ini(tl, "oitavo") + 0.1, atm: "explicacao", chip: "OITAVO ANDAR", titulo: <>Vista <G>linda</G></> },
  { de: c.t_reforma - 0.3, atm: "tensao", chip: "REFORMA MARCADA", titulo: <>Do <G>elevador</G></> },
  { de: ini(tl, "escada") + 0.1, atm: "tensao", chip: "TUDO PELA ESCADA", titulo: <>Sobe <G>a pé</G></> },
  { de: c.p_mae - 0.5, atm: "dilema", chip: "E A MÃE DELA?", titulo: <>Ela <G>não sobe</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "O QUE VOCÊ VENDE", titulo: <>Mais um <G>cômodo</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "1 · AO SÍNDICO", titulo: <>Quantos <G>são?</G></> },
  { de: c.a_quinze - 2.6, atm: "explicacao", chip: "2 · A IDADE", titulo: <>Quantos <G>anos?</G></> },
  { de: c.a_marcada - 1.4, atm: "dilema", chip: "3 · A TROCA", titulo: <>Já tem <G>data?</G></> },
  { de: c.a_parado - 1.3, atm: "tensao", chip: "4 · O TEMPO", titulo: <>Parado <G>até quando?</G></> },
  { de: c.a_escada - 1.1, atm: "solucao", chip: "FAÇA UM TESTE", titulo: <>Suba <G>uma vez</G></> },
  { de: c.a_descansar - 1.2, atm: "explicacao", chip: "OLHE NO CAMINHO", titulo: <>Luz e <G>descanso</G></> },
  { de: c.a_esconda - 1.3, atm: "dilema", chip: "TEM DATA?", titulo: <>Não <G>esconda</G></> },
  { de: c.a_mudanca - 0.3, atm: "solucao", chip: "COMBINE", titulo: <>Mudança <G>antes</G></> },
  { de: c.a_parcelas - 1.0, atm: "dilema", chip: "E A CONTA?", titulo: <>Quem <G>paga?</G></> },
  { de: c.a_novo - 0.6, atm: "solucao", chip: "TAMBÉM CONTA", titulo: <>Elevador <G>novo</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A LIÇÃO", titulo: <>O caminho <G>até a vista</G></> },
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
  { t: c.h_elevador, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_meses, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_vista, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_reforma, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_um, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_mudanca, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_compra, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_mae, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_elevador, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_apartamento, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sindico, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_quantos, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_quinze, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_marcada, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_parado, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_meses, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_escada, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_degraus, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_descansar, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_esconda, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_mudanca, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_parcelas, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_novo, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_vista, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_caminho, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Prédio em corte com poço do elevador (base em 0): `el` cabine 0–1, `k` cor da cabine, `top` andar de cima aceso, `tr` trilho. */
export const Pre: React.FC<{ el: number; k: string; top?: boolean; tr?: string; e?: number }> = ({ el, k, top = false, tr = "#8E9096", e = 1 }) => <group scale={e}><Cb p={[-0.45, 1.2, -0.5]} a={[2.2, 2.4, 0.08]} cor={PAPEL} b={0.28} />{[0, 1, 2, 3].map((i) => <group key={i} position={[-0.45, i * 0.6, 0]}><Cb p={[0, 0.03, -0.2]} a={[2.2, 0.07, 0.6]} cor="#8E9096" b={0.25} /><Cb p={[-0.5, 0.25, -0.43]} a={[0.8, 0.32, 0.05]} cor={top && i === 3 ? A.hex : "#6E86B0"} b={top && i === 3 ? 0.9 : 0.5} /><Cb p={[0.5, 0.24, -0.43]} a={[0.3, 0.36, 0.05]} cor="#59606E" b={0.3} /></group>)}<Cb p={[0, 2.43, -0.42]} a={[3.2, 0.08, 0.36]} cor="#59606E" b={0.3} />{[0.72, 1.48].map((x) => <Cb key={x} p={[x, 1.2, 0.3]} a={[0.05, 2.4, 0.05]} cor={tr} b={0.5} />)}<Cb p={[1.1, 1.2, -0.5]} a={[0.86, 2.4, 0.08]} cor="#2C3444" b={0.3} /><Cb p={[1.1, 1.3 + 0.9 * el, -0.1]} a={[0.03, 2.2 - 1.8 * el, 0.03]} cor="#C9CDD4" /><Cb p={[1.1, 0.3 + 1.8 * el, 0]} a={[0.62, 0.54, 0.6]} cor={k} b={0.6} /><Cb p={[1.1, 0.3 + 1.8 * el, 0.31]} a={[0.03, 0.48, 0.02]} cor="#2C3444" /></group>;
/** Escada de sete degraus subindo para a direita (base em 0): `p` patamar aceso. */
const Ecd: React.FC<{ k?: string; p?: string }> = ({ k = "#C9CDD4", p = "#8E9096" }) => <group>{[0, 1, 2, 3, 4, 5, 6].map((i) => <Cb key={i} p={[-1.5 + i * 0.33, 0.085 * (i + 1), 0]} a={[0.33, 0.17 * (i + 1), 1.3]} cor={i % 2 ? k : "#8E9096"} b={0.3} />)}<Cb p={[1.18, 0.6, 0]} a={[0.9, 1.2, 1.3]} cor={p} b={p === A.hex ? 0.6 : 0.3} /></group>;
const sobe = (q: number): V3 => [-1.5 + 2.6 * q, 0.17 * (1 + Math.min(6, Math.floor(q * 7.4))), 0.2];
/** Caixa de mudança. */
const Cxa: React.FC<{ p: V3; e?: number }> = ({ p, e = 1 }) => <group position={p} scale={e}><Cb p={[0, 0.22, 0]} a={[0.52, 0.44, 0.44]} cor="#A98A6A" b={0.45} /><Cb p={[0, 0.445, 0]} a={[0.12, 0.02, 0.45]} cor={PAPEL} b={0.6} /><Cb p={[0, 0.3, 0.225]} a={[0.12, 0.28, 0.02]} cor={PAPEL} b={0.6} /></group>;
/** Cabine grande de frente (base em 0): `a` portas abertas 0–1, `k` cor da moldura, `po` cor das portas. */
const Cbn: React.FC<{ p?: V3; e?: number; a?: number; k: string; po?: string; r?: number; children?: React.ReactNode }> = ({ p = [0, 0, 0], e = 1, a = 0, k, po = "#C9CDD4", r = 0, children }) => <group position={p} rotation={[0, 0, r]} scale={e}><Cb p={[0, 1.0, -0.4]} a={[1.4, 2.0, 0.08]} cor="#59606E" b={0.35} />{[-0.74, 0.74].map((x) => <Cb key={x} p={[x, 1.0, 0]} a={[0.12, 2.06, 0.86]} cor={k} b={0.5} />)}<Cb p={[0, 2.06, 0]} a={[1.6, 0.14, 0.86]} cor={k} b={0.5} /><Cb p={[0, 0.04, 0]} a={[1.6, 0.08, 0.86]} cor="#59606E" b={0.3} /><Cb p={[0, 1.15, -0.34]} a={[1.0, 0.05, 0.05]} cor="#C9CDD4" b={0.6} />{[-1, 1].map((d) => <Cb key={d} p={[d * (0.34 + 0.3 * a), 1.02, 0.36]} a={[0.67 - 0.58 * a, 1.92, 0.05]} cor={po} b={0.4} />)}{children}</group>;
/** Quadro de calendário (centro em 0): `n` dias marcados de 12, `m` dia aceso. */
const Qcl: React.FC<{ p: V3; n: number; m?: number }> = ({ p, n, m = -1 }) => <group position={p}><Cb p={[0, 0, 0]} a={[2.6, 1.9, 0.12]} cor={PAPEL} b={0.4} /><Cb p={[0, 0.78, 0.07]} a={[2.6, 0.34, 0.06]} cor="#6E86B0" b={0.5} />{Array.from({ length: 12 }, (_, i) => <Cb key={i} p={[-0.9 + (i % 4) * 0.6, 0.35 - Math.floor(i / 4) * 0.46, 0.09]} a={[0.46, 0.36, 0.06]} cor={i === m ? A.hex : i < n ? AL : "#C9CDD4"} b={i === m || i < n ? 0.8 : 0.4} />)}</group>;
/** Caminhão de mudança (base em 0). */
const Cmi: React.FC<{ x: number }> = ({ x }) => <group position={[x, 0, 0.2]}><Cb p={[-0.3, 0.78, 0]} a={[1.5, 1.1, 0.9]} cor={PAPEL} b={0.45} /><Cb p={[-0.3, 0.78, 0.46]} a={[0.9, 0.16, 0.02]} cor={A.hex} b={0.8} /><Cb p={[0.76, 0.58, 0]} a={[0.56, 0.72, 0.84]} cor={A.hex} b={0.45} /><Cb p={[0.9, 0.74, 0.01]} a={[0.3, 0.3, 0.86]} cor="#DDE6F0" b={0.8} />{[-0.75, 0.7].map((q) => <mesh key={q} position={[q, 0.2, 0.42]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.2, 0.2, 0.12, 28]} /><Mt cor="#2C3444" b={0.3} /></mesh>)}</group>;
/** Pilha de moedas. */
const Pil: React.FC<{ x: number; n: number; k: string }> = ({ x, n, k }) => <group position={[x, 0, 0.1]}>{Array.from({ length: n }, (_, i) => <mesh key={i} position={[0, 0.07 + i * 0.14, 0]}><cylinderGeometry args={[0.3, 0.3, 0.11, 32]} /><Mt cor={k} b={0.5} /></mesh>)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iO = ini(tl, "oitavo") - 0.05, iE = ini(tl, "escada") - 0.05, iM = c.p_mae - 0.6, iV = ini(tl, "virada") - 0.05, iQ = ini(tl, "acao") - 0.05, iI = c.a_quinze - 2.7, iT = c.a_marcada - 1.5, iS = c.a_escada - 1.2, iD = c.a_descansar - 1.3, iC = c.a_esconda - 1.4, iU = c.a_mudanca - 0.35, iP = c.a_parcelas - 1.1, iN = c.a_novo - 0.7, iF = ini(tl, "desfecho") - 0.05;
  const ac = (k: number) => t > k - 0.3;
  const RT: V3 = [0, -0.2, 0];
  const G0: V3 = [0, 0.08, 0];
  const sb = (a: number, d: number) => sobe(prog(t, a, d, ease.linear));
  const doc = prog(t, c.v_elevador - 0.3, 1.1, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iO ? <group position={G0} rotation={RT}><Pre el={0.7 * (1 - prog(t, c.h_elevador, 1.4, ease.inOut))} k={ac(c.h_meses - 0.9) ? AL : A.hex} /></group> : null}
        {t > iO && t < iE ? <group position={G0} rotation={RT}><Pre el={0} k={ac(c.t_reforma) ? AL : "#6E86B0"} top={ac(c.t_vista)} tr={ac(c.t_um) ? AL : "#8E9096"} /></group> : null}
        {t > iE && t < iM ? <group position={G0} rotation={RT}><Ecd /><group position={sb(iE, 3.4)}><Boneco pos={[0, 0, 0]} rot={0.9} escala={0.7} surge={1} acende={0.2} mat="argila" pose="bracos" /><Cxa p={[0.3, 0.5, 0.2]} e={0.9} /></group>{ac(c.p_compra) ? <group position={sb(c.p_compra - 0.3, 3.6)}><Boneco pos={[0, 0, 0.1]} rot={0.9} escala={0.66} surge={prog(t, c.p_compra - 0.3, 0.3)} acende={0.9} mat="aceso" pose="pe" />{[-1, 1].map((d) => <Cb key={d} p={[0.05 + d * 0.3, 0.34, 0.3]} a={[0.24, 0.32, 0.14]} cor={PAPEL} b={0.6} />)}</group> : null}</group> : null}
        {t > iM && t < iV ? <group position={G0} rotation={RT}><group position={[0.45, 0, -0.2]}><Ecd k={AL} /></group><Boneco pos={[-1.55, 0, 0.75]} rot={0.7} escala={0.92} surge={1} acende={ac(c.p_mae) ? 0.9 : 0.2} mat="aceso" pose="pe" /><Cb p={[-1.12, 0.42, 0.95]} a={[0.05, 0.84, 0.05]} cor="#A98A6A" b={0.5} /><Cb p={[-1.17, 0.84, 0.95]} a={[0.17, 0.06, 0.06]} cor="#A98A6A" b={0.5} /></group> : null}
        {t > iV && t < iQ ? <group position={G0} rotation={RT}><Cb p={[-0.5, 0.05, 0]} a={[2.7, 0.1, 1.9]} cor="#C9CDD4" b={0.16} /><Cb p={[-0.5, 1.0, -0.92]} a={[2.7, 1.9, 0.08]} cor={PAPEL} b={0.3} /><Cb p={[-1.82, 1.0, 0]} a={[0.08, 1.9, 1.9]} cor={PAPEL} b={0.25} /><Cb p={[-0.9, 1.2, -0.86]} a={[1.0, 0.8, 0.05]} cor="#6E86B0" b={0.7} /><Cb p={[-0.9, 0.3, -0.35]} a={[1.2, 0.34, 0.6]} cor="#6E7480" b={0.35} /><Cb p={[-0.9, 0.58, -0.6]} a={[1.2, 0.4, 0.14]} cor="#6E7480" b={0.35} /><Cbn p={[1.45 + 0.6 * (1 - doc), 0, -0.1]} e={0.9} a={prog(t, c.v_apartamento - 0.3, 0.6)} k={doc > 0.9 ? A.hex : "#8E9096"} /></group> : null}
        {t > iQ && t < iI ? <group position={G0} rotation={RT}><Cbn p={[-0.45, 0, -0.5]} e={0.86} k={ac(c.a_quantos) ? A.hex : "#8E9096"} /><Cbn p={[1.25, 0, -0.5]} e={0.86} k={t > c.a_quantos + 1.0 ? AL : "#8E9096"} po={t > c.a_quantos + 1.0 ? "#59606E" : "#C9CDD4"} /><Boneco pos={[-1.6, 0, 0.5]} rot={0.6} escala={1.0} surge={1} gravata acende={0.2} mat="argila" pose="aponta" /></group> : null}
        {t > iI && t < iT ? <group position={G0} rotation={RT}><Cbn p={[0, 0, -0.3]} e={1.05} k={ac(c.a_quinze) ? AL : "#8E9096"} po="#8E9096" r={ac(c.a_quinze) ? 0.035 * Math.sin(t * 11) : 0} a={0.25}><Cb p={[0.9, 0.9, 0.3]} a={[0.18, 0.4, 0.05]} cor="#59606E" b={0.4} /></Cbn>{ac(c.a_quinze + 0.5) ? <group position={[-1.45, 0, 0.7]}><mesh position={[0, 0.36, 0]}><coneGeometry args={[0.26, 0.72, 30]} /><Mt cor={AL} b={0.6} /></mesh><mesh position={[0, 0.34, 0]}><cylinderGeometry args={[0.135, 0.175, 0.13, 30]} /><Mt cor={PAPEL} b={0.8} /></mesh><Cb p={[0, 0.03, 0]} a={[0.6, 0.06, 0.6]} cor={AL} b={0.6} /></group> : null}</group> : null}
        {t > iT && t < iS ? <group position={G0} rotation={RT}><Qcl p={[0, 1.25, -0.2]} n={t > c.a_parado - 1.3 ? Math.floor(3 + 8.99 * prog(t, c.a_meses - 0.9, 1.3, ease.linear)) : 0} m={ac(c.a_marcada) && t < c.a_parado - 1.3 ? 2 : -1} />{[-0.9, 0.9].map((x) => <Cb key={x} p={[x, 0.16, -0.2]} a={[0.1, 0.32, 0.1]} cor="#8E9096" />)}</group> : null}
        {t > iS && t < iD ? <group position={G0} rotation={RT}><Ecd k={ac(c.a_degraus) ? A.hex : "#C9CDD4"} /><group position={sb(iS, 4.2)}><Boneco pos={[0, 0, 0]} rot={0.9} escala={0.7} surge={1} gravata acende={0.2} mat="argila" pose="pe" /></group><group position={sb(iS + 0.8, 4.2)}><Boneco pos={[0, 0, 0.15]} rot={0.9} escala={0.7} surge={1} acende={0.9} mat="aceso" pose="pe" /></group></group> : null}
        {t > iD && t < iC ? <group position={G0} rotation={RT}><Ecd p={ac(c.a_descansar) ? A.hex : "#8E9096"} /><Cb p={[0.1, 2.3, -0.5]} a={[0.05, 0.36, 0.05]} cor="#59606E" /><mesh position={[0.1, 2.08, -0.5]}><sphereGeometry args={[0.2, 28, 28]} /><meshStandardMaterial color="#F4F4F2" emissive="#F4F4F2" emissiveIntensity={1.3 * prog(t, iD + 0.2, 0.4)} /></mesh><Boneco pos={[1.2, 1.2, 0.2]} rot={-0.3} escala={0.66} surge={1} acende={0.9} mat="aceso" pose="pe" /></group> : null}
        {t > iC && t < iU ? <group position={G0} rotation={RT}><Boneco pos={[-0.95, 0, 0.3]} rot={0.6} escala={1.2} surge={1} gravata acende={0.2} mat="argila" pose="aponta" /><Boneco pos={[1.0, 0, 0.3]} rot={-0.6} escala={1.2} surge={1} acende={ac(c.a_esconda) ? 0.9 : 0.2} mat={ac(c.a_esconda) ? "aceso" : "grafite"} pose="pe" /></group> : null}
        {t > iU && t < iP ? <group position={G0} rotation={RT}><Cmi x={-2.4 + 1.5 * prog(t, iU, 1.0)} /><Cbn p={[1.2, 0, -0.3]} e={0.9} a={prog(t, c.a_mudanca + 0.5, 0.5)} k={A.hex}>{ac(c.a_mudanca + 1.0) ? <group><Cxa p={[-0.1, 0.08, 0]} e={1.1} /><Cxa p={[-0.1, 0.56, 0]} e={0.9} /></group> : null}</Cbn></group> : null}
        {t > iP && t < iN ? <group position={G0} rotation={RT}><Pil x={-1.15} n={3} k="#C9CDD4" /><Pil x={-0.35} n={5} k={ac(c.a_parcelas) ? AL : "#C9CDD4"} /><Pil x={0.45} n={7} k={ac(c.a_parcelas) ? AL : "#C9CDD4"} /><Boneco pos={[1.45, 0, 0.1]} rot={-0.5} escala={1.1} surge={1} acende={0.2} mat="grafite" pose="bracos" /></group> : null}
        {t > iN && t < iF ? <group position={G0} rotation={RT}><Cbn p={[0, 0, -0.3]} e={1.12} a={prog(t, c.a_novo, 0.6)} k={A.hex} po={PAPEL}><Boneco pos={[0, 0.08, 0]} rot={-0.1} escala={0.78} surge={1} acende={0.9} mat="aceso" pose="pe" /></Cbn></group> : null}
        {t > iF ? <group position={G0} rotation={RT}><Pre el={prog(t, c.d_vista - 0.4, 2.0, ease.inOut)} k={A.hex} top={ac(c.d_vista)} tr={ac(c.d_caminho) ? A.hex : "#8E9096"} /></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iN && t < iF ? 0.5 : 0} />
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
  const T: V3 = [0.0, 2.98, -0.4];
  return [
    { id: "o1", pos: T, texto: "SÓ TEM UM", tom: "alerta", p: ate(c.t_um - 0.5, c.p_mudanca - 0.6) },
    { id: "p1", pos: T, texto: "MUDANÇA E COMPRA", tom: "alerta", p: ate(c.p_compra - 0.1, c.p_mae - 0.7) },
    { id: "v1", pos: T, texto: "PARTE DO APARTAMENTO", tom: "acento", p: ate(c.v_apartamento - 0.7, c.a_sindico - 0.8) },
    { id: "a1", pos: T, texto: "DESTE LADO DO PRÉDIO", tom: "acento", p: ate(c.a_quantos + 0.5, c.a_quinze - 2.8) },
    { id: "a2", pos: T, texto: "MAIS DE 15: CONSERTO", tom: "alerta", p: ate(c.a_quinze - 0.1, c.a_marcada - 1.6) },
    { id: "a4", pos: T, texto: "PODE LEVAR MESES", tom: "alerta", p: ate(c.a_meses - 0.9, c.a_escada - 1.3) },
    { id: "a5", pos: T, texto: "CONTE OS DEGRAUS", tom: "acento", p: ate(c.a_degraus - 0.4, c.a_descansar - 1.4) },
    { id: "a7", pos: T, texto: "PERGUNTE AS PARCELAS", tom: "alerta", p: ate(c.a_parcelas - 0.2, c.a_novo - 0.8) },
    { id: "z1", pos: T, texto: "COMPRA OS DOIS", tom: "acento", p: ate(c.d_caminho - 0.7, c.cta_quer + 0.1) },
  ];
};
