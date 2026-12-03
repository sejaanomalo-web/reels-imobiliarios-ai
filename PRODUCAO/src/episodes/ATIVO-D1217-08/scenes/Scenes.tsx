import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import type { AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, ConeLuz, Fluxo, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D1217-08 — "A dívida que vem junto" (grade 17/12/2026 · 08h · E SE…? · Maquete 3D).
 * Um só mundo: o prédio de argila e o comprador que recebe a chave — e, pendurado nela, um bloco de dívida → a câmera
 * recua: ao lado do prédio, a pilha de débitos do vendedor (multa e juros sobem a pilha); o vendedor vai embora e a pilha
 * fica colada no prédio → quem confere antes → a câmera anda até a mesa: a escritura espera, a declaração de quitação
 * acende na mão do síndico → o comprador recebe a chave, só a chave → SISTEMA. Código Civil, art. 1.345.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const PREDIO: V3 = [-0.6, 0, -0.8];
const COMP: V3 = [1.9, 0, 1.4];
const VEND: V3 = [-3.0, 0, 1.5];
const PILHA: V3 = [-2.4, 0, 0.2];
const MESA: V3 = [9.0, 0, 0.2];
const COR: V3 = [7.4, 0, 1.6];
const CLI: V3 = [10.6, 0, 1.6];
const SIND: V3 = [9.0, 0, -1.3];
const CTA_BASE: V3 = [21, 0, -9];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "E SE…?", titulo: <>A chave <G>e a dívida</G></> },
  { de: ini(tl, "lei") + 0.1, atm: "tensao", chip: "A LEI", titulo: <>O comprador <G>responde</G></> },
  { de: ini(tl, "imovel") + 0.1, atm: "explicacao", chip: "O PORQUÊ", titulo: <>A dívida <G>fica com o imóvel</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "A VIRADA", titulo: <>Confira <G>antes</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "ANTES DA ESCRITURA", titulo: <>Declaração <G>de quitação</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A ENTREGA", titulo: <>Só <G>a chave</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.5 * Math.sin(t * 0.41), cam.pos[1] + k * 0.2 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.45 * Math.sin(t * 0.27 + 0.5)] };
};
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, pos: [1.6, 5.6, 13.4], alvo: [0.6, 1.7, 0.2], fov: 40 },
  { t: c.h_divida, pos: [1.9, 5.0, 11.8], alvo: [1.2, 1.4, 0.6], fov: 40, e: ease.inOut },
  { t: c.l_responde, pos: [-0.5, 7.8, 19.6], alvo: [-0.5, 1.6, 0.2], fov: 40, e: ease.inOut },
  { t: c.i_imovel, pos: [-0.8, 7.2, 17.6], alvo: [-0.9, 1.6, -0.2], fov: 40, e: ease.inOut },
  { t: c.v_descobre, pos: [0.0, 7.8, 19.0], alvo: [-0.3, 1.6, 0.2], fov: 40, e: ease.inOut },
  { t: c.a_escritura + 0.2, pos: [9.2, 6.8, 15.0], alvo: [9.0, 1.1, 0.2], fov: 40, e: ease.inOut },
  { t: c.d_so, pos: [9.4, 7.0, 15.6], alvo: [9.0, 1.1, 0.4], fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, pos: [9.4, 7.2, 16.0], alvo: [9.0, 1.0, 0.6], fov: 40 },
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
  const rua = 1 - prog(t, c.a_escritura - 1.0, 0.5);
  const chave = s(c.h_chave, 0.2);
  const divida = s(c.h_divida, 0.2) * (1 - prog(t, c.l_lei - 0.2, 0.4));
  const vendSai = prog(t, c.i_pessoa - 0.2, 1.0, ease.inOut);
  const nPilha = (t > c.l_vendedor - 0.2 ? 4 : t > c.l_responde - 0.2 ? 3 : 0) + (t > c.l_multa - 0.1 ? 2 : 0);
  const colada = prog(t, c.i_imovel - 0.3, 0.6, ease.inOut);
  const confere = prog(t, c.v_confere - 0.2, 0.4);
  const quit = prog(t, c.a_quitacao - 0.1, 0.35);
  const fim = prog(t, c.d_chave - 0.2, 0.5);
  return (
    <>
      <Poeira t={t} centro={[4, 2, 0]} n={24} />
      <Bloco pos={[5, 0, 0]} tam={[20, 0.02, 8]} surge={s(0.05, 0.2) * fimCena} mat="grafite" />
      {/* a rua: o prédio, o comprador com a chave, o vendedor e a pilha de débitos */}
      <Predio pos={PREDIO} andares={6} escala={1.1} surge={s(0.1, 0.3) * rua * fimCena} acende={confere * 0.25} />
      <Boneco pos={COMP} rot={-0.5} surge={s(0.2, 0.3) * rua * fimCena} pose={t < c.l_lei ? "bracos" : "pe"} />
      <Bloco pos={add(COMP, [0.45, 1.15, 0.2])} tam={[0.34, 0.16, 0.12]} surge={chave * rua * fimCena} mat="aceso" acende={0.6} />
      <Bloco pos={add(COMP, [0.45, 0.62, 0.2])} tam={[0.42, 0.42, 0.42]} surge={divida * rua * fimCena} mat="alerta" />
      <Boneco pos={add(VEND, [-4.0 * vendSai, 0, 0])} rot={0.4} surge={s(c.l_lei, 0.3) * (1 - prog(t, c.i_imovel, 0.5)) * rua * fimCena} />
      {Array.from({ length: 6 }).map((_, i) => {
        const base = add(PILHA, [colada * 0.9, 0, 0]);
        return <Bloco key={i} pos={[base[0], 0.02 + i * 0.36, base[2]]} tam={[0.6, 0.32, 0.6]} surge={(i < nPilha ? s(c.l_responde + i * 0.15, 0.3) : 0) * rua * fimCena} mat="alerta" />;
      })}
      <Fluxo de={add(PILHA, [0, 2.2, 0])} para={add(COMP, [0.4, 1.4, 0.2])} altura={1.0} p={prog(t, c.l_responde - 0.2, 0.7) * (1 - prog(t, c.i_pessoa - 0.2, 0.4))} n={14} mat="argila" anda={t} />
      <ConeLuz pos={add(COMP, [-0.4, 0, -0.2])} alt={6} raio={2.8} p={prog(t, 0.1, 0.5) * rua * fimCena * 0.8} verde={confere * 0.4} />
      {/* a mesa: escritura, declaração de quitação e síndico */}
      <Bloco pos={MESA} tam={[2.6, 0.6, 1.4]} surge={s(c.a_escritura - 0.8, 0.3) * fimCena} />
      <Bloco pos={add(MESA, [0.6, 0.62, -0.1])} tam={[0.6, 0.06, 0.8]} surge={s(c.a_escritura - 0.4, 0.3) * fimCena} mat="argila" />
      <Bloco pos={add(MESA, [-0.6, 0.62, -0.1])} tam={[0.6, 0.06, 0.8]} surge={s(c.a_quitacao, 0.3) * fimCena} mat="aceso" acende={quit * 0.7} />
      <Boneco pos={SIND} rot={0} surge={s(c.a_sindico, 0.3) * fimCena} acende={prog(t, c.a_sindico - 0.1, 0.3) * 0.3} />
      <Boneco pos={COR} rot={0.6} gravata surge={s(c.a_escritura - 0.6, 0.3) * fimCena} pose={t > c.a_quitacao - 0.2 && t < c.d_chave ? "aponta" : fim > 0.5 ? "bracos" : "pe"} acende={fim * 0.4} />
      <Boneco pos={CLI} rot={-0.6} surge={s(c.a_escritura - 0.5, 0.3) * fimCena} pose={fim > 0.5 ? "bracos" : "pe"} acende={fim * 0.4} />
      <Bloco pos={add(CLI, [-0.45, 1.15, 0.2])} tam={[0.34, 0.16, 0.12]} surge={s(c.d_chave, 0.25) * fimCena} mat="aceso" acende={0.7} />
      <ConeLuz pos={add(MESA, [0, 0, 0.6])} alt={6} raio={2.8} p={prog(t, c.a_escritura - 0.7, 0.6) * fimCena * 0.75} verde={fim} />
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.a_escritura - 0.7) return { pos: [9, 8, 4] as V3, alvo: MESA, intensidade: 0.6 };
  return { pos: [0, 8, 5] as V3, alvo: [0, 0.6, 0.2] as V3, intensidade: 0.6 * prog(t, 0.2, 0.6) };
};

