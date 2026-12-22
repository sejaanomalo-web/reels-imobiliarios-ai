import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { C, type AtmosferaNome } from "../../../theme";
import {
  Bloco, Boneco, ConeLuz, Instituicao, ModulosSistema, Poeira, Predio,
  camAt, ease, prog, sp, type Cam, type Capitulo, type PlacaDef, type V3,
} from "../../../estilos/maquete";

/**
 * ATIVO-D1228-08 — "A segunda anuidade" (grade 28/12/2026 · 08h · AGORA · Maquete 3D).
 * Dois estados (dois tabuleiros de argila) e a linha da divisa acesa; um Creci em cada lado; o corretor atravessa com duas
 * pilhas de moedas → a segunda pilha afunda (DISPENSADA) e fica uma moedinha (EMOLUMENTO) → a inscrição continua (a ficha
 * acende no Creci de destino) → a ampulheta de 4 MESES (licença eventual) e a imobiliária que ganha um segundo prédio (FILIAL)
 * → o corretor leva a certidão de um Creci ao outro → o primeiro anúncio acende do outro lado.
 * Fontes: Cofeci (11/12/2026; Resolução 1.582/2026, DOU 10/12) e Creci-PB (21/12/2026). Maquete ilustrativa.
 */
const G: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: A.hex }}>{children}</span>;
const R: React.FC<{ children: React.ReactNode }> = ({ children }) => <span style={{ color: C.warn }}>{children}</span>;
const ORIG: V3 = [-2.6, 0, -0.6];
const DEST: V3 = [2.6, 0, -0.6];
const CTA_BASE: V3 = [30, 0, -12];
const ini = (tl: Timeline, id: string) => tl.scenes.find((s) => s.id === id)?.start ?? 0;

export const capitulos = (c: Record<string, number>, tl: Timeline): (Capitulo & { atm: AtmosferaNome })[] => [
  { de: 0, atm: "dados", chip: "AGORA", titulo: <>Duas anuidades? <G>Não mais</G></> },
  { de: ini(tl, "fato") + 0.1, atm: "dados", chip: "COFECI · 10/12/2026", titulo: <>Inscrição secundária <G>sem anuidade</G></> },
  { de: ini(tl, "regra") + 0.1, atm: "explicacao", chip: "O QUE MUDA", titulo: <>Só o <G>emolumento</G></> },
  { de: ini(tl, "virada") + 0.1, atm: "dilema", chip: "AS EXCEÇÕES", titulo: <>Licença de 4 meses <R>e filial</R></> },
  { de: ini(tl, "acao") + 0.1, atm: "explicacao", chip: "O MÉTODO", titulo: <>Inscrição <G>antes do anúncio</G></> },
  { de: ini(tl, "desfecho") + 0.1, atm: "solucao", chip: "O RESULTADO", titulo: <>O registro <G>continua valendo</G></> },
  { de: c.cta_quer - 0.1, atm: "explicacao", chip: "SEU SISTEMA", titulo: <>Um sistema <G>personalizado</G></> },
  { de: c.cta_comment - 0.3, atm: "solucao", chip: "SEU SISTEMA" },
];

