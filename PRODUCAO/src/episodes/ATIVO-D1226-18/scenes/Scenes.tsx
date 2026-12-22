import React from "react";
import type { Timeline } from "../../types";
import { F } from "../../../theme";
import { A, aa, Bolha, CamNoir, Figura, Halo, Holofote, Icone, NOIR, Pilula, TituloNoir, ease, luz, prog } from "../../../estilos/pictograma";

/**
 * ATIVO-D1226-18 — "A caixa do dia seguinte" (grade 26/12/2026 · 18h · HISTÓRIA QUE ENSINA · Pictograma).
 * Sem corte seco: a folhinha 26 DEZ e a caixa de Natal amarrada → o patrão entrega a caixa a quem trabalhou no Natal
 * (empregado, carteiro, entregador), figuras que quase ninguém via → travelling: o prédio das vendas do ano, com o porteiro,
 * o zelador e o colega acendendo um a um → as mensagens com nome e motivo → a porta que abre de novo.
 * Fontes: National Geographic, History.com, OED; origem disputada ("uma das explicações mais conhecidas").
 */
const CHAO = 1180;
type P = { t: number; tl: Timeline };
const Svg: React.FC<{ children: React.ReactNode }> = ({ children }) => <svg width={1080} height={1920} style={{ position: "absolute", left: 0, top: 0, overflow: "visible" }}>{children}</svg>;
const L = "rgba(244,244,242,0.75)";
const Chao: React.FC = () => <line x1={-400} y1={CHAO} x2={1480} y2={CHAO} stroke="rgba(244,244,242,0.3)" strokeWidth={2} strokeDasharray="3 9" />;

/** A caixa de Natal amarrada. */
const Caixa: React.FC<{ x: number; y: number; s?: number; p: number; cor?: string }> = ({ x, y, s = 1, p, cor = NOIR.branco }) => (
  <g transform={`translate(${x} ${y}) scale(${s * (0.7 + 0.3 * p)})`} opacity={p} fill="none" stroke={cor} strokeWidth={4} strokeLinejoin="round">
    <rect x={-60} y={-46} width={120} height={92} rx={6} />
    <rect x={-68} y={-62} width={136} height={22} rx={4} />
    <line x1={0} y1={-62} x2={0} y2={46} />
    <path d="M0 -62 q-26 -30 -38 -8 q8 12 38 8 q26 -30 38 -8 q-8 12 -38 8" />
  </g>
);
/** Folhinha 26 DEZ. */
const Folhinha: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => (
  <g opacity={p}>
    <rect x={x - 90} y={y - 100} width={180} height={200} rx={14} fill="rgba(8,8,8,0.95)" stroke={L} strokeWidth={4} />
    <rect x={x - 90} y={y - 100} width={180} height={52} rx={14} fill={aa(0.18)} stroke={A.hex} strokeWidth={3} />
    <text x={x} y={y - 62} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={28} fill={A.hex}>DEZ</text>
    <text x={x} y={y + 62} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={96} fill={NOIR.branco}>26</text>
  </g>
);

