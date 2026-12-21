import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import type { AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, ConeLuz, Fluxo, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D1224-12 — "Os compradores que sobraram" (grade 24/12/2026 · 12h · IDEIA QUE MUDA O JOGO · Maquete 3D).
 * Um só mundo: o prédio brota, uma janela acende VENDIDO → três famílias que visitaram e perderam ficam ao redor →
 * outra janela acende âmbar (PENSANDO EM VENDER) → linhas ligam as famílias a essa janela (o argumento de captação) →
 * as plaquinhas do que cada família procurava, o síndico na portaria e os vizinhos → PRÓXIMA CAPTAÇÃO.
 * Famílias, andares e critérios ilustrativos.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const PREDIO: V3 = [0, 0, -1.2];
const ESC = 0.9;
const AND = 6;
const FAM: V3[] = [[-3.6, 0, 1.5], [-1.4, 0, 2.7], [3.4, 0, 1.9]];
const CORRETOR: V3 = [1.3, 0, 1.0];
const SINDICO: V3 = [0.25, 0, -0.35];
const CTA_BASE: V3 = [30, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;
/** posição da janela do andar i (faixa da frente do prédio). */
const jan = (i: number, dx = 0): V3 => [PREDIO[0] + dx, (i * 0.55 + 0.21) * ESC, PREDIO[2] + 0.52 * ESC];

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "IDEIA QUE MUDA O JOGO", titulo: <>Toda venda deixa <G>compradores</G></> },
  { de: ini(tl, "visitas") + 0.1, atm: "neutra", chip: "QUEM NÃO FECHOU", titulo: <>Três famílias <G>perderam</G></> },
  { de: ini(tl, "vizinho") + 0.1, atm: "dilema", chip: "NO MESMO PRÉDIO", titulo: <>Alguém quer <G>vender</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "A VIRADA", titulo: <>O argumento <G>de captação</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "O MÉTODO", titulo: <>Anote e <G>avise o prédio</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O RESULTADO", titulo: <>A venda abre <G>a próxima</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d = 12.5, z = 0.4, y = 5.2, ay = 1.3): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, y, d], alvo: [x, ay, z] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 10, -1, 4.6, 1.8), fov: 40 },
  { t: c.h_sobrando, ...est(0, 12, -0.8, 5, 1.6), fov: 40, e: ease.inOut },
  { t: c.t_tres, ...est(0, 17.5, 0.4), fov: 40, e: ease.inOut },
  { t: c.z_alguem - 0.3, ...est(0.2, 11, -1, 5, 2.4), fov: 40, e: ease.inOut },
  { t: c.z_esperando, ...est(0.2, 12, -0.8, 5, 2.2), fov: 40, e: ease.inOut },
  { t: c.v_argumento, ...est(0, 17.5, 0.4, 5.6), fov: 40, e: ease.inOut },
  { t: c.a_anote, ...est(0, 17, 0.6), fov: 40, e: ease.inOut },
  { t: c.a_sindico - 0.2, ...est(0.3, 10.5, -0.6, 4.4, 1.4), fov: 40, e: ease.inOut },
  { t: c.a_compradores, ...est(0.3, 14, -0.4, 5.2, 1.8), fov: 40, e: ease.inOut },
  { t: c.d_terminou, ...est(0.3, 15.5, 0), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(0.3, 16, 0), fov: 40 },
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
  const vendido = s(c.h_venda, 0.3) * fimCena;
  const vende = s(c.z_alguem, 0.3) * fimCena;
  const liga = prog(t, c.v_argumento - 0.2, 0.9) * fimCena;
  const famLuz = Math.max(prog(t, c.z_continuam - 0.2, 0.5) * 0.4, prog(t, c.a_perdeu - 0.2, 0.5));
  const sind = s(c.a_sindico, 0.3) * fimCena;
  const viz = prog(t, c.a_vizinhos - 0.2, 0.5) * fimCena;
  const prox = prog(t, c.d_abre - 0.2, 0.6);
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={22} />
      <Bloco pos={[0, 0, 0.6]} tam={[16, 0.02, 7]} surge={s(0.05, 0.2) * fimCena} mat="grafite" />
      <Predio pos={PREDIO} andares={AND} escala={ESC} surge={s(0.2, 0.4) * fimCena} acende={prox * 0.35} />
      {/* a janela VENDIDO (2º andar) e a janela de quem pensa em vender (4º) */}
      <Bloco pos={jan(2)} tam={[0.95 * ESC, 0.15, 0.04]} surge={vendido} mat="aceso" acende={1} />
      <Bloco pos={jan(4)} tam={[0.95 * ESC, 0.15, 0.04]} surge={vende} mat={prox > 0.5 ? "aceso" : "alerta"} acende={prox} />
      {/* vizinhos: as outras janelas acendem de leve */}
      {[1, 3, 5].map((i) => <Bloco key={i} pos={jan(i)} tam={[0.95 * ESC, 0.15, 0.04]} surge={viz} mat="argila" acende={0.35 * viz} />)}
      <Boneco pos={CORRETOR} rot={-0.3} escala={0.55} gravata surge={s(c.h_venda, 0.3) * fimCena} pose={t > c.a_acabei - 0.2 && t < c.d_terminou ? "aponta" : "pe"} acende={prox * 0.5} />
      <Boneco pos={SINDICO} rot={0.4} escala={0.5} surge={sind} mat="grafite" acende={prog(t, c.a_acabei - 0.2, 0.5) * 0.6} />
      {FAM.map((g, i) => (
        <group key={i}>
          {[-0.3, 0.3].map((dx, j) => (
            <Boneco key={j} pos={[g[0] + dx, 0, g[2]]} rot={-g[0] * 0.08} escala={0.5} surge={s(c.t_tres - 0.1 + i * 0.15, 0.3) * fimCena}
              mat={t > c.t_perderam - 0.1 && t < c.z_continuam - 0.2 ? "grafite" : "argila"} acende={famLuz} pose={prox > 0.5 ? "bracos" : "pe"} />
          ))}
          <ConeLuz pos={g} alt={5.5} raio={1.0} p={famLuz * fimCena * 0.8} verde={prog(t, c.a_compradores - 0.2, 0.5)} />
          <Fluxo de={[g[0], 0.9, g[2]]} para={[jan(4)[0], jan(4)[1] + 0.07, jan(4)[2]]} altura={1.6} p={liga} anda={t} />
        </group>
      ))}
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
  const crit = (de: number) => prog(t, de - 0.1, 0.35) * (1 - prog(t, c.a_sindico - 0.3, 0.3));
  const topo = AND * 0.55 * ESC;
  return [
    { id: "vendido", pos: [PREDIO[0] + 1.3, jan(2)[1] + 0.1, PREDIO[2] + 0.5], texto: "VENDIDO", tom: "acento", p: ate(c.h_venda - 0.1, c.t_tres - 0.2) },
    { id: "visitaram", pos: [0, 2.0, 1.8], texto: "3 FAMÍLIAS VISITARAM", tom: "neutra", p: ate(c.t_tres - 0.1, c.t_perderam - 0.2) },
    { id: "perderam", pos: [0, 2.0, 1.8], texto: "PERDERAM PARA QUEM FECHOU", tom: "alerta", p: ate(c.t_perderam - 0.1, c.z_continuam - 0.2) },
    { id: "querem", pos: [0, 2.0, 1.8], texto: "CONTINUAM QUERENDO MORAR ALI", tom: "neutra", p: ate(c.z_continuam - 0.1, c.z_alguem - 0.4) },
    { id: "vender", pos: [PREDIO[0], topo + 0.45, PREDIO[2]], texto: "PENSANDO EM VENDER", tom: "alerta", p: ate(c.z_alguem - 0.1, c.v_argumento - 0.2) },
    { id: "argumento", pos: [PREDIO[0], topo + 0.45, PREDIO[2]], texto: "ARGUMENTO DE CAPTAÇÃO", tom: "acento", p: ate(c.v_argumento - 0.1, c.a_anote - 0.2) },
    { id: "f0", pos: [FAM[0][0], 1.7, FAM[0][2]], texto: "2 QUARTOS · ANDAR ALTO", tom: "neutra", p: crit(c.a_procurava) },
    { id: "f1", pos: [FAM[1][0], 1.7, FAM[1][2]], texto: "3 QUARTOS · 2 VAGAS", tom: "neutra", p: crit(c.a_procurava + 0.35) },
    { id: "f2", pos: [FAM[2][0], 1.7, FAM[2][2]], texto: "2 QUARTOS · SOL DA MANHÃ", tom: "neutra", p: crit(c.a_procurava + 0.7) },
    { id: "sindico", pos: [SINDICO[0] - 0.9, 1.3, SINDICO[2] + 0.6], texto: "SÍNDICO", tom: "neutra", p: ate(c.a_sindico - 0.1, c.a_acabei + 0.6) },
    { id: "aqui", pos: [PREDIO[0], topo + 0.45, PREDIO[2]], texto: "TENHO COMPRADORES PARA ESTE PRÉDIO", tom: "acento", p: ate(c.a_compradores - 0.1, c.d_terminou - 0.2) },
    { id: "proxima", pos: [PREDIO[0], topo + 0.45, PREDIO[2]], texto: "PRÓXIMA CAPTAÇÃO", tom: "acento", p: ate(c.d_abre - 0.1, c.cta_quer) },
  ];
};
