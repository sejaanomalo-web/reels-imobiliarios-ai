import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import type { AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D1226-08 — "O cliente que ficou de fora" (grade 26/12/2026 · 08h · AGORA · Maquete 3D).
 * Um só mundo: uma fileira de casas de argila em ordem de valor; a barreira do TETO (R$ 275 MIL) separa as acesas (dentro)
 * das apagadas (fora), com os clientes descartados de costas do lado de fora → a barreira recua até R$ 290 MIL e duas casas
 * acendem → a coluna da parcela encolhe (juros 10% → 9%) → os clientes viram de frente (lista refeita) → REFAÇA A
 * SIMULAÇÃO → a primeira venda de janeiro. Fonte: Conselho Curador do FGTS, 17/12/2026 (MTE). Valores da fileira ilustrativos.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const XS = [-4.2, -2.8, -1.4, 0, 1.4, 2.8, 4.2];
const BAR0 = 0.7;
const BAR1 = 3.5;
const CLI: V3[] = [[2.1, 0, 1.6], [3.5, 0, 1.9], [4.9, 0, 1.5]];
const PARC: V3 = [-2.1, 0, -1.8];
const CTA_BASE: V3 = [30, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dilema", chip: "AGORA", titulo: <>Ficou de fora <G>por alguns mil</G></> },
  { de: ini(tl, "teto") + 0.1, atm: "dados", chip: "O TETO", titulo: <>O teto <G>subiu</G></> },
  { de: ini(tl, "juros") + 0.1, atm: "dados", chip: "OS JUROS", titulo: <>Classe Média: <G>de 10% para 9%</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "A VIRADA", titulo: <>A regra mudou. <G>A lista também</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "O MÉTODO", titulo: <>Refaça <G>a simulação</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O RESULTADO", titulo: <>A primeira venda <G>de janeiro</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const barX = (t: number, c: Record<string, number>) => BAR0 + (BAR1 - BAR0) * ease.inOut(prog(t, c.t_noventa - 0.3, 1.0));

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d = 12.5, z = 0.4, y = 5.2, ay = 1.3): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, y, d], alvo: [x, ay, z] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(2.6, 8.5, 0.6, 4.2, 1.0), fov: 40 },
  { t: c.h_dentro, ...est(0.6, 12.5, 0.2, 6.5, 0.8), fov: 40, e: ease.inOut },
  { t: c.t_noventa - 0.3, ...est(2.0, 11.0, 0.2, 5.8, 0.8), fov: 40, e: ease.inOut },
  { t: c.p_juros - 0.3, ...est(-2.1, 11.5, -0.4, 5.4, 1.3), fov: 40, e: ease.inOut },
  { t: c.v_lista - 0.2, ...est(3.0, 9.0, 1.2, 4.8, 0.9), fov: 40, e: ease.inOut },
  { t: c.a_simulacao - 0.3, ...est(1.2, 12.0, 0.6, 6.2, 0.8), fov: 40, e: ease.inOut },
  { t: c.d_venda - 0.2, ...est(3.2, 9.0, 1.0, 4.6, 0.9), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(2.6, 10.0, 0.8, 5.2, 0.9), fov: 40 },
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
  const bx = barX(t, c);
  const parcela = 1 - 0.28 * ease.inOut(prog(t, c.p_nove - 0.2, 0.6));
  const vira = prog(t, c.a_separe - 0.2, 0.7, ease.inOut);
  const simula = prog(t, c.a_simulacao - 0.2, 0.5);
  const venda = s(c.d_venda, 0.3) * fimCena;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={22} />
      <Bloco pos={[0, 0, 0.4]} tam={[12, 0.02, 6]} surge={s(0.05, 0.2) * fimCena} mat="grafite" />
      {XS.map((x, i) => {
        const dentro = x < bx;
        return <Casa key={i} pos={[x, 0, -0.6]} escala={0.45 + i * 0.035} rot={0} surge={s(0.15 + i * 0.08, 0.3) * fimCena} acende={dentro ? (x > BAR0 ? 1 : 0.55) : 0} mat={dentro && x > BAR0 ? "aceso" : "argila"} />;
      })}
      {/* a barreira do teto */}
      <Bloco pos={[bx, 0, 0.1]} tam={[0.12, 1.3, 3.4]} surge={s(c.h_fora, 0.3) * fimCena} mat={t > c.t_noventa ? "aceso" : "alerta"} acende={1} />
      {/* os clientes descartados, de costas → de frente */}
      {CLI.map((p, i) => <Boneco key={i} pos={p} rot={Math.PI * (1 - vira)} escala={0.5} surge={s(c.v_lista + i * 0.15, 0.3) * fimCena} acende={vira * (i === 1 ? 1 : 0.6)} pose={i === 1 && simula > 0.5 ? "aponta" : "pe"} />)}
      {/* a coluna da parcela */}
      <Bloco pos={PARC} tam={[0.7, 2.2 * parcela, 0.7]} surge={s(c.p_juros, 0.3) * fimCena} mat={t > c.p_nove ? "aceso" : "argila"} acende={prog(t, c.p_nove - 0.2, 0.5)} />
      {/* a primeira venda de janeiro */}
      <Boneco pos={[3.6, 0, 0.7]} rot={-0.2} escala={0.55} gravata surge={venda} pose="bracos" acende={venda} />
      <ConeLuz pos={[2.8, 0, -0.6]} alt={5} raio={1.4} p={venda * 0.8} verde={venda} />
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
  const bx = barX(t, c);
  return [
    { id: "fora", pos: [BAR0 + 2.0, 2.2, 1.0], texto: "FORA POR ALGUNS MIL", tom: "alerta", p: ate(c.h_fora - 0.1, c.t_semana - 0.2) },
    { id: "fgts", pos: [0, 2.8, -0.6], texto: "CONSELHO DO FGTS · 17/12", tom: "neutra", p: ate(c.t_fgts - 0.1, c.t_teto - 0.2) },
    { id: "teto275", pos: [bx, 1.9, 0.1], texto: "TETO R$ 275 MIL", tom: "alerta", p: ate(c.t_teto - 0.1, c.t_noventa - 0.3) },
    { id: "teto290", pos: [bx, 1.9, 0.1], texto: "TETO R$ 290 MIL", tom: "acento", p: ate(c.t_noventa - 0.1, c.p_classe - 0.2) },
    { id: "faixas", pos: [2.8, 1.9, -0.6], texto: "FAIXAS 1 E 2 · MAIORES CIDADES", tom: "neutra", p: ate(c.t_faixas - 0.1, c.p_classe - 0.2) },
    { id: "classe", pos: [-2.1, 0.3, 1.4], texto: "CLASSE MÉDIA · ATÉ R$ 11,6 MIL", tom: "neutra", p: ate(c.p_classe - 0.1, c.p_nove - 0.2) },
    { id: "juros", pos: [-2.1, 0.3, 1.4], texto: "JUROS 10% → 9% AO ANO", tom: "acento", p: ate(c.p_nove - 0.1, c.v_regra - 0.2) },
    { id: "lista", pos: [CLI[1][0], 1.9, CLI[1][2]], texto: "OS CLIENTES DESCARTADOS", tom: "alerta", p: ate(c.v_lista - 0.1, c.a_separe - 0.2) },
    { id: "separe", pos: [CLI[1][0], 1.9, CLI[1][2]], texto: "VALOR · PARCELA", tom: "acento", p: ate(c.a_separe - 0.1, c.a_caixa - 0.2) },
    { id: "caixa", pos: [0, 2.8, 0.2], texto: "CONFIRME NA CAIXA QUANDO VALE", tom: "neutra", p: ate(c.a_caixa - 0.1, c.a_simulacao - 0.2) },
    { id: "simula", pos: [CLI[1][0], 1.9, CLI[1][2]], texto: "REFAÇA A SIMULAÇÃO", tom: "acento", p: ate(c.a_simulacao - 0.1, c.d_nao - 0.1) },
    { id: "venda", pos: [3.6, 1.8, 0.7], texto: "1ª VENDA DE JANEIRO", tom: "acento", p: ate(c.d_venda - 0.1, c.cta_quer) },
  ];
};
