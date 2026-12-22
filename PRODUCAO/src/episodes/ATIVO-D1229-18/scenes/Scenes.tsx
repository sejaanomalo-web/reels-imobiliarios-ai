import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D1229-18 — "As janelas tapadas" (grade 29/12/2026 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: uma rua de três fachadas de argila cheias de janelas → 1696: as janelas acendem em vermelho (o imposto conta
 * cada uma) → janelas se fecham uma a uma com blocos de argila (tijolo) → 1851: o imposto acaba, as janelas tapadas ficam →
 * virada: um comprador diante da casa do meio, POR QUE ISTO É ASSIM? → o corretor e o proprietário: o que foi reformado,
 * quando e por quê, a ficha acende → a casa do meio acende: resposta antes da desconfiança.
 * Fontes: The National Archives (UK), "Window tax"; Lincoln Institute, "The Window Tax". Maquete ilustrativa.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const CASAS = [-2.2, 0, 2.2];
const W = 1.3;
const H = 1.7;
const D = 0.9;
const COLS = [-0.3, 0.3];
const LINS = [0.3, 0.75, 1.2];
/** janelas tapadas: [casa, coluna, linha] */
const TAPADAS: [number, number, number][] = [[0, 0, 1], [0, 0, 2], [2, 1, 1], [1, 1, 1], [0, 1, 2], [2, 0, 1], [2, 0, 2]];
const LAR: V3 = [0, 0, 0];
const CTA_BASE: V3 = [30, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "memoria", chip: "HISTÓRIA", titulo: <>Janelas <R>de tijolo</R></> },
  { de: ini(tl, "imposto") + 0.1, atm: "memoria", chip: "INGLATERRA · 1696", titulo: <>Imposto <R>por janela</R></> },
  { de: ini(tl, "efeito") + 0.1, atm: "tensao", chip: "O EFEITO", titulo: <>Tapadas <R>até hoje</R></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A LIÇÃO", titulo: <>Todo imóvel <G>tem história</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "O MÉTODO", titulo: <>O histórico <G>na ficha</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O RESULTADO", titulo: <>Resposta <G>antes da dúvida</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d = 12.5, z = 0.4, y = 5.2, ay = 1.3): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, y, d], alvo: [x, ay, z] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(-1.2, 10, 0, 2.6, 1.5), fov: 40 },
  { t: c.h_imposto - 0.3, ...est(0, 12.5, 0, 3.4, 1.4), fov: 40, e: ease.inOut },
  { t: c.t_janelas - 0.3, ...est(0.6, 11.5, 0, 3, 1.4), fov: 40, e: ease.inOut },
  { t: c.p_tijolo - 0.3, ...est(-0.8, 11, 0, 3, 1.5), fov: 40, e: ease.inOut },
  { t: c.v_guarda - 0.3, ...est(0, 10.5, 0.8, 3.6, 1.3), fov: 40, e: ease.inOut },
  { t: c.a_captacao - 0.3, ...est(0.4, 11.5, 1, 4.4, 1.2), fov: 40, e: ease.inOut },
  { t: c.d_historia - 0.2, ...est(0, 10, 0.6, 3.6, 1.5), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(0, 11.5, 0.4, 4.2, 1.4), fov: 40 },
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

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const fimCena = 1 - prog(t, c.cta_quer + 0.4, 0.5);
  const conta = prog(t, c.t_numero - 0.2, 0.5) * (1 - prog(t, c.p_acabou - 0.2, 0.5));
  const lar = prog(t, c.d_historia - 0.2, 0.6);
  const ficha = prog(t, c.a_ficha - 0.2, 0.5);
  const vir = prog(t, c.v_guarda - 0.2, 0.5);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={22} />
      <Bloco pos={[0, 0, 0.6]} tam={[8.5, 0.02, 5]} surge={s(0.05, 0.2) * fimCena} mat="grafite" />
      {/* calçada */}
      <Bloco pos={[0, 0, 0.9]} tam={[8, 0.04, 0.5]} surge={s(0.2, 0.2) * fimCena} mat="argila" />
      {CASAS.map((x, k) => {
        const eLar = k === 1;
        return (
          <React.Fragment key={k}>
            <Bloco pos={[x, 0, 0]} tam={[W, H, D]} surge={s(c.h_inglaterra + 0.08 * k, 0.3) * fimCena} mat={eLar && lar > 0.5 ? "aceso" : "argila"} acende={eLar ? lar : 0} />
            <Bloco pos={[x, H, 0]} tam={[W + 0.1, 0.12, D + 0.1]} surge={s(c.h_inglaterra + 0.1 + 0.08 * k, 0.3) * fimCena} mat="grafite" />
            {COLS.map((cx, i) => LINS.map((ly, j) => {
              const tap = TAPADAS.findIndex(([a, b, d]) => a === k && b === i && d === j);
              const tTap = tap < 0 ? 1e9 : c.p_donos + 0.25 * tap;
              const tapada = tap < 0 ? 0 : s(tTap, 0.2);
              const quente = (1 - tapada) * conta;
              const cor = quente > 0.5 ? "alerta" : "grafite";
              return (
                <React.Fragment key={`${i}-${j}`}>
                  <Bloco pos={[x + cx, ly, D / 2 + 0.01]} tam={[0.3, 0.34, 0.03]} surge={s(c.h_janelas + 0.04 * (i + j), 0.3) * fimCena} mat={cor} />
                  {tap >= 0 ? <Bloco pos={[x + cx, ly, D / 2 + 0.03]} tam={[0.34, 0.38, 0.06]} surge={tapada * fimCena} mat={eLar && vir > 0.5 && lar < 0.5 ? "alerta" : "argila"} /> : null}
                </React.Fragment>
              );
            }))}
          </React.Fragment>
        );
      })}
      {/* o comprador e, depois, o corretor com o proprietário */}
      <Boneco pos={[-0.7, 0, 1.6]} rot={2.6} escala={0.42} surge={s(c.v_comprador, 0.3) * fimCena} pose={t > c.v_comprador && t < c.a_captacao ? "aponta" : "pe"} acende={lar * 0.6} />
      <Boneco pos={[0.9, 0, 1.7]} rot={-2.4} escala={0.45} gravata surge={s(c.a_captacao, 0.3) * fimCena} acende={prog(t, c.a_reformado - 0.2, 0.5)} pose={t > c.a_reformado ? "aponta" : "pe"} />
      <Boneco pos={[1.7, 0, 1.4]} rot={-2.0} escala={0.43} surge={s(c.a_captacao + 0.15, 0.3) * fimCena} />
      {/* a ficha do imóvel */}
      <Bloco pos={[1.3, 0, 2.4]} tam={[0.9, 0.06, 0.6]} surge={s(c.a_ficha, 0.3) * fimCena} mat={ficha > 0.5 ? "aceso" : "argila"} acende={ficha} />
      <ConeLuz pos={LAR} alt={5} raio={1.3} p={lar * 0.8 * fimCena} verde={lar} />
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  return { pos: [0, 9, 5] as V3, alvo: [0, 0, 0] as V3, intensidade: 0.6 * prog(t, 0.2, 0.6) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  return [
    { id: "ano", pos: [-2.2, 2.1, 0.4], texto: "1696 · IMPOSTO SOBRE JANELAS", tom: "neutra", p: ate(c.t_seiscentos - 0.1, c.t_quanto - 0.2) },
    { id: "mais", pos: [2.2, 2.1, 0.4], texto: "MAIS JANELAS, MAIS IMPOSTO", tom: "alerta", p: ate(c.t_quanto - 0.1, c.p_donos - 0.2) },
    { id: "tijolo", pos: [-2.2, 2.1, 0.4], texto: "TAPADAS COM TIJOLO", tom: "alerta", p: ate(c.p_tijolo - 0.1, c.p_acabou - 0.2) },
    { id: "fim", pos: [2.2, 2.1, 0.4], texto: "1851 · IMPOSTO REVOGADO", tom: "neutra", p: ate(c.p_oitocentos - 0.1, c.p_tapadas - 0.2) },
    { id: "ficaram", pos: [0, 2.1, 0.4], texto: "AS JANELAS TAPADAS FICARAM", tom: "neutra", p: ate(c.p_tapadas - 0.1, c.v_guarda - 0.2) },
    { id: "porque", pos: [-0.7, 1.6, 1.6], texto: "POR QUE ISTO É ASSIM?", tom: "alerta", p: ate(c.v_comprador - 0.1, c.a_captacao - 0.2) },
    { id: "reforma", pos: [1.3, 1.7, 1.6], texto: "O QUE FOI REFORMADO?", tom: "acento", p: ate(c.a_reformado - 0.1, c.a_parede - 0.2) },
    { id: "itens", pos: [1.3, 1.7, 1.6], texto: "PAREDE · CÔMODO · ÁREA", tom: "acento", p: ate(c.a_parede - 0.1, c.a_ficha - 0.2) },
    { id: "ficha", pos: [1.3, 1.0, 2.4], texto: "NA FICHA DO IMÓVEL", tom: "acento", p: ate(c.a_ficha - 0.1, c.d_historia - 0.2) },
    { id: "hist", pos: [0, 2.1, 0.4], texto: "A HISTÓRIA DO IMÓVEL", tom: "acento", p: ate(c.d_historia - 0.1, c.cta_quer) },
  ];
};
