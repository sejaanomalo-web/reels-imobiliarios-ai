import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import type { AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, ConeLuz, Fluxo, Haste, ModulosSistema, Poeira, Predio,
  camAt, ease, mix, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D1223-12 — "O imóvel que acabou de entrar" (grade 23/12/2026 · 12h · IDEIA QUE MUDA O JOGO · Maquete 3D).
 * Um só mundo: um prédio brota no chão escuro (3 QUARTOS · ACABOU DE ENTRAR); ao redor, quatro grupos de clientes →
 * o caminho de sempre: a haste do ANÚNCIO e a espera → a câmera chega na família que pediu exatamente isso no mês
 * passado → as plaquinhas do que cada um procura aparecem; o cruzamento acende só a família; uma linha verde liga o
 * prédio a ela antes do anúncio. Grupos e critérios ilustrativos.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const PREDIO: V3 = [0, 0, -1.2];
const GR: V3[] = [[-3.7, 0, 1.4], [-1.35, 0, 2.6], [1.35, 0, 2.6], [3.7, 0, 1.4]];
const FAM = 2;
const CTA_BASE: V3 = [30, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "IDEIA QUE MUDA O JOGO", titulo: <>Quem você avisa <G>primeiro?</G></> },
  { de: ini(tl, "anuncio") + 0.1, atm: "neutra", chip: "O DE SEMPRE", titulo: <>Anunciar e <G>esperar</G></> },
  { de: ini(tl, "familia") + 0.1, atm: "memoria", chip: "NO MÊS PASSADO", titulo: <>Ela pediu <G>isso</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "A VIRADA", titulo: <>O comprador <G>já está na lista</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "O MÉTODO", titulo: <>Anote e <G>cruze</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "ANTES DO ANÚNCIO", titulo: <>Avise <G>quem esperava</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d = 12.5, z = 0.4, y = 5.2): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, y, d], alvo: [x, 1.3, z] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 11, -1), fov: 40 },
  { t: c.h_entrar, ...est(0, 12, -0.6), fov: 40, e: ease.inOut },
  { t: c.h_quem + 0.2, ...est(0, 17.5), fov: 40, e: ease.inOut },
  { t: c.n_anuncio, ...est(0.6, 12, -0.6), fov: 40, e: ease.inOut },
  { t: c.f_familia, ...est(GR[FAM][0], 10, 2.2, 4.6), fov: 40, e: ease.inOut },
  { t: c.f_lembrava, ...est(GR[FAM][0], 10.5, 2.2, 4.8), fov: 40, e: ease.inOut },
  { t: c.v_comprador, ...est(0, 18), fov: 40, e: ease.inOut },
  { t: c.a_cruze, ...est(0.5, 16.5), fov: 40, e: ease.inOut },
  { t: c.d_anunciar, ...est(0.7, 13, 0), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(0.5, 15), fov: 40 },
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

/** A família anda até o prédio no desfecho. */
const posFam = (t: number, c: Record<string, number>): V3 => {
  const k = prog(t, c.d_avise - 0.3, 1.4, ease.inOut);
  return [mix(GR[FAM][0], 1.6, k), 0, mix(GR[FAM][2], 0.2, k)];
};

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const fimCena = 1 - prog(t, c.cta_quer + 0.4, 0.5);
  const cruza = prog(t, c.a_cruze - 0.1, 0.6);
  const famLuz = Math.max(prog(t, c.f_familia - 0.2, 0.5) * (1 - prog(t, c.v_comprador - 0.3, 0.5)) * 0.5, cruza);
  const anuncio = s(c.n_anuncio - 0.1, 0.3) * (1 - prog(t, c.d_avise - 0.2, 0.5)) * fimCena;
  const pf = posFam(t, c);
  const predioLuz = prog(t, c.d_esperando - 0.3, 0.6);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={22} />
      <Bloco pos={[0, 0, 0.6]} tam={[16, 0.02, 7]} surge={s(0.05, 0.2) * fimCena} mat="grafite" />
      <Predio pos={PREDIO} andares={5} escala={0.9} surge={s(c.h_apartamento - 0.1, 0.4) * fimCena} acende={Math.max(prog(t, c.h_tres - 0.2, 0.4) * (1 - prog(t, c.n_normalmente - 0.2, 0.5)) * 0.6, predioLuz)} />
      <Haste pos={[PREDIO[0] - 1.6, 0, PREDIO[2] + 1.0]} alt={2.6} surge={anuncio} />
      {GR.map((g, i) => {
        const fam = i === FAM;
        const base: V3 = fam ? pf : g;
        const apaga = !fam ? cruza : 0;
        const n = fam ? 3 : 2;
        return (
          <group key={i}>
            {Array.from({ length: n }).map((_, j) => {
              const crianca = fam && j === 2;
              const dx = fam ? [-0.42, 0.42, 0][j] : [-0.3, 0.3][j];
              const dz = crianca ? 0.45 : 0;
              return <Boneco key={j} pos={[base[0] + dx, 0, base[2] + dz]} rot={-base[0] * 0.08} escala={crianca ? 0.36 : 0.52} surge={s(c.h_quem - 0.2 + i * 0.12, 0.3) * fimCena} mat={apaga > 0.5 ? "grafite" : "argila"} acende={fam ? famLuz : 0} pose={fam && t > c.d_esperando - 0.2 ? "bracos" : "pe"} />;
            })}
          </group>
        );
      })}
      <ConeLuz pos={[pf[0], 0, pf[2]]} alt={6} raio={1.4} p={famLuz * fimCena} verde={cruza} />
      <Fluxo de={[PREDIO[0] + 0.6, 1.2, PREDIO[2] + 0.6]} para={[GR[FAM][0], 0.9, GR[FAM][2]]} altura={1.4} p={prog(t, c.a_ligue - 0.2, 0.8) * (1 - prog(t, c.d_avise, 0.6)) * fimCena} anda={t} />
      <ConeLuz pos={[0, 0, 0.6]} alt={7} raio={4.6} p={prog(t, 0.3, 0.6) * fimCena * 0.5} verde={0} />
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  return { pos: [0, 8, 6] as V3, alvo: [0, 0, 0.6] as V3, intensidade: 0.6 * prog(t, 0.2, 0.6) };
};

