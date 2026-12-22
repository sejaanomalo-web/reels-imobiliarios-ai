import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import type { AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, Casa, ConeLuz, Fluxo, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D1225-12 — "O mapa da semana" (grade 25/12/2026 · 12h · IDEIA QUE MUDA O JOGO · Maquete 3D).
 * Um só mundo: a cidade em quatro bairros de argila; o carrinho do corretor cruza a cidade na ordem em que cada cliente
 * pediu (SEG NORTE, TER CENTRO, QUA NORTE…) e o rastro vira um emaranhado alerta → o rastro se desfaz, cada bairro acende
 * num turno → o carrinho faz voltas curtas dentro de um bairro → sobra tempo: uma casa nova acende (+1 VISITA).
 * Bairros, dias e turnos ilustrativos; sem número de horas.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const NORTE: V3 = [0, 0, -3.4];
const CENTRO: V3 = [0, 0, 0.4];
const LESTE: V3 = [4.0, 0, -1.2];
const OESTE: V3 = [-4.0, 0, -0.6];
const BAIRROS = [NORTE, CENTRO, LESTE, OESTE];
const NOMES = ["NORTE", "CENTRO", "LESTE", "OESTE"];
const TURNOS = ["SEG · MANHÃ", "SEG · TARDE", "TER · MANHÃ", "TER · TARDE"];
const CTA_BASE: V3 = [30, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;
const mix = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
const rua = (p: V3, dz = 1.3): V3 => [p[0], 0.15, p[2] + dz];
/** as casas de cada bairro (offsets). */
const CASAS: V3[] = [[-0.9, 0, -0.3], [0.9, 0, -0.2], [0, 0, -0.9]];

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "tensao", chip: "IDEIA QUE MUDA O JOGO", titulo: <>Mais tempo no <G>trânsito</G></> },
  { de: ini(tl, "semana") + 0.1, atm: "tensao", chip: "A SEMANA", titulo: <>Cada visita <G>no horário pedido</G></> },
  { de: ini(tl, "custo") + 0.1, atm: "dilema", chip: "O CUSTO", titulo: <>Sem tempo <G>para captar</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "explicacao", chip: "A VIRADA", titulo: <>Monte por <G>bairro</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "O MÉTODO", titulo: <>Um bairro <G>por turno</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O RESULTADO", titulo: <>Mais <G>uma visita</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

/** as viagens da semana espalhada: [saída, chegada, de, para]. */
const pernas = (c: Record<string, number>): [number, number, V3, V3][] => {
  const L: [number, V3][] = [
    [0.4, rua(CENTRO)], [c.t_segunda + 0.6, rua(NORTE)], [c.t_terca + 0.5, rua(CENTRO)], [c.t_quarta + 0.6, rua(NORTE)],
    [c.t_quarta + 2.2, rua(LESTE)], [c.t_horario + 0.4, rua(OESTE)], [c.p_cruzou + 0.3, rua(LESTE)], [c.p_cidade + 1.4, rua(NORTE)],
  ];
  return L.slice(1).map(([tb, b], i) => [L[i][0] + 0.3, tb, L[i][1], b]);
};
/** voltas curtas dentro do NORTE (agenda por bairro). */
const voltas = (c: Record<string, number>): [number, number, V3, V3][] => {
  const casas = CASAS.map((o) => [NORTE[0] + o[0], 0.15, NORTE[2] + o[2] + 1.1] as V3);
  return [[c.a_regiao - 0.2, c.a_regiao + 0.5, casas[0], casas[2]], [c.a_regiao + 0.6, c.a_juntas + 0.5, casas[2], casas[1]]];
};

const posCarro = (t: number, c: Record<string, number>): V3 => {
  const P = t < c.v_horario ? pernas(c) : voltas(c);
  if (t < P[0][0]) return t < c.v_horario ? P[0][2] : P[0][2];
  for (let i = 0; i < P.length; i++) {
    const [a, b, de, para] = P[i];
    if (t < a) return de;
    if (t <= b) return mix(de, para, ease.inOut(prog(t, a, b - a)));
  }
  return P[P.length - 1][3];
};

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d = 12.5, z = 0.4, y = 5.2, ay = 1.3): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, y, d], alvo: [x, ay, z] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 11, -0.6, 7, 0.6), fov: 40 },
  { t: c.h_imoveis, ...est(0, 15, -1, 9, 0.2), fov: 40, e: ease.inOut },
  { t: c.t_quarta, ...est(0, 16, -1, 10, 0), fov: 40, e: ease.inOut },
  { t: c.p_cruzou, ...est(0, 17.5, -1, 11, 0), fov: 40, e: ease.inOut },
  { t: c.v_bairro, ...est(0, 16.5, -1, 10, 0), fov: 40, e: ease.inOut },
  { t: c.a_regiao - 0.4, ...est(0, 9, -2.8, 6, 0.4), fov: 40, e: ease.inOut },
  { t: c.d_tempo, ...est(0, 15, -1, 9, 0.2), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(0, 15.5, -1, 9, 0.2), fov: 40 },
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
  const some = 1 - prog(t, c.v_horario - 0.1, 0.8);
  const turno = BAIRROS.map((_, i) => prog(t, c.a_turno - 0.2 + i * 0.35, 0.4));
  const porBairro = prog(t, c.v_bairro - 0.2, 0.5);
  const nova = s(c.d_visita, 0.3) * fimCena;
  const carro = posCarro(t, c);
  const P = pernas(c);
  const V = voltas(c);
  return (
    <>
      <Poeira t={t} centro={[0, 2, -1]} n={22} />
      <Bloco pos={[0, 0, -1]} tam={[12, 0.02, 8]} surge={s(0.05, 0.2) * fimCena} mat="grafite" />
      {BAIRROS.map((b, i) => (
        <group key={i}>
          {CASAS.map((o, j) => <Casa key={j} pos={[b[0] + o[0], 0, b[2] + o[2]]} escala={0.42} rot={(j - 1) * 0.15} surge={s(0.1 + i * 0.12 + j * 0.05, 0.3) * fimCena} acende={Math.max(porBairro * 0.25, turno[i]) * (i === 0 ? 1 : 0.7)} />)}
          <Predio pos={[b[0] + 0.15, 0, b[2] - 1.5]} andares={3} escala={0.5} surge={s(0.2 + i * 0.12, 0.35) * fimCena} acende={turno[i] * 0.6} />
          <ConeLuz pos={b} alt={5} raio={1.5} p={turno[i] * fimCena * 0.7} verde={turno[i]} />
        </group>
      ))}
      {/* o rastro da semana espalhada */}
      {P.map(([a, b, de, para], i) => <Fluxo key={i} de={de} para={para} altura={0.5 + 0.15 * (i % 3)} p={prog(t, a, b - a) * some * fimCena} mat={t > c.h_transito - 0.2 ? "alerta" : "argila"} anda={t * 0.6} n={22} />)}
      {/* as voltas curtas dentro do bairro */}
      {V.map(([a, b, de, para], i) => <Fluxo key={i} de={de} para={para} altura={0.35} p={prog(t, a, b - a) * fimCena} mat="aceso" anda={t * 0.6} n={10} />)}
      {/* o carrinho */}
      <Bloco pos={carro} tam={[0.55, 0.28, 0.34]} surge={s(0.3, 0.3) * fimCena} mat={t > c.v_horario ? "aceso" : t > c.h_transito - 0.2 ? "alerta" : "argila"} acende={1} rot={0.3 * Math.sin(t * 2)} />
      {/* a visita a mais */}
      <Casa pos={[CENTRO[0] + 1.6, 0, CENTRO[2] + 0.6]} escala={0.48} surge={nova} mat="aceso" acende={1} />
      <Boneco pos={[CENTRO[0] + 0.9, 0, CENTRO[2] + 1.2]} rot={-0.3} escala={0.5} gravata surge={s(c.d_tempo, 0.3) * fimCena} pose={nova > 0.5 ? "bracos" : "pe"} acende={nova * 0.6} />
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  return { pos: [0, 9, 5] as V3, alvo: [0, 0, -1] as V3, intensidade: 0.6 * prog(t, 0.2, 0.6) };
};

