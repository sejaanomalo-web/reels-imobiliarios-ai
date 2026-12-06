import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import type { AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D1217-18 — "O mapa da bomba" (grade 17/12/2026 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: Londres, 1854, em miniatura — ruas de casas de argila; em cada porta, uma barra vermelha por morte → a
 * câmera sobe e as pilhas mais altas cercam a bomba d'água → na frente, a lista: linhas iguais, sem lugar → LISTA: QUANTOS /
 * MAPA: ONDE → a câmera anda até o mapa do corretor: bairros, pinos de lead (argila) e de venda (verdes) que se juntam num
 * bairro → o holofote verde e o corretor vão para lá → SISTEMA. Fonte: John Snow (UCLA, Wellcome Collection, Britannica);
 * selo: a manivela foi retirada quando o surto já caía.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const BOMBA: V3 = [0, 0, 0];
const LISTA: V3 = [0, 0, 7.2];
const REG: V3 = [17, 0, 0];
const B1: V3 = [15.6, 0, -2.8];
const B2: V3 = [18.2, 0, 0.2];
const B3: V3 = [15.8, 0, 3.0];
const CTA_BASE: V3 = [21, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;
const add = (a: V3, b: V3): V3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];

/** Casas de Londres (3 colunas × 5 filas, a bomba no centro) e mortes por casa (cai com a distância da bomba). */
const CASAS: { pos: V3; n: number; ordem: number }[] = (() => {
  const out: { pos: V3; n: number; ordem: number }[] = [];
  for (const z of [-4.4, -2.2, 0, 2.2, 4.4]) for (const x of [-1.9, 0, 1.9]) {
    if (x === 0 && z === 0) continue;
    const d = Math.hypot(x, z);
    out.push({ pos: [x, 0, z], n: Math.max(0, Math.round(8 - 2.4 * d)), ordem: 0 });
  }
  const ord = [...out].sort((a, b) => b.n - a.n || a.pos[2] - b.pos[2]);
  ord.forEach((c, i) => { c.ordem = i; });
  return out;
})();
const N_MARC = CASAS.filter((c) => c.n > 0).length;

/** Pinos do mapa do corretor: leads (argila) e vendas (verdes), concentrados no bairro B2. */
const LEADS: V3[] = [
  add(B2, [-0.7, 0, -0.6]), add(B2, [0.6, 0, -0.8]), add(B2, [-0.2, 0, 0.7]), add(B2, [0.9, 0, 0.5]), add(B2, [-0.9, 0, 0.3]), add(B2, [0.2, 0, -0.1]),
  add(B1, [0.5, 0, 0.6]), add(B1, [-0.6, 0, 0.5]), add(B3, [0.6, 0, -0.6]),
];
const VENDAS: V3[] = [add(B2, [-0.4, 0, -0.1]), add(B2, [0.5, 0, 0.1]), add(B2, [0.0, 0, -0.7])];

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "memoria", chip: "LONDRES, 1854", titulo: <>Um médico <G>e um mapa</G></> },
  { de: ini(tl, "marcou") + 0.1, atm: "tensao", chip: "O MÉTODO", titulo: <>Cada morte, <G>na sua casa</G></> },
  { de: ini(tl, "bomba") + 0.1, atm: "tensao", chip: "A DESCOBERTA", selo: "MANIVELA RETIRADA · O SURTO JÁ CAÍA", titulo: <>Os pontos <G>na bomba</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "A VIRADA", titulo: <>Lista: quantos. <G>Mapa: onde.</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "dados", chip: "SEU MAPA", titulo: <>Lead e venda <G>no mapa</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "A RECOMPENSA", titulo: <>Onde <G>vale estar</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.45 * Math.sin(t * 0.41), cam.pos[1] + k * 0.2 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.4 * Math.sin(t * 0.27 + 0.5)] };
};
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, pos: [0.6, 7.6, 21.5], alvo: [0, 0.0, -2.2], fov: 40 },
  { t: c.h_mapa - 0.4, pos: [0.4, 11.0, 19.0], alvo: [0, 0.0, -1.9], fov: 40, e: ease.inOut },
  { t: c.m_marcou, pos: [0.6, 13.5, 16.0], alvo: [0, 0.0, -1.7], fov: 40, e: ease.inOut },
  { t: c.b_juntavam, pos: [0.2, 18.5, 10.5], alvo: [0, 0, -2.4], fov: 40, e: ease.inOut },
  { t: c.b_lista - 0.3, pos: [0.2, 18.8, 10.7], alvo: [0, 0, -2.4], fov: 40 },
  { t: c.b_lista + 0.4, pos: [0.4, 4.4, 17.6], alvo: [0, 1.9, 5.4], fov: 40, e: ease.inOut },
  { t: c.v_lista + 0.2, pos: [0.4, 4.8, 18.2], alvo: [0, 1.9, 5.2], fov: 40, e: ease.inOut },
  { t: c.v_mapa, pos: [0.2, 15.5, 22.5], alvo: [0, 0, -0.8], fov: 40, e: ease.inOut },
  { t: c.a_marque - 0.5, pos: [0.2, 15.8, 22.8], alvo: [0, 0, -0.8], fov: 40 },
  { t: c.a_marque + 0.7, pos: [REG[0], 15.5, 15.5], alvo: [REG[0], 0, -1.5], fov: 40, e: ease.inOut },
  { t: c.a_venda + 0.4, pos: [REG[0] + 0.2, 15.0, 15.0], alvo: [REG[0] + 0.2, 0, -1.4], fov: 40 },
  { t: c.d_descobre + 0.4, pos: [B2[0] - 0.6, 9.5, 12.5], alvo: [B2[0] - 0.4, 0.2, -0.9], fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, pos: [B2[0] - 0.6, 9.7, 12.8], alvo: [B2[0] - 0.4, 0.2, -0.9], fov: 40 },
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
  const londres = 1 - prog(t, c.a_marque + 0.6, 0.6);
  const marcaIni = c.m_marcou - 0.1;
  const marcaPasso = (c.m_casa + 0.5 - marcaIni) / N_MARC;
  const bomba = prog(t, c.b_bomba - 0.15, 0.35);
  const lista = londres * (1 - prog(t, c.a_marque - 0.2, 0.4));
  const descobre = prog(t, c.d_descobre - 0.2, 0.5);
  const corrAnda = prog(t, c.d_descobre - 0.1, 1.2, ease.inOut);
  return (
    <>
      <Poeira t={t} centro={[6, 2, 0]} n={24} />
      {/* Londres, 1854 */}
      <Bloco pos={[0, 0, 0.6]} tam={[6.4, 0.02, 11.4]} surge={s(0.05, 0.2) * londres} mat="grafite" />
      {CASAS.map((k, i) => (
        <Casa key={i} pos={k.pos} escala={0.75} surge={s(0.1 + i * 0.06, 0.3) * londres} />
      ))}
      {CASAS.map((k, i) => k.n > 0 ? Array.from({ length: k.n }).map((_, j) => (
        <Bloco key={`${i}-${j}`} pos={add(k.pos, [0, 0.02 + j * 0.17, 0.62])} tam={[0.42, 0.13, 0.24]} mat="alerta" surge={s(marcaIni + k.ordem * marcaPasso + j * 0.05, 0.2) * londres} />
      )) : null)}
      <Bloco pos={BOMBA} tam={[0.26, 1.1, 0.26]} surge={s(0.4, 0.3) * londres} mat={bomba > 0.5 ? "alerta" : "grafite"} />
      <Bloco pos={add(BOMBA, [0.28, 0.82, 0])} tam={[0.5, 0.07, 0.07]} surge={s(0.45, 0.3) * londres * (1 - prog(t, c.b_lista - 0.3, 0.3))} mat="grafite" />
      <ConeLuz pos={BOMBA} alt={6} raio={2.4} p={bomba * londres * 0.8 * (1 - prog(t, c.b_lista, 0.4)) + prog(t, c.v_mapa - 0.1, 0.4) * londres * 0.6} />
      <Boneco pos={[1.3, 0, 6.2]} rot={-0.3} surge={s(c.h_medico, 0.3) * londres * (1 - prog(t, c.b_juntavam, 0.4))} pose={t > c.m_marcou - 0.2 ? "aponta" : "pe"} />
      {/* a lista: linhas iguais, sem lugar */}
      <Bloco pos={LISTA} tam={[2.4, 2.0, 0.12]} surge={s(c.b_lista - 0.1, 0.3) * lista} mat="grafite" />
      {Array.from({ length: 6 }).map((_, i) => (
        <Bloco key={i} pos={add(LISTA, [-0.1, 0.3 + i * 0.28, 0.08])} tam={[1.7, 0.1, 0.04]} surge={s(c.b_lista + 0.05 + i * 0.06, 0.25) * lista} mat="argila" />
      ))}
      {/* o mapa do corretor: bairros, leads e vendas */}
      <Bloco pos={REG} tam={[5.4, 0.02, 9.4]} surge={s(c.a_marque, 0.3) * fimCena} mat="grafite" />
      {[B1, B2, B3].map((b, i) => (
        <React.Fragment key={i}>
          <Casa pos={add(b, [-0.5, 0, -0.3])} escala={0.5} surge={s(c.a_bairro - 0.1 + i * 0.08, 0.3) * fimCena} acende={i === 1 ? descobre * 0.5 : 0} />
          <Casa pos={add(b, [0.5, 0, -0.2])} escala={0.5} surge={s(c.a_bairro + i * 0.08, 0.3) * fimCena} acende={i === 1 ? descobre * 0.5 : 0} />
          <Predio pos={add(b, [0.0, 0, 0.5])} andares={2} escala={0.45} surge={s(c.a_bairro + 0.05 + i * 0.08, 0.3) * fimCena} acende={i === 1 ? descobre * 0.5 : 0} />
        </React.Fragment>
      ))}
      {LEADS.map((p, i) => (
        <React.Fragment key={i}>
          <Bloco pos={add(p, [0, 0, 0.9])} tam={[0.08, 0.9, 0.08]} surge={s(c.a_lead - 0.1 + i * 0.07, 0.25) * fimCena} mat="argila" />
          <Bloco pos={add(p, [0, 0.9, 0.9])} tam={[0.26, 0.26, 0.26]} surge={s(c.a_lead - 0.1 + i * 0.07, 0.25) * fimCena} mat="argila" />
        </React.Fragment>
      ))}
      {VENDAS.map((p, i) => (
        <React.Fragment key={i}>
          <Bloco pos={add(p, [0, 0, 0.9])} tam={[0.1, 1.3, 0.1]} surge={s(c.a_venda - 0.05 + i * 0.1, 0.25) * fimCena} mat="aceso" acende={0.6} />
          <Bloco pos={add(p, [0, 1.3, 0.9])} tam={[0.32, 0.32, 0.32]} surge={s(c.a_venda - 0.05 + i * 0.1, 0.25) * fimCena} mat="aceso" acende={0.8} />
        </React.Fragment>
      ))}
      <Boneco pos={[B2[0] - 2.6 + 1.3 * corrAnda, 0, B2[2] + 2.6 - 0.7 * corrAnda]} rot={0.7} gravata surge={s(c.d_descobre - 0.2, 0.3) * fimCena} pose={corrAnda > 0.9 ? "bracos" : "pe"} acende={descobre * 0.4} />
      <ConeLuz pos={add(B2, [0, 0, 0.6])} alt={6} raio={2.0} p={descobre * fimCena * 0.85} verde={descobre} />
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  if (t >= c.a_marque) return { pos: [REG[0], 8, 5] as V3, alvo: B2, intensidade: 0.6 };
  return { pos: [0, 8, 6] as V3, alvo: [0, 0.4, 1.0] as V3, intensidade: 0.6 * prog(t, 0.2, 0.6) };
};