export const placas = (t: number, c: Record<string, number>, tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  return [
    { id: "chave", pos: add(COMP, [0.5, 2.6, 0.2]), texto: "A CHAVE", tom: "acento", p: ate(c.h_chave - 0.1, c.h_divida - 0.2) },
    { id: "divida", pos: add(COMP, [0.5, 2.6, 0.2]), texto: "E A DÍVIDA?", tom: "alerta", p: ate(c.h_divida - 0.1, c.l_lei - 0.3) },
    { id: "vendedor", pos: add(VEND, [0, 2.4, 0]), texto: "DÉBITOS DO VENDEDOR", tom: "alerta", p: ate(c.l_vendedor - 0.2, c.i_pessoa - 0.3) },
    { id: "responde", pos: add(COMP, [0.3, 2.6, 0]), texto: "O COMPRADOR RESPONDE", tom: "neutra", p: ate(c.l_responde - 0.1, c.l_multa - 0.3) },
    { id: "multa", pos: add(COMP, [0.3, 2.6, 0]), texto: "+ MULTA E JUROS", tom: "alerta", p: ate(c.l_multa - 0.1, c.i_pessoa - 0.3) },
    { id: "pessoa", pos: add(VEND, [-1.2, 2.4, 0]), texto: "NÃO FICA COM A PESSOA", tom: "neutra", p: ate(c.i_pessoa - 0.1, c.i_imovel - 0.2) },
    { id: "imovel", pos: add(PREDIO, [1.6, 3.0, 1.2]), texto: "FICA COM O IMÓVEL", tom: "alerta", p: ate(c.i_imovel - 0.1, c.v_confere - 0.2) },
    { id: "confere", pos: add(PREDIO, [1.6, 3.0, 1.2]), texto: "CONFERIR ANTES", tom: "acento", p: ate(c.v_confere - 0.1, c.a_escritura - 1.0) },
    { id: "escritura", pos: add(MESA, [1.1, 1.6, 0]), texto: "ANTES DA ESCRITURA", tom: "neutra", p: ate(c.a_escritura - 0.1, c.d_chave - 0.3) },
    { id: "quitacao", pos: add(MESA, [-1.1, 2.4, 0]), texto: "DECLARAÇÃO DE QUITAÇÃO", tom: "acento", p: ate(c.a_quitacao - 0.1, c.d_chave - 0.3) },
    { id: "sindico", pos: add(SIND, [0, 2.6, 0]), texto: "SÍNDICO OU ADMINISTRADORA", tom: "neutra", p: ate(c.a_sindico - 0.1, c.d_chave - 0.3) },
    { id: "so", pos: add(CLI, [-0.4, 2.6, 0]), texto: "SÓ A CHAVE", tom: "acento", p: ate(c.d_chave - 0.1, c.cta_quer + 0.2) },
  ];
};
