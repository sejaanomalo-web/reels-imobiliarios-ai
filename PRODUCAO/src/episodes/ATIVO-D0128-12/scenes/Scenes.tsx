import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0128-12 — "E se o seu próximo cliente não falasse português?" (grade 28/01/2027 · 12h · E SE…? · Maquete 3D).
 * Um só mundo: um muro entre o corretor e o cliente → as frases vagas batem nele e quebram → número, planta e mapa sobem → outros clientes também
 * entendem → o cartão em três faixas se monta no lugar do muro → tradutor na escritura → o cartão aceso entre os dois. Hipótese autoral.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dados", chip: "HIPÓTESE", titulo: <>Nenhuma <G>palavra</G></> },
  { de: ini(tl, "adeus") + 0.1, atm: "dilema", chip: "TRADUZIDO", titulo: <>Não diz <G>nada</G></> },
  { de: ini(tl, "sobra") + 0.1, atm: "explicacao", chip: "SOBRA", titulo: <>O que dá <G>para mostrar</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "E REPARE", titulo: <>Serve <G>para todos</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "1 POR IMÓVEL", titulo: <>O cartão <G>do imóvel</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "SEM TRADUÇÃO", titulo: <>Todo mundo <G>entende</G></> },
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
  { t: c.h_portugues, ...est(0, 11.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_pertinho, ...est(0.1, 11.9, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_oportunidade, ...est(-0.1, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_numero, ...est(0, 12.1, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_planta, ...est(0, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_mapa, ...est(0.05, 11.5, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_repare, ...est(0.1, 12.3, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cartao, ...est(0, 12.2, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_preco, ...est(-0.1, 11.7, 1.4), fov: 40, e: ease.inOut },
  { t: c.a_metragem, ...est(0.05, 11.9, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_mapa, ...est(0, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_giria, ...est(0.1, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_tradutor, ...est(-0.05, 12.3, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_traducao, ...est(0, 12.0, 1.35), fov: 40, e: ease.inOut },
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


const PAPEL = "#E9E5DB", ACO = "#7A8390", MADEIRA = "#8A6448";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
const ESCURO = "#22252C";
/** Muro de blocos entre os dois (altura `h`). */
export const Muro: React.FC<{ h: number }> = ({ h }) => <group>{Array.from({ length: 5 }, (_, l) => { const k = Math.max(0, Math.min(1, h * 5 - l)); return k < 0.02 ? null : <group key={l}>{[-0.9, -0.3, 0.3, 0.9].map((z, i) => <Cb key={z} p={[0, 0.03 + (l + 0.5 * k) * 0.36, z + (l % 2 ? 0.15 : -0.15)]} a={[0.3, 0.33 * k, 0.56]} cor={(l + i) % 3 === 0 ? "#6E7480" : ACO} b={0.12} />)}</group>; })}</group>;
/** Frase que voa do corretor até o muro (0 → 1) e quebra em dois (1 → 2). */
const Frase: React.FC<{ p: number }> = ({ p }) => { const v = Math.min(1, p), q = Math.max(0, p - 1); return p < 0.02 || p > 1.98 ? null : <group position={[-1.1 + 0.85 * v, 1.75 - 1.5 * q * q, 0.5]}>{[-1, 1].map((k) => <group key={k} position={[k * (0.2 + 0.18 * q) - 0.25 * q, 0, 0.1 * q]} rotation={[0, 0, k * -1.1 * q]}><Cb p={[0, 0, 0]} a={[0.4, 0.3, 0.14]} cor={PAPEL} b={0.35 * (1 - q)} /><Cb p={[0, 0, 0.08]} a={[0.28, 0.06, 0.02]} cor={ESCURO} b={0.1} /></group>)}</group>; };
/** Planta de dois cômodos, em pé (1,1 × 0,7). */
const Plt: React.FC<{ on: number }> = ({ on }) => <group><Cb p={[0, 0, 0]} a={[1.1, 0.7, 0.05]} cor={ESCURO} b={0.15} />{([[0, 0.31, 1.04, 0.05], [0, -0.31, 1.04, 0.05], [-0.5, 0, 0.05, 0.66], [0.5, 0, 0.05, 0.66], [0.08, 0.12, 0.05, 0.36], [0.3, -0.05, 0.4, 0.05]] as [number, number, number, number][]).map(([x, y, w, h], i) => <Cb key={i} p={[x, y, 0.05]} a={[w, h, 0.06]} cor={on > 0.5 ? A.hex : PAPEL} b={0.25 + 0.5 * on} />)}</group>;
/** Mapa com ruas, caminho e alfinete, em pé (1,1 × 0,7). */
const Mp: React.FC<{ on: number }> = ({ on }) => <group><Cb p={[0, 0, 0]} a={[1.1, 0.7, 0.05]} cor="#3A4A60" b={0.2} />{[-0.18, 0.16].map((y) => <Cb key={y} p={[0, y, 0.03]} a={[1.1, 0.07, 0.03]} cor="#8E9096" b={0.15} />)}{[-0.28, 0.24].map((x) => <Cb key={x} p={[x, 0, 0.03]} a={[0.07, 0.7, 0.03]} cor="#8E9096" b={0.15} />)}<Cb p={[-0.02, -0.18, 0.06]} a={[0.52 * Math.max(0.02, on), 0.05, 0.03]} cor={A.hex} b={0.8} /><mesh position={[-0.28, -0.02, 0.1]}><sphereGeometry args={[0.09, 24, 18]} /><Mt cor={A.hex} b={0.6} /></mesh><mesh position={[-0.28, -0.12, 0.1]} rotation={[Math.PI, 0, 0]}><coneGeometry args={[0.05, 0.13, 18]} /><Mt cor={A.hex} b={0.6} /></mesh></group>;
/** Etiqueta de preço em pé (1,1 × 0,42). */
const Prc: React.FC<{ on: number }> = ({ on }) => <group><Cb p={[0, 0, 0]} a={[1.1, 0.46, 0.06]} cor={on > 0.5 ? A.hex : PAPEL} b={0.25 + 0.5 * on} />{[-0.3, -0.1, 0.1, 0.3].map((x, i) => <Cb key={x} p={[x, 0.05, 0.05]} a={[0.13, 0.2, 0.03]} cor={ESCURO} b={i % 2 ? 0.12 : 0.05} />)}<Cb p={[0, -0.15, 0.05]} a={[0.7, 0.05, 0.03]} cor={ESCURO} b={0.1} /></group>;
/** Cartão do imóvel em três faixas; cada `k` acende uma. */
export const Cartao3: React.FC<{ k1: number; k2: number; k3: number; s?: number }> = ({ k1, k2, k3, s = 1 }) => <group scale={s}><Cb p={[0, 1.24, 0]} a={[1.46, 2.42, 0.08]} cor={MADEIRA} b={0.15} /><Cb p={[0, 1.24, 0.03]} a={[1.32, 2.28, 0.06]} cor={PAPEL} b={0.3} /><Cb p={[0, 0.02, 0]} a={[1.2, 0.08, 0.5]} cor={ACO} b={0.1} /><group position={[0, 2.08, 0.09 + 0.3 * (1 - k1) * (k1 > 0.02 ? 1 : 0)]} scale={k1 > 0.02 ? 1 : 0.001}><Prc on={k1} /></group><group position={[0, 1.4, 0.09 + 0.3 * (1 - k2)]} scale={k2 > 0.02 ? 1 : 0.001}><Plt on={k2} /></group><group position={[0, 0.58, 0.09 + 0.3 * (1 - k3)]} scale={k3 > 0.02 ? 1 : 0.001}><Mp on={k3} /></group></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const dur = (a: number, b: number) => prog(t, a, 0.3) * (1 - prog(t, b, 0.3));
  const muro = 1 - prog(t, c.a_cartao - 1.0, 0.7, ease.inOut), card = prog(t, c.a_cartao - 0.45, 0.6, ease.out);
  const f1 = prog(t, c.t_pertinho - 0.35, 0.5, ease.in) + prog(t, c.t_pertinho + 0.15, 0.6), f2 = prog(t, c.t_oportunidade - 0.35, 0.5, ease.in) + prog(t, c.t_oportunidade + 0.15, 0.6);
  const fim = 1 - prog(t, c.a_cartao - 1.2, 0.4), n1 = prog(t, c.p_numero - 0.3, 0.35, ease.out) * fim, n2 = prog(t, c.p_planta - 0.3, 0.35, ease.out) * fim, n3 = prog(t, c.p_mapa - 0.3, 0.35, ease.out) * fim;
  const ma = prog(t, c.v_repare + 0.1, 0.5, ease.out), trad = dur(c.a_tradutor - 0.5, c.d_traducao - 0.9), todos = Math.max(ma * (1 - prog(t, c.a_cartao - 1.0, 0.4)), prog(t, c.d_mundo - 0.4, 0.45, ease.out));
  const k1 = prog(t, c.a_preco - 0.25, 0.35), k2 = prog(t, c.a_metragem - 0.25, 0.35), k3 = prog(t, c.a_mapa - 0.25, 0.35), ent = Math.max(prog(t, c.p_numero, 0.4) * 0.35, 0.8 * prog(t, c.d_traducao - 0.2, 0.4));
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <mesh position={[0, 0.0, 0]} receiveShadow><boxGeometry args={[5.0, 0.05, 4.4]} /><Mt cor="#59606E" /></mesh>
        <Boneco pos={[-1.4, 0.05, 0.8]} rot={0.9} escala={1.05} surge={1} gravata acende={0.4} pose={(t > c.t_pertinho - 0.6 && t < c.t_traduzido) || (t > c.a_preco - 0.3 && t < c.a_tradutor - 0.6) ? "aponta" : "pe"} />
        <Boneco pos={[1.4, 0.05, 0.8]} rot={-0.9} escala={1.05} surge={1} acende={ent} pose={ent > 0.3 ? "bracos" : "pe"} />
        {todos > 0.02 ? [[1.85, -0.3], [1.25, -0.75], [0.95, 0.2]].map(([x, z], i) => <Boneco key={i} pos={[card > 0.5 && i === 2 ? 1.95 : x, 0.05, z]} rot={-0.7} escala={0.8 * todos} surge={1} acende={0.35} pose={t > c.d_mundo ? "bracos" : "pe"} />) : null}
        {muro > 0.02 ? <group position={[0, 0, -0.1]}><Muro h={muro * (1 - 0.5 * prog(t, c.p_numero - 0.6, 0.5))} /></group> : null}
        <Frase p={f1} /><Frase p={f2} />
        {n1 > 0.02 ? <group position={[-0.72, 1.7 * n1, 0.35]} scale={0.72 * n1}><Prc on={1} /></group> : null}
        {n2 > 0.02 ? <group position={[0.12, 1.82 * n2, 0.35]} scale={0.72 * n2}><Plt on={1} /></group> : null}
        {n3 > 0.02 ? <group position={[0.96, 1.7 * n3, 0.35]} scale={0.72 * n3}><Mp on={1} /></group> : null}
        {card > 0.02 ? <group position={[0, 0.03 - 0.4 * (1 - card), -0.25]}><Cartao3 k1={k1} k2={k2} k3={k3} s={0.98 * card} /></group> : null}
        {trad > 0.02 ? <><Boneco pos={[0.45, 0.05, 1.45]} rot={0} escala={0.95 * trad} surge={1} acende={0.7} pose="bracos" /><group position={[0.45, 0.05, 1.45]}>{[0, 1, 2].map((i) => <mesh key={i} position={[0.45 + 0.12 * i, 1.0 + 0.12 * Math.sin(t * 5 - i), 0]}><sphereGeometry args={[0.05, 18, 14]} /><Mt cor={A.hex} b={0.9} /></mesh>)}</group></> : null}
        <ConeLuz pos={[0, 0.05, 0]} alt={6} raio={1.6} p={0.35 + 0.35 * card} verde={0.7 * card} />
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
  const T: V3 = [0.05, 2.9, -0.4];
  return [
    { id: "po", pos: T, texto: "PORTUGUÊS: ZERO", tom: "alerta", p: ate(c.h_portugues - 0.2, c.t_pertinho - 0.7) },
    { id: "pe", pos: T, texto: "“PERTINHO DE TUDO”", tom: "neutra", p: ate(c.t_pertinho - 0.45, c.t_oportunidade - 0.7) },
    { id: "op", pos: T, texto: "“OPORTUNIDADE”", tom: "neutra", p: ate(c.t_oportunidade - 0.4, c.t_traduzido - 0.4) },
    { id: "tr", pos: T, texto: "TRADUÇÃO: ???", tom: "alerta", p: ate(c.t_traduzido - 0.1, c.p_numero - 0.8) },
    { id: "nu", pos: T, texto: "NÚMERO", tom: "acento", p: ate(c.p_numero - 0.2, c.p_planta - 0.4) },
    { id: "pl", pos: T, texto: "PLANTA", tom: "acento", p: ate(c.p_planta - 0.15, c.p_mapa - 0.4) },
    { id: "ma", pos: T, texto: "MAPA", tom: "acento", p: ate(c.p_mapa - 0.15, c.v_repare - 0.2) },
    { id: "ra", pos: T, texto: "ENTENDEM MAIS RÁPIDO", tom: "acento", p: ate(c.v_rapido - 0.6, c.a_cartao - 1.1) },
    { id: "c1", pos: T, texto: "PREÇO + CONDOMÍNIO", tom: "acento", p: ate(c.a_preco - 0.2, c.a_metragem - 0.8) },
    { id: "c2", pos: T, texto: "METROS + PLANTA", tom: "acento", p: ate(c.a_metragem - 0.2, c.a_mapa - 0.6) },
    { id: "c3", pos: T, texto: "MAPA + MINUTOS A PÉ", tom: "acento", p: ate(c.a_mapa - 0.2, c.a_giria - 1.7) },
    { id: "gi", pos: T, texto: "3 FRASES, SEM GÍRIA", tom: "neutra", p: ate(c.a_giria - 1.3, c.a_giria + 0.7) },
    { id: "td", pos: T, texto: "ESCRITURA: TRADUTOR?", tom: "alerta", p: ate(c.a_tradutor - 1.5, c.d_traducao - 1.1) },
    { id: "fi", pos: T, texto: "NÃO PRECISA TRADUZIR", tom: "acento", p: ate(c.d_traducao - 0.5, c.cta_quer - 0.3) },
  ];
};