export const placas = (t: number, c: Record<string, number>, tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  return [
    { id: "londres", pos: [-0.9, 1.6, 6.4], texto: "LONDRES · 1854", tom: "neutra", p: ate(c.h_1854 - 0.2, c.h_epidemia - 0.2) },
    { id: "colera", pos: [-0.9, 1.6, 6.4], texto: "EPIDEMIA DE CÓLERA", tom: "alerta", p: ate(c.h_epidemia - 0.1, c.m_marcou - 0.3) },
    { id: "marca", pos: [1.9, 2.0, 2.2], texto: "1 BARRA = 1 MORTE", tom: "alerta", p: ate(c.m_marcou + 0.1, c.b_juntavam - 0.3) },
    { id: "bomba", pos: [0, 2.4, 0], texto: "A BOMBA D'ÁGUA", tom: "alerta", p: ate(c.b_bomba - 0.1, c.b_lista - 0.4) },
    { id: "lista", pos: add(LISTA, [0, 2.5, 0]), texto: "NA LISTA: SÓ NÚMEROS", tom: "neutra", p: ate(c.b_lista + 0.1, c.v_lista - 0.2) },
    { id: "quantos", pos: add(LISTA, [0, 2.5, 0]), texto: "LISTA: QUANTOS", tom: "neutra", p: ate(c.v_lista - 0.1, c.a_marque - 0.5) },
    { id: "onde", pos: [0, 2.6, 0], texto: "MAPA: ONDE", tom: "acento", p: ate(c.v_mapa - 0.1, c.a_marque - 0.5) },
    { id: "leads", pos: add(B2, [-1.4, 1.7, 1.6]), texto: "LEADS", tom: "neutra", p: ate(c.a_lead - 0.1, c.d_descobre - 0.3) },
    { id: "vendas", pos: add(B2, [0, 2.6, 0]), texto: "VENDAS", tom: "acento", p: ate(c.a_venda - 0.05, c.d_descobre - 0.3) },
    { id: "estar", pos: add(B2, [0, 2.6, 0]), texto: "AQUI VALE ESTAR", tom: "acento", p: ate(c.d_descobre + 0.2, c.cta_quer + 0.2) },
  ];
};