export const placas = (t: number, c: Record<string, number>, tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const pf = posFam(t, c);
  const crit = ate(c.a_bairro - 0.1, c.d_anunciar - 0.2);
  return [
    { id: "entrou", pos: [PREDIO[0], 3.3, PREDIO[2]], texto: "ACABOU DE ENTRAR", tom: "acento", p: ate(c.h_entrar - 0.1, c.n_anuncio - 0.2) },
    { id: "tres", pos: [PREDIO[0], 2.7, PREDIO[2]], texto: "3 QUARTOS", tom: "neutra", p: ate(c.h_tres - 0.1, c.n_anuncio - 0.2) },
    { id: "anuncio", pos: [PREDIO[0] - 1.6, 2.7, PREDIO[2] + 1.0], texto: "ANÚNCIO NO AR", tom: "neutra", p: ate(c.n_anuncio - 0.1, c.f_mes - 0.2) },
    { id: "espera", pos: [PREDIO[0], 2.1, PREDIO[2] + 0.4], texto: "ESPERANDO ALGUÉM…", tom: "alerta", p: ate(c.n_esperando - 0.1, c.f_mes - 0.2) },
    { id: "pediu", pos: [GR[FAM][0], 2.1, GR[FAM][2]], texto: "PEDIU ISSO NO MÊS PASSADO", tom: "neutra", p: ate(c.f_mes - 0.1, c.f_lembrava - 0.2) },
    { id: "lembra", pos: [GR[FAM][0], 2.1, GR[FAM][2]], texto: "VOCÊ NEM LEMBRAVA", tom: "alerta", p: ate(c.f_lembrava - 0.1, c.v_comprador - 0.3) },
    { id: "g0", pos: [GR[0][0], 1.9, GR[0][2]], texto: "2 QUARTOS · CENTRO", tom: "neutra", p: crit * (1 - 0.6 * prog(t, c.a_cruze, 0.4)) },
    { id: "g1", pos: [GR[1][0], 1.9, GR[1][2]], texto: "CASA · QUINTAL", tom: "neutra", p: prog(t, c.a_quartos - 0.1, 0.35) * (1 - prog(t, c.d_anunciar - 0.2, 0.3)) * (1 - 0.6 * prog(t, c.a_cruze, 0.4)) },
    { id: "g2", pos: [GR[FAM][0], 1.9, GR[FAM][2]], texto: "3 QUARTOS · BAIRRO · FAIXA", tom: prog(t, c.a_cruze - 0.1, 0.3) > 0.5 ? "acento" : "neutra", p: prog(t, c.a_faixa - 0.1, 0.35) * (1 - prog(t, c.d_anunciar - 0.2, 0.3)) },
    { id: "g3", pos: [GR[3][0], 1.9, GR[3][2]], texto: "SALA COMERCIAL", tom: "neutra", p: prog(t, c.a_faixa - 0.1, 0.35) * (1 - prog(t, c.d_anunciar - 0.2, 0.3)) * (1 - 0.6 * prog(t, c.a_cruze, 0.4)) },
    { id: "ligue", pos: [PREDIO[0] + 0.5, 2.0, PREDIO[2] + 0.6], texto: "LIGUE PRIMEIRO", tom: "acento", p: ate(c.a_ligue - 0.1, c.d_anunciar - 0.2) },
    { id: "antes", pos: [pf[0], 2.2, pf[2]], texto: "ANTES DO ANÚNCIO", tom: "acento", p: ate(c.d_anunciar - 0.1, c.cta_quer) },
  ];
};
