import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import {
  Balao, Calendario, CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Pasta, Personagem, Pop, Proibido, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D1217-21 — "Segura pra mim" (grade 17/12/2026 · 21h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O cliente pede: SEGURA PRA MIM ATÉ SEGUNDA? → o corretor diz SIM → no sábado, outro comprador chega com a proposta e o
 * proprietário aceita: VENDIDO → promessa não segura (proibido); quem decide é o proprietário, com o papel → o que segura é
 * a proposta → proposta por escrito: VALOR, PRAZO, CONDIÇÕES, ao proprietário → quem promete o que não controla perde o
 * cliente e a venda. Situação de rotina; personagens ilustrativos.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = 1.62;
  const tB = c.s_proposta - 0.95;
  const tC = c.p_promessa - 1.5;
  const tD = c.v_segura - 0.4;
  const tE = c.v_proposta + 0.75;
  const tF = c.d_promete - 0.4;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o pedido", a: 0, b: tA, clima: "pergunta", vin: 0.84, push: 0.012, hits: [c.h_segura, c.h_segunda], punch: [{ at: c.h_segunda, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={780} p={pop(t, 0)} />
          <Personagem t={t} x={290} y={FLOOR} s={0.74} v={VIS.comprador} seed={1} humor="feliz" fala={t < 1.5} braco={gesto(t, c.h_segura, 10, 120)} />
          <Personagem t={t} x={800} y={FLOOR} s={0.74} v={VIS.A} acentos={ac} flip humor="neutro" />
          <Pop t={t} at={c.h_segunda - 0.1} x={560} y={730}><Calendario mes="SEGUNDA" /></Pop>
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.h_segura - 0.15} x={540} y={480} texto="SEGURA PRA MIM?" cor="white" size={46} />,
      selo: (t) => <Selo t={t} at={0.1} texto="O PEDIDO" />,
    },
    {
      id: "2 o sim", a: tA, b: tB, clima: "pergunta", vin: 0.84, hits: [c.s_sim, c.s_sabado], punch: [{ at: c.s_sim, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={760} chao={FLOOR} w={640} p={0.85} />
          <Personagem t={t} x={260} y={FLOOR} s={0.7} v={VIS.comprador} seed={1} humor="feliz" />
          <Personagem t={t} x={780} y={FLOOR} s={0.76} v={VIS.A} acentos={ac} flip humor="feliz" fala={t > c.s_sim - 0.2 && t < c.s_sim + 0.5} braco={gesto(t, c.s_sim - 0.1, 10, 140)} />
          <Pop t={t} at={c.s_sim - 0.1} x={800} y={760}><g transform="scale(1.3)"><Balao texto="SIM!" w={220} /></g></Pop>
          <Pop t={t} at={c.s_sabado - 0.1} x={290} y={730}><Calendario mes="SÁBADO" /></Pop>
        </>
      ),
      html: (t) => <Etiqueta t={t} at={tA + 0.1} x={540} y={480} texto="O CORRETOR DISSE QUE SIM" cor="white" size={42} />,
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="A PROMESSA" cor="red" />,
    },
    {
      id: "3 o sábado", a: tB, b: tC, clima: "conflito", vin: 0.86, push: 0.012, hits: [c.s_proposta, c.s_aceitou], punch: [{ at: c.s_aceitou, s: 1.08 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={820} cor="#FFD9D4" p={0.75} />
          <Personagem t={t} x={280} y={FLOOR} s={0.74} v={VIS.B} seed={3} humor="feliz" braco={gesto(t, c.s_proposta - 0.2, 10, 95)} />
          <Personagem t={t} x={810} y={FLOOR} s={0.74} v={VIS.lider} seed={4} flip humor={t > c.s_aceitou - 0.2 ? "feliz" : "neutro"} braco={gesto(t, c.s_aceitou - 0.1, 10, 120)} />
          <Pop t={t} at={c.s_proposta - 0.15} x={540 + 110 * Math.min(1, Math.max(0, (t - c.s_proposta) / 1.2))} y={1180}><Pasta s={1.3} label="PROPOSTA" /></Pop>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.s_proposta - 0.3} x={540} y={480} texto="OUTRA PROPOSTA" cor="red" size={44} />
          <Carimbo t={t} at={c.s_aceitou - 0.1} x={540} y={690} texto="VENDIDO" cor="red" size={78} rot={-6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="NO SÁBADO" cor="red" />,
      flash: c.s_aceitou - 0.05,
    },
    {
      id: "4 promessa × papel", a: tC, b: tD, clima: "pergunta", vin: 0.86, hits: [c.p_promessa, c.p_decide, c.p_papel], punch: [{ at: c.p_promessa, s: 1.05 }, { at: c.p_papel, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={t < c.p_decide - 0.2 ? 300 : 800} chao={FLOOR} w={620} p={0.85} />
          <Personagem t={t} x={280} y={FLOOR} s={0.74} v={VIS.A} acentos={ac} humor={t < c.p_decide - 0.2 ? "triste" : "neutro"} />
          {t < c.p_decide - 0.2 ? (
            <>
              <Pop t={t} at={tC + 0.1} x={560} y={760}><g transform="scale(1.2)"><Balao texto="PROMESSA" w={440} size={58} /></g></Pop>
              <Proibido t={t} at={c.p_promessa - 0.05} x={560} y={740} r={190} />
            </>
          ) : (
            <>
              <Pop t={t} at={c.p_decide - 0.2} x={800} y={FLOOR}><Personagem t={t} x={0} y={0} s={0.76} v={VIS.lider} seed={4} flip humor="neutro" braco={gesto(t, c.p_papel - 0.2, 10, 100)} /></Pop>
              <Pop t={t} at={c.p_papel - 0.15} x={620} y={1170}><Pasta s={1.1} label="NO PAPEL" /></Pop>
            </>
          )}
        </>
      ),
      html: (t) => (
        <>
          {t < c.p_decide - 0.2 ? <Etiqueta t={t} at={tC + 0.1} x={540} y={480} texto="NINGUÉM SEGURA COM PROMESSA" cor="red" size={38} /> : null}
          {t >= c.p_decide - 0.2 ? <Etiqueta t={t} at={c.p_decide - 0.2} x={540} y={480} texto="QUEM DECIDE: O PROPRIETÁRIO" cor="white" size={38} /> : null}
          {t >= c.p_decide - 0.2 ? <Carimbo t={t} at={c.p_papel - 0.1} x={540} y={690} texto="COM O QUE ESTÁ NO PAPEL" cor="white" size={44} rot={-4} /> : null}
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A REGRA" />,
    },
    {
      id: "5 a virada", a: tD, b: tE, clima: "explica", vin: 0.72, push: 0.014, hits: [c.v_segura, c.v_proposta], punch: [{ at: c.v_proposta, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={820} cor={aa(1)} p={0.6} />
          <Pop t={t} at={tD + 0.15} x={540} y={1260}><Pasta s={2.6} label="PROPOSTA" /></Pop>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.v_segura - 0.3} x={540} y={480} texto="O QUE SEGURA" cor="white" size={44} />
          <Carimbo t={t} at={c.v_proposta - 0.1} x={540} y={690} texto="É A PROPOSTA" cor="green" size={70} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "6 por escrito", a: tE, b: tF, clima: "ganho", vin: 0.68, push: 0.008, hits: [c.a_escrito, c.a_valor, c.a_prazo, c.a_condicoes], punch: [{ at: c.a_condicoes, s: 1.04 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={780} cor={aa(1)} />
          <Pop t={t} at={c.a_escrito - 0.25} x={560} y={690}><g transform="scale(0.6)">
            <Checklist t={t} titulo="PROPOSTA POR ESCRITO" w={760} itens={[{ k: "VALOR", at: c.a_valor - 0.05 }, { k: "PRAZO", at: c.a_prazo - 0.05 }, { k: "CONDIÇÕES", at: c.a_condicoes - 0.05 }, { k: "AO PROPRIETÁRIO", at: c.a_condicoes + 0.8 }]} />
          </g></Pop>
          <Personagem t={t} x={190} y={FLOOR} s={0.6} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.a_escrito - 0.2, 10, 130)} />
          <Personagem t={t} x={900} y={FLOOR} s={0.56} v={VIS.comprador} seed={1} flip humor="neutro" />
        </>
      ),
      html: (t) => (t < c.a_escrito - 0.3 ? <Etiqueta t={t} at={tE + 0.1} x={540} y={480} texto="PEDIU PARA SEGURAR?" cor="green" size={44} /> : null),
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="ORIENTE" cor="green" />,
    },
    {
      id: "7 o custo", a: tF, b: tFim, clima: "conflito", vin: 0.86, hits: [c.d_promete, c.d_controla, c.d_venda], punch: [{ at: c.d_venda, s: 1.07 }],
      svg: (t) => {
        const sai = Math.min(1, Math.max(0, (t - (c.d_venda - 1.4)) / 1.2));
        return (
          <>
            <Holofote x={300} chao={FLOOR} w={600} cor="#FFD9D4" p={0.8} />
            <Personagem t={t} x={290} y={FLOOR} s={0.74} v={VIS.A} acentos={ac} humor="triste" />
            <Personagem t={t} x={780 + sai * 380} y={FLOOR} s={0.7} v={VIS.comprador} seed={1} humor="bravo" />
          </>
        );
      },
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.d_promete - 0.3} x={540} y={480} texto="PROMETEU O QUE NÃO CONTROLA" cor="red" size={38} />
          <Carimbo t={t} at={c.d_venda - 0.7} x={540} y={690} texto="PERDE O CLIENTE E A VENDA" cor="red" size={46} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tF + 0.05} texto="O CUSTO" cor="red" />,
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
