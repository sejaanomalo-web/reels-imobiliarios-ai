import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, ConeLuz, ModulosSistema, Poeira,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D1230-18 — "A sala que ninguém usava" (grade 30/12/2026 · 18h · HISTÓRIA QUE ENSINA · Maquete 3D).
 * Um só mundo: a casa sem telhado, vista de cima, com quatro cômodos; a sala da frente tem os melhores móveis e uma porta
 * fechada → abre no domingo e fecha de novo → 1900: a sala ganha outro nome, acende e a família entra → a planta inteira e só
 * os cômodos usados acesos → o corretor e o cliente: o cômodo fechado fica vermelho → a casa sem ele, toda acesa.
 * Fontes: Wikipedia, "Parlour" e "Living room" (Edward Bok, Ladies' Home Journal). Maquete ilustrativa.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const CTA_BASE: V3 = [30, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;
/** cômodos: centro x, z, largura, profundidade. 0 = a sala da frente. */
const COM = [
  { x: -1.35, z: 0.95, w: 2.5, d: 1.8 },
  { x: 1.35, z: 0.95, w: 2.5, d: 1.8 },
  { x: -1.35, z: -0.95, w: 2.5, d: 1.8 },
  { x: 1.35, z: -0.95, w: 2.5, d: 1.8 },
];

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "memoria", chip: "HISTÓRIA", titulo: <>A sala que <R>ninguém usava</R></> },
  { de: ini(tl, "sala") + 0.1, atm: "memoria", chip: "SÉCULO 19", titulo: <>Só aos <R>domingos</R></> },
  { de: ini(tl, "nome") + 0.1, atm: "neutra", chip: "POR VOLTA DE 1900", titulo: <>Um nome <G>para usar</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "A LIÇÃO", titulo: <>Cômodo <G>não é uso</G></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "O MÉTODO", titulo: <>Qual cômodo <R>fica fechado?</R></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O RESULTADO", titulo: <>Só o que ele <G>vai usar</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, y: number, d: number, ay = 0.7, z = 0.2): { pos: V3; alvo: V3 } => ({ pos: [x + 0.3, y, d], alvo: [x, ay, z] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(-0.3, 7.4, 9.0, 0, -0.5), fov: 40 },
  { t: c.h_ninguem - 0.2, ...est(0, 8.6, 10.2, 0, -0.6), fov: 40, e: ease.inOut },
  { t: c.t_moveis - 0.3, ...est(-0.35, 7.0, 8.8, 0, -0.3), fov: 40, e: ease.inOut },
  { t: c.t_formais, ...est(0, 8.4, 10.0, 0, -0.6), fov: 40, e: ease.inOut },
  { t: c.p_nome - 0.3, ...est(-0.25, 7.2, 9.0, 0, -0.4), fov: 40, e: ease.inOut },
  { t: c.v_planta - 0.2, ...est(0, 10.0, 9.4, 0, -0.6), fov: 40, e: ease.inOut },
  { t: c.a_pergunte - 0.3, ...est(0, 8.6, 11.0, 0, -0.2), fov: 40, e: ease.inOut },
  { t: c.d_certo - 0.2, ...est(0, 8.8, 10.6, 0, -0.3), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(0, 8.4, 11, 0, -0.3), fov: 40 },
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

/** Bloco da casa: planta estreitada em x e esticada em z para caber no 9:16. */
const KX = 0.72;
const KZ = 1.12;
const B: React.FC<React.ComponentProps<typeof Bloco>> = ({ pos, tam, ...r }) => <Bloco pos={[pos[0] * KX, pos[1], pos[2] * KZ]} tam={[Math.max(0.06, tam[0] * KX), tam[1], Math.max(0.06, tam[2] * KZ)]} {...r} />;
/** Poltrona de argila. */
const Poltrona: React.FC<{ x: number; z: number; w?: number; s: number; mat: "argila" | "aceso" | "alerta"; ac?: number }> = ({ x, z, w = 0.5, s, mat, ac = 0 }) => (
  <>
    <B pos={[x, 0.05, z]} tam={[w, 0.22, 0.42]} surge={s} mat={mat} acende={ac} />
    <B pos={[x, 0.05, z - 0.2]} tam={[w, 0.5, 0.12]} surge={s} mat={mat} acende={ac} />
  </>
);

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const f = 1 - prog(t, c.cta_quer + 0.4, 0.5);
  // porta da sala: fechada no início, abre no domingo, fecha, abre de vez com o novo nome
  const aberta = Math.max(prog(t, c.t_domingos - 0.2, 0.4) * (1 - prog(t, c.t_formais + 0.9, 0.4)), prog(t, c.p_estar - 0.3, 0.4) * (1 - prog(t, c.a_fechado - 0.4, 0.4)));
  const estar = prog(t, c.p_estar - 0.2, 0.5) * (1 - prog(t, c.v_planta - 0.2, 0.4));
  const usados = prog(t, c.v_usados - 0.3, 0.5) * (1 - prog(t, c.a_pergunte - 0.3, 0.4));
  const fechado = prog(t, c.a_fechado - 0.2, 0.5) * (1 - prog(t, c.d_certo - 0.4, 0.3));
  const some = prog(t, c.d_certo - 0.4, 0.5);
  const lar = prog(t, c.d_usar - 0.4, 0.5);
  const acende = [Math.max(estar, 0), Math.max(usados, lar), Math.max(usados, lar), Math.max(usados, lar)];
  const vis0 = (1 - some) * f;
  const matSala = fechado > 0.5 ? "alerta" : estar > 0.5 ? "aceso" : "argila";
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={22} />
      <B pos={[0, 0, 0]} tam={[6.2, 0.02, 4.6]} surge={s(0.05, 0.2) * f} mat="grafite" />
      {COM.map((k, i) => (
        <React.Fragment key={i}>
          <B pos={[k.x, 0.02, k.z]} tam={[k.w, 0.05, k.d]} surge={s(0.1 + 0.08 * i, 0.1) * (i === 0 ? vis0 : f)} mat={i === 0 ? (fechado > 0.5 ? "alerta" : estar > 0.5 ? "aceso" : "argila") : acende[i] > 0.5 ? "aceso" : "argila"} acende={acende[i] * 0.6} />
        </React.Fragment>
      ))}
      {/* paredes: fundo, lados, divisórias e mureta da frente */}
      <B pos={[0, 0, -1.9]} tam={[5.4, 0.9, 0.1]} surge={s(0.25, 0.1) * f} mat="argila" />
      <B pos={[-2.65, 0, some > 0.5 ? -0.95 : 0]} tam={[0.1, 0.8, some > 0.5 ? 1.9 : 3.8]} surge={s(0.3, 0.1) * f} mat="argila" />
      <B pos={[2.65, 0, 0]} tam={[0.1, 0.8, 3.8]} surge={s(0.3, 0.1) * f} mat="argila" />
      <B pos={[0, 0, -0.95]} tam={[0.08, 0.7, 1.8]} surge={s(0.35, 0.1) * f} mat="argila" />
      <B pos={[-1.35, 0, 0]} tam={[2.5, 0.7, 0.08]} surge={s(0.35, 0.1) * f} mat="argila" />
      <B pos={[-1.35, 0, 1.88]} tam={[2.5, 0.28, 0.08]} surge={s(0.4, 0.1) * vis0} mat="argila" />
      <B pos={[1.75, 0, 1.88]} tam={[1.7, 0.28, 0.08]} surge={s(0.4, 0.1) * f} mat="argila" />
      {/* divisória da sala com a porta */}
      <B pos={[0, 0, 0.35]} tam={[0.08, 0.7, 0.6]} surge={s(0.4, 0.1) * f} mat="argila" />
      <B pos={[0, 0, 1.6]} tam={[0.08, 0.7, 0.5]} surge={s(0.4, 0.1) * f} mat="argila" />
      <B pos={[0, 0, 1.0]} tam={[0.14, 0.75, 0.68]} surge={s(c.h_sala, 0.3) * (1 - aberta) * vis0} mat={fechado > 0.5 || t < c.t_dezenove ? "alerta" : "grafite"} />
      {/* os melhores móveis */}
      <Poltrona x={-2.0} z={0.5} w={0.95} s={s(c.h_sala, 0.3) * vis0} mat={matSala} ac={estar} />
      <Poltrona x={-0.85} z={0.5} s={s(c.h_sala + 0.1, 0.3) * vis0} mat={matSala} ac={estar} />
      <B pos={[-1.45, 0.05, 1.15]} tam={[0.7, 0.2, 0.42]} surge={s(c.h_sala + 0.2, 0.3) * vis0} mat="grafite" />
      <B pos={[-2.35, 0.05, 1.35]} tam={[0.3, 0.85, 0.6]} surge={s(c.t_moveis, 0.3) * vis0} mat="grafite" />
      {/* os outros cômodos: mesa, cama, bancada */}
      <B pos={[1.5, 0.05, 0.9]} tam={[0.9, 0.34, 0.6]} surge={s(0.6, 0.2) * f} mat="grafite" />
      <B pos={[-1.6, 0.05, -1.1]} tam={[1.0, 0.26, 1.1]} surge={s(0.65, 0.2) * f} mat="grafite" />
      <B pos={[1.6, 0.05, -1.6]} tam={[1.8, 0.42, 0.36]} surge={s(0.7, 0.2) * f} mat="grafite" />
      {/* a família */}
      {[0, 1, 2].map((i) => {
        const dentro = prog(t, c.p_familia - 0.7 + i * 0.15, 0.8, ease.inOut) * (1 - prog(t, c.v_vida - 0.2, 0.7));
        const x0 = 0.75 + i * 0.35;
        return <Boneco key={i} pos={[(x0 + (-1.75 + i * 0.36 - x0) * dentro) * KX, 0.05, 1.7 - i * 0.12 * (1 - dentro)]} rot={dentro > 0.5 ? 0.3 : -0.6} escala={i === 2 ? 0.28 : 0.4} surge={s(c.h_ninguem + i * 0.08, 0.3) * f} acende={Math.max(dentro, usados, lar) * 0.7} />;
      })}
      {/* o corretor e o cliente, fora da casa */}
      <Boneco pos={[0.35, 0, 2.75]} rot={2.9} escala={0.5} gravata surge={s(c.a_pergunte, 0.3) * f} pose={t > c.a_comodo - 0.2 && t < c.d_certo ? "aponta" : "pe"} acende={0.4} />
      <Boneco pos={[1.15, 0, 2.75]} rot={-2.9} escala={0.48} surge={s(c.a_pergunte + 0.15, 0.3) * f} acende={lar * 0.6} />
      <ConeLuz pos={[0.97, 0, 0]} alt={5} raio={1.7} p={lar * 0.6 * f} verde={lar} />
      <ConeLuz pos={[-0.97, 0, 1.05]} alt={5} raio={1.3} p={estar * 0.7 * f} verde={estar} />
      <ModulosSistema t={t} tl={tl} segPergunta="s7" segComente="s7" base={CTA_BASE} />
      <ConeLuz pos={CTA_BASE} alt={6.5} raio={2.6} p={prog(t, c.cta_quer + 0.3, 0.8)} verde={prog(t, c.cta_comment, 0.6)} />
    </>
  );
};

