import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0131-12 — "E se você acordasse amanhã em outra cidade?" (grade 31/01/2027 · 12h · E SE…? · Maquete 3D).
 * O boneco com a mala no meio da cidade sem nome → "Jardim das Flores, pertinho de tudo" → é o cliente transferido → o nome do bairro vira
 * tempo até o trabalho, o mercado e a escola → a cidade acende. Hipótese autoral; tempos ilustrativos.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Outra <G>cidade</G></> },
  { de: ini(tl, "sexta") + 0.1, atm: "tensao", chip: "CASA ATÉ SEXTA", titulo: <>Pertinho de <G>tudo</G></> },
  { de: ini(tl, "onde") + 0.1, atm: "tensao", chip: "VOCÊ NÃO SABE", titulo: <>Perto de <G>quê</G>?</> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "ESSA PESSOA EXISTE", titulo: <>É o seu <G>cliente</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "TEMPOS DE EXEMPLO", titulo: <>Troque por <G>tempo</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "ANTES DA CASA", titulo: <>Mostre a <G>cidade</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.4, 1.2), fov: 40 },
  { t: c.h_amanha, ...est(0.1, 11.7, 1.2), fov: 40, e: ease.inOut },
  { t: c.h_ninguem, ...est(0, 12.2, 1.2), fov: 40, e: ease.inOut },
  { t: c.t_flores, ...est(-0.1, 11.8, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_onde, ...est(0.1, 11.7, 1.2), fov: 40, e: ease.inOut },
  { t: c.p_que, ...est(0, 12.2, 1.2), fov: 40, e: ease.inOut },
  { t: c.v_existe, ...est(-0.1, 11.8, 1.2), fov: 40, e: ease.inOut },
  { t: c.v_mensagem, ...est(0.1, 11.7, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_bairro, ...est(0, 12.2, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_trabalho, ...est(-0.1, 11.8, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_mercado, ...est(0.1, 11.7, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_escola, ...est(0, 12.2, 1.2), fov: 40, e: ease.inOut },
  { t: c.a_carro, ...est(-0.1, 11.8, 1.2), fov: 40, e: ease.inOut },
  { t: c.d_fora, ...est(0.1, 11.7, 1.2), fov: 40, e: ease.inOut },
  { t: c.d_cidade, ...est(0, 12.2, 1.2), fov: 40, e: ease.inOut },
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


const PAPEL = "#E9E5DB", ACO = "#7A8390";
const Mt: React.FC<{ cor: string; b?: number }> = ({ cor, b = 0 }) => <meshStandardMaterial color={cor} roughness={0.88} emissive={cor} emissiveIntensity={b} />;
const Cb: React.FC<{ p: V3; a: V3; cor: string; b?: number; r?: V3 }> = ({ p, a, cor, b = 0, r = [0, 0, 0] }) => <mesh position={p} rotation={r} castShadow receiveShadow><boxGeometry args={a} /><Mt cor={cor} b={b} /></mesh>;
const ESCURO = "#22252C";
const AL = DS.cor.alerta.hex;
/** Mala de viagem. */
export const Mala: React.FC = () => <group><Cb p={[0, 0.2, 0]} a={[0.36, 0.34, 0.18]} cor={ACO} b={0.15} /><Cb p={[0, 0.42, 0]} a={[0.16, 0.05, 0.05]} cor={ESCURO} /><Cb p={[-0.09, 0.2, 0.095]} a={[0.04, 0.34, 0.02]} cor={PAPEL} b={0.3} /><Cb p={[0.09, 0.2, 0.095]} a={[0.04, 0.34, 0.02]} cor={PAPEL} b={0.3} /></group>;
/** Escritório, mercado e escola: `on` acende. */
export const Trab: React.FC<{ on: number }> = ({ on }) => <group><Cb p={[0, 0.8, 0]} a={[0.7, 1.6, 0.6]} cor="#8E9096" />{[0, 1, 2, 3].map((r) => [-0.18, 0.18].map((x) => <Cb key={`${r}${x}`} p={[x, 0.36 + r * 0.34, 0.31]} a={[0.22, 0.2, 0.03]} cor={on > 0.5 ? A.hex : ESCURO} b={0.6 * on} />))}</group>;
export const Merc: React.FC<{ on: number }> = ({ on }) => <group><Cb p={[0, 0.3, 0]} a={[0.9, 0.6, 0.5]} cor="#8E9096" /><Cb p={[0, 0.58, 0.33]} a={[0.98, 0.07, 0.3]} r={[0.35, 0, 0]} cor={on > 0.5 ? A.hex : PAPEL} b={0.2 + 0.5 * on} /><Cb p={[0, 0.24, 0.26]} a={[0.62, 0.36, 0.02]} cor={ESCURO} /></group>;
export const Esc: React.FC<{ on: number }> = ({ on }) => <group><Cb p={[0, 0.36, 0]} a={[1.05, 0.72, 0.5]} cor="#8E9096" /><Cb p={[0, 0.9, 0]} a={[0.34, 0.4, 0.4]} cor="#8E9096" /><mesh position={[0, 0.92, 0.21]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.11, 0.11, 0.03, 24]} /><Mt cor={on > 0.5 ? A.hex : PAPEL} b={0.4} /></mesh><Cb p={[0, 1.3, 0]} a={[0.03, 0.46, 0.03]} cor={ACO} /><Cb p={[0.13, 1.44, 0]} a={[0.24, 0.15, 0.02]} cor={on > 0.5 ? A.hex : PAPEL} b={0.5} />{[-0.36, 0.36].map((x) => <Cb key={x} p={[x, 0.4, 0.26]} a={[0.2, 0.22, 0.02]} cor={on > 0.5 ? A.hex : ESCURO} b={0.5 * on} />)}</group>;
/** Rua que acende no chão, trecho por trecho. */
export const Rota: React.FC<{ pts: [number, number][]; p: number }> = ({ pts, p }) => { const seg = pts.slice(1).map((b, i) => ({ a: pts[i], b, l: Math.hypot(b[0] - pts[i][0], b[1] - pts[i][1]) })); const tot = seg.reduce((m, g) => m + g.l, 0); let ac = 0; return <group>{seg.map((g, i) => { const k = Math.max(0, Math.min(1, (p * tot - ac) / g.l)); ac += g.l; if (k < 0.01) return null; const x = g.a[0] + (g.b[0] - g.a[0]) * k / 2, z = g.a[1] + (g.b[1] - g.a[1]) * k / 2; return <Cb key={i} p={[x, 0.05, z]} a={[Math.abs(g.b[0] - g.a[0]) * k + 0.11, 0.05, Math.abs(g.b[1] - g.a[1]) * k + 0.11]} cor={A.hex} b={0.75} />; })}</group>; };
/** Carrinho. */
const Carro: React.FC<{ cor: string }> = ({ cor }) => <group><Cb p={[0, 0.13, 0]} a={[0.36, 0.13, 0.18]} cor={cor} b={0.3} /><Cb p={[-0.02, 0.23, 0]} a={[0.2, 0.1, 0.16]} cor={cor} b={0.15} /></group>;
const FIXAS: V3[] = [[-1.95, 0, -1.35], [1.95, 0, -0.2], [-2.0, 0, -0.45]], SAEM: V3[] = [[-1.05, 0, -1.55], [0.7, 0, -1.6], [1.1, 0, -0.75], [-0.6, 0, -0.75], [0.25, 0, -0.35]];

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const lm = prog(t, c.a_bairro - 0.5, 0.6, ease.inOut), casa = prog(t, c.t_casa - 0.4, 0.4, ease.out), cor = prog(t, c.v_mensagem - 0.7, 0.45, ease.out);
  const tr = prog(t, c.a_trabalho - 0.7, 1.2, ease.inOut), me = prog(t, c.a_mercado - 0.6, 0.9, ease.inOut), es = prog(t, c.a_escola - 0.5, 0.9, ease.inOut), ca = prog(t, c.a_carro - 0.6, 0.5, ease.out), fi = prog(t, c.d_cidade - 0.5, 0.45);
  const perdido = 1 - prog(t, c.v_existe - 0.4, 0.4), an = prog(t, c.a_bairro - 0.6, 0.7, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <mesh position={[0, 0.0, 0]} receiveShadow><boxGeometry args={[5.0, 0.05, 4.4]} /><Mt cor="#59606E" /></mesh>
        {[-0.1, 1.0].map((z) => <Cb key={z} p={[0, 0.03, z]} a={[4.9, 0.02, 0.26]} cor={ESCURO} />)}
        {FIXAS.map((p, i) => <Casa key={i} pos={p} escala={0.42} surge={1} acende={0.05 + 0.6 * fi} mat={fi > 0.5 ? "aceso" : "grafite"} />)}
        {lm < 0.98 ? SAEM.map((p, i) => <group key={i} scale={[1, 1 - lm, 1]}><Casa pos={p} escala={0.44} surge={1} acende={0.05} mat="grafite" /></group>) : null}
        {casa > 0.02 ? <Casa pos={[-1.45, 0, 0.42]} escala={0.5} surge={casa} acende={0.35 + 0.4 * lm} mat={lm > 0.5 ? "aceso" : "argila"} /> : null}
        {lm > 0.02 ? <group scale={[1, lm, 1]}><group position={[1.4, 0.02, -1.15]}><Trab on={tr > 0.9 ? 1 : 0} /></group><group position={[0.6, 0.02, 0.42]}><Merc on={me > 0.9 ? 1 : 0} /></group><group position={[-0.45, 0.02, -1.15]}><Esc on={es > 0.9 ? 1 : 0} /></group></group> : null}
        <Rota pts={[[-1.45, 0.05], [-1.45, -0.1], [1.4, -0.1], [1.4, -0.75]]} p={tr} />
        <Rota pts={[[-1.45, 0.8], [-1.45, 1.0], [0.6, 1.0], [0.6, 0.78]]} p={me} />
        <Rota pts={[[-0.45, -0.1], [-0.45, -0.8]]} p={es} />
        {ca > 0.02 ? [0, 1, 2, 3].map((i) => <group key={i} position={[-1.05 + i * 0.44 - 0.5 * (1 - ca) + 0.02 * Math.sin(t * 5 + i), 0.06, -0.1]} scale={ca}><Carro cor={i % 2 ? PAPEL : AL} /></group>) : null}
        <group position={[0.35 * (1 - an) - 1.75 * an, 0.03, 1.35 + 0.15 * an]}><Boneco pos={[0, 0, 0]} rot={0.9 * Math.sin(t * 1.7) * perdido + 0.5 * an} escala={0.95 - 0.13 * an} surge={1} acende={0.7} mat="aceso" pose={t > c.d_fora - 0.4 || (t > c.p_onde - 0.3 && t < c.v_existe - 0.5) ? "bracos" : "pe"} /><group position={[0.48, 0, 0.05]}><Mala /></group></group>
        {cor > 0.02 ? <Boneco pos={[1.65, 0.03, 1.45]} rot={-0.5} escala={0.86 * cor} surge={1} gravata acende={0.4} pose={t > c.a_tempo - 0.4 ? "aponta" : "pe"} /> : null}
        <ConeLuz pos={[0.35 * (1 - an) - 1.75 * an, 0.05, 1.35]} alt={6} raio={1.2} p={0.75 - 0.4 * an} verde={0.7 * fi} />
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
  const T: V3 = [0.0, 2.75, -0.4], fim = c.d_fora - 0.6;
  return [
    { id: "am", pos: T, texto: "AMANHÃ, 7H", tom: "neutra", p: ate(c.h_amanha - 0.4, c.h_ninguem - 0.8) },
    { id: "ni", pos: T, texto: "NÃO CONHECE NINGUÉM", tom: "neutra", p: ate(c.h_ninguem - 0.5, c.t_casa - 0.5) },
    { id: "se", pos: T, texto: "CASA ATÉ SEXTA", tom: "alerta", p: ate(c.t_casa - 0.2, c.t_flores - 1.0) },
    { id: "fl", pos: T, texto: "“JARDIM DAS FLORES”", tom: "neutra", p: ate(c.t_flores - 0.7, c.t_tudo - 0.6) },
    { id: "tu", pos: T, texto: "“PERTINHO DE TUDO”", tom: "neutra", p: ate(c.t_tudo - 0.35, c.p_onde - 0.5) },
    { id: "on", pos: T, texto: "JARDIM O QUÊ?", tom: "alerta", p: ate(c.p_onde - 0.25, c.p_que - 0.45) },
    { id: "qu", pos: T, texto: "PERTINHO DE QUÊ?", tom: "alerta", p: ate(c.p_que - 0.2, c.v_existe - 0.4) },
    { id: "co", pos: T, texto: "PASSOU NO CONCURSO", tom: "neutra", p: ate(c.v_concurso - 0.5, c.v_mensagem - 0.7) },
    { id: "me", pos: T, texto: "ESCREVEU PARA VOCÊ", tom: "acento", p: ate(c.v_mensagem - 0.4, c.a_bairro - 0.6) },
    { id: "te", pos: T, texto: "TEMPO, E NÃO NOME", tom: "acento", p: ate(c.a_tempo - 0.5, c.a_trabalho - 0.7) },
    { id: "tr", pos: [1.3, 2.3, -1.1], texto: "22 MIN ÀS 8H", tom: "acento", p: ate(c.a_trabalho - 0.1, c.a_morador - 0.5) },
    { id: "mc", pos: [0.35, 1.1, 0.45], texto: "6 MIN A PÉ", tom: "acento", p: ate(c.a_mercado - 0.1, c.a_escola + 0.9) },
    { id: "es", pos: [-0.75, 2.3, -1.1], texto: "ESCOLA: 4 MIN", tom: "acento", p: ate(c.a_escola - 0.1, c.a_morador - 0.5) },
    { id: "mo", pos: T, texto: "SÓ O MORADOR SABE", tom: "neutra", p: ate(c.a_morador - 0.2, c.a_carro - 0.5) },
    { id: "ca", pos: T, texto: "ENCHE NA SAÍDA DA AULA", tom: "alerta", p: ate(c.a_carro - 0.2, fim) },
    { id: "ci", pos: T, texto: "PRIMEIRO, A CIDADE", tom: "acento", p: ate(c.d_cidade - 0.5, c.cta_quer - 0.3) },
  ];
};
