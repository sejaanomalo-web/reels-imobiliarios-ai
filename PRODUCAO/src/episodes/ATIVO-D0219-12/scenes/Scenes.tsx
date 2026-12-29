import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0219-12 — "E se toda casa vazia tivesse um taxímetro?" (grade 19/02/2027 · 12h · E SE…? · Maquete 3D).
 * Taxímetro na porta → quatro pilhas de gasto por mês → dez mil abaixo e eu espero → esperar tem preço → oito meses contra dez mil → a casa quieta.
 * Hipótese autoral; valores ilustrativos.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Casa <G>com taxímetro</G></> },
  { de: ini(tl, "conta") + 0.1, atm: "explicacao", chip: "POR MÊS", titulo: <>O gasto <G>fechada</G></> },
  { de: ini(tl, "espera") + 0.1, atm: "tensao", chip: "CHEGA A PROPOSTA", titulo: <>Dez mil <G>abaixo</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dados", chip: "REPARE", titulo: <>Esperar <G>tem preço</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "FAÇA A CONTA", titulo: <>Mês <G>a mês</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "NO SILÊNCIO", titulo: <>Ele <G>corre</G></> },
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
  { t: c.h_vazia, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.h_taximetro, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_condominio, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_jardim, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_mil, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.t_fechada, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_proposta, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_abaixo, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.p_espero, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_preco, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.v_conta, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_mostre, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_gasto, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_meses, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_oito, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_diferenca, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_oferta, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_dele, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
  { t: c.a_sabe, ...est(-0.1, 11.8, 1.35), fov: 40, e: ease.inOut },
  { t: c.d_barulho, ...est(0.1, 11.6, 1.35), fov: 40, e: ease.inOut },
  { t: c.d_corre, ...est(0, 12.1, 1.35), fov: 40, e: ease.inOut },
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
/** Taxímetro num poste (~1,3 de altura): `on` 0–1 bandeira acesa, `v` 0–8 barras no visor. */
export const Tax: React.FC<{ on: number; v?: number }> = ({ on, v = 4 }) => <group><Cb p={[0, 0.3, 0]} a={[0.1, 0.6, 0.1]} cor="#59606E" /><Cb p={[0, 0.88, 0]} a={[0.78, 0.6, 0.36]} cor={PAPEL} /><Cb p={[0, 0.94, 0.19]} a={[0.64, 0.32, 0.03]} cor="#1B2433" />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => <Cb key={i} p={[-0.25 + i * 0.071, 0.85 + 0.014 * i, 0.215]} a={[0.045, 0.08 + 0.028 * i, 0.02]} cor={on > 0.3 && i < v ? A.hex : "#3A4A60"} b={on > 0.3 && i < v ? 0.8 : 0.1} />)}<Cb p={[0, 1.27, 0]} a={[0.36, 0.17, 0.2]} cor={on > 0.3 ? A.hex : "#59606E"} b={on > 0.3 ? 0.7 : 0.1} /></group>;
/** Pilha de moedas: `n` moedas (0,1 cada), `v` verde ou alerta. */
export const Pil: React.FC<{ n: number; al?: boolean; r?: number }> = ({ n, al = false, r = 0.27 }) => <group>{Array.from({ length: Math.ceil(n) }, (_, i) => { const q = Math.min(1, n - i); return <mesh key={i} position={[0.012 * (i % 3 - 1), 0.05 + i * 0.1 + 0.25 * (1 - q), 0]} scale={Math.max(0.01, q)} castShadow><cylinderGeometry args={[r, r, 0.085, 28]} /><meshStandardMaterial color={al ? DS.cor.alerta.hex : i % 2 ? PAPEL : A.hex} emissive={al ? DS.cor.alerta.hex : i % 2 ? PAPEL : A.hex} emissiveIntensity={0.25} roughness={0.8} /></mesh>; })}</group>;
/** Folhinha de calendário em pé: `q` 0–1 surgindo. */
export const Fol: React.FC<{ q: number }> = ({ q }) => q < 0.01 ? null : <group scale={q}><Cb p={[0, 0.2, 0]} a={[0.3, 0.38, 0.06]} cor={PAPEL} /><Cb p={[0, 0.34, 0.032]} a={[0.3, 0.1, 0.02]} cor={A.hex} b={0.5} /></group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const g = (a: number, b: number) => prog(t, a, 0.35, ease.out) * (1 - prog(t, b - 0.2, 0.25));
  const iC = c.t_condominio - 0.6, iP = c.p_proposta - 1.2, iV = c.v_preco - 0.95, iA = c.a_mostre - 0.4, iD = c.d_barulho - 1.6;
  const s1 = 1 - prog(t, iC - 0.2, 0.25), s2 = g(iC, iP), s3 = g(iP, iV), s4 = g(iV, iA), s5 = g(iA, iD), s6 = prog(t, iD, 0.4, ease.out);
  const tx = prog(t, c.h_taximetro - 0.5, 0.4, ease.out), dj = (c.t_jardim - c.t_condominio) / 3, corre = (x: number) => Math.floor(((t - x) * 4) % 9);
  const mes = [0, 1, 2, 3, 4, 5, 6, 7].map((i) => prog(t, c.a_oito - 0.35 + i * 0.13, 0.25, ease.out)), pil = 18 * (mes.reduce((a, b) => a + b, 0) / 8), bx = prog(t, c.p_abaixo - 0.4, 0.45, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, 0.0, 0]} a={[4.8, 0.06, 3.4]} cor="#59606E" />
        {s1 > 0.01 ? <group scale={[1, s1, 1]}><Casa pos={[-0.35, 0.03, -0.5]} escala={1.35} rot={0.12} surge={1} mat="argila" /><group position={[1.0, 0.03, 0.2]} scale={0.5 + 0.6 * tx}><Tax on={tx} v={corre(c.h_taximetro)} /></group></group> : null}
        {s2 > 0.01 ? <group scale={[1, s2, 1]}><Casa pos={[-0.1, 0.03, -1.0]} escala={1.05} surge={1} mat={t > c.t_fechada - 0.3 ? "grafite" : "argila"} />{[0, 1, 2, 3].map((i) => <group key={i} position={[-1.35 + i * 0.9, 0.03, 0.55]}><Pil n={[5, 3, 2, 2][i] * prog(t, c.t_condominio - 0.4 + i * dj, 0.4, ease.out)} /></group>)}</group> : null}
        {s3 > 0.01 ? <group scale={[1, s3, 1]}><group position={[-0.55, 0.03, -0.3]}><Cb p={[0, 1.0, 0]} a={[0.7, 2.0, 0.6]} cor={PAPEL} /></group><group position={[0.45, 0.03, -0.3]}><Cb p={[0, 0.8, 0]} a={[0.7, 1.6, 0.6]} cor={A.hex} b={0.5} />{bx > 0.01 ? <group position={[0, 1.8, 0]} scale={bx}><Cb p={[0, 0, 0]} a={[0.7, 0.38, 0.6]} cor={DS.cor.alerta.hex} b={0.45} /></group> : null}</group><Boneco pos={[1.6, 0.03, 0.4]} rot={-0.6} escala={0.78} surge={1} gravata={false} acende={0.5} mat="argila" pose={t > c.p_espero - 0.5 ? "bracos" : "pe"} /><Boneco pos={[-1.65, 0.03, 0.4]} rot={0.6} escala={0.78} surge={1} gravata acende={0.5} mat="aceso" pose="aponta" /></group> : null}
        {s4 > 0.01 ? <group scale={[1, s4, 1]}><Casa pos={[-0.6, 0.03, -0.6]} escala={1.15} rot={0.1} surge={1} mat="grafite" /><Boneco pos={[0.55, 0.03, 0.5]} rot={-0.2} escala={0.78} surge={1} gravata={false} acende={0.5} mat="argila" pose="pe" /><group position={[1.45, 0.03, -0.1]}><Pil al n={3 + 17 * prog(t, iV + 0.2, 2.6, ease.linear)} r={0.34} /></group></group> : null}
        {s5 > 0.01 ? <group scale={[1, s5, 1]}>
          <group position={[-0.95, 0.03, 0.1]} scale={0.95}><Tax on={1} v={corre(iA)} /></group>
          <Boneco pos={[-1.85, 0.03, 0.4]} rot={0.6} escala={0.76} surge={1} gravata acende={0.5} mat="aceso" pose="aponta" />
          <Boneco pos={[1.85, 0.03, 0.4]} rot={-0.6} escala={0.76} surge={1} gravata={false} acende={0.5} mat={t > c.a_sabe - 0.3 ? "aceso" : "argila"} pose={t > c.a_dele - 0.4 ? "bracos" : "pe"} />
          <group position={[0.1, 0.03, -0.35]}><Pil n={Math.max(2 * prog(t, c.a_gasto - 0.5, 0.3), pil)} r={0.3} /></group>
          <group position={[0.95, 0.03, -0.35]} visible={t > c.a_diferenca - 0.68} scale={[1, Math.max(0.001, prog(t, c.a_diferenca - 0.7, 0.4, ease.out)), 1]}><Cb p={[0, 0.95, 0]} a={[0.6, 1.9, 0.5]} cor={DS.cor.alerta.hex} b={0.4} /></group>
          {mes.map((q, i) => <group key={i} position={[-0.98 + i * 0.29, 0.03, 1.0]} scale={0.86}><Fol q={q} /></group>)}
        </group> : null}
        {s6 > 0.01 ? <group scale={[1, s6, 1]}><Casa pos={[-0.35, 0.03, -0.5]} escala={1.35} rot={0.12} surge={1} mat="grafite" /><group position={[1.0, 0.03, 0.2]} scale={1.1}><Tax on={1} v={corre(iD)} /></group></group> : null}
        <ConeLuz pos={[0, 0.05, 0.2]} alt={6} raio={2.0} p={0.4} verde={s6 > 0.5 ? 0.6 : 0} />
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
    { id: "a1", pos: T, texto: "A CASA ESTÁ VAZIA", tom: "neutra", p: ate(0.1, c.h_taximetro - 0.7) },
    { id: "a2", pos: T, texto: "E O TAXÍMETRO RODA", tom: "acento", p: ate(c.h_taximetro - 0.5, c.t_condominio - 0.8) },
    { id: "b1", pos: T, texto: "CONDOMÍNIO, IMPOSTO, LUZ", tom: "neutra", p: ate(c.t_condominio - 0.4, c.t_mil - 0.7) },
    { id: "b2", pos: T, texto: "R$ 1.200 POR MÊS (EXEMPLO)", tom: "acento", p: ate(c.t_mil - 0.5, c.p_proposta - 1.4) },
    { id: "c1", pos: T, texto: "CHEGA UMA PROPOSTA", tom: "neutra", p: ate(c.p_proposta - 0.9, c.p_abaixo - 0.6) },
    { id: "c2", pos: T, texto: "R$ 10 MIL ABAIXO", tom: "alerta", p: ate(c.p_abaixo - 0.4, c.p_espero - 0.9) },
    { id: "c3", pos: T, texto: "“EU ESPERO”", tom: "neutra", p: ate(c.p_espero - 0.7, c.v_preco - 1.15) },
    { id: "v1", pos: T, texto: "ESPERAR TAMBÉM TEM PREÇO", tom: "acento", p: ate(c.v_preco - 0.95, c.v_conta - 1.3) },
    { id: "v2", pos: T, texto: "E NINGUÉM MANDA A CONTA", tom: "alerta", p: ate(c.v_conta - 1.1, c.a_mostre - 0.9) },
    { id: "d1", pos: T, texto: "1. O GASTO DE UM MÊS", tom: "acento", p: ate(c.a_gasto - 0.9, c.a_meses - 1.1) },
    { id: "d2", pos: T, texto: "2. QUANTOS MESES?", tom: "acento", p: ate(c.a_meses - 0.9, c.a_oito - 0.5) },
    { id: "d3", pos: T, texto: "8 MESES = R$ 9.600", tom: "acento", p: ate(c.a_oito - 0.3, c.a_diferenca - 0.9) },
    { id: "d4", pos: T, texto: "QUASE OS R$ 10 MIL", tom: "alerta", p: ate(c.a_diferenca - 0.7, c.a_oferta - 1.1) },
    { id: "d5", pos: T, texto: "E A OUTRA OFERTA? NÃO VEIO", tom: "neutra", p: ate(c.a_oferta - 0.9, c.a_dele - 1.7) },
    { id: "d6", pos: T, texto: "QUEM DECIDE É O DONO", tom: "neutra", p: ate(c.a_dele - 1.5, c.a_sabe - 0.7) },
    { id: "d7", pos: T, texto: "AGORA, SABENDO O CUSTO", tom: "acento", p: ate(c.a_sabe - 0.5, c.d_barulho - 1.8) },
    { id: "e1", pos: T, texto: "CASA VAZIA, SILÊNCIO", tom: "neutra", p: ate(c.d_barulho - 1.1, c.d_corre - 1.0) },
    { id: "e2", pos: T, texto: "O TAXÍMETRO CORRE", tom: "acento", p: ate(c.d_corre - 0.8, c.cta_quer - 0.2) },
  ];
};