/* ------------------------------------------------------------ 1 · a caixa ------------------------------------------------------------ */
const QUEM: { x: number; rot: string; cue: string; item?: "pasta" | "chave" | "celular" }[] = [
  { x: 480, rot: "EMPREGADOS", cue: "p_empregados" },
  { x: 680, rot: "CARTEIROS", cue: "p_carteiros", item: "pasta" },
  { x: 860, rot: "ENTREGADORES", cue: "p_entregadores", item: "pasta" },
];
export const Origem: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const on = 1 - prog(t, c.v_vendas - 0.8, 0.5);
  if (on <= 0.001) return null;
  const cena = luz(t, 0.05, 99, 0.6);
  const folha = prog(t, c.h_dezembro - 0.3, 0.5, ease.out) * (1 - prog(t, c.t_explicacoes - 0.4, 0.5));
  const caixa = prog(t, c.h_caixa - 0.2, 0.5, ease.out);
  const patrao = prog(t, c.t_patroes - 0.3, 0.5);
  const entrega = prog(t, c.t_presentes - 0.2, c.t_natal - c.t_presentes + 0.6, ease.inOut);
  const ninguem = prog(t, c.p_funcionar - 0.2, 0.6);
  const xCaixa = 540 + (480 - 540) * entrega - 220 * patrao * (1 - entrega);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} push={0.004} keys={[{ t: 0, s: 1.08, y: 30 }, { t: c.h_caixa, s: 1.0, e: ease.out }, { t: c.t_patroes, s: 1.02, x: 80, e: ease.inOut }, { t: c.p_empregados, s: 1.0, x: -100, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={620} p={0.6 * cena} />
          <Folhinha x={540} y={680} p={folha} />
          <Caixa x={xCaixa} y={patrao > 0.5 ? 1010 : 940} s={1.1} p={caixa} cor={entrega > 0.5 ? A.hex : NOIR.branco} />
          <Figura t={t} x={240} y={CHAO} s={0.58} pose={patrao > 0.5 && entrega < 0.95 ? "apontando" : "pe"} tom="luz" p={patrao} />
          {QUEM.map((q, i) => {
            const k = Math.max(prog(t, c.t_natal - 0.2 + i * 0.12, 0.5), prog(t, c[q.cue] - 0.2, 0.4));
            return <Figura key={q.rot} t={t} x={q.x} y={CHAO} s={0.5} pose="pe" tom={ninguem > 0.5 ? "cinza" : "luz"} flip item={q.item} p={k} fase={i} />;
          })}
          {entrega > 0.5 ? <Halo x={540} y={1010} r={140} p={0.25} cor={A.hex} /> : null}
        </Svg>
        <Pilula t={t} at={c.h_boxing - 0.1} ate={c.t_explicacoes - 0.3} x={540} y={830} texto="BOXING DAY · INGLATERRA" tom="branco" size={26} />
        <Pilula t={t} at={c.t_explicacoes - 0.1} ate={c.p_empregados - 0.3} x={540} y={760} texto="UMA DAS EXPLICAÇÕES MAIS CONHECIDAS" tom="cinza" size={26} />
        {QUEM.map((q, i) => <Pilula key={q.rot} t={t} at={c[q.cue] - 0.1} ate={i < 2 ? c[QUEM[i + 1].cue] - 0.15 : c.p_via - 0.3} x={540} y={760} texto={q.rot} tom="branco" size={28} />)}
        <Pilula t={t} at={c.p_via - 0.2} ate={c.v_vendas - 0.9} x={540} y={760} texto="QUASE NINGUÉM VIA" tom="cinza" size={28} />
      </CamNoir>
      <TituloNoir t={t} at={0.05} ate={c.t_explicacoes - 0.5} linhas={[{ texto: "26 DE DEZEMBRO", size: 64 }, { texto: "O DIA DA CAIXA", cor: "verde", size: 88 }]} top={290} />
      <TituloNoir t={t} at={c.t_explicacoes - 0.35} ate={c.p_empregados - 0.4} linhas={[{ texto: "UMA CAIXA PARA", size: 62 }, { texto: "QUEM TRABALHOU NO NATAL", cor: "verde", size: 60 }]} top={290} />
      <TituloNoir t={t} at={c.p_empregados - 0.25} ate={c.v_vendas - 0.8} linhas={[{ texto: "QUEM FAZIA A CASA", size: 62 }, { texto: "FUNCIONAR", cor: "verde", size: 88 }]} top={290} />
    </div>
  );
};

/* ------------------------------------------------------------ 2 · os bastidores das vendas ------------------------------------------------------------ */
const BAST: { x: number; rot: string; fez: string; cue: string; item?: "pasta" | "chave" | "celular" }[] = [
  { x: 220, rot: "PORTEIRO", fez: "ABRIU FORA DO HORÁRIO", cue: "a_porteiro", item: "chave" },
  { x: 540, rot: "ZELADOR", fez: "MOSTROU A CAIXA D'ÁGUA", cue: "a_zelador" },
  { x: 840, rot: "COLEGA", fez: "INDICOU O CLIENTE", cue: "a_colega", item: "celular" },
];
export const Bastidores: React.FC<P> = ({ t, tl }) => {
  const c = tl.cues;
  const ini = c.v_vendas - 0.8;
  const on = luz(t, ini, c.cta_quer - 0.2, 0.6, 0.45);
  if (on <= 0.001) return null;
  const predio = prog(t, ini + 0.2, 0.6, ease.out);
  const msgs = prog(t, c.a_mande - 0.2, 0.5);
  const fim = prog(t, c.d_agradecer - 0.3, 0.6);
  const porta = prog(t, c.d_porta - 0.2, 0.7, ease.inOut);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: on }}>
      <CamNoir t={t} t0={ini} push={0.005} keys={[{ t: ini, s: 1.08, y: -40 }, { t: c.v_aparecer, s: 1.0, e: ease.inOut }, { t: c.a_mande, s: 1.03, y: -20, e: ease.inOut }, { t: c.d_agradecer, s: 1.0, e: ease.inOut }]}>
        <Svg>
          <Chao />
          <Holofote x={540} chao={CHAO} w={960} p={0.55} cor={fim > 0.5 ? A.hex : "#FFFFFF"} />
          {fim > 0.01 ? <Halo x={540} y={860} r={380} p={0.2 * fim} cor={A.hex} /> : null}
          <Icone nome="predio" x={540} y={640} r={100} tom={fim > 0.5 ? "verde" : "branco"} p={predio * (1 - 0.7 * msgs)} />
          {/* a porta que abre de novo */}
          {fim > 0.01 ? (
            <g opacity={fim}>
              <rect x={480} y={520} width={120} height={220} rx={4} fill="none" stroke={L} strokeWidth={4} />
              <path d={`M480 520 L ${480 + 120 * (1 - 0.6 * porta)} ${520 + 18 * porta} L ${480 + 120 * (1 - 0.6 * porta)} ${740 - 18 * porta} L 480 740 Z`} fill={aa(0.12)} stroke={A.hex} strokeWidth={4} />
            </g>
          ) : null}
          {BAST.map((b, i) => {
            const k = prog(t, c[b.cue] - 0.2, 0.4);
            return (
              <g key={b.rot}>
                <Figura t={t} x={b.x} y={CHAO} s={0.5} pose={k > 0.5 && msgs > 0.5 ? "comemorando" : "pe"} tom={k > 0.5 ? "luz" : "cinza"} item={b.item} p={Math.max(0.35 * predio, k)} fase={i} flip={i === 2} />
                {k > 0.5 ? <Halo x={b.x} y={1000} r={150} p={0.18 * k} cor={A.hex} /> : null}
              </g>
            );
          })}
        </Svg>
        {BAST.map((b) => <Pilula key={b.rot} t={t} at={c[b.cue] - 0.1} ate={c.cta_quer - 0.3} x={b.x} y={1218} texto={b.rot} tom="verde" size={24} />)}
        {BAST.map((b, i) => <Pilula key={b.fez} t={t} at={c[b.cue] - 0.05} ate={i < 2 ? c[BAST[i + 1].cue] - 0.25 : c.a_mande - 0.3} x={540} y={830} texto={b.fez} tom="branco" size={26} />)}
        <Bolha t={t} at={c.a_mensagem - 0.1} ate={c.d_agradecer - 0.3} x={120} y={830} texto="OBRIGADO POR ABRIR O PRÉDIO" lado="esq" tom="verde" size={26} />
        <Bolha t={t} at={c.a_mensagem + 0.3} ate={c.d_agradecer - 0.3} x={960} y={960} texto="OBRIGADO PELA INDICAÇÃO" lado="dir" tom="verde" size={26} />
      </CamNoir>
      <TituloNoir t={t} at={ini + 0.2} ate={c.a_porteiro - 0.4} linhas={[{ texto: "AS SUAS VENDAS", size: 62 }, { texto: "TÊM BASTIDORES", cor: "verde", size: 84 }]} top={290} />
      <TituloNoir t={t} at={c.a_porteiro - 0.25} ate={c.d_agradecer - 0.4} linhas={[{ texto: "UMA MENSAGEM HOJE", size: 60 }, { texto: "COM O NOME E O MOTIVO", cor: "verde", size: 64 }]} top={290} />
      <TituloNoir t={t} at={c.d_agradecer - 0.25} ate={c.cta_quer - 0.2} linhas={[{ texto: "AGRADECER COM MOTIVO", size: 60 }, { texto: "ABRE A PORTA DE NOVO", cor: "verde", size: 70 }]} top={290} />
    </div>
  );
};
