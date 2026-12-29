import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { DS, type AtmosferaNome } from "../../../theme";
import {
  Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D0225-12 — "E se o seu próximo cliente fosse surdo?" (grade 25/02/2027 · 12h · E SE…? · Maquete 3D).
 * Ondas que não chegam → corretor de costas → a conversa vira para o irmão → a luz passa para o cliente → três formas, intérprete, de frente, resumo escrito → olhar para quem vai morar.
 * Hipótese; personagens fictícios.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CTA_BASE: V3 = [14, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "HIPÓTESE", titulo: <>Ele não <G>ouve</G></> },
  { de: ini(tl, "costas") + 0.1, atm: "explicacao", chip: "NA VISITA", titulo: <>Você de <G>costas</G></> },
  { de: ini(tl, "irmao") + 0.1, atm: "dilema", chip: "CHEGA AJUDA", titulo: <>Com quem você <G>fala</G>?</> },
  { de: ini(tl, "virada") + 0.1, atm: "dados", chip: "ATENÇÃO", titulo: <>Quem <G>compra</G>?</> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "ANTES DA VISITA", titulo: <>Pergunte <G>a ele</G></> },
  { de: c.a_frente - 1.2, atm: "explicacao", chip: "NO IMÓVEL", titulo: <>Fique de <G>frente</G></> },
  { de: c.a_preco - 1.9, atm: "explicacao", chip: "NO FIM", titulo: <>Tudo por <G>escrito</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "ATENDER BEM", titulo: <>Olhe <G>para ele</G></> },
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
  { t: c.h_surdo, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.h_audio, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_costas, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.t_palavra, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_irmao, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.p_inteira, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_compra, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_escrito, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_libras, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_labial, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_mensagem, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_interprete, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_frente, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_rosto, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_aponta, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_gritar, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_preco, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_passo, ...est(0, 11.8, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_bem, ...est(-0.1, 11.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.d_morar, ...est(0.1, 11.4, 1.3), fov: 40, e: ease.inOut },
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
/** Ondas de som saindo de (0,0,0) para −x: `p` 0–1 aceso, `lim` até onde chegam. */
export const Ond: React.FC<{ t: number; p: number; lim: number; ruim?: boolean }> = ({ t, p, lim, ruim = false }) => p < 0.03 ? null : <group>{[0, 1, 2].map((i) => { const k = (t * 0.8 + i / 3) % 1; const r = 0.14 + lim * k, q = p * Math.sin(k * Math.PI); return q < 0.06 ? null : <mesh key={i} rotation={[0, 0, Math.PI - 0.7]}><torusGeometry args={[r, 0.035 * q + 0.012, 10, 40, 1.4]} /><Mt cor={ruim ? DS.cor.alerta.hex : PAPEL} b={0.7} /></mesh>; })}</group>;
/** Placa baixa com símbolo: 0 mão, 1 boca, 2 mensagem; `on` 0–1. */
export const Sim: React.FC<{ k: number; on: number }> = ({ k, on }) => { const cor = on > 0.5 ? DS.cor.acento.deep : "#C9CDD4", b = 0.2; return <group><Cb p={[0, 0.34, 0]} a={[0.62, 0.62, 0.08]} cor={on > 0.5 ? A.hex : "#3A4A60"} b={on > 0.5 ? 0.7 : 0.08} />{k === 0 ? <group><Cb p={[0, 0.24, 0.06]} a={[0.24, 0.2, 0.05]} cor={cor} b={b} />{[-0.09, -0.03, 0.03, 0.09].map((x, i) => <Cb key={x} p={[x, 0.42 + (i % 3 ? 0.03 : 0), 0.06]} a={[0.045, 0.2, 0.05]} cor={cor} b={b} />)}<Cb p={[0.17, 0.3, 0.06]} a={[0.12, 0.05, 0.05]} cor={cor} b={b} /></group> : k === 1 ? <mesh position={[0, 0.34, 0.06]} scale={[1, 0.62, 1]}><torusGeometry args={[0.15, 0.045, 12, 36]} /><Mt cor={cor} b={b} /></mesh> : <group>{[0.46, 0.35, 0.24].map((y, i) => <Cb key={y} p={[i === 2 ? -0.07 : 0, y, 0.06]} a={[i === 2 ? 0.24 : 0.4, 0.055, 0.04]} cor={cor} b={b} />)}</group>}</group>; };
/** Resumo escrito em pé: `n` 0–3 linhas acesas. */
export const Rsm: React.FC<{ n: number }> = ({ n }) => <group rotation={[-0.12, 0, 0]}><Cb p={[0, 0.5, 0]} a={[0.9, 1.0, 0.06]} cor={PAPEL} b={0.35} />{[0.78, 0.52, 0.26].map((y, i) => <group key={y}><Cb p={[-0.3, y, 0.05]} a={[0.13, 0.13, 0.04]} cor={n > i ? A.hex : "#8E9096"} b={n > i ? 0.8 : 0.05} /><Cb p={[0.1, y, 0.05]} a={[0.52, 0.09, 0.04]} cor={n > i ? A.hex : "#8E9096"} b={n > i ? 0.8 : 0.05} /></group>)}</group>;

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const cena = 1 - prog(t, c.cta_quer + 0.3, 0.4);
  const iT = c.t_costas - 1.8, iP = c.p_irmao - 1.0, iV = c.v_compra - 1.0, iA = c.a_escrito - 1.7, iN = c.a_interprete - 1.3, iF = c.a_frente - 1.3, iG = c.a_gritar - 0.3, iR = c.a_preco - 1.9, iD = c.d_bem - 0.7;
  const li = (k: number, d = 0.35) => prog(t, k, d, ease.inOut);
  // Corretor (à direita): costas em `t_costas`, vira para o irmão, depois para o cliente, aponta e volta.
  const girar = (a: number, b: number, p: number) => a + (b - a) * p;
  let rc = -0.95;
  rc = girar(rc, Math.PI - 0.35, li(iT)); rc = girar(rc, -0.75, li(iP + 0.5)); rc = girar(rc, -1.05, li(iV));
  rc = girar(rc, 2.6, li(c.a_aponta - 0.35, 0.3)); rc = girar(rc, -1.05, li(iG - 0.05, 0.3));
  const xc = 1.0 - 0.45 * li(iF, 0.5);
  const irm = prog(t, iP, 0.45) * (1 - prog(t, iA, 0.35)), itp = prog(t, iN, 0.45) * (1 - prog(t, iR, 0.35));
  const foco = t > iV ? 1 : 0, apagado = t > iP + 0.6 && t < iV;
  const pl = [c.a_libras, c.a_labial, c.a_mensagem], tres = prog(t, iA + 0.2, 0.4) * (1 - prog(t, iF, 0.35)), rs = prog(t, iR + 0.1, 0.45, ease.out) * (1 - prog(t, iD + 0.25, 0.25));
  const lin = prog(t, c.a_interprete - 0.2, 0.4) * (1 - prog(t, iR, 0.3)), ond = (t < iT ? prog(t, 0, 0.4) : 0) + prog(t, iT + 0.4, 0.3) * (1 - prog(t, iP, 0.3)), grt = prog(t, iG, 0.2) * (1 - prog(t, iR - 0.1, 0.25));
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={26} />
      <group scale={[1, Math.max(0.001, cena), 1]}>
        <Cb p={[0, -0.02, 0]} a={[4.6, 0.05, 3.9]} cor="#3A4A60" />
        <Casa pos={[0, 0, -1.0]} escala={1.02} surge={1} acende={t > iD ? 0.95 : 0.35} mat={t > iD ? "aceso" : "argila"} duasAguas />
        <Boneco pos={[-1.05, 0.03, 0.75]} rot={t > iP + 0.4 && t < iV ? 0.2 : 0.8 - 0.6 * li(iD)} escala={0.98} surge={1} gravata={false} acende={0.5} mat={apagado ? "grafite" : foco ? "aceso" : "argila"} pose="pe" />
        <Boneco pos={[xc, 0.03, 0.75]} rot={rc} escala={0.98} surge={1} gravata acende={0.5} mat="argila" pose={(t > c.a_aponta - 0.35 && t < iG) || (t > iT + 0.4 && t < iP) ? "aponta" : "pe"} />
        {ond > 0.03 ? <group position={[xc - (t < iT ? 0.35 : -0.2), 1.5, t < iT ? 0.85 : 0.35]}><Ond t={t} p={ond} lim={t < iT ? 0.75 : 0.5} ruim={t > c.h_audio - 0.2} /></group> : null}
        {t < iT ? <group position={[-0.42, 0.03, 0.85]} scale={[1, prog(t, 0, 0.5), 1]}><Cb p={[0, 0.85, 0]} a={[0.07, 1.7, 0.8]} cor="#C9CDD4" b={0.25} /></group> : null}
        {grt > 0.03 ? <group position={[xc - 0.35, 1.5, 0.85]}><Ond t={t * 1.8} p={grt} lim={0.95} ruim /></group> : null}
        {irm > 0.02 ? <Boneco pos={[-0.1, 0.03, 1.05]} rot={0.95} escala={0.92} surge={irm} gravata={false} acende={0.5} mat={t < iV ? "aceso" : "argila"} pose="pe" /> : null}
        {itp > 0.02 ? <Boneco pos={[1.75, 0.03, 0.35]} rot={-0.9} escala={0.88} surge={itp} gravata={false} acende={0.5} mat="grafite" pose="bracos" /> : null}
        {lin > 0.03 ? <Cb p={[xc - 0.2 - (xc + 0.65) * 0.5 * lin, 0.06, 0.85]} a={[Math.max(0.02, (xc + 0.65) * lin), 0.06, 0.12]} cor={A.hex} b={0.8} /> : null}
        {tres > 0.03 ? pl.map((k, i) => <group key={i} position={[-0.8 + i * 0.8, 0.03, 1.6]} scale={tres}><Sim k={i} on={t > k - 0.2 ? 1 : 0} /></group>) : null}
        {rs > 0.03 ? <group position={[-0.2, 0.03, 1.35]} scale={1.15 * rs}><Rsm n={(t > c.a_preco - 0.2 ? 1 : 0) + (t > c.a_preco + 0.8 ? 1 : 0) + (t > c.a_passo - 0.2 ? 1 : 0)} /></group> : null}
        <ConeLuz pos={[t < iP ? 0 : t < iV ? -0.1 : t > iF - 0.1 && t < iR ? xc : -1.05, 0.05, 0.75]} alt={6} raio={t < iP ? 2.0 : 1.0} p={0.5} verde={foco ? 0.7 : 0} />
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
  const T: V3 = [0.0, 2.6, -0.4];
  return [
    { id: "a1", pos: T, texto: "O CLIENTE É SURDO", tom: "neutra", p: ate(c.h_surdo - 1.6, c.h_audio - 0.5) },
    { id: "a2", pos: T, texto: "O ÁUDIO NÃO CHEGA", tom: "alerta", p: ate(c.h_audio - 0.1, c.t_costas - 1.9) },
    { id: "b1", pos: T, texto: "FALANDO DE COSTAS", tom: "alerta", p: ate(c.t_costas - 0.5, c.p_irmao - 1.0) },
    { id: "b2", pos: T, texto: "O IRMÃO VEIO AJUDAR", tom: "neutra", p: ate(c.p_irmao - 0.4, c.p_inteira - 0.9) },
    { id: "b3", pos: T, texto: "E O CLIENTE, DE LADO", tom: "alerta", p: ate(c.p_inteira - 0.5, c.v_compra - 1.0) },
    { id: "v1", pos: T, texto: "QUEM COMPRA É ELE", tom: "acento", p: ate(c.v_compra - 0.5, c.a_escrito - 1.4) },
    { id: "d1", pos: T, texto: "LIBRAS, LÁBIOS OU TEXTO?", tom: "acento", p: ate(c.a_escrito - 0.6, c.a_interprete - 0.9) },
    { id: "d2", pos: T, texto: "OLHE PARA O CLIENTE", tom: "acento", p: ate(c.a_interprete - 0.2, c.a_frente - 1.2) },
    { id: "d3", pos: T, texto: "DE FRENTE, COM LUZ", tom: "acento", p: ate(c.a_frente - 0.5, c.a_aponta - 1.7) },
    { id: "d4", pos: T, texto: "FALA, DEPOIS APONTA", tom: "neutra", p: ate(c.a_aponta - 1.2, c.a_gritar - 0.3) },
    { id: "d5", pos: T, texto: "GRITAR NÃO AJUDA", tom: "alerta", p: ate(c.a_gritar + 0.05, c.a_preco - 1.6) },
    { id: "d6", pos: T, texto: "PREÇO, CUSTO E PRÓXIMO PASSO", tom: "acento", p: ate(c.a_preco - 1.0, c.d_bem - 0.8) },
    { id: "e1", pos: T, texto: "É ELE QUE VAI MORAR", tom: "acento", p: ate(c.d_bem - 0.2, c.cta_quer - 0.2) },
  ];
};
