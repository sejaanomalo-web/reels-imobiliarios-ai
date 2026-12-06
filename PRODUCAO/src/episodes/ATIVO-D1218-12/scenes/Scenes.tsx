import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import {
  Balao, CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Pasta, Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D1218-12 — "Explica com as suas palavras" (grade 18/12/2026 · 12h · FORA DA BOLHA · Cartoon explicativo).
 * O corretor pergunta ENTENDEU? e o cliente diz SIM → na saúde existe um método contra isso: o paciente diz sim mesmo sem
 * entender → o médico pede que ele explique com as próprias palavras → quem explica mostra o que entendeu → antes da
 * proposta: ME CONTA COMO VOCÊ ENTENDEU (valor, entrada, parcelas) → o erro aparece na conversa, não na assinatura.
 * Método teach-back (AHRQ, Health Literacy Universal Precautions Toolkit). Personagens ilustrativos.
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
  const tA = c.s_saude - 0.35;
  const tB = c.m_medico - 0.7;
  const tC = c.v_explica - 0.5;
  const tD = c.a_proposta - 0.6;
  const tE = c.d_erro - 0.45;
  const tFim = c.cta_quer - 0.05;
  const sim2 = c.s_paciente - 0.2;
  const prop = c.m_proprias - 0.15;
  return [
    {
      id: "1 entendeu?", a: 0, b: tA, clima: "pergunta", vin: 0.84, push: 0.012, hits: [c.h_entendeu, c.h_sim], punch: [{ at: c.h_sim, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={800} p={pop(t, 0)} />
          <Personagem t={t} x={290} y={FLOOR} s={0.74} v={VIS.A} acentos={ac} humor="neutro" fala={t < c.h_entendeu + 0.5} braco={gesto(t, c.h_entendeu - 0.2, 10, 110)} />
          <Personagem t={t} x={800} y={FLOOR} s={0.74} v={VIS.comprador} seed={1} flip humor={t > c.h_sim - 0.2 ? "feliz" : "neutro"} fala={t > c.h_sim - 0.2 && t < c.h_sim + 0.4} />
          <Pop t={t} at={c.h_entendeu - 0.15} x={440} y={760}><g transform="scale(1.0)"><Balao texto="ENTENDEU?" w={420} size={56} /></g></Pop>
          <Pop t={t} at={c.h_sim - 0.1} x={780} y={760}><g transform="scale(1.3)"><Balao texto="SIM!" w={200} /></g></Pop>
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.h_todo - 0.2} x={540} y={480} texto="QUASE TODO MUNDO DIZ SIM" cor="white" size={42} />,
      selo: (t) => <Selo t={t} at={0.1} texto="A PERGUNTA" />,
    },
    {
      id: "2 na saúde", a: tA, b: tB, clima: "explica", vin: 0.8, push: 0.01, hits: [c.s_metodo, c.s_paciente], punch: [{ at: c.s_metodo, s: 1.05 }, { at: c.s_paciente, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={820} p={0.8} />
          <Personagem t={t} x={290} y={FLOOR} s={0.74} v={VIS.lider} seed={4} humor="neutro" braco={gesto(t, c.s_metodo - 0.2, 10, 120)} />
          <Personagem t={t} x={800} y={FLOOR} s={0.72} v={VIS.B} seed={3} flip humor={t > sim2 ? "feliz" : "neutro"} fala={t > sim2 && t < sim2 + 0.6} />
          {t > sim2 ? <Pop t={t} at={sim2} x={780} y={760}><g transform="scale(1.3)"><Balao texto="SIM!" w={200} /></g></Pop> : null}
          {t > sim2 + 1.4 ? <Pop t={t} at={sim2 + 1.4} x={330} y={760}><g transform="scale(1.3)"><Balao texto="?" w={130} /></g></Pop> : null}
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tA + 0.1} x={540} y={480} texto={t < sim2 ? "NA SAÚDE" : "MESMO SEM ENTENDER"} cor={t < sim2 ? "white" : "red"} size={44} />
          {t < sim2 ? <Carimbo t={t} at={c.s_metodo - 0.1} x={540} y={690} texto="EXISTE UM MÉTODO" cor="white" size={58} rot={-4} /> : null}
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="FORA DA BOLHA" />,
    },
    {
      id: "3 explique", a: tB, b: tC, clima: "explica", vin: 0.78, push: 0.012, hits: [c.m_explique, c.m_proprias], punch: [{ at: c.m_proprias, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={t < prop ? 290 : 800} chao={FLOOR} w={620} p={0.85} />
          <Personagem t={t} x={290} y={FLOOR} s={0.74} v={VIS.lider} seed={4} humor="feliz" fala={t > c.m_explique - 0.3 && t < c.m_explique + 0.5} braco={gesto(t, c.m_explique - 0.2, 10, 100)} />
          <Personagem t={t} x={800} y={FLOOR} s={0.72} v={VIS.B} seed={3} flip humor="neutro" fala={t > prop} braco={gesto(t, prop, 10, 120)} />
          {t < prop ? <Pop t={t} at={c.m_explique - 0.2} x={450} y={760}><g transform="scale(0.95)"><Balao texto="ME EXPLICA?" w={460} size={54} /></g></Pop> : null}
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tB + 0.1} x={540} y={480} texto="EM VEZ DE 'ENTENDEU?'" cor="white" size={42} />
          {t >= prop ? <Carimbo t={t} at={prop} x={540} y={690} texto="COM AS PRÓPRIAS PALAVRAS" cor="green" size={44} rot={-4} /> : null}
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "4 a virada", a: tC, b: tD, clima: "explica", vin: 0.72, push: 0.014, hits: [c.v_explica, c.v_mostra], punch: [{ at: c.v_mostra, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} cor={aa(1)} p={0.6} />
          <Personagem t={t} x={540} y={FLOOR} s={0.82} v={VIS.comprador} seed={1} humor="feliz" fala={t > c.v_explica - 0.2} braco={gesto(t, c.v_explica - 0.2, 10, 130)} bracoE={-40} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.v_explica - 0.3} x={540} y={480} texto="QUEM EXPLICA" cor="white" size={46} />
          <Carimbo t={t} at={c.v_mostra - 0.1} x={540} y={690} texto="MOSTRA O QUE ENTENDEU" cor="green" size={52} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 me conta", a: tD, b: tE, clima: "ganho", vin: 0.68, push: 0.008, hits: [c.a_conta, c.a_valor, c.a_entrada, c.a_parcelas], punch: [{ at: c.a_parcelas, s: 1.04 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={780} cor={aa(1)} />
          <Pop t={t} at={c.a_conta - 0.25} x={560} y={690}><g transform="scale(0.6)">
            <Checklist t={t} titulo="ME CONTA COMO ENTENDEU" w={760} itens={[{ k: "O VALOR", at: c.a_valor - 0.05 }, { k: "A ENTRADA", at: c.a_entrada - 0.05 }, { k: "AS PARCELAS", at: c.a_parcelas - 0.05 }]} />
          </g></Pop>
          <Personagem t={t} x={190} y={FLOOR} s={0.6} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.a_conta - 0.2, 10, 130)} />
          <Personagem t={t} x={900} y={FLOOR} s={0.56} v={VIS.comprador} seed={1} flip humor="neutro" fala={t > c.a_valor - 0.2} />
          <Pop t={t} at={tD + 0.1} x={545} y={1300}><Pasta s={1.0} label="PROPOSTA" /></Pop>
        </>
      ),
      html: (t) => (t < c.a_conta - 0.3 ? <Etiqueta t={t} at={tD + 0.1} x={540} y={480} texto="ANTES DA PROPOSTA" cor="green" size={44} /> : null),
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="NA PRÁTICA" cor="green" />,
    },
    {
      id: "6 na conversa", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_erro, c.d_conversa, c.d_assinatura], punch: [{ at: c.d_conversa, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={820} cor={aa(1)} p={0.8} />
          <Personagem t={t} x={290} y={FLOOR} s={0.74} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.d_conversa - 0.2, 10, 120)} />
          <Personagem t={t} x={800} y={FLOOR} s={0.74} v={VIS.comprador} seed={1} flip humor="feliz" />
          <Pop t={t} at={c.d_assinatura - 0.15} x={545} y={1300}><Pasta s={1.0} label="CONTRATO" /></Pop>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.d_erro - 0.25} x={540} y={480} texto="O ERRO APARECE" cor="white" size={46} />
          <Carimbo t={t} at={c.d_conversa - 0.1} x={540} y={690} texto="NA CONVERSA" cor="green" size={70} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_conversa - 0.05,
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
