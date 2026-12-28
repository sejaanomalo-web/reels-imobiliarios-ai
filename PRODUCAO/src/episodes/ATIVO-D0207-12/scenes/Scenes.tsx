import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { type AtmosferaNome } from "../../../theme";
import {
  Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0207-12 — "E se ele tivesse cem mil a mais?" (grade 07/02/2027 · 12h · E SE…? · Maquete 3D).
 * O monte de dinheiro → a varanda brota → a mãe e a vaga → o dinheiro some e a varanda fica → duas trocas lado a lado → ele escolhe.
 * Hipótese autoral; imóveis ilustrativos.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Cem mil <G>a mais</G></> },
  { de: ini(tl, "varanda") + 0.1, atm: "dilema", chip: "PERGUNTE", titulo: <>O que <G>mudaria?</G></> },
  { de: ini(tl, "outros") + 0.1, atm: "memoria", chip: "CADA UM", titulo: <>Um <G>desejo</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "REPARE", titulo: <>O desejo <G>é real</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "NO PREÇO DE HOJE", titulo: <>Duas <G>trocas</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO FIM", titulo: <>Mais <G>claro</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.4, 1.35), fov: 40 },
  { t: c.h_cem, ...est(0.1, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_pergunte, ...est(0, 12.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_brincadeira, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_caro, ...est(0.1, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_varanda, ...est(0, 12.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_mae, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_vaga, ...est(0.1, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_existem, ...est(0, 12.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_varanda, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_procure, ...est(0.1, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_preco, ...est(0, 12.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_bairro, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_reforma, ...est(0.1, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_trocas, ...est(0, 12.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_escolher, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_mao, ...est(0.1, 11.7, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_rico, ...est(0, 12.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_claro, ...est(-0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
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
/** Monte de notas com cinta acesa. */
export const Monte3: React.FC<{ pos: V3; p: number; s?: number }> = ({ pos, p, s = 1 }) => p < 0.02 ? null : <group position={pos} scale={[s * p, s * p, s * p]}>{([[-0.46, 0, 3], [0.46, 0, 3], [0, 0, 5], [-0.24, 0.5, 2], [0.26, 0.5, 1]] as [number, number, number][]).map(([x, z, n], i) => <group key={i} position={[x, 0, z]}>{Array.from({ length: n }, (_, k) => <group key={k} position={[0.02 * ((k * 7) % 3 - 1), 0.09 + k * 0.17, 0]}><Cb p={[0, 0, 0]} a={[0.42, 0.15, 0.24]} cor={PAPEL} b={0.35} /><Cb p={[0, 0, 0]} a={[0.12, 0.157, 0.247]} cor={A.hex} b={0.6} /></group>)}</group>)}</group>;
/** Prédio pequeno de três andares; `v` faz a varanda brotar acesa, `gasto` deixa a fachada velha, `on` acende. */
export const Bloco3: React.FC<{ pos: V3; p: number; v?: number; gasto?: boolean; on?: number; s?: number }> = ({ pos, p, v = 0, gasto = false, on = 0, s = 1 }) => p < 0.02 ? null : <group position={pos} scale={[s, s * p, s]}><Cb p={[0, 0.86, 0]} a={[1.15, 1.72, 0.8]} cor={gasto ? "#59606E" : "#8E9096"} /><Cb p={[0, 1.77, 0]} a={[1.27, 0.1, 0.92]} cor="#3A4A60" />{[0.42, 0.9, 1.38].flatMap((y) => [-0.32, 0.32].map((x) => <Cb key={`${x}${y}`} p={[x, y, 0.41]} a={[0.26, 0.3, 0.03]} cor={on > 0.5 ? A.hex : gasto ? "#22252C" : PAPEL} b={on > 0.5 ? 0.6 : gasto ? 0 : 0.4} />))}{gasto ? [[-0.05, 1.3, 0.4], [0.5, 0.66, -0.5], [-0.46, 0.62, 0.5]].map(([x, y, r], i) => <group key={i} position={[x, y, 0.42]} rotation={[0, 0, r]}><Cb p={[0, 0, 0]} a={[0.035, 0.34, 0.03]} cor="#22252C" /></group>) : null}{v > 0.02 ? <group position={[0, 0.78, 0.4]} scale={[v, 1, v]}><Cb p={[0, 0, 0.24]} a={[1.05, 0.07, 0.48]} cor={A.hex} b={0.5} /><Cb p={[0, 0.3, 0.46]} a={[1.05, 0.05, 0.05]} cor={A.hex} b={0.6} />{[-0.5, -0.25, 0, 0.25, 0.5].map((x) => <Cb key={x} p={[x, 0.16, 0.46]} a={[0.045, 0.3, 0.045]} cor={A.hex} b={0.6} />)}</group> : null}</group>;
/** Vaga marcada com carro. */
const Vaga3: React.FC<{ pos: V3; p: number }> = ({ pos, p }) => p < 0.02 ? null : <group position={pos} scale={[p, p, p]}><Cb p={[0, 0.02, 0]} a={[0.98, 0.03, 1.3]} cor="#22252C" /><Cb p={[-0.47, 0.045, 0]} a={[0.05, 0.03, 1.3]} cor={A.hex} b={0.6} /><Cb p={[0.47, 0.045, 0]} a={[0.05, 0.03, 1.3]} cor={A.hex} b={0.6} /><Cb p={[0, 0.27, 0]} a={[0.62, 0.26, 1.06]} cor={PAPEL} b={0.25} /><Cb p={[0, 0.5, -0.06]} a={[0.52, 0.24, 0.56]} cor="#3A4A60" />{[[-0.3, 0.34], [0.3, 0.34], [-0.3, -0.34], [0.3, -0.34]].map(([x, z], i) => <mesh key={i} position={[x, 0.15, z]} rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.13, 0.13, 0.1, 20]} /><meshStandardMaterial color="#22252C" /></mesh>)}</group>;
/** Casa pequena da mãe. */
const Mae3: React.FC<{ pos: V3; p: number }> = ({ pos, p }) => p < 0.02 ? null : <group position={pos} scale={[p, p, p]}><Cb p={[0, 0.36, 0]} a={[0.86, 0.72, 0.7]} cor={PAPEL} b={0.25} /><mesh position={[0, 0.93, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[0.68, 0.46, 4]} /><meshStandardMaterial color={A.hex} emissive={A.hex} emissiveIntensity={0.35} /></mesh><Cb p={[0, 0.24, 0.36]} a={[0.2, 0.46, 0.03]} cor="#3A4A60" /></group>;
/** Árvore de outro bairro. */
const Arv3: React.FC<{ pos: V3; p: number }> = ({ pos, p }) => p < 0.02 ? null : <group position={pos} scale={[p, p, p]}><Cb p={[0, 0.22, 0]} a={[0.09, 0.44, 0.09]} cor="#59606E" /><mesh position={[0, 0.64, 0]}><sphereGeometry args={[0.28, 18, 14]} /><meshStandardMaterial color="#8E9096" /></mesh></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4), w = (a: number, b: number) => prog(t, a, 0.3, ease.out) * (1 - prog(t, b, 0.25));
  const grana = w(0.1, c.t_caro - 0.7) + 0.85 * w(c.t_varanda + 0.3, c.v_existem - 0.25), some = c.v_varanda + 0.95;
  const caro = w(c.t_caro - 0.4, c.t_varanda - 1.1), pv = w(c.t_varanda - 0.9, c.p_mae - 1.0) + w(c.v_existem - 0.2, c.a_bairro - 0.75), vv = t < c.v_existem - 0.4 ? prog(t, c.t_varanda - 0.25, 0.4, ease.out) : prog(t, c.v_varanda - 0.25, 0.4, ease.out);
  const mae = w(c.p_mae - 0.5, c.v_existem - 1.3), vaga = w(c.p_vaga - 0.5, c.v_existem - 1.3);
  const ba = w(c.a_bairro - 0.6, 99), ref = w(c.a_reforma - 0.8, 99), esc = prog(t, c.a_mao - 0.4, 0.4), duas = t > c.a_bairro - 0.7, cx = duas ? -0.3 : -1.35, vai = esc * -0.3;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0.03, 0]} a={[4.4, 0.06, 3.2]} cor="#59606E" />
        <Monte3 pos={[t < c.t_caro ? 0 : 1.15, 0.06, t < c.t_caro ? 0.5 : 0.95]} p={Math.min(1, grana)} s={t < c.t_caro ? 0.8 + 0.4 * prog(t, c.h_cem - 0.3, 0.35, ease.out) : 0.62} />
        <Bloco3 pos={[0.15, 0.06, -0.75]} p={caro} s={1.05} />
        <Bloco3 pos={[0.15, 0.06, -0.75]} p={pv} v={vv} s={1.05} />
        <Mae3 pos={[-0.55, 0.06, -0.5]} p={mae} /><Vaga3 pos={[0.62, 0.06, -0.3]} p={vaga} />
        <Bloco3 pos={[-1.3, 0.06, -0.75]} p={ba} v={1} on={esc} s={1.0 + 0.06 * esc} /><Arv3 pos={[-2.0, 0.06, 0.15]} p={ba} /><Arv3 pos={[-0.52, 0.06, -1.0]} p={ba * 0.9} />
        <Bloco3 pos={[1.3, 0.06, -0.75]} p={ref * (1 - 0.35 * esc)} v={1 - esc} gasto s={1.0} />
        <Boneco pos={[cx + vai, 0.06, duas ? 0.85 : 0.75]} rot={duas ? -0.5 * esc : 0.35} escala={duas ? 0.72 : 0.84} surge={1} acende={0.35} mat={t > some && !duas ? "aceso" : t > c.a_mao ? "aceso" : "argila"} pose={t > c.d_claro - 0.3 || (t > c.a_escolher && t < c.a_mao + 0.6) ? "bracos" : "pe"} />
        <Boneco pos={[duas ? 0.45 : 1.75, 0.06, duas ? 1.2 : 0.2]} rot={-0.45} escala={duas ? 0.72 : 0.84} surge={prog(t, 0.1, 0.3)} gravata acende={0.55} mat="aceso" pose="aponta" />
        <ConeLuz pos={[duas ? -1.0 : 0.1, 0.05, 0.3]} alt={6} raio={1.4} p={0.45} verde={0.6 * prog(t, duas ? c.a_mao - 0.3 : c.v_varanda - 0.2, 0.4)} />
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
  const T: V3 = [0.0, 3.0, -0.6];
  return [
    { id: "ce", pos: T, texto: "+ R$ 100 MIL", tom: "acento", p: ate(c.h_cem - 0.2, c.t_pergunte - 0.5) },
    { id: "pe", pos: T, texto: "PERGUNTE ISSO PARA ELE", tom: "neutra", p: ate(c.t_pergunte - 0.2, c.t_brincadeira - 0.4) },
    { id: "br", pos: T, texto: "PARECE BRINCADEIRA", tom: "neutra", p: ate(c.t_brincadeira - 0.1, c.t_caro - 1.6) },
    { id: "ca", pos: T, texto: "“QUERO UM MAIS CARO”?", tom: "alerta", p: ate(c.t_caro - 1.3, c.t_varanda - 1.5) },
    { id: "va", pos: T, texto: "“EU QUERIA UMA VARANDA”", tom: "acento", p: ate(c.t_varanda - 1.2, c.p_mae - 1.7) },
    { id: "ma", pos: T, texto: "“PERTO DA MINHA MÃE”", tom: "acento", p: ate(c.p_mae - 1.3, c.p_vaga - 0.7) },
    { id: "vg", pos: T, texto: "“MAIS UMA VAGA”", tom: "acento", p: ate(c.p_vaga - 0.4, c.v_existem - 1.3) },
    { id: "nx", pos: T, texto: "OS CEM MIL NÃO EXISTEM", tom: "alerta", p: ate(c.v_existem - 0.9, c.v_varanda - 0.3) },
    { id: "vs", pos: T, texto: "A VARANDA EXISTE", tom: "acento", p: ate(c.v_varanda, c.a_procure - 0.4) },
    { id: "ph", pos: T, texto: "PROCURE A VARANDA", tom: "neutra", p: ate(c.a_procure - 0.1, c.a_preco - 0.5) },
    { id: "pp", pos: T, texto: "NO PREÇO DE HOJE", tom: "acento", p: ate(c.a_preco - 0.2, c.a_bairro - 1.1) },
    { id: "b1", pos: [-1.25, 2.75, -0.6], texto: "OUTRO BAIRRO", tom: "neutra", p: ate(c.a_bairro - 0.4, c.d_rico - 0.6) },
    { id: "b2", pos: [1.25, 2.75, -0.6], texto: "SEM REFORMA", tom: "neutra", p: ate(c.a_reforma - 0.3, c.a_mao - 0.2) },
    { id: "ri", pos: T, texto: "NÃO FICOU MAIS RICO", tom: "neutra", p: ate(c.d_rico - 0.3, c.d_claro - 0.4) },
    { id: "cl", pos: T, texto: "FICOU MAIS CLARO", tom: "acento", p: ate(c.d_claro - 0.1, c.cta_quer - 0.2) },
  ];
};
