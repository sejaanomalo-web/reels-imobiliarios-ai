import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import type { AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, Fluxo, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D1218-18 — "A lei do construtor" (grade 18/12/2026 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: a tábua de argila com marcas e a casinha de tijolos de barro → a casa racha e desaba em blocos → a lei
 * antiga: proteger quem compra → a câmera anda até a cidade de hoje: o prédio novo com a placa 5 ANOS (solidez e
 * segurança) → a luz cai: direito que ninguém conhece → o corretor entrega o manual com a chave; arcos levam do manual
 * a cada parte da obra → quem tem o papel sabe o que cobrar → SISTEMA. Fontes: Hamurabi, lei 229; Código Civil, art. 618.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const TABUA: V3 = [-1.3, 0, -1.4];
const CASA0: V3 = [1.0, 0, -0.2];
const CONSTR: V3 = [2.4, 0, 1.6];
const COMP0: V3 = [-0.6, 0, 1.8];
const PREDIO_N: V3 = [12.0, 0, -1.4];
const VIZ_E: V3 = [9.6, 0, -2.6];
const VIZ_D: V3 = [14.4, 0, -2.6];
const COMP: V3 = [12.9, 0, 2.6];
const COR: V3 = [11.1, 0, 2.6];
const MANUAL: V3 = [12.0, 1.05, 2.6];
const CTA_BASE: V3 = [24, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

/** Tijolos que caem da casa: cada um com destino e giro próprios. */
const TIJOLOS: { de: V3; para: V3; r: number }[] = [
  { de: [-0.4, 1.0, 0.2], para: [-0.9, 0, 0.7], r: 0.6 }, { de: [0.3, 1.1, 0.1], para: [0.8, 0, 0.9], r: -0.5 },
  { de: [0.0, 1.5, 0.0], para: [0.1, 0, 0.5], r: 1.1 }, { de: [-0.3, 0.6, 0.4], para: [-0.6, 0, 1.2], r: -0.9 },
  { de: [0.4, 0.5, -0.2], para: [1.1, 0, 0.1], r: 0.3 }, { de: [-0.5, 0.4, -0.3], para: [-1.2, 0, -0.1], r: 0.8 },
  { de: [0.1, 0.8, -0.4], para: [0.5, 0, -0.7], r: -1.2 }, { de: [0.2, 1.3, 0.3], para: [0.3, 0, 1.4], r: 0.4 },
];

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "tensao", chip: "HÁ QUASE 4.000 ANOS", titulo: <>Se a casa cair, <G>o construtor paga</G></> },
  { de: ini(tl, "origem") + 0.1, atm: "dilema", chip: "BABILÔNIA", titulo: <>Proteger <G>quem compra</G></> },
  { de: ini(tl, "hoje") + 0.1, atm: "explicacao", chip: "HOJE, NO BRASIL", titulo: <>Cinco anos <G>pela solidez</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "tensao", chip: "A VIRADA", titulo: <>Direito que <G>ninguém conhece</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "NA VENDA DO NOVO", titulo: <>Entregue <G>o manual</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O RESULTADO", titulo: <>Sabe <G>o que cobrar</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.45 * Math.sin(t * 0.41), cam.pos[1] + k * 0.2 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.4 * Math.sin(t * 0.27 + 0.5)] };
};
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, pos: [0.4, 5.8, 13.6], alvo: [0.4, 1.2, -0.4], fov: 40 },
  { t: c.h_cair, pos: [0.8, 5.4, 12.6], alvo: [0.7, 1.1, -0.2], fov: 40, e: ease.inOut },
  { t: c.h_morre + 0.2, pos: [1.0, 5.6, 12.4], alvo: [0.9, 1.0, 0.0], fov: 40, e: ease.inOut },
  { t: c.o_antiga, pos: [0.2, 6.0, 13.4], alvo: [0.2, 1.1, 0.0], fov: 40, e: ease.inOut },
  { t: c.b_responder - 0.4, pos: [12.0, 6.6, 15.4], alvo: [12.0, 1.6, -0.4], fov: 40, e: ease.inOut },
  { t: c.b_solidez + 0.4, pos: [12.4, 6.2, 14.2], alvo: [12.0, 1.6, -0.2], fov: 40, e: ease.inOut },
  { t: c.v_conhece + 0.6, pos: [11.4, 7.4, 15.2], alvo: [12.0, 1.4, 0.2], fov: 40, e: ease.inOut },
  { t: c.a_manual, pos: [12.0, 6.0, 14.0], alvo: [12.0, 1.3, 1.0], fov: 40, e: ease.inOut },
  { t: c.d_papel, pos: [12.6, 6.2, 14.4], alvo: [12.0, 1.3, 0.8], fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, pos: [12.6, 6.4, 14.8], alvo: [12.0, 1.2, 0.8], fov: 40 },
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
  const antigo = 1 - prog(t, c.b_responder + 0.2, 0.5);
  const racha = prog(t, c.h_cair - 0.5, 0.3);
  const cai = prog(t, c.h_cair, 0.7, ease.in);
  const lei = prog(t, c.h_lei - 0.2, 1.2);
  const proteger = prog(t, c.o_proteger - 0.2, 0.5);
  const cinco = s(c.b_cinco, 0.25);
  const apaga = prog(t, c.v_direito - 0.2, 0.5) * (1 - prog(t, c.a_manual - 0.2, 0.5));
  const manual = s(c.a_manual, 0.3);
  const prazos = prog(t, c.a_prazos - 0.2, 0.9);
  const fim = prog(t, c.d_papel - 0.2, 0.5);
  return (
    <>
      <Poeira t={t} centro={[6, 2, 0]} n={24} />
      <Bloco pos={[6, 0, 0]} tam={[24, 0.02, 10]} surge={s(0.05, 0.2) * fimCena} mat="grafite" />
      {/* a lei antiga: tábua de argila com marcas e a casinha de barro que desaba */}
      <Bloco pos={TABUA} tam={[1.5, 1.9, 0.3]} surge={s(c.h_quatro, 0.3) * antigo} mat="argila" acende={proteger * 0.25} />
      {[0, 1, 2, 3, 4].map((i) => <Bloco key={`m${i}`} pos={add(TABUA, [-0.05 - (i % 2) * 0.12, 1.55 - i * 0.29, 0.17])} tam={[1.05 - (i % 2) * 0.3, 0.08, 0.04]} surge={prog(t, c.h_lei - 0.2 + i * 0.22, 0.3) * antigo} mat="grafite" acende={lei * proteger * 0.5} />)}
      <Casa pos={CASA0} escala={1.15} surge={s(c.h_quatro + 0.2, 0.3) * (1 - cai) * antigo} mat={racha > 0.5 ? "alerta" : "argila"} />
      <Bloco pos={add(CASA0, [0.1, 0.25, 0.6])} tam={[0.06, 0.8 * racha, 0.04]} rot={0.3} surge={racha * (1 - cai) * antigo} mat="alerta" />
      {TIJOLOS.map((b, i) => {
        const q = prog(t, c.h_cair + i * 0.05, 0.6, ease.in);
        const p: V3 = [b.de[0] + (b.para[0] - b.de[0]) * q, b.de[1] * (1 - q * q), b.de[2] + (b.para[2] - b.de[2]) * q];
        return <Bloco key={`t${i}`} pos={add(CASA0, p)} tam={[0.34, 0.2, 0.22]} rot={b.r * q} surge={prog(t, c.h_cair - 0.05, 0.1) * antigo} mat="argila" />;
      })}
      <Boneco pos={CONSTR} rot={-0.5} surge={s(c.h_lei, 0.3) * antigo} mat={t > c.h_morre - 0.3 ? "alerta" : "argila"} pose="pe" />
      <Boneco pos={COMP0} rot={0.4} surge={s(c.o_proteger, 0.3) * antigo} pose="bracos" acende={proteger * 0.5} />
      <ConeLuz pos={COMP0} alt={6} raio={1.6} p={proteger * antigo * 0.8} verde={proteger} />
      <ConeLuz pos={CASA0} alt={6} raio={2.6} p={prog(t, 0.1, 0.5) * antigo * 0.7} />
      {/* hoje: a cidade e o prédio novo com 5 anos */}
      <Predio pos={VIZ_E} andares={2} surge={s(c.b_brasil, 0.35) * fimCena} />
      <Predio pos={VIZ_D} andares={2} surge={s(c.b_brasil + 0.1, 0.35) * fimCena} />
      <Predio pos={PREDIO_N} andares={3} escala={1.15} surge={s(c.b_brasil + 0.2, 0.35) * fimCena} acende={cinco * 0.45 * (1 - apaga) + fim * 0.3} />
      <Bloco pos={add(PREDIO_N, [0, 0, 1.0])} tam={[2.4, 0.04, 0.5]} surge={prog(t, c.b_solidez - 0.2, 0.4) * fimCena} mat="aceso" acende={0.5 * (1 - apaga)} />
      {/* o manual e a chave, do corretor para o comprador */}
      <Boneco pos={COR} rot={0.5} gravata surge={s(c.a_novo, 0.3) * fimCena} pose={t > c.a_manual - 0.2 && t < c.d_papel ? "aponta" : fim > 0.5 ? "bracos" : "pe"} acende={fim * 0.3} />
      <Boneco pos={COMP} rot={-0.5} surge={s(c.b_responder, 0.3) * fimCena} mat={apaga > 0.5 ? "grafite" : "argila"} pose={fim > 0.5 ? "bracos" : "pe"} acende={fim * 0.5} />
      <Bloco pos={add(MANUAL, [0.9 * fim, 0, 0])} tam={[0.5, 0.12, 0.38]} surge={manual * fimCena} mat="aceso" acende={0.5} />
      <Bloco pos={add(MANUAL, [0.9 * fim + 0.05, 0.14, 0])} tam={[0.18, 0.06, 0.08]} surge={prog(t, c.a_novo + 0.2, 0.4) * fimCena} mat="argila" />
      {[[-0.6, 1.95, -0.4], [0.5, 1.2, -0.4], [0.0, 0.45, -0.4]].map((d, i) => (
        <Fluxo key={`f${i}`} de={add(MANUAL, [0.9 * fim, 0.1, 0])} para={add(PREDIO_N, d as V3)} altura={1.2} p={prazos * fimCena * (1 - prog(t, c.d_cobrar, 0.4))} n={10} mat="aceso" anda={t} />
      ))}
      <ConeLuz pos={add(COMP, [-0.9, 0, 0])} alt={6} raio={2.4} p={prog(t, c.b_responder - 0.4, 0.6) * fimCena * 0.75 * (1 - apaga * 0.7)} verde={fim} />
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.b_brasil - 0.4) return { pos: [12, 8, 5] as V3, alvo: add(PREDIO_N, [0, 0, 2]), intensidade: 0.6 * (1 - 0.5 * prog(t, c.v_direito - 0.2, 0.5) * (1 - prog(t, c.a_manual - 0.2, 0.5))) };
  return { pos: [0, 8, 5] as V3, alvo: CASA0, intensidade: 0.6 * prog(t, 0.2, 0.6) };
};

