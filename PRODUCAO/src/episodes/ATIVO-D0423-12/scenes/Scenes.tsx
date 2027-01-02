import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0423-12 — "E se ele morasse em cima da padaria?" (grade 23/04/2027 · 12h · E SE…? · Maquete 3D).
 * Prédio com a padaria acesa → pão de pijama → forno às quatro e caminhão às cinco → relógio da visita × da loja → hora da entrega → chão que treme → chaminé → síndico → se fechar → convenção → quem procura → vizinho de baixo.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Em cima <G>da padaria</G></> },
  { de: ini(tl, "pijama") + 0.1, atm: "solucao", chip: "O LADO BOM", titulo: <>Pão <G>de pijama</G></> },
  { de: ini(tl, "forno") + 0.1, atm: "tensao", chip: "O OUTRO LADO", titulo: <>Quatro <G>da manhã</G></> },
  { de: c.p_caminhao - 0.8, atm: "tensao", chip: "O OUTRO LADO", titulo: <>Às cinco, <G>farinha</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "DUAS HORAS", titulo: <>Ele veio <G>às três</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "1 · NA LOJA", titulo: <>Que horas <G>entregam?</G></> },
  { de: c.a_mao - 1.0, atm: "explicacao", chip: "2 · NO QUARTO", titulo: <>O chão <G>treme?</G></> },
  { de: c.a_chamine - 0.7, atm: "tensao", chip: "3 · A CHAMINÉ", titulo: <>Para onde <G>sopra?</G></> },
  { de: c.a_dedetizacao - 1.2, atm: "explicacao", chip: "4 · O SÍNDICO", titulo: <>Duas <G>perguntas</G></> },
  { de: c.a_fechar - 0.8, atm: "dilema", chip: "MAIS LONGE", titulo: <>E se <G>fechar?</G></> },
  { de: c.a_foge - 1.0, atm: "dilema", chip: "O PERFIL", titulo: <>Tem quem <G>foge</G></> },
  { de: c.a_dirige - 1.3, atm: "solucao", chip: "O PERFIL", titulo: <>E quem <G>procura</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A LIÇÃO", titulo: <>O vizinho <G>de baixo</G></> },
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
  { t: c.h_padaria, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_pao, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_leite, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_forno, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_caminhao, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_tarde, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_madrugada, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_loja, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_entrega, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_mao, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_treme, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_chamine, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_janela, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_dedetizacao, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_agua, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_fechar, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_bar, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_convencao, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_foge, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_dirige, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sozinho, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_apartamento, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_vizinho, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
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
/** Pão (base em 0). */
const Pao: React.FC<{ p: V3; e?: number }> = ({ p, e = 1 }) => <group position={p} scale={e}><mesh scale={[1.5, 0.8, 0.9]}><sphereGeometry args={[0.1, 24, 16]} /><Mt cor="#A98A6A" b={0.7} /></mesh></group>;
/** Prédio com padaria embaixo: `k` loja, `a` apartamento, `h` altura da chaminé (0 = sem). */
export const Pda: React.FC<{ k: string; a: string; h?: number; e?: number; f?: boolean }> = ({ k, a, h = 2.5, e = 1, f = false }) => <group scale={e}><Cb p={[-0.1, 0.03, 0.86]} a={[3.0, 0.06, 0.5]} cor="#8E9096" b={0.3} /><Cb p={[0, 0.42, -0.3]} a={[2.5, 0.76, 1.3]} cor={k} b={0.7} />{f ? <group>{[0, 1, 2, 3].map((i) => <Cb key={i} p={[0, 0.16 + i * 0.17, 0.38]} a={[2.2, 0.13, 0.05]} cor="#59606E" b={0.4} />)}</group> : <group><Cb p={[-0.35, 0.36, 0.37]} a={[1.4, 0.46, 0.04]} cor="#2C3444" b={0.3} />{[-0.8, -0.35, 0.1].map((x) => <Pao key={x} p={[x, 0.27, 0.42]} />)}<Cb p={[0.82, 0.32, 0.37]} a={[0.4, 0.56, 0.04]} cor="#2C3444" b={0.3} /></group>}{[0, 1, 2, 3, 4, 5].map((i) => <mesh key={i} position={[-1.04 + i * 0.416, 0.78, 0.52]} rotation={[0.35, 0, 0]}><boxGeometry args={[0.41, 0.05, 0.4]} /><Mt cor={i % 2 ? PAPEL : f ? "#59606E" : "#7A5C5C"} b={0.7} /></mesh>)}{[0, 1].map((n) => <group key={n} position={[0, 1.18 + n * 0.7, -0.3]}><Cb p={[0, 0, 0]} a={[2.5, 0.68, 1.3]} cor={n ? PAPEL : a} b={0.6} />{[-0.8, 0, 0.8].map((x) => <Cb key={x} p={[x, 0.02, 0.67]} a={[0.46, 0.36, 0.04]} cor={AGUA} b={0.5} />)}</group>)}<Cb p={[0, 2.28, -0.3]} a={[2.64, 0.1, 1.44]} cor="#59606E" b={0.4} />{h ? <Cb p={[1.4, 0.06 + h / 2, 0.1]} a={[0.2, h, 0.2]} cor="#C9CDD4" b={0.5} /> : null}</group>;
/** Caminhão de entrega, de lado (base em 0, ~1,3 de comprimento). */
const Trk: React.FC<{ p: V3; e?: number; k: string }> = ({ p, e = 1, k }) => <group position={p} scale={e}><Cb p={[0.2, 0.46, 0]} a={[0.94, 0.62, 0.5]} cor={PAPEL} b={0.7} /><Cb p={[-0.46, 0.34, 0]} a={[0.34, 0.38, 0.48]} cor={k} b={0.7} /><Cb p={[-0.52, 0.44, 0]} a={[0.24, 0.16, 0.5]} cor={AGUA} b={0.6} />{[-0.42, 0.42].map((x) => <mesh key={x} position={[x, 0.13, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.13, 0.13, 0.54, 24]} /><Mt cor="#2C3444" b={0.4} /></mesh>)}</group>;
/** Relógio de mesa (centro em p): `h` hora, `k` aro. */
const Rlg: React.FC<{ p: V3; h: number; k: string; e?: number }> = ({ p, h, k, e = 1 }) => <group position={p} scale={e}><mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.82, 0.82, 0.2, 48]} /><Mt cor={k} b={0.8} /></mesh><mesh position={[0, 0, 0.06]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.68, 0.68, 0.14, 48]} /><Mt cor={PAPEL} b={0.9} /></mesh><Cb p={[0, 0.26, 0.16]} a={[0.07, 0.52, 0.04]} cor="#2C3444" b={0.3} /><group rotation={[0, 0, -h * Math.PI / 6]}><Cb p={[0, 0.17, 0.18]} a={[0.1, 0.36, 0.04]} cor="#2C3444" b={0.3} /></group><Cb p={[0, -0.94, 0]} a={[0.9, 0.18, 0.5]} cor="#59606E" b={0.3} /></group>;
/** Relógio de água com visor (base em 0). */
const Hid: React.FC<{ p: V3; k: string }> = ({ p, k }) => <group position={p}><Cb p={[0, 0.3, 0]} a={[1.1, 0.16, 0.16]} cor="#8E9096" b={0.5} /><mesh position={[0, 0.46, 0]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.32, 0.32, 0.3, 40]} /><Mt cor={k} b={0.8} /></mesh><mesh position={[0, 0.46, 0.12]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.23, 0.23, 0.1, 40]} /><Mt cor={PAPEL} b={0.9} /></mesh><Cb p={[0.05, 0.5, 0.18]} a={[0.16, 0.04, 0.02]} cor="#2C3444" b={0.3} /></group>;
/** Fumaça que sobe (`lado` 0) ou sopra para a janela (`lado` 1). */
const Fum: React.FC<{ t: number; p: V3; lado: number }> = ({ t, p, lado }) => <group position={p}>{[0, 1, 2, 3, 4].map((i) => { const u = (t * 0.45 + i / 5) % 1; return <mesh key={i} position={lado ? [-0.75 * u, 0.12 * Math.sin(u * 3), 0.42 * u] : [0.1 * Math.sin(u * 5), 0.5 * u, 0]}><sphereGeometry args={[0.07 + 0.08 * u, 18, 14]} /><Mt cor="#C9CDD4" b={0.5} /></mesh>; })}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iP = ini(tl, "pijama") - 0.05, iF = ini(tl, "forno") - 0.05, iC = c.p_caminhao - 0.9, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iM = c.a_mao - 1.1, iH = c.a_chamine - 0.8, iS = c.a_dedetizacao - 1.3, iX = c.a_fechar - 0.9, iQ = c.a_foge - 1.1, iD = ini(tl, "desfecho") - 0.05;
  const ac = (k: number) => t > k - 0.3;
  const RT: V3 = [0, -0.2, 0];
  const G0: V3 = [0, 0.08, 0];
  const cam = prog(t, c.p_caminhao - 0.7, 1.2, ease.out), ent = prog(t, c.a_entrega - 0.9, 1.1, ease.out), tre = ac(c.a_treme) ? 0.025 * Math.sin(t * 42) : 0;
  const pred = t < iF || (t > iC && t < iV) || (t > iA && t < iM) || (t > iH && t < iS) || t > iX;
  const loja = t > iX && t < iQ ? (ac(c.a_bar) ? AL : "#59606E") : t < iF ? (ac(c.h_padaria) ? A.hex : "#8E9096") : t > iC && t < iV ? AL : t > iH && t < iS ? "#8E9096" : A.hex;
  const apto = t < iP ? "#8E9096" : t > iD && ac(c.d_apartamento) ? A.hex : t > iP && t < iF ? A.hex : "#8E9096";
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {pred ? <group position={G0} rotation={RT}><Pda k={loja} a={apto} h={t > iH && t < iS && ac(c.a_janela) ? 1.1 : 2.5} f={t > iX && t < iQ} />
          {t > iP && t < iF ? <group><Boneco pos={[1.0, 0.06, 0.9]} rot={-0.3} escala={0.72} surge={1} acende={0.9} mat="aceso" pose="bracos" />{ac(c.t_pao) ? <Pao p={[0.72, 0.62, 1.08]} e={1.9} /> : null}{ac(c.t_leite) ? <Cb p={[1.34, 0.5, 1.02]} a={[0.15, 0.27, 0.15]} cor={PAPEL} b={0.9} /> : null}</group> : null}
          {t > iC && t < iV ? <Trk p={[1.3 - 0.62 * cam, 0.06, 0.9]} e={0.86} k="#6E7480" /> : null}
          {t > iA && t < iM ? <group><Boneco pos={[-1.2, 0.06, 0.9]} rot={0.5} escala={0.72} surge={1} gravata acende={0.2} mat="argila" pose={ac(c.a_loja) ? "aponta" : "pe"} />{ac(c.a_entrega - 0.6) ? <Trk p={[1.3 - 0.5 * ent, 0.06, 0.9]} e={0.86} k={AL} /> : null}</group> : null}
          {t > iH && t < iS ? (ac(c.a_janela) ? <group><Cb p={[0.8, 1.2, 0.4]} a={[0.5, 0.4, 0.04]} cor={AL} b={0.9} /><Fum t={t} p={[1.4, 1.24, 0.12]} lado={1} /></group> : <Fum t={t} p={[1.4, 2.62, 0.1]} lado={0} />) : null}
          {t > iX && t < iQ && ac(c.a_convencao) ? <group position={[1.12, 0.94, 0.86]}><Cb p={[0, 0, 0]} a={[0.94, 1.3, 0.08]} cor={PAPEL} b={0.8} /><Cb p={[0, 0.46, 0.05]} a={[0.7, 0.16, 0.03]} cor={A.hex} b={0.9} />{[0.2, -0.02, -0.24, -0.46].map((y) => <Cb key={y} p={[y < -0.4 ? -0.1 : 0, y, 0.05]} a={[y < -0.4 ? 0.5 : 0.7, 0.07, 0.03]} cor="#8E9096" b={0.5} />)}</group> : null}
          {t > iQ && t < iD ? <group><Boneco pos={[-1.5 - 0.25 * prog(t, c.a_foge, 1.4), 0.06, 0.84]} rot={-1.3} escala={0.7} surge={1} acende={0.2} mat="argila" pose="pe" />{ac(c.a_dirige) ? <Boneco pos={[0.5, 0.06, 0.9]} rot={-0.3} escala={0.7} surge={1} acende={0.9} mat="aceso" pose="bracos" /> : null}{ac(c.a_sozinho) ? <Boneco pos={[1.12, 0.06, 0.9]} rot={-0.4} escala={0.7} surge={1} acende={0.9} mat="aceso" pose="pe" /> : null}</group> : null}
          {t > iD && ac(c.d_vizinho) ? <Boneco pos={[1.12, 0.06, 0.9]} rot={-0.3} escala={0.72} surge={1} acende={0.9} mat="aceso" pose="bracos" /> : null}
        </group> : null}
        {t > iF && t < iC ? <group position={G0} rotation={RT}><Cb p={[-0.3, 0.9, -0.3]} a={[2.3, 1.8, 1.2]} cor="#7A5C5C" b={0.5} /><Cb p={[-0.3, 0.9, 0.31]} a={[1.7, 0.94, 0.04]} cor={ac(c.p_forno) ? AL : "#2C3444"} b={0.9} />{[-0.8, -0.3, 0.2].map((x) => <Pao key={x} p={[x, 0.56, 0.4]} e={1.9} />)}<Cb p={[-0.3, 0.42, 0.4]} a={[1.8, 0.07, 0.2]} cor="#C9CDD4" b={0.5} /><mesh position={[1.35, 2.1, -0.2]}><sphereGeometry args={[0.26, 28, 20]} /><Mt cor={PAPEL} b={1} /></mesh><Boneco pos={[1.3, 0.02, 0.5]} rot={-0.7} escala={0.94} surge={1} acende={0.2} mat="argila" pose="aponta" /></group> : null}
        {t > iV && t < iA ? <group position={G0} rotation={RT}><Rlg p={[-0.95, 1.1, 0]} h={3} k={ac(c.v_tarde) ? A.hex : "#8E9096"} /><Rlg p={[0.95, 1.1, 0]} h={4} k={ac(c.v_madrugada) ? AL : "#8E9096"} /></group> : null}
        {t > iM && t < iH ? <group position={G0} rotation={RT}><Cb p={[0, 1.02, -0.1]} a={[3.0, 0.1, 1.5]} cor={ac(c.a_treme) ? AL : "#C9CDD4"} b={0.6} /><Cb p={[0, 1.6, -0.82]} a={[3.0, 1.08, 0.08]} cor={PAPEL} b={0.6} />{[-1.42, 1.42].map((x) => <Cb key={x} p={[x, 0.49, -0.1]} a={[0.14, 0.98, 1.5]} cor="#8E9096" b={0.4} />)}<group position={[tre, 0, 0]}><Cb p={[-0.72, 1.2, -0.25]} a={[1.2, 0.24, 0.9]} cor={AGUA} b={0.7} /><Cb p={[-1.1, 1.36, -0.25]} a={[0.32, 0.1, 0.7]} cor={PAPEL} b={0.9} /></group><Boneco pos={[0.72, 1.07, 0.1]} rot={-0.6} escala={0.6} surge={1} acende={0.9} mat="aceso" pose="aponta" /><group position={[-tre * 1.4, 0, 0]}><Cb p={[0, 0.4, -0.1]} a={[1.0, 0.72, 0.7]} cor={ac(c.a_treme) ? AL : "#59606E"} b={0.7} />{[-0.18, 0, 0.18].map((y) => <Cb key={y} p={[0, 0.4 + y, 0.27]} a={[0.7, 0.06, 0.03]} cor="#2C3444" b={0.3} />)}</group></group> : null}
        {t > iS && t < iX ? <group position={G0} rotation={RT}><Cb p={[-0.5, 1.0, -0.5]} a={[2.7, 1.9, 0.12]} cor={PAPEL} b={0.5} /><group position={[-0.5, 0, -0.26]}><Hid p={[-0.62, 1.0, 0]} k={ac(c.a_agua) ? A.hex : "#8E9096"} /><Hid p={[0.62, 1.0, 0]} k={ac(c.a_agua + 0.4) ? AGUA : "#8E9096"} /></group><Cb p={[-0.5, 0.5, -0.4]} a={[1.5, 0.5, 0.06]} cor={ac(c.a_dedetizacao) ? A.hex : "#C9CDD4"} b={0.8} />{[0.1, -0.06].map((y) => <Cb key={y} p={[-0.5, 0.5 + y, -0.35]} a={[1.1, 0.06, 0.03]} cor="#2C3444" b={0.3} />)}<Boneco pos={[1.3, 0.02, 0.35]} rot={-0.6} escala={0.98} surge={1} gravata acende={0.2} mat="argila" pose="aponta" /></group> : null}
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
  const T: V3 = [0.0, 3.06, -0.4];
  return [
    { id: "t1", pos: T, texto: "É SÓ DESCER", tom: "acento", p: ate(c.t_leite, c.p_forno - 1.1) },
    { id: "p1", pos: T, texto: "ENTREGA ÀS CINCO", tom: "alerta", p: ate(c.p_caminhao + 0.6, c.v_tarde - 1.4) },
    { id: "v1", pos: T, texto: "A LOJA, ÀS QUATRO", tom: "alerta", p: ate(c.v_madrugada - 0.5, c.a_loja - 0.7) },
    { id: "a1", pos: T, texto: "VOLTE NESSA HORA", tom: "acento", p: ate(c.a_entrega + 0.7, c.a_mao - 1.2) },
    { id: "a2", pos: T, texto: "MOTOR LÁ EMBAIXO", tom: "alerta", p: ate(c.a_treme + 0.5, c.a_chamine - 0.9) },
    { id: "a3", pos: T, texto: "NA JANELA DELE", tom: "alerta", p: ate(c.a_janela - 0.2, c.a_dedetizacao - 1.4) },
    { id: "a4", pos: T, texto: "SEM BICHO?", tom: "acento", p: ate(c.a_dedetizacao - 0.2, c.a_agua - 0.5) },
    { id: "a5", pos: T, texto: "CONTA SEPARADA?", tom: "acento", p: ate(c.a_agua - 0.2, c.a_fechar - 1.0) },
    { id: "a6", pos: T, texto: "BAR? OFICINA?", tom: "alerta", p: ate(c.a_bar - 0.2, c.a_convencao - 0.5) },
    { id: "a7", pos: T, texto: "LEIA A CONVENÇÃO", tom: "acento", p: ate(c.a_convencao - 0.2, c.a_foge - 1.2) },
  ];
};
