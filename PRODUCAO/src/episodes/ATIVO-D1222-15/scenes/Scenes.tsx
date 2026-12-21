import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import type { AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, Haste, ModulosSistema, Poeira,
  camAt, ease, mix, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D1222-15 — "A nota na calçada" (grade 22/12/2026 · 15h · IDEIA QUE MUDA O JOGO · Maquete 3D).
 * Um só mundo: uma rua de miniaturas com quatro casas; o carro do corretor passa por elas → à noite as casas visitadas
 * ficam cinza e se embaralham → o ritual: a cada saída, uma haste brota na calçada com a nota e o motivo (7 SALA ESCURA,
 * 9 QUINTAL) → no fim do dia a câmera recua e a casa de nota mais alta acende. Casas e notas ilustrativas.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const XS = [-3.3, -1.1, 1.1, 3.3];
const MIST = [1.1, 3.3, -3.3, -1.1]; // posição embaralhada
const ZC = 0; // casas
const ZH = 1.25; // hastes na calçada
const ZP = 1.9; // pessoas / carro
const CTA_BASE: V3 = [30, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "IDEIA QUE MUDA O JOGO", titulo: <>Qual era <G>qual?</G></> },
  { de: ini(tl, "memoria") + 0.1, atm: "tensao", chip: "À NOITE", titulo: <>Lembranças <G>borradas</G></> },
  { de: ini(tl, "ritual") + 0.1, atm: "explicacao", chip: "O RITUAL", titulo: <>Nota <G>na calçada</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "A VIRADA", titulo: <>Nota <G>com motivo</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "ALI MESMO", titulo: <>Anote <G>os dois</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "FIM DO DIA", titulo: <>A melhor <G>já está escrita</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d = 12.5): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, 5.2, d], alvo: [x, 1.3, 0.6] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(-2.6, 13), fov: 40 },
  { t: c.h_cozinha, ...est(1.6, 13), fov: 40, e: ease.inOut },
  { t: c.m_misturam, ...est(0, 20), fov: 40, e: ease.inOut },
  { t: c.m_borradas, ...est(0, 19), fov: 40, e: ease.inOut },
  { t: c.r_calcada, ...est(XS[0], 11.5), fov: 40, e: ease.inOut },
  { t: c.v_motivo, ...est(XS[0], 11), fov: 40, e: ease.inOut },
  { t: c.a_nove - 0.2, ...est(XS[1], 11.5), fov: 40, e: ease.inOut },
  { t: c.a_mesmo, ...est(XS[1] + 0.3, 11.5), fov: 40, e: ease.inOut },
  { t: c.d_melhor + 0.4, ...est(0, 20), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(0, 20.5), fov: 40 },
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