export const placas = (t: number, c: Record<string, number>, tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  return [
    { id: "lei", pos: add(TABUA, [0, 2.4, 0]), texto: "UMA LEI", tom: "neutra", p: ate(c.h_lei - 0.1, c.h_cair - 0.3) },
    { id: "cair", pos: add(CASA0, [0, 2.3, 0]), texto: "SE A CASA CAIR…", tom: "alerta", p: ate(c.h_cair - 0.1, c.h_morre - 0.3) },
    { id: "morre", pos: add(CONSTR, [0, 2.2, 0]), texto: "O CONSTRUTOR PAGA", tom: "alerta", p: ate(c.h_morre - 0.2, c.o_hamurabi - 0.1) },
    { id: "hamurabi", pos: add(TABUA, [0, 2.4, 0]), texto: "CÓDIGO DE HAMURABI", tom: "neutra", p: ate(c.o_hamurabi - 0.1, c.o_proteger - 0.2) },
    { id: "proteger", pos: add(COMP0, [0, 2.2, 0]), texto: "PROTEGER QUEM COMPRA", tom: "acento", p: ate(c.o_proteger - 0.1, c.b_brasil - 0.2) },
    { id: "cinco", pos: add(PREDIO_N, [0, 2.9, 0]), texto: "5 ANOS", tom: "acento", p: ate(c.b_cinco - 0.1, c.b_solidez - 0.2) },
    { id: "solidez", pos: add(PREDIO_N, [0, 2.9, 0]), texto: "5 ANOS · SOLIDEZ E SEGURANÇA", tom: "acento", p: ate(c.b_solidez - 0.1, c.v_direito - 0.3) },
    { id: "ninguem", pos: add(COMP, [0, 2.5, 0]), texto: "NINGUÉM CONHECE", tom: "alerta", p: ate(c.v_direito - 0.1, c.a_novo - 0.3) },
    { id: "manual", pos: add(MANUAL, [0, 1.6, 0]), texto: "MANUAL DO PROPRIETÁRIO", tom: "acento", p: ate(c.a_manual - 0.1, c.a_prazos - 0.1) },
    { id: "prazos", pos: add(PREDIO_N, [0, 2.5, 0.6]), texto: "PRAZOS DE CADA PARTE", tom: "acento", p: ate(c.a_prazos - 0.1, c.d_papel - 0.3) },
    { id: "cobrar", pos: add(COMP, [0, 2.5, 0]), texto: "SABE O QUE COBRAR", tom: "acento", p: ate(c.d_papel - 0.1, c.cta_quer + 0.2) },
  ];
};