export const placas = (t: number, c: Record<string, number>, tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const fimSemana = c.t_horario - 0.3;
  return [
    { id: "transito", pos: [0, 2.6, -1], texto: "MAIS TEMPO NO TRÂNSITO", tom: "alerta", p: ate(c.h_transito - 0.1, c.t_segunda - 0.3) },
    { id: "seg", pos: [NORTE[0], 1.6, NORTE[2] + 1.3], texto: "SEG", tom: "neutra", p: ate(c.t_segunda - 0.1, fimSemana) },
    { id: "ter", pos: [CENTRO[0], 1.6, CENTRO[2] + 1.3], texto: "TER", tom: "neutra", p: ate(c.t_terca - 0.1, fimSemana) },
    { id: "qua", pos: [NORTE[0] + 1.1, 1.6, NORTE[2] + 1.3], texto: "QUA", tom: "alerta", p: ate(c.t_quarta - 0.1, fimSemana) },
    { id: "pedido", pos: [0, 2.6, -1], texto: "NO HORÁRIO QUE O CLIENTE PEDIU", tom: "neutra", p: ate(c.t_horario - 0.1, c.p_cruzou - 0.2) },
    { id: "cruzou", pos: [0, 2.6, -1], texto: "A CIDADE CRUZADA DE NOVO", tom: "alerta", p: ate(c.p_cruzou - 0.1, c.p_captar - 0.2) },
    { id: "captar", pos: [0, 2.6, -1], texto: "SEM TEMPO PARA CAPTAR", tom: "alerta", p: ate(c.p_captar - 0.1, c.v_horario - 0.2) },
    { id: "porbairro", pos: [0, 2.6, -1], texto: "AGENDA POR BAIRRO", tom: "acento", p: ate(c.v_bairro - 0.1, c.a_turno - 0.3) },
    ...BAIRROS.map((b, i): PlacaDef => ({ id: `turno${i}`, pos: [b[0], 1.9, b[2] + 0.9], texto: `${NOMES[i]} · ${TURNOS[i]}`, tom: i === 0 ? "acento" : "neutra", p: ate(c.a_turno - 0.1 + i * 0.35, c.a_regiao - 0.5) })),
    { id: "juntas", pos: [NORTE[0], 1.9, NORTE[2] + 1.6], texto: "VISITAS EM SEQUÊNCIA", tom: "acento", p: ate(c.a_juntas - 0.4, c.d_tempo - 0.2) },
    { id: "mais", pos: [CENTRO[0] + 1.6, 1.5, CENTRO[2] + 0.8], texto: "+1 VISITA", tom: "acento", p: ate(c.d_visita - 0.1, c.cta_quer) },
  ];
};
