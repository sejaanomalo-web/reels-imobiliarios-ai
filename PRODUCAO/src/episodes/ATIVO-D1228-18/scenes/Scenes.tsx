import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, Fluxo, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D1228-18 — "O túnel de Copacabana" (grade 28/12/2026 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: Botafogo (casas e prédios) à esquerda, o morro no meio, a faixa de praia vazia à direita → 1892: o túnel se
 * abre no morro e o bonde passa num arco de pontos → casas brotam ao longo da praia → virada: o caminho longo por fora do
 * morro (em vermelho) × o curto pelo túnel (verde) → um cliente diante de uma casa na praia, com as perguntas da rotina e o
 * trajeto desenhado no horário → a casa da praia acende: só parecia longe.
 * Fontes: Diário do Rio, "História do Túnel Velho"; Prefeitura do Rio. Maquete ilustrativa, fora de escala.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const BOTA: V3[] = [[-3.0, 0, -1.4], [-2.0, 0, -1.6], [-3.0, 0, 0.0], [-2.0, 0, 0.2], [-3.0, 0, 1.4], [-2.0, 0, 1.6]];
const PRAIA: V3[] = [[1.9, 0, -1.6], [2.9, 0, -1.4], [1.9, 0, -0.2], [2.9, 0, 0.0], [1.9, 0, 1.2], [2.9, 0, 1.4]];
const LAR: V3 = [2.9, 0, 0.0];
const CTA_BASE: V3 = [30, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "memoria", chip: "HISTÓRIA", titulo: <>O bairro <G>quase vazio</G></> },
  { de: ini(tl, "tunel") + 0.1, atm: "memoria", chip: "RIO · 1892", titulo: <>Um túnel <G>e o bonde</G></> },
  { de: ini(tl, "efeito") + 0.1, atm: "explicacao", chip: "O EFEITO", titulo: <>O caminho <G>ficou curto</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A LIÇÃO", titulo: <>Pesa o caminho, <R>não o mapa</R></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "O MÉTODO", titulo: <>O trajeto <G>no horário</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O RESULTADO", titulo: <>Só parecia <G>longe</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d = 12.5, z = 0.4, y = 5.2, ay = 1.3): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, y, d], alvo: [x, ay, z] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(2.2, 10.5, 0, 5.2, 0.6), fov: 40 },
  { t: c.h_tunel - 0.3, ...est(0, 12.5, -0.2, 6.6, 0.6), fov: 40, e: ease.inOut },
  { t: c.t_bonde - 0.3, ...est(0, 11.0, 0.4, 5.4, 0.6), fov: 40, e: ease.inOut },
  { t: c.p_moradores - 0.3, ...est(2.2, 10.5, 0.2, 5.2, 0.6), fov: 40, e: ease.inOut },
  { t: c.v_distancia - 0.3, ...est(0, 13.5, -0.2, 8.0, 0.4), fov: 40, e: ease.inOut },
  { t: c.a_longe - 0.3, ...est(2.4, 9.5, 0.6, 4.6, 0.7), fov: 40, e: ease.inOut },
  { t: c.a_trajeto - 0.3, ...est(0.2, 12.5, 0, 7.0, 0.5), fov: 40, e: ease.inOut },
  { t: c.d_bairro - 0.2, ...est(2.6, 9.5, 0.4, 4.6, 0.8), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(2.4, 10.5, 0.4, 5.2, 0.8), fov: 40 },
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
  const tunel = prog(t, c.t_tunel - 0.2, 0.6);
  const bonde = prog(t, c.t_bonde - 0.2, 1.2, ease.inOut);
  const longo = prog(t, c.v_mapa - 0.2, 0.9, ease.inOut) * (1 - prog(t, c.a_longe - 0.3, 0.4));
  const curto = prog(t, c.v_caminho - 0.2, 0.7, ease.inOut);
  const traj = prog(t, c.a_trajeto - 0.2, 1.0, ease.inOut);
  const lar = prog(t, c.d_parecia - 0.2, 0.6);
  const cliente = s(c.a_longe, 0.3) * fimCena;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={22} />
      <Bloco pos={[0, 0, 0]} tam={[11, 0.02, 6]} surge={s(0.05, 0.2) * fimCena} mat="grafite" />
      {/* o mar e a faixa de praia */}
      <Bloco pos={[3.8, 0, 0]} tam={[0.8, 0.03, 6]} surge={s(c.h_praia, 0.3) * fimCena} mat="argila" />
      {/* o morro */}
      <Bloco pos={[0, 0, 0]} tam={[1.2, 0.9, 4.0]} surge={s(c.h_copacabana, 0.3) * fimCena} mat="argila" />
      <Bloco pos={[0, 0.9, 0.2]} tam={[0.8, 0.4, 2.6]} surge={s(c.h_copacabana + 0.1, 0.3) * fimCena} mat="argila" />
      {/* a boca do túnel */}
      <Bloco pos={[0, 0, 0.4]} tam={[1.3, 0.4, 0.5]} surge={tunel * fimCena} mat={tunel > 0.5 ? "grafite" : "argila"} />
      {/* Botafogo */}
      {BOTA.map((p, i) => (i % 2 ? <Predio key={i} pos={p} andares={3} escala={0.4} surge={s(c.t_botafogo + 0.05 * i, 0.3) * fimCena} /> : <Casa key={i} pos={p} escala={0.4} surge={s(c.t_botafogo + 0.05 * i, 0.3) * fimCena} />))}
      {/* Copacabana cresce */}
      {PRAIA.map((p, i) => {
        const eLar = p[0] === LAR[0] && p[2] === LAR[2];
        return <Casa key={i} pos={p} escala={0.4} surge={s((eLar ? c.p_moradores : c.p_crescer) + 0.06 * i, 0.3) * fimCena} acende={eLar ? lar : 0} mat={eLar && lar > 0.5 ? "aceso" : "argila"} />;
      })}
      {/* o bonde pelo túnel */}
      <Fluxo de={[-1.8, 0.3, 0.4]} para={[1.6, 0.3, 0.4]} altura={0.2} p={bonde * fimCena * (1 - prog(t, c.v_distancia - 0.3, 0.4))} n={16} mat="aceso" anda={t} />
      {/* o caminho longo por fora × o curto */}
      <Fluxo de={[-1.8, 0.2, 1.8]} para={[1.8, 0.2, 1.8]} altura={2.6} p={longo * fimCena} n={26} mat="alerta" />
      <Fluxo de={[-1.8, 0.2, 0.4]} para={[1.8, 0.2, 0.4]} altura={0.4} p={curto * fimCena * (1 - prog(t, c.a_longe - 0.3, 0.4))} n={14} mat="aceso" />
      {/* o cliente e o trajeto no horário */}
      <Boneco pos={[2.3, 0, 1.0]} rot={-2.2} escala={0.42} surge={cliente} acende={lar * 0.7} />
      <Boneco pos={[1.5, 0, 1.6]} rot={0.9} escala={0.45} gravata surge={s(c.a_onde, 0.3) * fimCena} acende={prog(t, c.a_horario - 0.2, 0.5)} pose={t > c.a_onde ? "aponta" : "pe"} />
      <Fluxo de={[LAR[0], 0.2, LAR[2] + 0.4]} para={[-2.0, 0.2, -1.6]} altura={0.6} p={traj * fimCena} n={22} mat="aceso" anda={t} />
      <ConeLuz pos={LAR} alt={5} raio={1.2} p={lar * 0.8 * fimCena} verde={lar} />
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  return { pos: [0, 9, 5] as V3, alvo: [0, 0, 0] as V3, intensidade: 0.6 * prog(t, 0.2, 0.6) };
};

