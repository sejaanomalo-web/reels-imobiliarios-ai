import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, Instituicao, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0319-12 — "E se ele juntar dois?" (grade 19/03/2027 · 12h · E SE…? · Maquete 3D).
 * Dois apartamentos e a parede → passagem e sala dobrada → parede que segura e dois registros → obra × papel → engenheiro → síndico → cartório → vizinhos → duas contas → venda de um só → parede cai, papéis separados.
 * Hipótese ilustrativa. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>E se ele <G>juntar dois?</G></> },
  { de: ini(tl, "desenho") + 0.1, atm: "explicacao", chip: "NO DESENHO", titulo: <>A sala <G>dobra</G></> },
  { de: ini(tl, "parede") + 0.1, atm: "tensao", chip: "SÓ QUE", titulo: <>Que parede <G>é essa?</G></> },
  { de: c.p_registros - 1.45, atm: "tensao", chip: "SÓ QUE", titulo: <>São <G>duas casas</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "DUAS COISAS", titulo: <>Obra <G>e papel</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "solucao", chip: "PERGUNTA 1", titulo: <>Pode <G>quebrar?</G></> },
  { de: c.a_sindico - 0.65, atm: "explicacao", chip: "PERGUNTA 2", titulo: <>O prédio <G>permite?</G></> },
  { de: c.a_cartorio - 0.75, atm: "explicacao", chip: "PERGUNTA 3", titulo: <>Vira <G>um papel só?</G></> },
  { de: c.a_vizinhos - 2.05, atm: "dilema", chip: "PERGUNTA 3", titulo: <>Quem <G>precisa topar?</G></> },
  { de: c.a_condominios - 2.65, atm: "tensao", chip: "A CONTA", titulo: <>Quantos <G>boletos?</G></> },
  { de: c.a_saida - 0.65, atm: "solucao", chip: "UM DIA", titulo: <>E para <G>vender?</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "explicacao", chip: "NO FIM", titulo: <>A parede <G>cai</G></> },
  { de: c.d_papeis - 0.6, atm: "dilema", chip: "NO FIM", titulo: <>E <G>os papéis?</G></> },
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
  { t: c.h_dois, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_parede, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_passagem, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_sala, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_segurar, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_registros, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_obra, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_papel, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_engenheiro, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sindico, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cartorio, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_vizinhos, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_condominios, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_saida, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_vender, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_cai, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_papeis, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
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
/** Folha em pé (0,85 × 1,15): `k` cor do cabeçalho; `se` selo. */
const Flh: React.FC<{ k?: string; se?: boolean }> = ({ k = "#8E9096", se }) => <group><Cb p={[0, 0.6, 0]} a={[0.85, 1.15, 0.06]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.06, 0.04]} a={[0.85, 0.22, 0.03]} cor={k} b={k === "#8E9096" ? 0.2 : 0.9} />{[0.8, 0.64, 0.48, 0.34].map((y) => <Cb key={y} p={[0, y, 0.04]} a={[0.62, 0.05, 0.02]} cor="#8E9096" b={0.2} />)}{se ? <mesh position={[0.24, 0.17, 0.06]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.12, 0.12, 0.05, 24]} /><Mt cor={A.hex} b={1} /></mesh> : null}</group>;
/** Cilindro com raio `r`, altura `h` e base em `p`. */
const Cil: React.FC<{ p: V3; r: number; h: number; cor: string; b?: number }> = ({ p, r, h, cor, b = 0.2 }) => <mesh position={[p[0], p[1] + h / 2, p[2]]}><cylinderGeometry args={[r, r, h, 36]} /><Mt cor={cor} b={b} /></mesh>;
/** Dois apartamentos abertos lado a lado (3,7 × 1,8): `ab` 0–1 abre a passagem; `u` 0–1 o piso vira um; `k` cor da parede do meio; `z` acende só o da direita. */
export const Dap: React.FC<{ ab?: number; u?: number; k?: string; z?: number }> = ({ ab = 0, u = 0, k = PAPEL, z = 0 }) => <group>{[-1, 1].map((l) => { const on = u > 0.5 || (l > 0 && z > 0.5); return <group key={l}><Cb p={[l * 0.92, 0.05, 0]} a={[1.8, 0.1, 1.8]} cor={on ? A.hex : l < 0 ? "#8E9096" : "#6E7480"} b={on ? 0.75 : 0.15} /><Cb p={[l * 0.92, 0.55, -0.88]} a={[1.84, 0.95, 0.09]} cor="#C9CDD4" b={0.35} /><Cb p={[l * 1.82, 0.4, 0]} a={[0.09, 0.65, 1.8]} cor="#C9CDD4" b={0.3} /><Cb p={[l * 1.28, 0.7, -0.82]} a={[0.45, 0.38, 0.05]} cor="#2C3444" b={0.4} /><Cb p={[l * 1.3, 0.2, 0.45]} a={[0.62, 0.2, 0.5]} cor={PAPEL} b={0.45} /><Cb p={[l * 1.55, 0.32, 0.45]} a={[0.1, 0.2, 0.5]} cor={PAPEL} b={0.45} /></group>; })}{([[-0.62, 0.52], [0.62, 0.56]] as [number, number][]).map(([c, n], i) => <Cb key={i} p={[0, 0.55, c]} a={[0.13, 0.95, n]} cor={k} b={k === PAPEL ? 0.6 : 0.95} />)}{ab < 0.97 ? <Cb p={[0, 0.08 + 0.47 * (1 - ab), 0]} a={[0.13, 0.95 * (1 - ab), 0.72]} cor={k} b={k === PAPEL ? 0.6 : 0.95} /> : null}{ab > 0.6 ? <Cb p={[0, 0.98, 0]} a={[0.13, 0.09, 0.72]} cor={A.hex} b={0.95} /> : null}</group>;
/** Parede segurando o andar de cima: `p` 0–1 acende e as setas descem. */
const Sgr: React.FC<{ t: number; p: number }> = ({ t, p }) => <group><Cb p={[0, 0.55, 0]} a={[0.34, 1.1, 1.3]} cor={p > 0.4 ? AL : PAPEL} b={p > 0.4 ? 0.95 : 0.5} /><Cb p={[0, 1.16, 0]} a={[3.1, 0.14, 1.5]} cor="#C9CDD4" b={0.3} />{[-1.35, 1.35].map((x) => <Cb key={x} p={[x, 0.55, 0]} a={[0.16, 1.1, 0.16]} cor="#8E9096" b={0.2} />)}{[-0.75, 0.75].map((x) => <group key={x} position={[x, 0.75 - 0.12 * Math.sin(t * 3), 0.3]} scale={Math.max(0.01, p)}><mesh rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.2, 0.3, 4]} /><Mt cor={AL} b={1} /></mesh><Cb p={[0, 0.24, 0]} a={[0.1, 0.24, 0.1]} cor={AL} b={1} /></group>)}</group>;
/** Parede quebrada com tijolos no chão e marreta: `t` bate. */
const Obr: React.FC<{ t: number; on: boolean }> = ({ t, on }) => <group>{[0, 1, 2, 3].map((r) => [0, 1, 2, 3].map((q) => ((r > 0 && r < 3 && q > 0 && q < 3) || (r === 0 && q === 2) ? null : <Cb key={`${r}${q}`} p={[-0.54 + q * 0.36, 0.17 + r * 0.29, 0]} a={[0.33, 0.26, 0.22]} cor={on ? A.hex : "#C9CDD4"} b={on ? 0.7 : 0.25} />)))}{([[-0.2, 0.5], [0.15, 0.62], [0.42, 0.45]] as [number, number][]).map(([x, z], i) => <Cb key={i} p={[x, 0.1, z]} a={[0.3, 0.2, 0.2]} cor="#8E9096" b={0.2} r={[0, i * 0.7, 0]} />)}<group position={[0.75, 0.3, 0.35]} rotation={[0, 0, 0.35 + 0.3 * Math.abs(Math.sin(t * 3.2))]}><Cil p={[0, 0, 0]} r={0.045} h={0.95} cor={PAPEL} b={0.5} /><Cb p={[0, 0.98, 0]} a={[0.46, 0.24, 0.24]} cor="#59606E" b={0.2} /></group></group>;
/** Capacete do engenheiro. */
const Cpc: React.FC = () => <group><mesh><sphereGeometry args={[0.2, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2]} /><Mt cor={PAPEL} b={0.9} /></mesh><Cil p={[0, -0.02, 0.03]} r={0.26} h={0.035} cor={PAPEL} b={0.9} /></group>;
/** Boleto com pilha de moedas ao lado (`p` 0–1). */
const Bol: React.FC<{ p: number }> = ({ p }) => <group><group position={[-0.3, 0, 0]}><Flh k={p > 0.4 ? AL : "#8E9096"} /></group>{[0, 1, 2, 3].map((i) => (p > i / 4 ? <Cil key={i} p={[0.42, i * 0.15, 0.1]} r={0.24} h={0.13} cor={i % 2 ? "#C9CDD4" : PAPEL} b={0.5} /> : null))}</group>;
/** Placa de vende em um pé: `p` 0–1. */
const Vnd: React.FC<{ p: number }> = ({ p }) => <group scale={Math.max(0.001, p)}><Cil p={[0, 0, 0]} r={0.05} h={0.75} cor="#C9CDD4" /><Cb p={[0, 1.0, 0]} a={[0.95, 0.55, 0.08]} cor={PAPEL} b={0.8} /><Cb p={[0, 1.02, 0.05]} a={[0.7, 0.2, 0.03]} cor={AL} b={1} /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iS = ini(tl, "desenho") - 0.05, iP = ini(tl, "parede") - 0.05, iR = c.p_registros - 1.5, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iY = c.a_sindico - 0.7, iC = c.a_cartorio - 0.8, iZ = c.a_vizinhos - 2.1, iB = c.a_condominios - 2.7, iE = c.a_saida - 0.7, iD = ini(tl, "desfecho") - 0.05, iL = c.d_papeis - 0.65;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const jun = prog(t, c.a_cartorio + 1.2, 0.9, ease.inOut);
  const GIRO: V3 = [0, 0.42, 0];
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iS ? <group position={[0, 0.1, 0]} rotation={GIRO} scale={0.96}><Dap k={t > c.h_parede - 0.35 ? AL : PAPEL} ab={prog(t, c.h_parede + 0.2, 0.7, ease.inOut)} /><Boneco pos={[-0.7, 0.1, 0.1]} rot={0.4} escala={0.72} surge={1} gravata={false} acende={0.7} mat="argila" pose={t > c.h_dois - 0.3 ? "aponta" : "pe"} /></group> : null}
        {t > iS && t < iP ? <group position={[0, 0.1, 0]} rotation={GIRO} scale={0.96}><Dap ab={1} u={pula(c.t_sala)} /><Boneco pos={[-1.0 + 1.5 * prog(t, c.t_passagem - 0.5, 1.4, ease.inOut), 0.1, 0]} rot={1.1} escala={0.72} surge={1} gravata={false} acende={0.7} mat="argila" pose={t > c.t_sala ? "bracos" : "pe"} /></group> : null}
        {t > iP && t < iR ? <>
          <group position={[0, 0.1, 0]}><Sgr t={t} p={pula(c.p_segurar)} /></group>
          <Predio pos={[0, 1.33, 0]} andares={1} escala={0.85} surge={1} acende={0.4} />
        </> : null}
        {t > iR && t < iV ? <>
          {[-1, 1].map((l) => <group key={l} position={[l * 0.95, 0.1, 0.2]}><Cb p={[0, 0.12, 0]} a={[1.5, 0.24, 1.3]} cor={l < 0 ? "#8E9096" : "#6E7480"} b={0.2} /><group position={[0, 0.24, 0.1]} scale={0.85 + 0.35 * pula(c.p_registros - (l < 0 ? 0.35 : 0))}><Flh k={t > c.p_registros - (l < 0 ? 0.7 : 0.35) ? AL : "#8E9096"} se /></group></group>)}
        </> : null}
        {t > iV && t < iA ? <>
          <group position={[-0.95, 0.1, 0]} scale={0.85 + 0.25 * pula(c.v_obra)}><Obr t={t} on={t > c.v_obra - 0.3} /></group>
          <group position={[0.75, 0.1, 0.1]} rotation={[0, -0.12, 0]} scale={0.85 + 0.25 * pula(c.v_papel)}><Flh k={t > c.v_papel - 0.3 ? AL : "#8E9096"} /></group>
          <group position={[1.45, 0.1, 0.35]} rotation={[0, -0.12, 0]} scale={0.85 + 0.25 * pula(c.v_papel)}><Flh k={t > c.v_papel - 0.3 ? AL : "#8E9096"} /></group>
        </> : null}
        {t > iA && t < iY ? <>
          <group position={[0.55, 0.1, -0.1]} scale={0.98}><Sgr t={t} p={0} /></group>
          <Boneco pos={[-1.35, 0.1, 0.65]} rot={0.7} escala={1.3} surge={1} acende={0.8} mat="aceso" pose={t > c.a_engenheiro - 0.4 ? "aponta" : "pe"} />
          <group position={[-1.35, 1.72, 0.65]}><Cpc /></group>
        </> : null}
        {t > iY && t < iC ? <>
          <Predio pos={[-0.95, 0.1, -0.35]} andares={3} escala={1.0} surge={1} acende={0.5} />
          <group position={[1.15, 0.1, 0.2]} rotation={[0, -0.15, 0]} scale={1.2 + 0.25 * pula(c.a_sindico + 0.8)}><Flh k={t > c.a_sindico + 0.5 ? A.hex : "#8E9096"} se={t > c.a_sindico + 1.0} /></group>
          <Boneco pos={[0.2, 0.1, 0.65]} rot={0.5} escala={1.15} surge={1} acende={0.7} mat="grafite" pose="aponta" />
        </> : null}
        {t > iC && t < iZ ? <>
          <Instituicao pos={[-0.2, 0.1, -0.7]} escala={1.0} surge={1} acende={0.4 + 0.5 * pula(c.a_cartorio)} />
          {jun < 0.95 ? [-1, 1].map((l) => <group key={l} position={[0.1 + l * 1.05 * (1 - jun), 0.1, 0.75]} scale={0.85}><Flh k={AL} /></group>) : <group position={[0.1, 0.1, 0.75]} scale={1.05}><Flh k={A.hex} /></group>}
        </> : null}
        {t > iZ && t < iB ? <>
          <Predio pos={[0, 0.1, -0.75]} andares={3} escala={1.05} surge={1} acende={0.6} />
          {[-1.5, -0.75, 0, 0.75, 1.5].map((x, i) => { const on = t > c.a_vizinhos - 0.95 + i * 0.2; return <Boneco key={x} pos={[x, 0.1, 0.6]} rot={0} escala={0.92} surge={1} gravata={false} acende={on ? 0.8 : 0.3} mat={on ? "aceso" : "argila"} pose={on ? "bracos" : "pe"} />; })}
        </> : null}
        {t > iB && t < iE ? <>
          <group position={[-0.98, 0.1, 0.2]} scale={1.12}><Bol p={prog(t, iB + 0.4, 0.7)} /></group>
          <group position={[1.0, 0.1, 0.2]} scale={1.12}><Bol p={prog(t, c.a_condominios - 0.9, 0.7)} /></group>
          <group position={[0.02, 1.62, 0.25]} scale={Math.max(0.001, pula(c.a_some))}><Cb p={[0, 0, 0]} a={[0.5, 0.15, 0.12]} cor={A.hex} b={1} /><Cb p={[0, 0, 0]} a={[0.15, 0.5, 0.12]} cor={A.hex} b={1} /></group>
        </> : null}
        {t > iE && t < iD ? <group position={[0, 0.1, 0]} rotation={GIRO} scale={0.96}><Dap ab={1 - pula(c.a_saida + 0.5)} z={pula(c.a_vender)} /><group position={[0.95, 0.1, 0.25]}><Vnd p={0.35 + 0.8 * pula(c.a_vender)} /></group><Boneco pos={[-0.7, 0.1, 0.1]} rot={0.5} escala={0.72} surge={1} gravata={false} acende={0.7} mat="argila" pose="pe" /></group> : null}
        {t > iD && t < iL ? <group position={[0, 0.1, 0]} scale={1.25}><Obr t={t} on={t > c.d_cai - 0.3} /></group> : null}
        {t > iL ? <>
          {[-1, 1].map((l) => <group key={l} position={[l * (0.72 + 0.35 * prog(t, c.d_papeis + 0.4, 0.8, ease.inOut)), 0.1, 0.2]} rotation={[0, -0.12 * l, 0]} scale={1.35}><Flh k={AL} se /></group>)}
          <Cb p={[0, 0.7, 0.1]} a={[0.05, 1.1, 0.05]} cor={PAPEL} b={0.8} />
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={(t > iA && t < iY) || (t > iE && t < iD) ? 0.5 : 0} />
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
    { id: "a1", pos: T, texto: "DOIS VIZINHOS", tom: "neutra", p: ate(0.2, c.h_parede - 0.75) },
    { id: "a2", pos: T, texto: "SEM A PAREDE", tom: "alerta", p: ate(c.h_parede - 0.3, c.t_passagem - 1.55) },
    { id: "b1", pos: T, texto: "UMA PASSAGEM", tom: "neutra", p: ate(c.t_passagem - 0.6, c.t_sala - 0.65) },
    { id: "b2", pos: T, texto: "UMA SALA SÓ", tom: "acento", p: ate(c.t_sala - 0.2, c.p_segurar - 2.15) },
    { id: "p1", pos: T, texto: "PODE SEGURAR O PRÉDIO", tom: "alerta", p: ate(c.p_segurar - 0.6, c.p_registros - 1.55) },
    { id: "p2", pos: T, texto: "DOIS REGISTROS", tom: "alerta", p: ate(c.p_registros - 0.5, c.v_obra - 1.55) },
    { id: "v1", pos: T, texto: "ABRIR É OBRA", tom: "acento", p: ate(c.v_obra - 0.4, c.v_papel - 0.65) },
    { id: "v2", pos: T, texto: "JUNTAR É PAPEL", tom: "alerta", p: ate(c.v_papel - 0.2, c.a_engenheiro - 2.85) },
    { id: "d1", pos: T, texto: "ENGENHEIRO RESPONDE", tom: "acento", p: ate(c.a_engenheiro - 0.6, c.a_sindico - 0.75) },
    { id: "d2", pos: T, texto: "SÍNDICO MOSTRA A REGRA", tom: "neutra", p: ate(c.a_sindico - 0.3, c.a_cartorio - 0.85) },
    { id: "d3", pos: T, texto: "CARTÓRIO EXPLICA", tom: "neutra", p: ate(c.a_cartorio - 0.4, c.a_vizinhos - 2.15) },
    { id: "d4", pos: T, texto: "TODOS DIZEM SIM?", tom: "acento", p: ate(c.a_vizinhos - 1.1, c.a_condominios - 2.75) },
    { id: "d5", pos: T, texto: "DOIS CONDOMÍNIOS", tom: "alerta", p: ate(c.a_condominios - 0.9, c.a_some + 0.35) },
    { id: "d6", pos: T, texto: "SOME E MOSTRE ANTES", tom: "acento", p: ate(c.a_some + 0.8, c.a_saida - 0.75) },
    { id: "d7", pos: T, texto: "VENDER SÓ UM?", tom: "acento", p: ate(c.a_vender - 0.8, c.d_cai - 0.7) },
    { id: "e1", pos: T, texto: "UM DIA", tom: "acento", p: ate(c.d_cai - 0.3, c.d_papeis - 0.7) },
    { id: "e2", pos: T, texto: "CONTINUAM DOIS", tom: "alerta", p: ate(c.d_papeis - 0.1, c.cta_quer - 0.1) },
  ];
};