/** Onde estão as pessoas (andam de casa em casa pela calçada). */
const xPessoas = (t: number, c: Record<string, number>) => {
  let x = mix(-4.6, XS[3], prog(t, 0.3, c.h_cozinha - 0.3, ease.inOut));
  x = mix(x, XS[0], prog(t, c.r_ritual - 0.2, c.r_sair - c.r_ritual, ease.inOut));
  x = mix(x, XS[1], prog(t, c.a_nove - 0.9, 0.9, ease.inOut));
  return x;
};

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const fimCena = 1 - prog(t, c.cta_quer + 0.4, 0.5);
  const mist = prog(t, c.m_misturam - 0.1, 1.0, ease.inOut) * (1 - prog(t, c.r_ritual - 0.3, 0.9, ease.inOut));
  const cinza = prog(t, c.m_memoria - 0.2, 0.5) * (1 - prog(t, c.r_ritual - 0.3, 0.6));
  const borra = prog(t, c.m_borradas - 0.2, 0.6) * (1 - prog(t, c.r_ritual - 0.3, 0.6));
  const melhor = prog(t, c.d_melhor - 0.2, 0.6);
  const xp = xPessoas(t, c);
  const carro = mix(-6, XS[3] + 1.4, prog(t, 0.1, c.h_cozinha, ease.inOut));
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={22} />
      <Bloco pos={[0, 0, 0.9]} tam={[30, 0.02, 1.0]} surge={s(0.05, 0.2) * fimCena} mat="grafite" />
      {XS.map((x, i) => {
        const xx = mix(x, MIST[i], mist);
        const nota = i === 1 ? melhor : 0;
        return <Casa key={i} pos={[xx, 0, ZC + 0.6 * Math.sin(mist * Math.PI) * (i % 2 ? 1 : -1)]} escala={0.85} surge={s(0.1 + i * 0.12, 0.3) * fimCena * (1 - 0.35 * borra)} mat={cinza > 0.5 ? "grafite" : "argila"} acende={nota} />;
      })}
      {/* o carro do corretor */}
      <group>
        <Bloco pos={[carro, 0, ZP + 0.6]} tam={[0.95, 0.32, 0.5]} surge={s(0.1, 0.3) * (1 - prog(t, c.m_misturam - 0.3, 0.4))} mat="argila" />
        <Bloco pos={[carro - 0.05, 0.32, ZP + 0.6]} tam={[0.5, 0.24, 0.44]} surge={s(0.15, 0.3) * (1 - prog(t, c.m_misturam - 0.3, 0.4))} mat="grafite" />
      </group>
      {/* cliente e corretor na calçada */}
      <Boneco pos={[xp - 0.35, 0, ZP]} rot={0.3} escala={0.55} surge={s(c.h_lembra - 0.3, 0.3) * fimCena} pose={t > c.d_escrita - 0.2 ? "bracos" : "pe"} acende={melhor * 0.4} />
      <Boneco pos={[xp + 0.4, 0, ZP]} rot={-0.3} gravata escala={0.58} surge={s(c.r_calcada - 0.3, 0.3) * fimCena} pose={t > c.a_anote - 0.2 && t < c.d_melhor ? "aponta" : "pe"} acende={melhor * 0.4} />
      {/* hastes com as notas */}
      <Haste pos={[XS[0] + 0.7, 0, ZH]} alt={2.3} surge={s(c.r_nota - 0.1, 0.3) * fimCena} />
      <Haste pos={[XS[1] + 0.7, 0, ZH]} alt={2.9} surge={s(c.a_nove - 0.1, 0.3) * fimCena} />
      <Haste pos={[XS[2] + 0.7, 0, ZH]} alt={2.3} surge={s(c.d_melhor - 0.5, 0.3) * fimCena} />
      <Haste pos={[XS[3] + 0.7, 0, ZH]} alt={2.9} surge={s(c.d_melhor - 0.35, 0.3) * fimCena} />
      <ConeLuz pos={[XS[1], 0, 0.3]} alt={6} raio={1.6} p={melhor * fimCena} verde={1} />
      <ConeLuz pos={[0, 0, 0.6]} alt={7} raio={4.6} p={prog(t, 0.3, 0.6) * fimCena * 0.55 * (1 - 0.5 * cinza)} verde={0} />
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  return { pos: [0, 8, 6] as V3, alvo: [0, 0, 0.8] as V3, intensidade: 0.6 * prog(t, 0.2, 0.6) };
};

export const placas = (t: number, c: Record<string, number>, tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const xp = xPessoas(t, c);
  return [
    { id: "quarta", pos: [XS[3], 2.1, ZC], texto: "4ª VISITA DO DIA", tom: "neutra", p: ate(c.h_quarta - 0.1, c.h_cozinha - 0.2) },
    { id: "cozinha", pos: [xp, 1.9, ZP], texto: "QUAL TINHA A COZINHA GRANDE?", tom: "alerta", p: ate(c.h_cozinha - 0.1, c.m_noite - 0.2) },
    { id: "borra", pos: [0, 2.4, ZC], texto: "LEMBRANÇAS BORRADAS", tom: "alerta", p: ate(c.m_borradas - 0.2, c.r_ritual - 0.3) },
    { id: "nota", pos: [XS[0] + 0.7, 2.3, ZH], texto: "NOTA DE 0 A 10", tom: "neutra", p: ate(c.r_nota - 0.05, c.v_sozinha - 0.2) },
    { id: "sete", pos: [XS[0] + 0.7, 2.3, ZH], texto: "7", tom: "neutra", p: ate(c.v_sozinha - 0.1, c.a_sete - 0.2) },
    { id: "motivo", pos: [xp, 1.8, ZP], texto: "E O MOTIVO?", tom: "alerta", p: ate(c.v_basta - 0.1, c.a_sete - 0.2) },
    { id: "sete2", pos: [XS[0] + 0.7, 2.3, ZH], texto: "7 · SALA ESCURA", tom: "neutra", p: ate(c.a_sete - 0.1, c.cta_quer) },
    { id: "nove", pos: [XS[1] + 0.7, 2.9, ZH], texto: "9 · QUINTAL", tom: "acento", p: ate(c.a_nove - 0.1, c.cta_quer) },
    { id: "anote", pos: [xp, 1.7, ZP], texto: "ANOTE ALI MESMO", tom: "acento", p: ate(c.a_anote - 0.1, c.d_melhor - 0.2) },
    { id: "seis", pos: [XS[2] + 0.7, 2.3, ZH], texto: "6", tom: "neutra", p: ate(c.d_melhor - 0.4, c.cta_quer) },
    { id: "oito", pos: [XS[3] + 0.7, 2.9, ZH], texto: "8", tom: "neutra", p: ate(c.d_melhor - 0.25, c.cta_quer) },
  ];
};
