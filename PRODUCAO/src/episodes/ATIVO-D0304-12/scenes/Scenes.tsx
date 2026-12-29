import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0304-12 — "E se um estranho passasse no seu quintal?" (grade 04/03/2027 · 12h · E SE…? · Maquete 3D).
 * Estranho cruza o quintal → portão, varal, rua de trás → "está escrito na matrícula" → o dono muda e a servidão fica → ler até a última linha → trilha, portão e cano → perguntar ao dono → contar ao comprador com desenho → casa e caminho.
 * Hipótese ilustrativa. Fontes na Parte A do roteiro.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Quem é <G>esse?</G></> },
  { de: ini(tl, "portao") + 0.1, atm: "tensao", chip: "TODA MANHÃ", titulo: <>Ele <G>atravessa</G></> },
  { de: ini(tl, "papel") + 0.1, atm: "dilema", chip: "ELE RESPONDE", titulo: <>Eu <G>posso</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dados", chip: "O NOME DISSO", titulo: <>Servidão de <G>passagem</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "ANTES DO ANÚNCIO", titulo: <>Leia até <G>o fim</G></> },
  { de: c.a_trilha - 1.1, atm: "explicacao", chip: "ANDE PELO TERRENO", titulo: <>Procure <G>sinais</G></> },
  { de: c.a_dono - 0.7, atm: "neutra", chip: "PERGUNTE", titulo: <>Quem <G>usa?</G></> },
  { de: c.a_comprador - 0.7, atm: "solucao", chip: "ANTES DA PROPOSTA", titulo: <>Mostre o <G>caminho</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "VEM JUNTO", titulo: <>Casa e <G>caminho</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 11.8, 1.3), fov: 40 },
  { t: c.h_estranho, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_quintal, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_portao, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_varal, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_rua, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_posso, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_matricula, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_trinta, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_servidao, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_dono, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_fica, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_leia, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_palavra, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_trilha, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_portao, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cano, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_dono, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_comprador, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_desenho, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_liga, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_descobrir, ...est(0, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_casa, ...est(-0.08, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_caminho, ...est(0.08, 11.5, 1.3), fov: 40, e: ease.inOut },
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
/** Trilha de pedras no chão, da esquerda para a direita: `on` 0–1 acende em sequência. */
export const Trl: React.FC<{ on?: number; de?: number; ate?: number }> = ({ on = 0, de = -1.8, ate: fim = 1.8 }) => <group>{Array.from({ length: 11 }, (_, i) => { const x = de + ((fim - de) * i) / 10, q = on * 11 > i + 0.3; return <Cb key={i} p={[x, 0.02, i % 2 ? 0.07 : -0.07]} a={[0.25, 0.05, 0.27]} cor={q ? A.hex : "#C9CDD4"} b={q ? 0.95 : 0.4} />; })}</group>;
/** Varal com roupas (~1,2 de largura). */
export const Vrl: React.FC<{ v?: number }> = ({ v = 0 }) => <group>{[-0.6, 0.6].map((x) => <Cb key={x} p={[x, 0.5, 0]} a={[0.06, 1.0, 0.06]} cor="#8E9096" b={0.3} />)}<Cb p={[0, 0.96, 0]} a={[1.2, 0.02, 0.02]} cor={PAPEL} b={0.5} />{[-0.36, 0, 0.36].map((x, i) => <group key={x} position={[x, 0.95, 0]} rotation={[v * (i % 2 ? 0.22 : 0.3), 0, 0]}><Cb p={[0, i === 1 ? -0.24 : -0.18, 0]} a={[0.25, i === 1 ? 0.46 : 0.34, 0.03]} cor={i === 1 ? A.hex : PAPEL} b={0.55} /></group>)}</group>;
/** Portão com dois postes: `ab` 0–1 abre; `on` acende. */
export const Prt: React.FC<{ ab?: number; on?: boolean }> = ({ ab = 0, on = false }) => { const cor = on ? A.hex : "#C9CDD4", b = on ? 0.9 : 0.4; return <group>{[-0.36, 0.36].map((z) => <Cb key={z} p={[0, 0.42, z]} a={[0.12, 0.84, 0.12]} cor="#8E9096" b={0.3} />)}<group position={[0, 0, -0.3]} rotation={[0, 1.35 * ab, 0]}>{[0.08, 0.22, 0.36, 0.5].map((z) => <Cb key={z} p={[0, 0.38, z]} a={[0.05, 0.62, 0.06]} cor={cor} b={b} />)}{[0.2, 0.58].map((y) => <Cb key={y} p={[0, y, 0.3]} a={[0.06, 0.07, 0.56]} cor={cor} b={b} />)}</group></group>; };
/** Cerca baixa ao fundo. */
const Crc: React.FC = () => <group>{Array.from({ length: 13 }, (_, i) => <Cb key={i} p={[-1.86 + i * 0.31, 0.25, -1.15]} a={[0.1, 0.5, 0.05]} cor="#8E9096" b={0.25} />)}<Cb p={[0, 0.34, -1.12]} a={[3.8, 0.06, 0.04]} cor="#8E9096" b={0.25} /></group>;
/** Folha da matrícula em pé: `lin` 0–5 linhas lidas; `on` acende a última. */
export const Mtl: React.FC<{ lin?: number; on?: number }> = ({ lin = 0, on = 0 }) => <group><Cb p={[0, 1.08, 0]} a={[1.5, 2.0, 0.09]} cor={PAPEL} b={0.55} /><Cb p={[-0.2, 1.84, 0.06]} a={[0.86, 0.15, 0.03]} cor="#262C38" b={0.15} />{[0, 1, 2, 3].map((i) => { const q = Math.floor(lin) === i; return <Cb key={i} p={[i % 2 ? -0.1 : 0, 1.54 - i * 0.25, 0.06]} a={[i % 2 ? 1.0 : 1.2, 0.09, 0.03]} cor={q ? "#59606E" : "#8E9096"} b={q ? 0.5 : 0.25} />; })}<Cb p={[0, 0.42, 0.07]} a={[1.32, 0.26 + 0.06 * on, 0.05]} cor={on > 0.5 ? A.hex : "#8E9096"} b={on > 0.5 ? 0.95 : 0.25} /></group>;
/** Cano rente ao chão com registro: `on` acende. */
export const Cno: React.FC<{ on?: boolean }> = ({ on = false }) => { const cor = on ? A.hex : "#8E9096", b = on ? 0.9 : 0.3; return <group>{[0, 1, 2].map((i) => <group key={i}><mesh position={[0, 0.1, -0.62 + i * 0.62]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.08, 0.08, 0.6, 20]} /><Mt cor={cor} b={b} /></mesh><mesh position={[0, 0.1, -0.31 + i * 0.62]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.12, 0.12, 0.09, 20]} /><Mt cor="#C9CDD4" b={0.4} /></mesh></group>)}</group>; };
/** Desenho do caminho em pé: `p` 0–1 traça a passagem. */
export const Dsn: React.FC<{ p: number }> = ({ p }) => <group><Cb p={[0, 1.0, 0]} a={[2.0, 1.7, 0.09]} cor={PAPEL} b={0.55} /><Cb p={[0, 1.0, 0.055]} a={[1.7, 1.4, 0.02]} cor="#59606E" b={0.2} /><Cb p={[-0.38, 1.24, 0.08]} a={[0.7, 0.6, 0.04]} cor="#C9CDD4" b={0.5} />{Array.from({ length: 9 }, (_, i) => p * 9 > i ? <Cb key={i} p={[-0.74 + i * 0.185, 0.58, 0.09]} a={[0.12, 0.12, 0.04]} cor={A.hex} b={0.95} /> : null)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iF = ini(tl, "portao") - 0.1, iP = ini(tl, "papel") - 0.1, iV = ini(tl, "virada") - 0.1, iA = ini(tl, "acao") - 0.05, iT = c.a_trilha - 1.1, iD = c.a_dono - 0.7, iC = c.a_comprador - 0.7, iE = ini(tl, "desfecho") - 0.05;
  const pula = (k: number) => prog(t, k - 0.35, 0.35, ease.out);
  const passo = 0.05 * Math.abs(Math.sin(t * 7));
  const cruza = -1.6 + 3.2 * prog(t, 0.1, c.h_quintal + 0.5, ease.inOut);
  const anda = -1.75 + 1.5 * prog(t, c.t_portao + 0.1, 1.5, ease.inOut) + 1.75 * prog(t, c.t_varal + 0.2, 1.1, ease.inOut);
  const sai = prog(t, c.v_dono - 0.9, 0.9, ease.inOut), chega = prog(t, c.v_dono - 0.2, 0.7, ease.out);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0, 0.1]} a={[4.0, 0.16, 2.8]} cor="#59606E" b={0.08} />
        {t < iF ? <>
          <Crc />
          <Casa pos={[-0.95, 0.08, -0.5]} escala={1.05} surge={1} acende={0.5} mat="argila" />
          <group position={[0.85, 0.08, -0.35]}><Vrl v={Math.sin(t * 2)} /></group>
          <group position={[0, 0.08, 0.75]}><Trl /></group>
          <Boneco pos={[cruza, 0.1 + passo, 0.75]} rot={0.9} escala={0.92} surge={1} gravata={false} acende={0.35} mat="grafite" pose="pe" />
        </> : null}
        {t > iF && t < iP ? <>
          <Casa pos={[0.15, 0.08, -0.85]} escala={0.95} surge={1} acende={0.4} mat="argila" />
          <group position={[-1.3, 0.08, 0.7]}><Prt ab={prog(t, c.t_portao - 0.3, 0.5)} on={t > c.t_portao - 0.3 && t < c.t_varal - 0.4} /></group>
          <group position={[0.05, 0.08, 0.12]}><Vrl v={Math.sin(t * 3) + (t > c.t_varal - 0.2 && t < c.t_varal + 0.8 ? 1.6 : 0)} /></group>
          <group position={[-0.15, 0.08, 0.7]}><Trl de={-1.0} ate={1.2} /></group>
          <group position={[1.65, 0.09, 0.1]}><Cb p={[0, 0, 0]} a={[0.62, 0.04, 2.7]} cor="#262C38" b={0.12} />{[-0.9, -0.3, 0.3, 0.9].map((z) => <Cb key={z} p={[0, 0.03, z]} a={[0.05, 0.012, 0.32]} cor={t > c.t_rua - 0.3 ? A.hex : PAPEL} b={0.6} />)}</group>
          <Boneco pos={[anda, 0.1 + passo, 0.7]} rot={0.9} escala={0.92} surge={1} gravata={false} acende={0.35} mat="grafite" pose={t < c.t_portao + 0.2 ? "aponta" : "pe"} />
        </> : null}
        {t > iP && t < iV ? <>
          <group position={[0.05, 0.08 - 0.9 * (1 - pula(c.p_matricula - 0.5)), -0.35]} scale={[0.92, Math.max(0.02, 0.92 * pula(c.p_matricula - 0.5)), 0.92]}><Mtl on={pula(c.p_matricula + 0.2)} /></group>
          <Boneco pos={[-1.35, 0.08, 0.35]} rot={0.7} escala={1.0} surge={1} gravata={false} acende={0.5} mat="argila" pose={t < c.p_posso - 0.5 ? "bracos" : "pe"} />
          <Boneco pos={[1.35, 0.08, 0.35]} rot={-0.7} escala={1.0} surge={1} gravata={false} acende={0.5} mat="grafite" pose={t > c.p_posso - 0.4 ? "aponta" : "pe"} />
          {pula(c.p_trinta) > 0.03 ? <group position={[-0.55, 0.08, 0.95]}>{Array.from({ length: 10 }, (_, i) => { const q = prog(t, c.p_trinta - 0.3 + i * 0.05, 0.15); return q < 0.05 ? null : <Cb key={i} p={[-0.02 + i * 0.13, 0.13 * q, 0]} a={[0.08, 0.26 * q, 0.08]} cor={A.hex} b={0.8} />; })}</group> : null}
        </> : null}
        {t > iV && t < iA ? <>
          <Crc />
          <Casa pos={[-0.75, 0.08, -0.5]} escala={1.1} surge={1} acende={0.6} mat="argila" />
          <group position={[0, 0.08, 0.85]}><Trl on={prog(t, c.v_servidao - 0.5, 0.8, ease.linear)} /></group>
          {sai < 0.98 ? <Boneco pos={[0.55 + 1.5 * sai, 0.08 + (sai > 0.02 ? passo : 0), 0.1]} rot={sai > 0.02 ? 1.2 : 0.2} escala={1.0 * (1 - 0.5 * prog(sai, 0.75, 0.23))} surge={1} gravata={false} acende={0.3} mat="grafite" pose="pe" /> : null}
          {chega > 0.03 ? <Boneco pos={[0.6, 0.08, 0.1]} rot={-0.1} escala={1.0} surge={chega} gravata={false} acende={0.6} mat="aceso" pose={t > c.v_fica - 0.2 ? "bracos" : "pe"} /> : null}
        </> : null}
        {t > iA && t < iT ? <>
          <group position={[-0.45, 0.08, -0.25]}><Mtl lin={4 * prog(t, c.a_leia - 0.2, 2.2, ease.linear)} on={pula(c.a_palavra)} /></group>
          <Boneco pos={[1.15, 0.08, 0.35]} rot={-0.7} escala={1.05} surge={1} acende={0.6} mat="aceso" pose="aponta" />
        </> : null}
        {t > iT && t < iD ? <>
          <Crc />
          <Casa pos={[-0.85, 0.08, -0.6]} escala={0.95} surge={1} acende={0.4} mat="argila" />
          <group position={[-0.25, 0.08, 0.7]}><Trl de={-1.4} ate={1.1} on={prog(t, c.a_trilha - 0.4, 0.7, ease.linear)} /></group>
          <group position={[1.2, 0.08, 0.7]}><Prt on={t > c.a_portao - 0.3} /></group>
          <group position={[1.7, 0.08, 0.15]}><Cno on={t > c.a_cano - 0.3} /></group>
          <Boneco pos={[0.35, 0.08, -0.05]} rot={0.3} escala={1.0} surge={1} acende={0.6} mat="aceso" pose={t > c.a_portao - 0.4 ? "aponta" : "pe"} />
        </> : null}
        {t > iD && t < iC ? <>
          <Crc />
          <group position={[0, 0.08, 0.85]}><Trl on={1} /></group>
          <Boneco pos={[-0.8, 0.08, -0.1]} rot={0.8} escala={1.15} surge={1} acende={0.6} mat="aceso" pose="aponta" />
          <Boneco pos={[0.8, 0.08, -0.1]} rot={-0.8} escala={1.15} surge={1} gravata={false} acende={0.5} mat="argila" pose="bracos" />
        </> : null}
        {t > iC && t < iE ? <>
          <group position={[-0.5, 0.08, -0.35]}><Dsn p={prog(t, c.a_desenho - 0.5, 1.0, ease.linear)} /></group>
          <Boneco pos={[1.05, 0.08, 0.45]} rot={-0.6} escala={1.0} surge={1} gravata={false} acende={0.55} mat={t > c.a_descobrir - 0.4 ? "grafite" : "argila"} pose={t > c.a_liga - 0.4 && t < c.a_descobrir - 0.4 ? "bracos" : "pe"} />
          {pula(c.a_descobrir) > 0.03 ? <group position={[1.62, 0.08, 0.6]} scale={[1, pula(c.a_descobrir), 1]}><Cb p={[0, 0.72, 0]} a={[0.18, 0.72, 0.18]} cor={AL} b={0.9} /><Cb p={[0, 0.14, 0]} a={[0.18, 0.18, 0.18]} cor={AL} b={0.9} /></group> : null}
        </> : null}
        {t > iE ? <>
          <Crc />
          <Casa pos={[-0.55, 0.08, -0.45]} escala={1.25} surge={1} acende={1} mat="aceso" />
          <group position={[1.15, 0.08, -0.3]}><Vrl v={Math.sin(t * 2)} /></group>
          <group position={[0, 0.08, 0.9]}><Trl on={prog(t, c.d_caminho - 0.6, 0.7, ease.linear)} /></group>
        </> : null}
        <ConeLuz pos={[0, 0.05, 0.4]} alt={6} raio={1.8} p={0.5} verde={t > iC ? 0.6 : 0} />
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
  const T: V3 = [0.0, 2.7, -0.4];
  return [
    { id: "a1", pos: T, texto: "TODA MANHÃ", tom: "neutra", p: ate(0.2, c.h_estranho + 0.2) },
    { id: "a2", pos: T, texto: "NO SEU QUINTAL", tom: "alerta", p: ate(c.h_quintal - 0.4, c.t_portao - 0.9) },
    { id: "b1", pos: T, texto: "ABRE O PORTÃO", tom: "neutra", p: ate(c.t_portao - 0.1, c.t_varal - 0.6) },
    { id: "b2", pos: T, texto: "PASSA PELO VARAL", tom: "neutra", p: ate(c.t_varal - 0.1, c.t_rua - 0.5) },
    { id: "b3", pos: T, texto: "SAI NA RUA DE TRÁS", tom: "alerta", p: ate(c.t_rua, c.p_posso - 1.7) },
    { id: "p2", pos: T, texto: "ESTÁ NA MATRÍCULA", tom: "acento", p: ate(c.p_matricula, c.p_trinta - 0.8) },
    { id: "p3", pos: T, texto: "HÁ 30 ANOS", tom: "neutra", p: ate(c.p_trinta - 0.2, c.v_servidao - 1.3) },
    { id: "v2", pos: T, texto: "O DONO MUDA", tom: "neutra", p: ate(c.v_dono - 0.2, c.v_fica - 0.5) },
    { id: "v3", pos: T, texto: "ELA FICA", tom: "acento", p: ate(c.v_fica, c.a_leia - 1.1) },
    { id: "d1", pos: T, texto: "PROCURE: SERVIDÃO", tom: "acento", p: ate(c.a_palavra - 0.1, c.a_trilha - 1.3) },
    { id: "d2", pos: T, texto: "TRILHA MARCADA?", tom: "acento", p: ate(c.a_trilha - 0.3, c.a_portao - 0.6) },
    { id: "d3", pos: T, texto: "PORTÃO ESTRANHO?", tom: "acento", p: ate(c.a_portao - 0.2, c.a_cano - 0.6) },
    { id: "d4", pos: T, texto: "CANO DO VIZINHO?", tom: "acento", p: ate(c.a_cano - 0.2, c.a_dono - 0.9) },
    { id: "d5", pos: T, texto: "DESDE QUANDO?", tom: "neutra", p: ate(c.a_dono + 0.5, c.a_comprador - 0.9) },
    { id: "d6", pos: T, texto: "COM UM DESENHO", tom: "acento", p: ate(c.a_desenho - 0.4, c.a_liga - 0.7) },
    { id: "d7", pos: T, texto: "TEM QUEM NEM LIGUE", tom: "neutra", p: ate(c.a_liga - 0.2, c.a_descobrir - 0.6) },
    { id: "d8", pos: T, texto: "RUIM É DESCOBRIR DEPOIS", tom: "alerta", p: ate(c.a_descobrir - 0.1, c.d_casa - 1.3) },
    { id: "e1", pos: T, texto: "VEM NO MESMO PACOTE", tom: "acento", p: ate(c.d_caminho - 0.4, c.cta_quer - 0.2) },
  ];
};