export const placas = (t: number, c: Record<string, number>, tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  return [
    { id: "copa", pos: [2.4, 1.2, 0], texto: "COPACABANA · QUASE VAZIA", tom: "neutra", p: ate(c.h_copacabana - 0.1, c.h_tunel - 0.2) },
    { id: "ano", pos: [0, 1.7, 1.4], texto: "1892 · TÚNEL VELHO", tom: "neutra", p: ate(c.t_oitocentos - 0.1, c.t_botafogo - 0.2) },
    { id: "liga", pos: [0, 1.7, 1.4], texto: "BOTAFOGO → COPACABANA", tom: "neutra", p: ate(c.t_botafogo - 0.1, c.t_bonde - 0.2) },
    { id: "bonde", pos: [0, 1.7, 1.4], texto: "O BONDE PASSA A IR ATÉ LÁ", tom: "acento", p: ate(c.t_bonde - 0.1, c.p_praia - 0.2) },
    { id: "faltava", pos: [2.4, 1.4, 0], texto: "FALTAVA UM CAMINHO CURTO", tom: "neutra", p: ate(c.p_faltava - 0.1, c.p_moradores - 0.2) },
    { id: "cresce", pos: [2.4, 1.4, 0], texto: "O BAIRRO COMEÇA A CRESCER", tom: "acento", p: ate(c.p_moradores - 0.1, c.v_distancia - 0.2) },
    { id: "mapa", pos: [0, 2.4, 1.8], texto: "NO MAPA", tom: "alerta", p: ate(c.v_mapa - 0.1, c.a_longe - 0.2) },
    { id: "caminho", pos: [0, 1.0, 0.8], texto: "NO CAMINHO", tom: "acento", p: ate(c.v_caminho - 0.1, c.a_longe - 0.2) },
    { id: "onde", pos: [2.0, 1.6, 1.2], texto: "PARA ONDE VAI TODO DIA?", tom: "acento", p: ate(c.a_onde - 0.1, c.a_horario - 0.2) },
    { id: "hora", pos: [2.0, 1.6, 1.2], texto: "EM QUE HORÁRIO?", tom: "acento", p: ate(c.a_horario - 0.1, c.a_trajeto - 0.2) },
    { id: "traj", pos: [-0.6, 1.6, -0.6], texto: "O TRAJETO NAQUELE HORÁRIO", tom: "acento", p: ate(c.a_trajeto - 0.1, c.d_bairro - 0.2) },
    { id: "perto", pos: [LAR[0], 1.6, LAR[2]], texto: "SÓ PARECIA LONGE", tom: "acento", p: ate(c.d_parecia - 0.1, c.cta_quer) },
  ];
};
