import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, Instituicao, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0220-12 — "E se desse para apagar as últimas parcelas?" (grade 20/02/2027 · 12h · E SE…? · Maquete 3D).
 * Casa com a fila de parcelas → 200 mil em 360 meses → o fim da fila assusta → a fila encurta → dez mil a mais e prazo ou parcela → três perguntas ao banco → fila dele.
 * Conta de exemplo no SAC, sem correção: cada bloco vale 18 parcelas (360 / 20); 10 mil de 200 mil equivalem a um bloco.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Apagar <G>o fim da fila</G></> },
  { de: ini(tl, "conta") + 0.1, atm: "dados", chip: "UM EXEMPLO", titulo: <>360 <G>parcelas</G></> },
  { de: ini(tl, "fila") + 0.1, atm: "tensao", chip: "O MEDO", titulo: <>Trinta <G>anos?</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "solucao", chip: "REPARE", titulo: <>A fila <G>encurta</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "DEZ MIL A MAIS", titulo: <>Prazo <G>ou parcela</G></> },
  { de: c.a_banco - 1.3, atm: "explicacao", chip: "ANTES DE ASSINAR", titulo: <>Pergunte <G>ao banco</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O PRAZO DELE", titulo: <>Pode ser <G>menor</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d: number, ay: number): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, ay + 0.46 * d, d], alvo: [x, ay, 0] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 12.1, 1.35), fov: 40 },
  { t: c.h_apagar, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.h_financiament, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_duzentos, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_meses, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_caindo, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_fim, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_desiste, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_anos, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_encurtar, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_ele, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_dez, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_prazo, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_dezoito, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_parcela, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_tamanho, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_banco, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_abater, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_minimo, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_escolhe, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.d_contrato, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.d_dele, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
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
/** Fila de parcelas que diminuem (20 blocos): `n` blocos de pé, `alt` altura relativa, `fim` blocos do fim em alerta (0–1), `v` verde. */
export const Fila: React.FC<{ n: number; alt?: number; fim?: number; v?: number }> = ({ n, alt = 1, fim = 0, v = 0 }) => <group>{Array.from({ length: 20 }, (_, i) => { const q = Math.max(0, Math.min(1, n - i)); if (q < 0.01) return null; const h = (1.5 - i * 0.045) * alt, al = fim > 0.3 && i > 15, cor = al ? DS.cor.alerta.hex : v > 0.5 ? A.hex : i % 2 ? PAPEL : "#C9CDD4"; return <group key={i} position={[-1.0 + i * 0.158, 0, 0]} scale={[1, q, 1]}><Cb p={[0, h / 2, 0]} a={[0.125, h, 0.62]} cor={cor} b={al ? 0.5 : v > 0.5 ? 0.45 : 0.14} /></group>; })}</group>;
/** Bloco dos dez mil caindo: `q` 0–1. */
export const Dez: React.FC<{ q: number }> = ({ q }) => q < 0.01 ? null : <group position={[0, 1.6 * (1 - q), 0]} scale={0.6 + 0.4 * q}><Cb p={[0, 0.2, 0]} a={[0.72, 0.4, 0.5]} cor={A.hex} b={0.65} /><Cb p={[0, 0.2, 0.26]} a={[0.3, 0.2, 0.02]} cor={PAPEL} /></group>;
/** Alavanca de escolha: `q` 0–1 para o lado do prazo. */
export const Ala: React.FC<{ q: number }> = ({ q }) => <group><Cb p={[0, 0.12, 0]} a={[0.62, 0.24, 0.42]} cor="#59606E" /><group position={[0, 0.24, 0]} rotation={[0, 0, 0.6 - 1.2 * q]}><Cb p={[0, 0.32, 0]} a={[0.08, 0.62, 0.08]} cor={PAPEL} /><Cb p={[0, 0.66, 0]} a={[0.2, 0.2, 0.2]} cor={A.hex} b={0.6} /></group></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const g = (a: number, b: number) => prog(t, a, 0.35, ease.out) * (1 - prog(t, b - 0.2, 0.25));
  const iC = c.t_duzentos - 0.9, iF = c.p_fim - 1.0, iV = c.v_encurtar - 1.1, iA = c.a_dez - 1.0, iB = c.a_banco - 1.4, iD = c.d_contrato - 1.7;
  const s1 = 1 - prog(t, iC - 0.2, 0.25), s2 = g(iC, iF), s3 = g(iF, iV), s4 = g(iV, iA), s5 = g(iA, iB), s6 = g(iB, iD), s7 = prog(t, iD, 0.4, ease.out);
  const ap = prog(t, c.h_apagar - 0.4, 1.0, ease.inOut), des = prog(t, c.p_desiste - 0.4, 0.45, ease.inOut), en = prog(t, c.v_encurtar - 0.5, 1.9, ease.inOut);
  const pz = prog(t, c.a_dezoito - 0.5, 0.5, ease.inOut) * (1 - prog(t, c.a_parcela - 1.3, 0.4)), pc = prog(t, c.a_parcela - 0.4, 0.5, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0.0, 0]} a={[4.8, 0.06, 3.4]} cor="#59606E" />
        {s1 > 0.01 ? <group scale={[1, s1, 1]}><Casa pos={[-1.65, 0.03, -0.3]} escala={0.9} surge={1} mat="argila" /><group position={[0.05, 0.03, -0.2]}><Fila n={20 - 4 * ap} fim={1} /></group></group> : null}
        {s2 > 0.01 ? <group scale={[1, s2, 1]}><Casa pos={[-1.65, 0.03, -0.3]} escala={0.9} surge={1} mat="argila" acende={0.3} /><group position={[0.05, 0.03, -0.2]}><Fila n={20 * prog(t, c.t_duzentos - 0.4, Math.max(1.2, c.t_meses - c.t_duzentos), ease.inOut)} /></group></group> : null}
        {s3 > 0.01 ? <group scale={[1, s3, 1]}><group position={[0.05, 0.03, -0.6]}><Fila n={20} fim={prog(t, c.p_fim - 0.3, 0.3)} /></group><group position={[-1.6 + 0.0 * des, 0.03, 0.75]} rotation={[0, 1.2 - 2.6 * des, 0]}><Boneco pos={[0, 0, 0]} escala={0.88} surge={1} gravata={false} acende={0.5} mat="argila" pose={t > c.p_anos - 0.3 ? "bracos" : "pe"} /></group><Boneco pos={[1.75, 0.03, 0.75]} rot={-0.7} escala={0.8} surge={1} gravata acende={0.5} mat="aceso" pose="pe" /></group> : null}
        {s4 > 0.01 ? <group scale={[1, s4, 1]}><Casa pos={[-1.65, 0.03, -0.5]} escala={0.9} surge={1} mat="argila" acende={0.3} /><group position={[0.05, 0.03, -0.4]}><Fila n={20 - 6 * en} v={1} /></group><Boneco pos={[1.7 - 0.55 * en, 0.03, 0.75]} rot={-0.9} escala={0.86} surge={1} gravata={false} acende={0.5} mat="aceso" pose="aponta" /></group> : null}
        {s5 > 0.01 ? <group scale={[1, s5, 1]}><group position={[0.05, 0.03, -0.6]}><Fila n={20 - pz} alt={1 - 0.16 * pc} fim={0} v={pc} /></group>{pz > 0.02 ? <group position={[0.05 + 2.0 - 0.1 * pz, 0.03 + 1.15 * pz, -0.6]} scale={1 - 0.5 * pz}><Cb p={[0, 0.32, 0]} a={[0.15, 0.65, 0.62]} cor={DS.cor.alerta.hex} b={0.6} /></group> : null}<group position={[-1.0, 0.03, 0.75]}><Dez q={prog(t, c.a_dez - 0.5, 0.45, ease.in)} /></group><group position={[0.45, 0.03, 0.8]} scale={1.05}><Ala q={prog(t, c.a_prazo - 0.5, 0.35, ease.inOut) * (1 - prog(t, c.a_parcela - 0.6, 0.35, ease.inOut))} /></group><Boneco pos={[1.55, 0.03, 0.8]} rot={-0.7} escala={0.8} surge={1} gravata={false} acende={0.5} mat="argila" pose="aponta" /></group> : null}
        {s6 > 0.01 ? <group scale={[1, s6, 1]}><Instituicao pos={[0, 0.03, -0.7]} escala={1.25} surge={1} acende={0.35} /><Boneco pos={[-1.5, 0.03, 0.7]} rot={0.6} escala={0.86} surge={1} gravata={false} acende={0.5} mat="argila" pose="aponta" /><Boneco pos={[1.5, 0.03, 0.7]} rot={-0.6} escala={0.86} surge={1} gravata acende={0.5} mat="aceso" pose="pe" />{[c.a_abater, c.a_minimo, c.a_escolhe].map((k, i) => { const q = prog(t, k - 0.4, 0.3, ease.out); return q < 0.01 ? null : <group key={k} position={[-0.6 + i * 0.6, 0.03, 0.75]} scale={q}><Cb p={[0, 0.28, 0]} a={[0.44, 0.52, 0.08]} cor={PAPEL} /><Cb p={[0, 0.42, 0.05]} a={[0.44, 0.12, 0.02]} cor={A.hex} b={0.6} /></group>; })}</group> : null}
        {s7 > 0.01 ? <group scale={[1, s7, 1]}><Casa pos={[-1.65, 0.03, -0.5]} escala={0.95} surge={1} mat="aceso" acende={0.5} /><group position={[0.05, 0.03, -0.4]}><Fila n={20 - 7 * prog(t, c.d_dele - 1.0, 0.7, ease.inOut)} v={prog(t, c.d_dele - 0.9, 0.3)} /></group><Boneco pos={[1.5, 0.03, 0.75]} rot={-0.5} escala={0.9} surge={1} gravata={false} acende={0.5} mat="aceso" pose={t > c.d_dele - 0.4 ? "bracos" : "pe"} /></group> : null}
        <ConeLuz pos={[0, 0.05, 0.2]} alt={6} raio={2.0} p={0.4} verde={s7 > 0.5 || s4 > 0.5 ? 0.6 : 0} />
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
  const T: V3 = [0.0, 3.05, -0.6];
  return [
    { id: "a1", pos: T, texto: "AS ÚLTIMAS SOMEM", tom: "alerta", p: ate(0.1, c.h_financiament - 0.9) },
    { id: "a2", pos: T, texto: "DÁ PARA FAZER ISSO?", tom: "neutra", p: ate(c.h_financiament - 0.7, c.t_duzentos - 1.1) },
    { id: "b1", pos: T, texto: "R$ 200 MIL (EXEMPLO)", tom: "neutra", p: ate(c.t_duzentos - 0.4, c.t_meses - 0.8) },
    { id: "b2", pos: T, texto: "360 MESES", tom: "acento", p: ate(c.t_meses - 0.6, c.t_caindo - 1.2) },
    { id: "b3", pos: T, texto: "A PARCELA VAI CAINDO", tom: "neutra", p: ate(c.t_caindo - 1.0, c.p_fim - 1.2) },
    { id: "c1", pos: T, texto: "ELE OLHA O FIM", tom: "neutra", p: ate(c.p_fim - 0.5, c.p_desiste - 0.5) },
    { id: "c2", pos: T, texto: "“TRINTA ANOS É MUITA COISA”", tom: "alerta", p: ate(c.p_desiste - 0.2, c.v_encurtar - 1.3) },
    { id: "v1", pos: T, texto: "ELA PODE ENCURTAR", tom: "acento", p: ate(c.v_encurtar - 0.6, c.v_ele - 1.0) },
    { id: "v2", pos: T, texto: "E QUEM ENCURTA É ELE", tom: "acento", p: ate(c.v_ele - 0.8, c.a_dez - 1.2) },
    { id: "d1", pos: T, texto: "R$ 10 MIL A MAIS", tom: "acento", p: ate(c.a_dez - 0.6, c.a_prazo - 0.8) },
    { id: "d2", pos: T, texto: "REDUZIR O PRAZO", tom: "neutra", p: ate(c.a_prazo - 0.6, c.a_dezoito - 0.6) },
    { id: "d3", pos: T, texto: "MENOS 18 PARCELAS", tom: "acento", p: ate(c.a_dezoito - 0.4, c.a_parcela - 1.4) },
    { id: "d4", pos: T, texto: "REDUZIR A PARCELA", tom: "neutra", p: ate(c.a_parcela - 0.9, c.a_tamanho - 0.3) },
    { id: "d5", pos: T, texto: "A FILA NÃO DIMINUI", tom: "neutra", p: ate(c.a_tamanho - 0.1, c.a_banco - 1.6) },
    { id: "f0", pos: T, texto: "TRÊS PERGUNTAS", tom: "neutra", p: ate(c.a_banco - 1.0, c.a_abater - 0.5) },
    { id: "f1", pos: T, texto: "1. POSSO ABATER ANTES?", tom: "acento", p: ate(c.a_abater - 0.3, c.a_minimo - 0.9) },
    { id: "f2", pos: T, texto: "2. QUAL O VALOR MÍNIMO?", tom: "acento", p: ate(c.a_minimo - 0.7, c.a_escolhe - 0.5) },
    { id: "f3", pos: T, texto: "3. PRAZO OU PARCELA?", tom: "acento", p: ate(c.a_escolhe - 0.3, c.d_contrato - 1.9) },
    { id: "e1", pos: T, texto: "O PRAZO DO CONTRATO", tom: "neutra", p: ate(c.d_contrato - 1.1, c.d_dele - 1.1) },
    { id: "e2", pos: T, texto: "NÃO PRECISA SER O DELE", tom: "acento", p: ate(c.d_dele - 0.9, c.cta_quer - 0.2) },
  ];
};