export const holofote = (t: number, c: Record<string, number>, tl: Timeline) => {
  if (t >= c.cta_quer) return { pos: [CTA_BASE[0] + 0.4, 7.5, CTA_BASE[2] + 2.4] as V3, alvo: CTA_BASE, intensidade: prog(t, c.cta_quer + 0.3, 0.8) };
  return { pos: [0, 9, 5] as V3, alvo: [0, 0, 0] as V3, intensidade: 0.6 * prog(t, 0.2, 0.6) };
};

export const placas = (t: number, c: Record<string, number>, _tl: Timeline): PlacaDef[] => {
  const ate = (de: number, fim: number) => prog(t, de, 0.35) * (1 - prog(t, fim, 0.3));
  const S: V3 = [-0.75, 1.25, 0.9];
  return [
    { id: "fech", pos: S, texto: "FECHADA", tom: "alerta", p: ate(c.h_ninguem - 0.1, c.t_frente - 0.3) },
    { id: "moveis", pos: S, texto: "OS MELHORES MÓVEIS", tom: "neutra", p: ate(c.t_moveis - 0.1, c.t_domingos - 0.2) },
    { id: "dom", pos: S, texto: "DOMINGO E VISITA FORMAL", tom: "neutra", p: ate(c.t_domingos - 0.1, c.p_novecentos - 0.3) },
    { id: "nome", pos: S, texto: "SALA DE ESTAR", tom: "acento", p: ate(c.p_estar - 0.1, c.v_planta - 0.2) },
    { id: "plan", pos: [0, 1.2, 0], texto: "4 CÔMODOS NA PLANTA", tom: "neutra", p: ate(c.v_comodos - 0.1, c.v_usados - 0.2) },
    { id: "uso", pos: [0.6, 1.2, 0], texto: "3 USADOS NA VIDA", tom: "acento", p: ate(c.v_usados - 0.1, c.a_pergunte - 0.2) },
    { id: "perg", pos: S, texto: "QUAL FICA FECHADO HOJE?", tom: "alerta", p: ate(c.a_fechado - 0.1, c.a_pagar - 0.3) },
    { id: "pagar", pos: S, texto: "NÃO PRECISA PAGAR DE NOVO", tom: "alerta", p: ate(c.a_pagar - 0.1, c.d_certo - 0.4) },
    { id: "certo", pos: [0.6, 1.2, 0], texto: "TODOS EM USO", tom: "acento", p: ate(c.d_usar - 0.1, c.cta_quer) },
  ];
};
