import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import type { AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, Fluxo, Instituicao, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D1221-08 — "A entrada guardada" (grade 21/12/2026 · 08h · E SE…? · Maquete 3D).
 * Um só mundo: a casa e o cliente → ao lado, um cofre de argila sobe do chão (FGTS, guardado há anos) → carteira e saldo →
 * a câmera anda até três pódios: 3 ANOS, SEM FINANCIAMENTO ATIVO, SEM IMÓVEL NA CIDADE → o cliente vira as costas
 * (desiste sem olhar o saldo) → o corretor de gravata verde chega e pergunta; o celular acende → o arco leva o saldo do
 * cofre até a casa, que acende. Ilustrativo; condições básicas da Caixa, o banco confere cada caso.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const CASA: V3 = [0, 0, 0];
const COFRE: V3 = [2.9, 0, 1.8];
const CLI: V3 = [-1.6, 0, 1.6];
const POD: V3[] = [[9.7, 0, -0.4], [11.4, 0, -0.4], [13.1, 0, -0.4]];
const BANCO: V3 = [11.4, 0, -2.6];
const CIDADE: V3[] = [[12.8, 0, -2.6], [13.8, 0, -2.4]];
const COR: V3 = [-0.7, 0, 2.7];
const FONE: V3 = [0.5, 0, 3.3];
const CTA_BASE: V3 = [30, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "explicacao", chip: "E SE…?", titulo: <>A entrada <G>guardada</G></> },
  { de: ini(tl, "fgts") + 0.1, atm: "explicacao", chip: "CARTEIRA ASSINADA", titulo: <>O saldo do <G>FGTS</G></> },
  { de: ini(tl, "regras") + 0.1, atm: "explicacao", chip: "CONDIÇÕES BÁSICAS", titulo: <>Três <G>condições</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "A VIRADA", titulo: <>Desiste <G>sem olhar</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "PRIMEIRA CONVERSA", titulo: <>Duas <G>perguntas</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O RESULTADO", titulo: <>A entrada <G>esperava</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.4 * Math.sin(t * 0.41), cam.pos[1] + k * 0.2 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.35 * Math.sin(t * 0.27 + 0.5)] };
};
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, pos: [1.0, 5.8, 13.8], alvo: [0.6, 1.7, 0.9], fov: 40 },
  { t: c.h_entrada, pos: [1.2, 5.8, 13.6], alvo: [0.8, 1.7, 0.9], fov: 40, e: ease.inOut },
  { t: c.h_guardada + 0.4, pos: [2.4, 5.9, 13.8], alvo: [1.4, 1.7, 1.0], fov: 40, e: ease.inOut },
  { t: c.f_saldo, pos: [2.8, 5.7, 13.2], alvo: [1.6, 1.6, 1.0], fov: 40, e: ease.inOut },
  { t: c.f_entrada + 0.3, pos: [2.2, 6.0, 13.8], alvo: [1.2, 1.7, 0.9], fov: 40, e: ease.inOut },
  { t: c.r_basicas + 0.2, pos: [11.4, 6.8, 14.0], alvo: [11.4, 2.0, -0.8], fov: 42, e: ease.inOut },
  { t: c.r_trabalha, pos: [11.6, 7.0, 14.4], alvo: [11.4, 2.0, -0.8], fov: 42, e: ease.inOut },
  { t: c.v_desiste + 0.2, pos: [1.0, 5.8, 13.6], alvo: [0.6, 1.7, 0.9], fov: 40, e: ease.inOut },
  { t: c.a_pergunte, pos: [-0.2, 5.6, 13.6], alvo: [-0.4, 1.7, 1.2], fov: 40, e: ease.inOut },
  { t: c.a_aplicativo + 0.3, pos: [0.4, 5.7, 13.8], alvo: [0.0, 1.7, 1.2], fov: 40, e: ease.inOut },
  { t: c.d_esperando, pos: [1.6, 6.4, 14.6], alvo: [1.0, 1.7, 0.9], fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, pos: [1.8, 6.6, 15.0], alvo: [1.0, 1.7, 0.9], fov: 40 },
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
  const cofre = s(c.h_guardada, 0.4);
  const saldo = prog(t, c.f_saldo - 0.2, 0.5);
  const arco1 = prog(t, c.f_entrada - 0.3, 0.8) * (1 - prog(t, c.r_basicas - 0.3, 0.4));
  const desiste = prog(t, c.v_desiste - 0.2, 0.5) * (1 - prog(t, c.a_primeira - 0.2, 0.5));
  const fone = prog(t, c.a_aplicativo - 0.3, 0.5);
  const fim = prog(t, c.d_faltando - 0.2, 1.2, ease.inOut);
  const casaAc = prog(t, c.d_perguntar - 0.3, 0.6);
  const pods = [c.r_tres, c.r_financiamento, c.r_imovel];
  return (
    <>
      <Poeira t={t} centro={[6, 2, 0]} n={24} />
      <Bloco pos={[8, 0, 0]} tam={[32, 0.02, 14]} surge={s(0.05, 0.2) * fimCena} mat="grafite" />
      {/* a casa, o cliente e o cofre guardado */}
      <Casa pos={CASA} escala={1.0} surge={s(0.15, 0.3) * fimCena} acende={0.15 * prog(t, c.h_entrada - 0.2, 0.4) + casaAc * 0.6} />
      <Boneco pos={CLI} rot={desiste > 0.5 ? 2.6 : 0.6} escala={0.6} surge={s(0.3, 0.3) * fimCena} acende={casaAc * 0.4} />
      <Bloco pos={COFRE} tam={[1.3, 1.1, 1.1]} surge={cofre * fimCena} acende={0.25 + 0.5 * saldo - 0.25 * desiste} />
      <Bloco pos={add(COFRE, [0, 1.1, 0])} tam={[1.4, 0.12, 1.2]} surge={cofre * fimCena} />
      <Bloco pos={add(COFRE, [0.45, 0.45, 0.58])} tam={[0.2, 0.2, 0.06]} surge={cofre * fimCena} mat="aceso" acende={saldo} />
      <Bloco pos={add(CLI, [0.5, 0.0, -0.9])} tam={[0.7, 0.04, 0.5]} surge={s(c.f_carteira, 0.3) * (1 - prog(t, c.r_basicas - 0.3, 0.4)) * fimCena} acende={0.3} />
      <Fluxo de={add(COFRE, [-0.4, 1.0, 0])} para={add(CASA, [0.6, 1.2, 0.4])} altura={1.4} p={arco1} n={12} mat="aceso" />
      {/* três condições */}
      {POD.map((p, i) => <Bloco key={`p${i}`} pos={p} tam={[1.4, 0.6 + i * 0.0, 1.4]} surge={s(pods[i], 0.35) * fimCena} acende={0.6 * prog(t, pods[i], 0.4)} />)}
      {[0, 1, 2].map((i) => <Bloco key={`a${i}`} pos={add(POD[0], [-0.4 + i * 0.4, 0.6, 0])} tam={[0.3, 0.3 + i * 0.25, 0.3]} surge={s(c.r_tres + i * 0.1, 0.3) * fimCena} />)}
      <Instituicao pos={BANCO} escala={0.5} surge={s(c.r_financiamento, 0.3) * fimCena} acende={0} />
      {CIDADE.map((p, i) => <Predio key={`c${i}`} pos={p} andares={3 + i} escala={0.45} surge={s(c.r_cidade + i * 0.08, 0.3) * fimCena} />)}
      {/* o corretor e o celular */}
      <Boneco pos={COR} rot={0.9} gravata escala={0.62} surge={s(c.a_primeira - 0.2, 0.3) * fimCena} pose={t > c.a_pergunte - 0.2 && t < c.d_faltando ? "aponta" : casaAc > 0.5 ? "bracos" : "pe"} acende={casaAc * 0.4} />
      <Bloco pos={FONE} tam={[0.36, 0.7, 0.08]} surge={s(c.a_aplicativo, 0.3) * fimCena} mat="aceso" acende={fone} />
      <Fluxo de={add(COFRE, [-0.4, 1.0, 0])} para={add(CASA, [0.6, 1.2, 0.4])} altura={1.6} p={fim} n={16} mat="aceso" />
      <ConeLuz pos={[0.8, 0, 0.8]} alt={6.5} raio={3.8} p={prog(t, 0.3, 0.6) * fimCena * 0.7} verde={casaAc} />
      <ConeLuz pos={[11.4, 0, -0.8]} alt={6.5} raio={3.6} p={prog(t, c.r_basicas - 0.5, 0.6) * (1 - prog(t, c.v_desiste - 0.6, 0.6)) * 0.7} verde={prog(t, c.r_trabalha, 0.5) * 0.5} />
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.r_basicas - 0.4 && t < c.v_desiste - 0.4) return { pos: [11.4, 9, 5] as V3, alvo: [11.4, 0, -0.4] as V3, intensidade: 0.6 };
  return { pos: [0.8, 8, 6] as V3, alvo: [0.8, 0, 0.6] as V3, intensidade: 0.6 * prog(t, 0.2, 0.6) };
};