const deriva = (t: number, c: Record<string, number>, cam: Cam): Cam => {
  const k = 1 - prog(t, c.cta_quer - 0.3, 0.8);
  return { ...cam, pos: [cam.pos[0] + k * 0.35 * Math.sin(t * 0.41), cam.pos[1] + k * 0.18 * Math.sin(t * 0.33 + 1), cam.pos[2] - k * 0.3 * Math.sin(t * 0.27 + 0.5)] };
};
const est = (x: number, d = 12.5, z = 0.4, y = 5.2, ay = 1.3): { pos: V3; alvo: V3 } => ({ pos: [x + 0.4, y, d], alvo: [x, ay, z] });
export const camera = (t: number, c: Record<string, number>, tl: Timeline): Cam => deriva(t, c, camAt(t, [
  { t: 0, ...est(0, 14.5, -0.6, 7.6, 0.6), fov: 40 },
  { t: c.h_anuidades - 0.3, ...est(0, 10.5, 0.4, 5.0, 0.8), fov: 40, e: ease.inOut },
  { t: c.t_cofeci - 0.3, ...est(0, 13.0, -0.4, 6.6, 0.8), fov: 40, e: ease.inOut },
  { t: c.p_emolumento - 0.3, ...est(1.2, 9.5, 0.6, 4.6, 0.8), fov: 40, e: ease.inOut },
  { t: c.v_licenca - 0.3, ...est(0, 11.5, 0.2, 5.6, 0.8), fov: 40, e: ease.inOut },
  { t: c.v_filial - 0.3, ...est(-1.6, 10.5, 1.0, 5.0, 0.8), fov: 40, e: ease.inOut },
  { t: c.a_certidao - 0.3, ...est(0, 12.0, 0, 6.0, 0.8), fov: 40, e: ease.inOut },
  { t: c.a_anuncio - 0.3, ...est(2.2, 9.5, 0.8, 4.6, 0.9), fov: 40, e: ease.inOut },
  { t: c.cta_quer - 0.3, ...est(1.6, 11.0, 0.4, 5.4, 0.9), fov: 40 },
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

/** Pilha de moedas (cilindros achatados aproximados por blocos baixos). */
const Pilha: React.FC<{ pos: V3; n: number; surge: number; afunda?: number; mat?: "argila" | "aceso" | "alerta" | "grafite" }> = ({ pos, n, surge, afunda = 0, mat = "argila" }) => (
  <>
    {Array.from({ length: n }, (_, i) => (
      <Bloco key={i} pos={[pos[0], pos[1] + i * 0.12 - afunda * (n * 0.12 + 0.1), pos[2]]} tam={[0.5, 0.1, 0.5]} rot={i * 0.3} surge={surge * (afunda > 0.98 ? 0.0001 : 1)} mat={mat} />
    ))}
  </>
);

export const Maquete3D: React.FC<{ t: number; tl: Timeline }> = ({ t, tl }) => {
  const c = tl.cues;
  const s = (at: number, d = 0.35) => sp(t, at - d, { damping: 12, stiffness: 170 });
  const fimCena = 1 - prog(t, c.cta_quer + 0.4, 0.5);
  const divisa = prog(t, c.h_divisa - 0.2, 0.6);
  const anda = prog(t, c.h_duas - 0.2, c.h_creci - c.h_duas + 0.4, ease.inOut);
  const afunda = prog(t, c.h_nao - 0.15, 0.7, ease.inOut);
  const ficha = prog(t, c.p_obrigatoria - 0.2, 0.5);
  const leva = prog(t, c.a_certidao - 0.2, c.a_inscricao - c.a_certidao + 0.4, ease.inOut);
  const anuncio = prog(t, c.a_anuncio - 0.2, 0.6);
  const bx = -1.2 + 2.4 * anda;
  return (
    <>
      <Poeira t={t} centro={[0, 2, 0]} n={22} />
      {/* os dois estados */}
      <Bloco pos={[-3.1, 0, -0.2]} tam={[5.9, 0.04, 6.5]} surge={s(0.05, 0.2) * fimCena} mat="grafite" />
      <Bloco pos={[3.1, 0, -0.2]} tam={[5.9, 0.04, 6.5]} surge={s(0.12, 0.2) * fimCena} mat="grafite" />
      {/* a divisa */}
      <Bloco pos={[0, 0, -0.2]} tam={[0.08, 0.06, 6.5]} surge={divisa * fimCena} mat="aceso" acende={divisa} />
      {/* um Creci de cada lado */}
      <Instituicao pos={ORIG} escala={0.7} surge={s(c.h_creci, 0.3) * fimCena} />
      <Instituicao pos={DEST} escala={0.7} surge={s(c.h_creci + 0.1, 0.3) * fimCena} acende={ficha} />
      {/* o corretor e as duas anuidades */}
      <Boneco pos={[bx, 0, 1.4]} rot={-1.2} escala={0.5} gravata surge={s(c.h_divisa, 0.3) * fimCena} acende={prog(t, c.a_atende - 0.2, 0.5)} pose={t > c.a_certidao ? "aponta" : "pe"} />
      <Pilha pos={[bx - 0.5, 0, 2.2]} n={4} surge={s(c.h_anuidades, 0.3) * fimCena} />
      <Pilha pos={[bx + 0.5, 0, 2.2]} n={4} surge={s(c.h_anuidades + 0.1, 0.3) * fimCena} afunda={afunda} mat={afunda > 0.05 && afunda < 0.98 ? "alerta" : "argila"} />
      {/* o emolumento: uma moeda só */}
      <Bloco pos={[bx + 0.5, 0, 2.2]} tam={[0.5, 0.1, 0.5]} surge={s(c.p_emolumento, 0.3) * fimCena} mat="aceso" acende={0.6} />
      {/* a ficha da inscrição no Creci de destino */}
      <Bloco pos={[DEST[0], 0, 0.9]} tam={[0.7, 0.9, 0.08]} surge={s(c.p_inscricao, 0.3) * fimCena} mat={ficha > 0.5 ? "aceso" : "argila"} acende={ficha} />
      {/* a ampulheta da licença eventual */}
      <Bloco pos={[0.9, 0, 2.6]} tam={[0.5, 0.06, 0.5]} surge={s(c.v_licenca, 0.3) * fimCena * (1 - prog(t, c.a_atende - 0.3, 0.4))} mat="argila" />
      <Bloco pos={[0.9, 0.06, 2.6]} tam={[0.16, 0.9, 0.16]} surge={s(c.v_quatro, 0.3) * fimCena * (1 - prog(t, c.a_atende - 0.3, 0.4))} mat="aceso" acende={0.5} />
      <Bloco pos={[0.9, 0.96, 2.6]} tam={[0.5, 0.06, 0.5]} surge={s(c.v_quatro, 0.3) * fimCena * (1 - prog(t, c.a_atende - 0.3, 0.4))} mat="argila" />
      {/* a imobiliária e a filial */}
      <Predio pos={[-3.6, 0, 1.6]} andares={3} escala={0.5} surge={s(c.v_imobiliaria, 0.3) * fimCena} />
      <Predio pos={[3.6, 0, 1.6]} andares={3} escala={0.5} surge={s(c.v_filial, 0.3) * fimCena} acende={prog(t, c.v_filial, 0.5)} />
      {/* a certidão viajando de um Creci ao outro */}
      <Bloco pos={[ORIG[0] + (DEST[0] - ORIG[0]) * leva, 1.6 + Math.sin(leva * Math.PI) * 0.8, ORIG[2] + 0.6]} tam={[0.5, 0.06, 0.7]} surge={prog(t, c.a_certidao - 0.25, 0.2) * (1 - prog(t, c.a_primeiro, 0.3)) * fimCena} mat="aceso" acende={1} />
      {/* o primeiro anúncio do outro lado */}
      <Bloco pos={[2.0, 0, 2.6]} tam={[0.9, 0.6, 0.08]} surge={s(c.a_anuncio, 0.3) * fimCena} mat={anuncio > 0.5 ? "aceso" : "argila"} acende={anuncio} />
      <ConeLuz pos={DEST} alt={5} raio={1.4} p={prog(t, c.d_registro - 0.2, 0.6) * fimCena} verde={1} />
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
    { id: "divisa", pos: [0, 1.3, -0.6], texto: "A DIVISA", tom: "neutra", p: ate(c.h_divisa - 0.1, c.h_anuidades - 0.2) },
    { id: "duas", pos: [0, 1.5, 2.2], texto: "2 ANUIDADES", tom: "alerta", p: ate(c.h_anuidades - 0.1, c.h_nao - 0.2) },
    { id: "dispensa", pos: [0, 1.5, 2.2], texto: "SECUNDÁRIA SEM ANUIDADE", tom: "acento", p: ate(c.t_dispensa - 0.1, c.p_inscricao - 0.2) },
    { id: "obrig", pos: [DEST[0], 2.2, 0.9], texto: "INSCRIÇÃO CONTINUA OBRIGATÓRIA", tom: "neutra", p: ate(c.p_obrigatoria - 0.1, c.p_emolumento - 0.2) },
    { id: "emol", pos: [0.8, 1.3, 2.2], texto: "SÓ O EMOLUMENTO", tom: "acento", p: ate(c.p_emolumento - 0.1, c.p_tinha - 0.2) },
    { id: "tinha", pos: [0.8, 1.3, 2.2], texto: "VALE PARA QUEM JÁ TINHA", tom: "acento", p: ate(c.p_tinha - 0.1, c.v_pontual - 0.2) },
    { id: "licenca", pos: [0.9, 1.7, 2.6], texto: "LICENÇA EVENTUAL · 4 MESES", tom: "neutra", p: ate(c.v_licenca - 0.1, c.v_imobiliaria - 0.2) },
    { id: "filial", pos: [3.6, 2.4, 1.6], texto: "IMOBILIÁRIA: FILIAL", tom: "alerta", p: ate(c.v_filial - 0.15, c.a_atende - 0.2) },
    { id: "cert", pos: [0, 2.6, -0.4], texto: "CERTIDÃO DO SEU CRECI", tom: "acento", p: ate(c.a_certidao - 0.1, c.a_primeiro - 0.2) },
    { id: "antes", pos: [2.0, 1.5, 2.6], texto: "ANTES DO 1º ANÚNCIO", tom: "acento", p: ate(c.a_primeiro - 0.1, c.d_custo - 0.2) },
    { id: "valendo", pos: [DEST[0], 2.4, -0.6], texto: "O REGISTRO CONTINUA VALENDO", tom: "acento", p: ate(c.d_registro - 0.1, c.cta_quer) },
  ];
};
