import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import { C } from "../../../theme";
import {
  CamCartoon, Carimbo, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";
import { prog } from "../../../lib/anim";

/**
 * ATIVO-D1224-21 — "A mensagem de Natal" (grade 24/12/2026 · 21h · E SE…? · Cartoon explicativo).
 * O corretor com o celular: E SE A SUA MENSAGEM FOSSE LIDA ATÉ O FIM? → o celular do cliente enche de cartões iguais
 * (BOAS FESTAS!, encaminhado) → nenhum com o nome dele → no meio da pilha, uma mensagem com o nome acende → três linhas
 * que só cada um poderia receber (quem comprou, quem procura, o proprietário) → cartão igual se perde, mensagem com o
 * nome fica. Personagens, nomes e mensagens ilustrativos.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

/** O celular do cliente: a tela enche de cartões iguais; `nome` acende a mensagem pessoal no meio da pilha. */
const PX = 290, PY = 1060, PW = 500, PH = 500;
const Celular: React.FC<{ t: number; ini: number; n: number; cinza: number; nome: number }> = ({ t, ini, n, cinza, nome }) => (
  <g>
    <rect x={PX} y={PY} width={PW} height={PH + 40} rx={46} fill="#16181D" stroke="#0A0A0C" strokeWidth={8} />
    <rect x={PX + 22} y={PY + 30} width={PW - 44} height={PH - 20} rx={22} fill="#E9E2D6" />
    {Array.from({ length: 4 }).map((_, i) => {
      const k = pop(t, ini + i * (n / 4));
      if (k <= 0) return null;
      const y = PY + 50 + i * 112;
      const eu = i === 2 && nome > 0.5;
      return (
        <g key={i} transform={`translate(${PX + PW / 2} ${y + 46}) scale(${k}) translate(${-(PX + PW / 2)} ${-(y + 46)})`}>
          <rect x={PX + 44} y={y} width={PW - 88} height={92} rx={14} fill={eu ? aa(1) : cinza > 0.5 ? "#B9B4AA" : "#F4F5F7"} stroke="#16181D" strokeWidth={5} />
          {eu ? (
            <text x={PX + PW / 2} y={y + 58} textAnchor="middle" fontFamily="Manrope" fontWeight={800} fontSize={34} fill="#01290B">OI, PAULO!</text>
          ) : (
            <>
              <path d={`M${PX + 90} ${y + 26} l7 16 l17 1 l-13 11 l4 17 l-15 -9 l-15 9 l4 -17 l-13 -11 l17 -1 Z`} fill={cinza > 0.5 ? "#7A766E" : C.warn} />
              <text x={PX + 290} y={y + 58} textAnchor="middle" fontFamily="Manrope" fontWeight={800} fontSize={32} fill={cinza > 0.5 ? "#5A574F" : "#16181D"}>BOAS FESTAS!</text>
            </>
          )}
        </g>
      );
    })}
  </g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.c_monte - 0.5;
  const tB = c.n_nenhum - 0.5;
  const tC = c.v_separa - 0.5;
  const tD = c.a_comprou - 0.5;
  const tE = c.d_igual - 0.5;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 e se", a: 0, b: tA, clima: "pergunta", vin: 0.8, push: 0.012, hits: [c.h_unica, c.h_fim], punch: [{ at: c.h_fim, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={800} cor={aa(1)} p={pop(t, 0)} />
          <Personagem t={t} x={540} y={FLOOR} s={0.64} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.h_mensagem - 0.3, 10, 150)} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.h_mensagem - 0.2} x={540} y={490} texto="A SUA MENSAGEM DE NATAL" cor="white" size={42} />
          <Carimbo t={t} at={c.h_lesse - 0.1} x={540} y={680} texto="LIDA ATÉ O FIM?" cor="green" size={64} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="E SE…?" cor="green" />,
    },
    {
      id: "2 os cartoes", a: tA, b: tB, clima: "conflito", vin: 0.84, push: 0.012, hits: [c.c_iguais, c.c_encaminhados], punch: [{ at: c.c_lista, s: 1.05 }],
      svg: (t) => <Celular t={t} ini={tA + 0.2} n={c.c_texto - tA} cinza={0} nome={0} />,
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.c_imagem - 0.15} x={540} y={490} texto="A MESMA IMAGEM" cor="white" size={44} />
          <Etiqueta t={t} at={c.c_texto - 0.15} x={540} y={620} texto="O MESMO TEXTO" cor="white" size={44} />
          <Carimbo t={t} at={c.c_encaminhados - 0.05} x={540} y={800} texto="ENCAMINHADO" sub="PARA A LISTA INTEIRA" cor="red" size={56} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="HOJE" cor="red" />,
    },
    {
      id: "3 sem nome", a: tB, b: tC, clima: "tensao", vin: 0.86, push: 0.012, hits: [c.n_nome, c.n_vida], punch: [{ at: c.n_nome, s: 1.06 }],
      svg: (t) => <Celular t={t} ini={tB - 10} n={1} cinza={prog(t, c.n_nenhum - 0.2, 0.3)} nome={0} />,
      html: (t) => (
        <>
          <Carimbo t={t} at={c.n_nome - 0.1} x={540} y={560} texto="SEM O NOME DELE" cor="red" size={58} rot={-4} />
          <Carimbo t={t} at={c.n_vida - 0.1} x={540} y={760} texto="SEM A VIDA DELE" cor="red" size={58} rot={4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="O PROBLEMA" cor="red" />,
    },
    {
      id: "4 a linha", a: tC, b: tD, clima: "explica", vin: 0.8, push: 0.012, hits: [c.v_linha, c.v_receber], punch: [{ at: c.v_linha, s: 1.06 }],
      svg: (t) => <Celular t={t} ini={tC - 10} n={1} cinza={1} nome={prog(t, c.v_linha - 0.2, 0.3)} />,
      html: (t) => (
        <>
          <Etiqueta t={t} at={tC + 0.1} x={540} y={490} texto="O QUE SEPARA A SUA" cor="white" size={44} />
          <Carimbo t={t} at={c.v_linha - 0.05} x={540} y={690} texto="UMA LINHA SÓ DELE" cor="green" size={62} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 tres mensagens", a: tD, b: tE, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_comprou, c.a_procura, c.a_proprietario], punch: [{ at: c.a_proprietario, s: 1.04 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.8} />
          <Personagem t={t} x={240} y={FLOOR} s={0.56} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.a_comprou - 0.3, 10, 140)} />
          <Personagem t={t} x={540} y={FLOOR} s={0.52} v={VIS.comprador} seed={2} humor={t > c.a_procura ? "feliz" : "neutro"} />
          <Personagem t={t} x={840} y={FLOOR} s={0.54} v={VIS.B} seed={3} flip humor={t > c.a_obrigado ? "feliz" : "neutro"} olhar={-0.4} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.a_comprou - 0.15} x={540} y={470} texto="QUEM COMPROU: 1º NATAL NA CASA NOVA" cor="green" size={30} />
          <Etiqueta t={t} at={c.a_procura - 0.15} x={540} y={600} texto="QUEM PROCURA: EM JANEIRO, PERTO DA ESCOLA" cor="white" size={30} />
          <Etiqueta t={t} at={c.a_proprietario - 0.15} x={540} y={730} texto="PROPRIETÁRIO: OBRIGADO PELA CONFIANÇA" cor="white" size={30} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "6 fica", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_perde, c.d_fica], punch: [{ at: c.d_fica, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={540} y={FLOOR} s={0.62} v={VIS.comprador} seed={2} humor={t > c.d_nome - 0.2 ? "feliz" : "neutro"} braco={gesto(t, c.d_nome - 0.2, 10, 150)} />
        </>
      ),
      html: (t) => (
        <>
          <Carimbo t={t} at={c.d_perde - 0.1} x={540} y={540} texto="CARTÃO IGUAL SE PERDE" cor="red" size={50} rot={-3} />
          <Carimbo t={t} at={c.d_fica - 0.1} x={540} y={740} texto="COM O NOME DELE, FICA" cor="green" size={54} rot={3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_fica,
    },
  ];
};

export const Planos: React.FC<{ t: number; shots: Shot[] }> = ({ t, shots }) => {
  const s = shots.find((q) => t >= q.a && t < q.b);
  if (!s) return null;
  return (
    <>
      <Raios t={t} clima={s.clima} vin={s.vin} />
      <CamCartoon t={t} t0={s.a} push={s.push} punch={s.punch} hits={s.hits}>
        <svg width={1080} height={1920} style={{ position: "absolute", inset: 0, overflow: "visible" }}>{s.svg?.(t)}</svg>
        {s.html?.(t)}
      </CamCartoon>
      {s.selo?.(t)}
      {s.flash !== undefined ? <Flash t={t} at={s.flash} /> : null}
    </>
  );
};
