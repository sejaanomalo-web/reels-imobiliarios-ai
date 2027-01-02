import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0421-12 — "E se a rua acabasse na porta dele?" (grade 21/04/2027 · 12h · E SE…? · Maquete 3D).
 * Rua que termina na casa acesa → bicicleta → caminhão do lixo para na esquina → um caminho só → andar até o fim → a volta do caminhão → lixo na esquina → portão e quem paga → água desce até a última casa → visita e garagem → treinar a manobra → silêncio e caminho → você mostra.
 * Maquete ilustrativa, fora de escala. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>A rua <G>acaba aqui</G></> },
  { de: ini(tl, "sossego") + 0.1, atm: "explicacao", chip: "NA VISITA", titulo: <>Puro <G>sossego</G></> },
  { de: ini(tl, "caminhao") + 0.1, atm: "tensao", chip: "TERÇA-FEIRA", titulo: <>E o <G>caminhão?</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "OS DOIS LADOS", titulo: <>Um caminho <G>só</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "ANTES DA PROPOSTA", titulo: <>Ande <G>até o fim</G></> },
  { de: c.a_volta - 1.6, atm: "explicacao", chip: "1 · A VOLTA", titulo: <>Dá para <G>virar?</G></> },
  { de: c.a_lixo - 1.2, atm: "tensao", chip: "SE NÃO DÁ", titulo: <>Lixo <G>na esquina</G></> },
  { de: c.a_portao - 0.5, atm: "explicacao", chip: "2 · O PORTÃO", titulo: <>Quem <G>autorizou?</G></> },
  { de: c.a_agua - 1.2, atm: "tensao", chip: "3 · CHOVEU", titulo: <>A água <G>desce</G></> },
  { de: c.a_visita - 0.5, atm: "explicacao", chip: "4 · CHEGOU VISITA", titulo: <>Onde <G>estaciona?</G></> },
  { de: c.a_manobra - 3.5, atm: "solucao", chip: "5 · DE CARRO", titulo: <>Treine <G>a manobra</G></> },
  { de: c.a_silencio - 1.2, atm: "solucao", chip: "CONTE OS DOIS", titulo: <>Silêncio <G>e caminho</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A LIÇÃO", titulo: <>O resto <G>você mostra</G></> },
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
  { t: c.h_rua, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_casa, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_carro, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_bicicleta, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_caminhao, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_esquina, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_entra, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_sossego, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_caminho, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_fim, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_volta, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_lixo, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_portao, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_paga, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_agua, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_ultima, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_visita, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_garagem, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_manobra, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_silencio, ...est(-0.08, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_sossego, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_mostra, ...est(0.08, 11.6, 1.3), fov: 40, e: ease.inOut },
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
/** Casa (base em 0, ~1,7 × 2): `k` cor do telhado. */
const Csa: React.FC<{ p: V3; e?: number; k: string }> = ({ p, e = 1, k }) => <group position={p} scale={e}><Cb p={[0, 0.6, 0]} a={[1.6, 1.2, 1.2]} cor={PAPEL} b={0.35} /><mesh position={[0, 1.55, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[1.34, 0.76, 4]} /><Mt cor={k} b={0.5} /></mesh><Cb p={[0, 0.4, 0.61]} a={[0.4, 0.8, 0.05]} cor="#59606E" b={0.4} />{[-0.52, 0.52].map((x) => <Cb key={x} p={[x, 0.72, 0.61]} a={[0.34, 0.34, 0.05]} cor="#6E86B0" b={0.5} />)}</group>;
/** Portaria com cancela (base em 0). */
const Prt: React.FC<{ p: V3; k: string }> = ({ p, k }) => <group position={p}><Cb p={[-1.1, 0.6, 0]} a={[0.9, 1.2, 0.8]} cor={PAPEL} b={0.4} /><Cb p={[-1.1, 0.76, 0.41]} a={[0.6, 0.44, 0.04]} cor="#6E86B0" b={0.5} /><Cb p={[0.1, 1.38, 0]} a={[3.5, 0.18, 0.96]} cor={k} b={0.6} /><Cb p={[1.66, 0.64, 0]} a={[0.2, 1.3, 0.5]} cor={PAPEL} b={0.4} />{[0, 1, 2, 3, 4].map((i) => <Cb key={i} p={[-0.4 + i * 0.44, 0.62, 0.3]} a={[0.44, 0.12, 0.1]} cor={i % 2 ? PAPEL : AL} b={0.6} />)}</group>;
/** Carro simples (base em 0), de lado. */
const Cro: React.FC<{ p: V3; k: string }> = ({ p, k }) => <group position={p} rotation={[0, 0, 0]}><Cb p={[0, 0.2, 0]} a={[0.78, 0.2, 0.4]} cor={k} b={0.6} /><Cb p={[-0.04, 0.38, 0]} a={[0.42, 0.18, 0.36]} cor="#6E86B0" b={0.5} />{[-0.24, 0.24].map((x) => <mesh key={x} position={[x, 0.1, 0.2]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.1, 0.1, 0.06, 24]} /><Mt cor="#2C3444" b={0.3} /></mesh>)}</group>;
/** Rua sem saída: avenida à direita, bolsão à esquerda e a última casa (`k` telhado dela). */
export const Rsm: React.FC<{ k: string; e?: number; p?: V3; on?: boolean }> = ({ k, e = 1, p = [0, 0, 0], on = false }) => <group position={p} scale={e}><Cb p={[0.3, 0.03, 0.35]} a={[2.9, 0.06, 0.62]} cor="#2C3444" b={0.3} /><Cb p={[1.6, 0.03, 0]} a={[0.5, 0.06, 2.1]} cor="#2C3444" b={0.3} /><mesh position={[-1.22, 0.03, 0.35]}><cylinderGeometry args={[0.66, 0.66, 0.06, 48]} /><Mt cor="#2C3444" b={0.3} /></mesh>{[-0.5, 0.1, 0.7, 1.3].map((x) => <Cb key={x} p={[x, 0.07, 0.35]} a={[0.3, 0.02, 0.06]} cor={on ? A.hex : PAPEL} b={0.7} />)}{[-0.02, 0.98].map((x) => <Csa key={x} p={[x, 0.02, -0.72]} e={0.54} k="#59606E" />)}<Csa p={[-1.3, 0.02, -0.78]} e={0.78} k={k} /></group>;
/** Caminhão do lixo, de lado (base em 0, ~1,1): cabine à esquerda. */
const Cmh: React.FC<{ p: V3; r?: number; e?: number }> = ({ p, r = 0, e = 1 }) => <group position={p} rotation={[0, r, 0]} scale={e}><Cb p={[0.16, 0.42, 0]} a={[0.78, 0.56, 0.46]} cor="#8E9096" b={0.5} /><Cb p={[0.16, 0.42, 0.24]} a={[0.5, 0.12, 0.02]} cor={PAPEL} b={0.8} /><Cb p={[-0.42, 0.34, 0]} a={[0.32, 0.42, 0.44]} cor={PAPEL} b={0.6} /><Cb p={[-0.47, 0.43, 0.01]} a={[0.24, 0.18, 0.45]} cor={AGUA} b={0.5} />{[-0.4, 0.08, 0.4].map((x) => <mesh key={x} position={[x, 0.12, 0.22]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.12, 0.12, 0.08, 24]} /><Mt cor="#2C3444" b={0.3} /></mesh>)}</group>;
/** Sacos de lixo (base em 0). */
const Sac: React.FC<{ p: V3; e?: number }> = ({ p, e = 1 }) => <group position={p} scale={e}>{[[-0.14, 0], [0.12, 0.06], [0, -0.1]].map(([x, z], i) => <group key={i} position={[x, 0.13, z]}><mesh><sphereGeometry args={[0.14, 24, 24]} /><Mt cor="#59606E" b={0.5} /></mesh><Cb p={[0, 0.16, 0]} a={[0.06, 0.08, 0.06]} cor={PAPEL} b={0.6} /></group>)}</group>;
/** Bicicleta de lado (base em 0). */
const Bcc: React.FC<{ p: V3; k: string }> = ({ p, k }) => <group position={p}>{[-0.24, 0.24].map((x) => <mesh key={x} position={[x, 0.17, 0]}><torusGeometry args={[0.15, 0.035, 16, 32]} /><Mt cor={k} b={0.8} /></mesh>)}<Cb p={[0, 0.34, 0]} a={[0.36, 0.05, 0.05]} cor={k} b={0.8} /><Cb p={[0.2, 0.42, 0]} a={[0.05, 0.22, 0.05]} cor={k} b={0.8} /></group>;
/** Seta deitada no chão (centro em 0), aponta para +x. */
const Set: React.FC<{ p: V3; r?: number; k: string }> = ({ p, r = 0, k }) => <group position={p} rotation={[0, r, 0]}><Cb p={[-0.12, 0, 0]} a={[0.34, 0.08, 0.12]} cor={k} b={0.9} /><mesh position={[0.16, 0, 0]} rotation={[0, 0, -Math.PI / 2]}><coneGeometry args={[0.18, 0.28, 24]} /><Mt cor={k} b={0.9} /></mesh></group>;
/** Marcador em pé sobre um ponto. */
const Mrc: React.FC<{ p: V3; k: string }> = ({ p, k }) => <mesh position={p} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.22, 0.48, 32]} /><Mt cor={k} b={0.8} /></mesh>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iS = ini(tl, "sossego") - 0.05, iC = ini(tl, "caminhao") - 0.05, iV = ini(tl, "virada") - 0.05, iA = ini(tl, "acao") - 0.05, iW = c.a_volta - 1.7, iX = c.a_lixo - 1.3, iP = c.a_portao - 0.6, iG = c.a_agua - 1.3, iU = c.a_visita - 0.6, iM = c.a_manobra - 3.6, iL = c.a_silencio - 1.3, iD = ini(tl, "desfecho") - 0.05;
  const ac = (k: number) => t > k - 0.3;
  const RT: V3 = [0, -0.2, 0];
  const G0: V3 = [0, 0.08, 0];
  const ang = Math.PI * 1.6 * prog(t, c.a_volta - 0.6, 1.9, ease.inOut);
  const man = prog(t, iM + 0.3, 1.6, ease.out), vir = prog(t, c.a_manobra - 0.9, 1.0, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0]} a={[4.2, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t > iP && t < iG ? null : <group position={G0} rotation={RT}><Rsm k={t < iC ? (ac(c.h_casa) ? A.hex : "#59606E") : t > iG && t < iU ? (ac(c.a_ultima) ? AL : "#59606E") : t > iL ? A.hex : "#59606E"} on={t > iV && t < iA && ac(c.v_caminho)} />
          {t < iS ? <Mrc p={[-1.3, 1.75 + 0.07 * Math.sin(t * 4), -0.78]} k={A.hex} /> : null}
          {t > iS && t < iC ? <group>{ac(c.t_bicicleta - 0.9) ? <group position={[-0.2 - 0.3 * (t - c.t_bicicleta), 0, 0]}><Bcc p={[0, 0.06, 0.42]} k={A.hex} /><Boneco pos={[0, 0.24, 0.42]} rot={-0.5} escala={0.44} surge={1} acende={0.9} mat="aceso" pose="bracos" /></group> : null}<Boneco pos={[0.75, 0.04, 0.98]} rot={-0.6} escala={0.8} surge={1} acende={0.2} mat="argila" pose={ac(c.t_bicicleta) ? "bracos" : "pe"} /></group> : null}
          {t > iC && t < iV ? <group><Cmh p={[1.52, 0.06, 0.8 - 0.45 * prog(t, c.p_caminhao - 0.3, 1.2, ease.out)]} r={-Math.PI / 2 + (Math.PI / 2) * prog(t, c.p_esquina - 0.3, 0.6, ease.inOut)} e={0.8} /><Sac p={[-0.62, 0.06, 0]} />{ac(c.p_entra) ? <Cb p={[0.78, 0.34, 0.35]} a={[0.12, 0.56, 0.66]} cor={AL} b={0.9} /> : null}</group> : null}
          {t > iV && t < iA ? <group>{[1.3, 0.62, -0.06, -0.74].map((x, i) => t > c.v_caminho - 0.3 + i * 0.1 ? <Set key={x} p={[x, 0.16, 0.2]} r={Math.PI} k={A.hex} /> : null)}{[-0.74, -0.06, 0.62, 1.3].map((x, i) => t > c.v_caminho + 0.2 + i * 0.1 ? <Set key={x} p={[x, 0.16, 0.52]} k={PAPEL} /> : null)}</group> : null}
          {t > iA && t < iW ? <Boneco pos={[1.2 - 2.1 * prog(t, c.a_fim - 1.1, 2.0, ease.inOut), 0.06, 0.45]} rot={-0.5} escala={0.95} surge={1} gravata acende={0.2} mat="argila" pose="pe" /> : null}
          {t > iW && t < iX ? <group><mesh position={[-1.22, 0.09, 0.35]} rotation={[-Math.PI / 2, 0, 0]}><torusGeometry args={[0.6, 0.05, 16, 48]} /><Mt cor={ac(c.a_volta) ? A.hex : PAPEL} b={0.9} /></mesh><Cmh p={[-1.22 + 0.36 * Math.cos(ang), 0.06, 0.35 - 0.36 * Math.sin(ang)]} r={ang + Math.PI / 2} e={0.72} /></group> : null}
          {t > iX && t < iP ? <group><Sac p={[-0.6 + 1.6 * prog(t, c.a_lixo + 0.2, 1.2, ease.inOut), 0.06, 0.1]} e={1.3} /><Cmh p={[1.58, 0.06, 0.55]} r={-Math.PI / 2} e={0.8} />{t > c.a_lixo + 1.2 ? <Mrc p={[1.0, 1.0 + 0.06 * Math.sin(t * 4), 0.1]} k={A.hex} /> : null}</group> : null}
          {t > iG && t < iU ? <group>{[0, 1, 2, 3, 4, 5, 6].map((i) => { const x = 1.3 - i * 0.38; return t > c.a_agua - 0.3 + i * 0.22 ? <Cb key={i} p={[x, 0.1, 0.35]} a={[0.36, 0.06, 0.5]} cor={AGUA} b={0.8} /> : null; })}{t > c.a_ultima - 0.9 ? <mesh position={[-1.22, 0.1, 0.35]}><cylinderGeometry args={[0.62, 0.62, 0.08, 48]} /><Mt cor={AGUA} b={0.8} /></mesh> : null}{t > c.a_ultima - 0.4 ? <Cb p={[-1.3, 0.12, -0.24]} a={[1.2, 0.1, 0.3]} cor={AGUA} b={0.8} /> : null}</group> : null}
          {t > iU && t < iM ? <group><Cro p={[0.95, 0.06, 0.44]} k={ac(c.a_visita) ? A.hex : PAPEL} /><Cro p={[-0.06 - 0.02, 0.06, 0.44 - 0.3 * prog(t, c.a_garagem - 0.7, 0.4)]} k={ac(c.a_garagem) ? AL : PAPEL} />{ac(c.a_garagem) ? <Mrc p={[-0.08, 1.35 + 0.06 * Math.sin(t * 4), 0.1]} k={AL} /> : null}</group> : null}
          {t > iM && t < iL ? <group><group position={[1.5 - 2.6 * man + 1.2 * vir, 0.06, 0.35]} rotation={[0, Math.PI * vir, 0]}><Cro p={[0, 0, 0]} k={A.hex} /></group><Boneco pos={[1.15, 0.06, 0.95]} rot={-0.5} escala={0.8} surge={1} gravata acende={0.2} mat="argila" pose="aponta" /></group> : null}
          {t > iL && t < iD ? <group>{t > c.a_silencio + 0.5 ? [-0.5, 0.15, 0.8].map((x) => <Set key={x} p={[x, 0.16, 0.35]} k={PAPEL} />) : null}<Mrc p={[-1.3, 1.75 + 0.06 * Math.sin(t * 4), -0.78]} k={A.hex} /></group> : null}
          {t > iD ? <group><Boneco pos={[0.3, 0.06, 0.95]} rot={-0.4} escala={0.84} surge={1} gravata acende={0.2} mat="argila" pose="aponta" /><Boneco pos={[1.0, 0.06, 0.95]} rot={-0.5} escala={0.84} surge={1} acende={0.9} mat="aceso" pose={ac(c.d_mostra) ? "bracos" : "pe"} /></group> : null}
        </group>}
        {t > iP && t < iG ? <group position={G0} rotation={RT}><Prt p={[0, 0, 0.2]} k={ac(c.a_portao) ? A.hex : "#59606E"} />{[0, 1, 2].map((i) => t > c.a_paga - 0.4 + i * 0.14 ? <mesh key={i} position={[-1.1, 1.3 + i * 0.13, 0.1]}><cylinderGeometry args={[0.3, 0.3, 0.1, 32]} /><Mt cor={i % 2 ? PAPEL : A.hex} b={0.8} /></mesh> : null)}</group> : null}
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
    { id: "t1", pos: T, texto: "NENHUM CARRO", tom: "acento", p: ate(c.t_carro - 0.2, c.t_bicicleta - 1.0) },
    { id: "t2", pos: T, texto: "ELE QUER FECHAR", tom: "acento", p: ate(c.t_bicicleta + 0.8, c.p_caminhao - 1.9) },
    { id: "p1", pos: T, texto: "NÃO ENTRA", tom: "alerta", p: ate(c.p_entra - 0.3, c.v_sossego - 0.9) },
    { id: "v1", pos: T, texto: "ENTRA E SAI POR AQUI", tom: "acento", p: ate(c.v_caminho, c.a_fim - 2.2) },
    { id: "a1", pos: T, texto: "CAMINHÃO CONSEGUE?", tom: "acento", p: ate(c.a_volta - 0.6, c.a_lixo - 1.6) },
    { id: "a2", pos: T, texto: "QUEM PAGA?", tom: "acento", p: ate(c.a_paga - 0.3, c.a_agua - 1.5) },
    { id: "a3", pos: T, texto: "PARA NA ÚLTIMA CASA", tom: "alerta", p: ate(c.a_ultima - 0.5, c.a_visita - 0.8) },
    { id: "a4", pos: T, texto: "NÃO NA GARAGEM", tom: "alerta", p: ate(c.a_garagem - 0.3, c.a_manobra - 3.9) },
    { id: "a5", pos: T, texto: "VÁ COM O CLIENTE", tom: "acento", p: ate(c.a_manobra - 2.4, c.a_silencio - 1.6) },
  ];
};
