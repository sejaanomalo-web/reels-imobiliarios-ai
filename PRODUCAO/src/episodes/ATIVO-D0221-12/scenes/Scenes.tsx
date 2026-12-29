import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0221-12 — "E se todos os seus imóveis ficassem na mesma rua?" (grade 21/02/2027 · 12h · E SE…? · Maquete 3D).
 * Rua com a carteira inteira → sete prédios iguais, dois terrenos, uma cobertura e um vazio → três clientes querem casa térrea → duas mesas, pares somem → ligar para quem tem → a casa ocupa o vazio.
 * Quantidades de exemplo.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Tudo na <G>mesma rua</G></> },
  { de: ini(tl, "falta") + 0.1, atm: "dados", chip: "OLHE DE NOVO", titulo: <>O que tem <G>aqui?</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "QUEM PASSOU", titulo: <>O que eles <G>pedem</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "CINCO MINUTOS", titulo: <>Duas <G>colunas</G></> },
  { de: c.a_ligue - 0.5, atm: "explicacao", chip: "A CAPTAÇÃO", titulo: <>Ligue para <G>quem tem</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "SUA RUA", titulo: <>A casa <G>que pedem</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.3, 1.3), fov: 40 },
  { t: c.h_imoveis, ...est(-0.1, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_rua, ...est(0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_calcada, ...est(0, 12.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_lado, ...est(-0.1, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_sete, ...est(0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_terrenos, ...est(0, 12.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_cobertura, ...est(-0.1, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_terrea, ...est(0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_tres, ...est(0, 12.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_terrea, ...est(-0.1, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_cinco, ...est(0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_vender, ...est(0, 12.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_pedidos, ...est(-0.1, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_pares, ...est(0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_sobrou, ...est(0, 12.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_ligue, ...est(-0.1, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_verdade, ...est(0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_procurando, ...est(0, 12.2, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_maior, ...est(-0.1, 12.0, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_pedem, ...est(0.1, 11.8, 1.3), fov: 40, e: ease.inOut },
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
/** Prédio pequeno (~0,28 de largura): `on` 0–1 aceso, `cob` com cobertura de vidro. */
const Pr: React.FC<{ on?: number; cob?: boolean }> = ({ on = 0, cob = false }) => <group><Cb p={[0, 0.5, 0]} a={[0.29, 1.0, 0.34]} cor={cob ? PAPEL : "#8E9096"} b={0.1} />{[0, 1, 2].map((l) => [-0.07, 0.07].map((x) => <Cb key={`${l}${x}`} p={[x, 0.28 + l * 0.27, 0.175]} a={[0.075, 0.13, 0.02]} cor={on > 0.5 ? A.hex : "#3A4A60"} b={on > 0.5 ? 0.7 : 0.05} />))}{cob ? <Cb p={[0, 1.1, 0]} a={[0.22, 0.2, 0.26]} cor={on > 0.5 ? A.hex : "#C9CDD4"} b={on > 0.5 ? 0.6 : 0.2} /> : null}</group>;
/** Terreno vazio com estacas: `on` 0–1 aceso. */
const Te: React.FC<{ on?: number }> = ({ on = 0 }) => <group><Cb p={[0, 0.03, 0]} a={[0.29, 0.05, 0.5]} cor={on > 0.5 ? A.hex : "#59606E"} b={on > 0.5 ? 0.55 : 0.05} />{[-0.12, 0.12].map((x) => [-0.2, 0.2].map((z) => <Cb key={`${x}${z}`} p={[x, 0.13, z]} a={[0.03, 0.22, 0.03]} cor={PAPEL} />))}</group>;
/** Rua com a carteira: `n` 0–10 imóveis de pé, `alvo` grupo aceso, `falta` 0–1 lote vazio em alerta, `casa` 0–1 casa térrea no lote. */
export const Rua: React.FC<{ n: number; alvo?: "p" | "t" | "c" | ""; falta?: number; casa?: number }> = ({ n, alvo = "", falta = 0, casa = 0 }) => { const TIPO = ["p", "p", "t", "p", "p", "_", "p", "t", "p", "p", "c"]; let k = 0; return <group>{TIPO.map((q, i) => { const x = -1.8 + i * 0.36; if (q === "_") return <group key={i} position={[x, 0, 0]}><Cb p={[0, 0.02, 0]} a={[0.3, 0.03, 0.52]} cor={casa > 0.5 ? A.hex : falta > 0.4 ? DS.cor.alerta.hex : "#3A4A60"} b={casa > 0.5 || falta > 0.4 ? 0.6 : 0.02} />{casa > 0.02 ? <Casa pos={[0, 0.03, 0]} escala={0.44 * casa} surge={1} mat="aceso" acende={0.6} /> : null}</group>; const s = Math.max(0, Math.min(1, n - k)); k += 1; return s < 0.02 ? null : <group key={i} position={[x, 0, 0]} scale={[1, s, 1]}>{q === "t" ? <Te on={alvo === "t" ? 1 : 0} /> : <Pr on={alvo === q ? 1 : 0} cob={q === "c"} />}</group>; })}<Cb p={[0, 0.01, 0.42]} a={[4.1, 0.04, 0.22]} cor="#8E9096" /><Cb p={[0, 0.0, 0.86]} a={[4.1, 0.03, 0.62]} cor="#1B2433" />{Array.from({ length: 8 }, (_, i) => <Cb key={i} p={[-1.75 + i * 0.5, 0.025, 0.86]} a={[0.26, 0.02, 0.05]} cor={PAPEL} />)}</group>; };
/** Mesa com miniaturas (~1,5 de largura): `pares` 0–1 some com os pares; `sobra` acende a casa. */
const Mesa: React.FC<{ q: number; tem: ("p" | "t" | "c" | "h")[]; pares: number; sobra?: number; it?: number }> = ({ q, tem, pares, sobra = 0, it = 1 }) => <group scale={[1, Math.max(0.001, q), 1]} visible={q > 0.02}><Cb p={[0, 0.25, 0]} a={[1.62, 0.5, 0.75]} cor="#59606E" /><Cb p={[0, 0.52, 0]} a={[1.7, 0.06, 0.82]} cor={PAPEL} />{tem.map((x, i) => { const s = it * (x === "h" ? 1 + 0.25 * sobra : 1 - pares); return s < 0.03 ? null : <group key={i} position={[-0.54 + i * (1.08 / Math.max(1, tem.length - 1)), 0.55, 0]} scale={s}>{x === "p" ? <Pr /> : x === "t" ? <Te /> : x === "c" ? <Pr cob /> : <Casa pos={[0, 0, 0]} escala={0.5} surge={1} mat={sobra > 0.5 ? "aceso" : "argila"} acende={0.5 * sobra} />}</group>; })}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const g = (a: number, b: number) => prog(t, a, 0.35, ease.out) * (1 - prog(t, b - 0.2, 0.25));
  const iA = c.a_cinco - 1.5, iL = c.a_ligue - 0.55, iD = c.d_maior - 1.6;
  const s1 = 1 - prog(t, iA - 0.2, 0.25), s5 = g(iA, iL), s6 = g(iL, iD), s7 = prog(t, iD, 0.4, ease.out);
  const n = 5 + 5 * prog(t, 0.1, Math.max(1.4, c.h_rua - 0.4), ease.linear), anda = prog(t, c.t_calcada - 0.9, Math.max(2, c.p_sete - c.t_calcada), ease.inOut);
  const alvo = t < c.p_sete - 0.4 ? "" : t < c.p_terrenos - 0.5 ? "p" : t < c.p_cobertura - 0.25 ? "t" : t < c.p_terrea - 0.9 ? "c" : "";
  const falta = prog(t, c.p_terrea - 0.7, 0.3), pass = c.v_tres - 1.1, vem = [0, 1, 2].map((i) => prog(t, pass + i * 0.45, 0.9, ease.out)), some = 1 - prog(t, pass - 0.35, 0.3);
  const par = prog(t, c.a_pares - 0.3, 0.45, ease.inOut), sob = prog(t, c.a_sobrou - 0.3, 0.4, ease.out), casa = prog(t, c.d_pedem - 1.7, 0.6, ease.out);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, -0.02, 0]} a={[4.9, 0.05, 3.4]} cor="#59606E" />
        {s1 > 0.01 ? <group scale={[1, s1, 1]} position={[0, 0.02, -0.2]}><Rua n={n} alvo={alvo} falta={falta} />
          {t > c.t_calcada - 1.0 && some > 0.02 ? <group scale={some}><Boneco pos={[-1.9 + 3.05 * anda, 0.03, 1.0]} rot={0.9 - 1.2 * prog(t, c.t_lado - 0.4, 0.5)} escala={0.62} surge={prog(t, c.t_calcada - 1.0, 0.3)} gravata acende={0.5} mat="aceso" pose="pe" /></group> : null}
          {vem.map((q, i) => q > 0.02 ? <Boneco key={i} pos={[2.1 - (2.75 - i * 0.62) * q, 0.03, 1.05]} rot={-1.2 * (1 - q) + Math.PI * 0.9 * prog(t, c.v_terrea - 1.0, 0.5)} escala={0.62} surge={Math.min(1, q * 3)} gravata={false} acende={0.5} mat="argila" pose={t > c.v_terrea - 0.4 ? "aponta" : "pe"} /> : null)}</group> : null}
        {s5 > 0.01 ? <group scale={[1, s5, 1]}><group position={[-1.05, 0.03, 0.1]}><Mesa q={prog(t, iA + 0.05, 0.35, ease.out)} tem={["p", "p", "t"]} pares={par} /></group><group position={[1.05, 0.03, 0.1]}><Mesa q={prog(t, iA + 0.15, 0.35, ease.out)} it={prog(t, c.a_pedidos - 1.0, 0.4, ease.out)} tem={["p", "h", "t"]} pares={par} sobra={sob} /></group><Boneco pos={[0, 0.03, -0.35]} rot={0.7 * prog(t, c.a_pedidos - 0.9, 0.4) - 0.35} escala={0.72} surge={1} gravata acende={0.5} mat="aceso" pose={t > c.a_sobrou - 0.3 ? "bracos" : "aponta"} /></group> : null}
        {s6 > 0.01 ? <group scale={[1, s6, 1]}><Boneco pos={[-1.45, 0.03, 0.7]} rot={0.8} escala={0.9} surge={1} gravata acende={0.5} mat="aceso" pose="aponta" /><group position={[-0.95, 1.05, 0.85]} scale={prog(t, iL + 0.2, 0.3, ease.out) + 0.001}><Cb p={[0, 0, 0]} a={[0.2, 0.38, 0.05]} cor={A.hex} b={0.6} /></group>{[0, 1, 2, 3].map((i) => { const q = prog(t, c.a_ligue - 0.1 + i * 0.12, 0.2); return q < 0.02 ? null : <group key={i} position={[-0.6 + i * 0.3, 1.25 + 0.16 * Math.sin((i + 1) * 0.62), 0.75]} scale={q}><Cb p={[0, 0, 0]} a={[0.11, 0.06, 0.06]} cor={PAPEL} b={0.3} /></group>; })}<Casa pos={[1.05, 0.03, -0.3]} escala={0.95} surge={1} mat="argila" acende={0.6 * prog(t, c.a_verdade - 0.3, 0.4)} /><Boneco pos={[1.75, 0.03, 0.75]} rot={-0.7} escala={0.82} surge={1} gravata={false} acende={0.5} mat="argila" pose={t > c.a_procurando - 0.3 ? "bracos" : "pe"} /></group> : null}
        {s7 > 0.01 ? <group scale={[1, s7, 1]} position={[0, 0.02, -0.2]}><Rua n={10} falta={1 - casa} casa={casa} />{[-0.72, 0, 0.72].map((x, i) => <Boneco key={x} pos={[x, 0.03, 1.1]} rot={Math.PI - x * 0.5} escala={0.6} surge={prog(t, iD + 0.1 + i * 0.12, 0.3)} gravata={false} acende={0.5} mat={casa > 0.5 ? "aceso" : "argila"} pose={casa > 0.5 ? "bracos" : "pe"} />)}</group> : null}
        <ConeLuz pos={[0, 0.05, 0.2]} alt={6} raio={2.0} p={0.4} verde={s7 > 0.5 || sob > 0.5 ? 0.6 : 0} />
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
  const T: V3 = [0.0, 2.85, -0.6];
  return [
    { id: "a1", pos: T, texto: "SEUS IMÓVEIS, LADO A LADO", tom: "neutra", p: ate(0.1, c.t_calcada - 1.1) },
    { id: "a2", pos: T, texto: "VOCÊ NA CALÇADA", tom: "acento", p: ate(c.t_calcada - 0.7, c.p_sete - 1.0) },
    { id: "b1", pos: T, texto: "7 APARTAMENTOS IGUAIS", tom: "neutra", p: ate(c.p_sete - 0.5, c.p_terrenos - 0.6) },
    { id: "b2", pos: T, texto: "2 TERRENOS", tom: "neutra", p: ate(c.p_terrenos - 0.4, c.p_cobertura - 0.4) },
    { id: "b3", pos: T, texto: "1 COBERTURA", tom: "neutra", p: ate(c.p_cobertura - 0.2, c.p_terrea - 0.9) },
    { id: "b4", pos: T, texto: "0 CASAS TÉRREAS", tom: "alerta", p: ate(c.p_terrea - 0.6, c.v_tres - 1.0) },
    { id: "v1", pos: T, texto: "3 PESSOAS NESTE MÊS", tom: "neutra", p: ate(c.v_tres - 0.6, c.v_terrea - 1.4) },
    { id: "v2", pos: T, texto: "AS 3 QUEREM CASA TÉRREA", tom: "alerta", p: ate(c.v_terrea - 1.0, c.a_cinco - 1.7) },
    { id: "d1", pos: T, texto: "UMA FOLHA, 5 MINUTOS", tom: "neutra", p: ate(c.a_cinco - 1.0, c.a_vender - 1.4) },
    { id: "d2", pos: T, texto: "DE UM LADO: O QUE TENHO", tom: "neutra", p: ate(c.a_vender - 1.2, c.a_pedidos - 1.3) },
    { id: "d3", pos: T, texto: "DO OUTRO: O QUE PEDEM", tom: "acento", p: ate(c.a_pedidos - 1.0, c.a_pares - 0.6) },
    { id: "d4", pos: T, texto: "RISQUE OS PARES", tom: "neutra", p: ate(c.a_pares - 0.4, c.a_sobrou - 0.4) },
    { id: "d5", pos: T, texto: "SOBROU? CAPTE ESTA", tom: "acento", p: ate(c.a_sobrou - 0.2, c.a_ligue - 0.8) },
    { id: "f1", pos: T, texto: "QUEM TEM UMA ASSIM?", tom: "neutra", p: ate(c.a_ligue - 0.2, c.a_verdade - 0.7) },
    { id: "f2", pos: T, texto: "“TENHO GENTE PROCURANDO”", tom: "acento", p: ate(c.a_verdade - 0.5, c.d_maior - 1.8) },
    { id: "e1", pos: T, texto: "NÃO PRECISA SER MAIOR", tom: "neutra", p: ate(c.d_maior - 1.0, c.d_pedem - 1.6) },
    { id: "e2", pos: T, texto: "PRECISA TER ESTA AQUI", tom: "acento", p: ate(c.d_pedem - 1.3, c.cta_quer - 0.2) },
  ];
};