export const placas = (t: number, c: Record<string, number>, tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  return [
    { id: "entrada", pos: add(CASA, [0, 2.1, 0]), texto: "ENTRADA?", tom: "neutra", p: ate(c.h_entrada - 0.1, c.f_carteira - 0.3) },
    { id: "guardada", pos: add(COFRE, [0, 1.8, 0]), texto: "GUARDADA HÁ ANOS", tom: "acento", p: ate(c.h_guardada - 0.1, c.f_fgts - 0.2) },
    { id: "carteira", pos: add(CLI, [0.4, 1.6, -0.9]), texto: "CARTEIRA ASSINADA", tom: "neutra", p: ate(c.f_carteira - 0.1, c.f_entrada - 0.2) },
    { id: "fgts", pos: add(COFRE, [0, 1.8, 0]), texto: "SALDO DO FGTS", tom: "acento", p: ate(c.f_fgts - 0.1, c.r_basicas - 0.3) },
    { id: "p1", pos: add(POD[0], [0, 2.4, 0]), texto: "3 ANOS DE FGTS", tom: "acento", p: ate(c.r_tres - 0.1, c.v_desiste - 0.4) },
    { id: "p2", pos: add(POD[1], [0, 1.4, 0.9]), texto: "SEM FINANCIAMENTO ATIVO", tom: "acento", p: ate(c.r_financiamento - 0.1, c.v_desiste - 0.4) },
    { id: "p3", pos: add(POD[2], [0, 2.4, 0]), texto: "SEM IMÓVEL NA CIDADE", tom: "acento", p: ate(c.r_imovel - 0.1, c.v_desiste - 0.4) },
    { id: "desiste", pos: add(CLI, [0, 1.8, 0]), texto: "DESISTE", tom: "alerta", p: ate(c.v_desiste - 0.1, c.a_primeira - 0.2) },
    { id: "saldo?", pos: add(COFRE, [0, 1.8, 0]), texto: "NINGUÉM OLHOU", tom: "alerta", p: ate(c.v_olhado - 0.1, c.a_primeira - 0.2) },
    { id: "q1", pos: add(COR, [0.9, 1.8, 0]), texto: "TEM SALDO DE FGTS?", tom: "acento", p: ate(c.a_saldo - 0.2, c.a_aplicativo - 0.3) },
    { id: "q2", pos: add(COR, [0.9, 1.8, 0]), texto: "HÁ QUANTO TEMPO DE CARTEIRA?", tom: "acento", p: ate(c.a_tempo - 0.2, c.a_aplicativo - 0.2) },
    { id: "app", pos: add(FONE, [0, 1.5, 0]), texto: "APLICATIVO DO FGTS", tom: "neutra", p: ate(c.a_aplicativo - 0.1, c.d_faltando - 0.3) },
    { id: "fim", pos: add(CASA, [0, 2.8, 0]), texto: "ENTRADA", tom: "acento", p: ate(c.d_perguntar - 0.2, c.cta_quer + 0.2) },
  ];
};
