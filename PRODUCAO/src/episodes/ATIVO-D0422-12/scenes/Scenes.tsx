import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0422-12 — "E se ele morasse no térreo?" (grade 22/04/2027 · 12h · E SE…? · Maquete 3D).
 * Prédio com a base acesa → mudança, cachorro e avó sem degrau → janela para a calçada → entrada fácil e rua perto → começar pela calçada → sofá à vista → escutar → portão da garagem → rodapé e umidade → quintal de quem → cachorro, criança, joelho → andar de alguém.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Morar <G>no térreo</G></> },
  { de: ini(tl, "facil") + 0.1, atm: "solucao", chip: "O LADO BOM", titulo: <>Sem <G>degrau</G></> },
  { de: ini(tl, "janela") + 0.1, atm: "tensao", chip: "O OUTRO LADO", titulo: <>Bom dia <G>na janela</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "O MESMO CHÃO", titulo: <>Entra fácil, <G>rua perto</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "NA VISITA", titulo: <>Comece <G>por fora</G></> },
  { de: c.a_sofa - 1.4, atm: "explicacao", chip: "1 · DA CALÇADA", titulo: <>Dá para <G>ver o sofá?</G></> },
  { de: c.a_escute - 1.5, atm: "explicacao", chip: "2 · JANELA FECHADA", titulo: <>Agora <G>escute</G></> },
  { de: c.a_portao - 0.3, atm: "tensao", chip: "3 · DO LADO", titulo: <>Espere <G>um carro</G></> },
  { de: c.a_rodape - 0.9, atm: "explicacao", chip: "4 · O RODAPÉ", titulo: <>Passe <G>a mão</G></> },
  { de: c.a_quintal - 0.5, atm: "explicacao", chip: "5 · O QUINTAL", titulo: <>É só <G>dele?</G></> },
  { de: c.a_quer - 1.9, atm: "solucao", chip: "O PERFIL", titulo: <>Quem <G>quer isso?</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A LIÇÃO", titulo: <>O andar <G>de alguém</G></> },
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
  { t: c.h_cliente, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_terreo, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_mudanca, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_cachorro, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_avo, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_janela, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_passa, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_entrada, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_rua, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_ordem, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_calcada, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sofa, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_escute, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_portao, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_carro, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_rodape, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_umidade, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_quintal, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_matricula, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_quer, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cachorro, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_joelho, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_sobrou, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_alguem, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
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
const AGUA = "#6E86B0";
/** Carro simples (base em 0), de lado. */
const Cro: React.FC<{ p: V3; k: string }> = ({ p, k }) => <group position={p} rotation={[0, 0, 0]}><Cb p={[0, 0.2, 0]} a={[0.78, 0.2, 0.4]} cor={k} b={0.6} /><Cb p={[-0.04, 0.38, 0]} a={[0.42, 0.18, 0.36]} cor="#6E86B0" b={0.5} />{[-0.24, 0.24].map((x) => <mesh key={x} position={[x, 0.1, 0.2]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.1, 0.1, 0.06, 24]} /><Mt cor="#2C3444" b={0.3} /></mesh>)}</group>;
/** Prédio de três andares com quintal e calçada: `k` cor do andar de baixo, `q` cor do quintal. */
export const Prd: React.FC<{ k: string; q?: string; e?: number }> = ({ k, q = "#A98A6A", e = 1 }) => <group scale={e}><Cb p={[-0.3, 0.03, 0.88]} a={[3.0, 0.06, 0.5]} cor="#8E9096" b={0.3} /><Cb p={[-0.55, 0.36, -0.35]} a={[2.1, 0.66, 1.2]} cor={k} b={0.7} /><Cb p={[-1.2, 0.3, 0.27]} a={[0.34, 0.52, 0.04]} cor="#2C3444" b={0.3} /><Cb p={[-0.25, 0.4, 0.27]} a={[1.1, 0.38, 0.04]} cor={AGUA} b={0.5} />{[0, 1].map((f) => <group key={f} position={[-0.55, 1.01 + f * 0.64, -0.35]}><Cb p={[0, 0, 0]} a={[2.1, 0.62, 1.2]} cor={f ? PAPEL : "#8E9096"} b={0.5} />{[-0.68, 0, 0.68].map((x) => <Cb key={x} p={[x, 0.02, 0.62]} a={[0.4, 0.3, 0.04]} cor={AGUA} b={0.5} />)}</group>)}<Cb p={[-0.55, 2.0, -0.35]} a={[2.24, 0.1, 1.34]} cor="#59606E" b={0.4} /><Cb p={[1.2, 0.04, -0.35]} a={[1.3, 0.08, 1.2]} cor={q} b={0.5} /><Cb p={[1.2, 0.2, -0.95]} a={[1.3, 0.32, 0.06]} cor={PAPEL} b={0.5} /><Cb p={[1.84, 0.2, -0.35]} a={[0.06, 0.32, 1.2]} cor={PAPEL} b={0.5} /></group>;
/** Cachorro de lado (base em 0). */
const Dog: React.FC<{ p: V3; e?: number; k: string; r?: number }> = ({ p, e = 1, k, r = 0 }) => <group position={p} rotation={[0, r, 0]} scale={e}><Cb p={[0, 0.3, 0]} a={[0.5, 0.2, 0.2]} cor={k} b={0.8} /><Cb p={[0.32, 0.48, 0]} a={[0.22, 0.2, 0.2]} cor={k} b={0.8} /><Cb p={[0.46, 0.44, 0]} a={[0.1, 0.09, 0.12]} cor="#2C3444" b={0.5} /><Cb p={[0.24, 0.6, 0]} a={[0.07, 0.12, 0.18]} cor="#2C3444" b={0.5} />{[-0.18, 0.18].map((x) => <Cb key={x} p={[x, 0.1, 0]} a={[0.08, 0.22, 0.16]} cor={k} b={0.7} />)}<mesh position={[-0.32, 0.46, 0]} rotation={[0, 0, 0.6]}><boxGeometry args={[0.06, 0.26, 0.06]} /><Mt cor={k} b={0.8} /></mesh></group>;
/** Caixas de mudança (base em 0). */
const Cxs: React.FC<{ p: V3 }> = ({ p }) => <group position={p}>{([[0, 0.16, 0], [0.36, 0.16, 0.02], [0.16, 0.48, 0]] as V3[]).map((q, i) => <group key={i} position={q}><Cb p={[0, 0, 0]} a={[0.32, 0.3, 0.3]} cor="#A98A6A" b={0.6} /><Cb p={[0, 0, 0.155]} a={[0.06, 0.3, 0.01]} cor={PAPEL} b={0.6} /></group>)}</group>;
/** Sofá visto pela janela (base em 0, ~3,2 × 1,9): `k` cor do sofá. */
const Jnl: React.FC<{ k: string; f?: boolean }> = ({ k, f = false }) => <group><Cb p={[0, 0.98, -0.5]} a={[3.1, 1.9, 0.1]} cor="#59606E" b={0.3} /><Cb p={[0, 0.5, -0.05]} a={[1.5, 0.3, 0.5]} cor={k} b={0.7} /><Cb p={[0, 0.82, -0.26]} a={[1.5, 0.5, 0.14]} cor={k} b={0.7} />{[-0.8, 0.8].map((x) => <Cb key={x} p={[x, 0.58, -0.05]} a={[0.18, 0.46, 0.5]} cor={k} b={0.7} />)}{([[0, 1.9, 3.2, 0.14], [0, 0.1, 3.2, 0.2]] as number[][]).map(([x, y, l, a], i) => <Cb key={i} p={[x, y, 0.5]} a={[l, a, 0.14]} cor={PAPEL} b={0.7} />)}{[-1.54, 1.54].map((x) => <Cb key={x} p={[x, 1, 0.5]} a={[0.14, 1.9, 0.14]} cor={PAPEL} b={0.7} />)}{f ? <group><Cb p={[0, 1, 0.5]} a={[0.1, 1.8, 0.12]} cor={PAPEL} b={0.7} /><Cb p={[0.24, 0.98, 0.56]} a={[0.08, 0.24, 0.08]} cor={A.hex} b={0.8} /></group> : null}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iF = ini(tl, "facil") - 0.05, iJ = ini(tl, "janela") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iS = c.a_sofa - 1.5, iE = c.a_escute - 1.6, iP = c.a_portao - 0.4, iR = c.a_rodape - 1.0, iQ = c.a_quintal - 0.6, iW = c.a_quer - 2.0, iD = ini(tl, "desfecho") - 0.05;
  const ac = (k: number) => t > k - 0.3;
  const RT: V3 = [0, -0.2, 0];
  const G0: V3 = [0, 0.08, 0];
  const sobe = prog(t, c.a_portao, 1.1, ease.inOut), sai = prog(t, c.a_carro - 0.7, 1.3, ease.inOut), und = prog(t, c.a_umidade - 1.4, 1.6, ease.out);
  const pas = prog(t, c.p_passa - 2.2, 2.2, ease.inOut), pred = t < iS || t > iD;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {pred ? <group position={G0} rotation={RT}><Prd k={t < c.h_terreo - 0.3 ? "#8E9096" : t > iJ && t < iV ? "#8E9096" : A.hex} />
          {t > iF && t < iJ ? <group><Cxs p={[-1.62, 0.06, 0.95]} /><Boneco pos={[-0.92, 0.06, 0.95]} rot={-0.5} escala={0.62} surge={1} acende={0.2} mat="argila" pose="bracos" />{ac(c.t_cachorro) ? <Dog p={[1.2, 0.08, -0.2]} e={1.1} k={PAPEL} /> : null}{ac(c.t_avo - 0.9) ? <group><Boneco pos={[-0.2, 0.06, 0.95]} rot={-0.9} escala={0.62} surge={1} acende={0.9} mat="aceso" pose="pe" /><Cb p={[0.06, 0.28, 1.02]} a={[0.05, 0.46, 0.05]} cor={PAPEL} b={0.7} /></group> : null}</group> : null}
          {t > iJ && t < iV ? <group><Cb p={[-0.25, 0.4, 0.3]} a={[1.14, 0.42, 0.04]} cor={ac(c.p_janela) ? AL : AGUA} b={0.9} /><Boneco pos={[1.1 - 1.35 * pas, 0.06, 1.0]} rot={ac(c.p_passa - 0.3) ? Math.PI : -1.2} escala={0.66} surge={1} acende={0.2} mat="argila" pose={ac(c.p_passa - 0.3) ? "bracos" : "pe"} /></group> : null}
          {t > iV && t < iA ? <group>{ac(c.v_entrada) ? <Boneco pos={[-1.2, 0.06, 0.72]} rot={0.2} escala={0.62} surge={1} acende={0.9} mat="aceso" pose="bracos" /> : null}{ac(c.v_rua) ? <group><Cb p={[-0.25, 0.4, 0.3]} a={[1.14, 0.42, 0.04]} cor={AL} b={0.9} /><Boneco pos={[0.35, 0.06, 0.92]} rot={Math.PI} escala={0.62} surge={1} acende={0.2} mat="argila" pose="pe" /></group> : null}</group> : null}
          {t > iA && t < iS ? <group><Boneco pos={[0.3, 0.06, 0.92]} rot={-0.4} escala={0.7} surge={1} gravata acende={0.2} mat="argila" pose={ac(c.a_ordem) ? "aponta" : "pe"} /><Boneco pos={[0.95, 0.06, 0.92]} rot={-0.7} escala={0.7} surge={1} acende={0.9} mat="aceso" pose="pe" /></group> : null}
          {t > iD ? <group><Boneco pos={[-0.75, 0.06, 1.0]} rot={0.2} escala={0.7} surge={1} acende={0.9} mat="aceso" pose={ac(c.d_alguem) ? "bracos" : "pe"} /><Boneco pos={[-0.25, 0.06, 1.0]} rot={-0.2} escala={0.46} surge={1} acende={0.2} mat="argila" pose="bracos" /><Dog p={[0.5, 0.06, 0.98]} e={0.9} k={PAPEL} /></group> : null}
        </group> : null}
        {t > iS && t < iP ? <group position={G0} rotation={RT}><Jnl k={ac(c.a_sofa) ? A.hex : "#8E9096"} f={t > iE} />{t > iE ? [0, 1, 2].map((i) => <mesh key={i} position={[1.0 - i * 0.05, 2.3, 0.5]} scale={ac(c.a_escute) ? 1 + 0.06 * Math.sin(t * 8 + i) : 0.001}><torusGeometry args={[0.12 + i * 0.12, 0.03, 16, 40, Math.PI]} /><Mt cor={A.hex} b={0.9} /></mesh>) : null}</group> : null}
        {t > iP && t < iR ? <group position={G0} rotation={RT}><Cb p={[-1.5, 0.85, -0.3]} a={[0.5, 1.7, 0.9]} cor={PAPEL} b={0.6} /><Cb p={[1.3, 0.85, -0.3]} a={[0.9, 1.7, 0.9]} cor={PAPEL} b={0.6} /><Cb p={[0, 1.75, -0.3]} a={[3.5, 0.24, 1.0]} cor="#8E9096" b={0.5} /><Cb p={[1.3, 0.95, 0.17]} a={[0.56, 0.5, 0.04]} cor={ac(c.a_carro) ? AL : AGUA} b={0.8} /><Cb p={[-0.2, 0.82 + 0.68 * sobe, 0.1]} a={[2.06, Math.max(0.12, 1.5 * (1 - 0.86 * sobe)), 0.08]} cor={ac(c.a_portao) ? AL : "#59606E"} b={0.7} /><group position={[-0.2, 0.02, -0.35 + 1.15 * sai]} rotation={[0, Math.PI / 2, 0]} scale={1.5}>{sobe > 0.5 ? <Cro p={[0, 0, 0]} k={A.hex} /> : null}</group></group> : null}
        {t > iR && t < iQ ? <group position={G0} rotation={RT}><Cb p={[0, 0.98, -0.5]} a={[3.2, 1.9, 0.14]} cor={PAPEL} b={0.5} /><Cb p={[-1.56, 0.98, 0.1]} a={[0.14, 1.9, 1.2]} cor="#C9CDD4" b={0.5} /><Cb p={[0.04, 0.14, -0.38]} a={[3.1, 0.24, 0.08]} cor={ac(c.a_rodape) ? A.hex : "#8E9096"} b={0.8} />{und > 0.02 ? [-1.1, -0.72, -0.34, 0.04].map((x, i) => <Cb key={x} p={[x, 0.26 + 0.5 * [0.8, 1, 0.66, 0.4][i] * und, -0.41]} a={[0.4, [0.8, 1, 0.66, 0.4][i] * und, 0.04]} cor={AGUA} b={0.8} />) : null}<Boneco pos={[0.85, 0.02, 0.35]} rot={-0.9} escala={1.0} surge={1} gravata acende={0.2} mat="argila" pose="aponta" /></group> : null}
        {t > iQ && t < iW ? <group position={G0} rotation={RT}><Cb p={[-0.3, 0.06, 0]} a={[2.3, 0.12, 1.7]} cor={ac(c.a_quintal) ? A.hex : "#A98A6A"} b={0.7} /><Cb p={[-0.3, 0.32, -0.86]} a={[2.4, 0.56, 0.08]} cor={PAPEL} b={0.6} /><Cb p={[-1.46, 0.32, 0]} a={[0.08, 0.56, 1.7]} cor={PAPEL} b={0.6} /><Dog p={[-0.7, 0.12, 0.2]} e={1.3} k={PAPEL} />{t > c.a_matricula - 1.0 ? <group position={[1.25, 1.15, 0.3]} rotation={[0, -0.1, 0]}><Cb p={[0, 0, 0]} a={[1.0, 1.4, 0.08]} cor={PAPEL} b={0.8} /><Cb p={[0, 0.5, 0.05]} a={[0.76, 0.16, 0.03]} cor={ac(c.a_matricula) ? A.hex : "#8E9096"} b={0.9} />{[0.2, -0.02, -0.24, -0.46].map((y) => <Cb key={y} p={[y < -0.4 ? -0.12 : 0, y, 0.05]} a={[y < -0.4 ? 0.5 : 0.76, 0.07, 0.03]} cor="#8E9096" b={0.5} />)}</group> : null}</group> : null}
        {t > iW && t < iD ? <group position={G0} rotation={RT}>{[-1.25, 0, 1.25].map((x, i) => <Cb key={x} p={[x, 0.1, 0.1]} a={[1.05, 0.2, 1.05]} cor={ac([c.a_cachorro, c.a_cachorro + 0.8, c.a_joelho][i]) ? A.hex : "#8E9096"} b={0.7} />)}<Dog p={[-1.3, 0.2, 0.1]} e={1.35} k={PAPEL} /><Boneco pos={[0, 0.2, 0.1]} rot={0} escala={0.72} surge={1} acende={0.2} mat="argila" pose="bracos" /><Boneco pos={[1.2, 0.2, 0.1]} rot={-0.2} escala={1.06} surge={1} acende={0.2} mat="argila" pose="pe" /><Cb p={[1.6, 0.56, 0.3]} a={[0.07, 0.72, 0.07]} cor="#A98A6A" b={0.7} /></group> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iD ? 0.5 : 0} />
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
    { id: "t1", pos: T, texto: "SEM ELEVADOR", tom: "acento", p: ate(c.t_mudanca + 0.2, c.t_cachorro - 0.3) },
    { id: "t2", pos: T, texto: "A AVÓ ENTRA DIRETO", tom: "acento", p: ate(c.t_avo - 0.6, c.p_janela - 1.1) },
    { id: "p1", pos: T, texto: "TODO MUNDO VÊ", tom: "alerta", p: ate(c.p_passa - 0.4, c.v_entrada - 2.0) },
    { id: "a1", pos: T, texto: "OLHE PARA DENTRO", tom: "acento", p: ate(c.a_calcada - 0.2, c.a_sofa - 1.6) },
    { id: "a2", pos: T, texto: "MAIS ALTO AQUI", tom: "alerta", p: ate(c.a_carro - 0.2, c.a_rodape - 1.2) },
    { id: "a3", pos: T, texto: "PODE SER UMIDADE", tom: "alerta", p: ate(c.a_umidade - 0.5, c.a_quintal - 0.8) },
    { id: "a4", pos: T, texto: "VEJA NA MATRÍCULA", tom: "acento", p: ate(c.a_matricula - 0.3, c.a_quer - 2.2) },
  ];
};
