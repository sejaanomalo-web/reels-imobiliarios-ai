import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import {
  Balao, CamCartoon, Carimbo, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";
import { clamp01, prog } from "../../../lib/anim";

/**
 * ATIVO-D1221-21 — "A palavra que ninguém pergunta" (grade 21/12/2026 · 21h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O corretor fala em siglas (ITBI, MATRÍCULA) e o cliente balança a cabeça com um "?" escondido → ele não pergunta, tem
 * vergonha → à noite, sozinho no celular → cada palavra vira um "?" sem resposta → virada: não confia no que não entende →
 * a tradução na mesma frase (ITBI = imposto da prefeitura; matrícula = certidão de nascimento do imóvel) → os dois seguem
 * juntos até o fim. Personagens ilustrativos.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

/** Celular na mão, com a tela acesa. */
const Celular: React.FC<{ luz?: number }> = ({ luz = 1 }) => (
  <g>
    <rect x={-28} y={-50} width={56} height={100} rx={10} fill="#16181D" />
    <rect x={-22} y={-40} width={44} height={74} rx={4} fill="#E9ECF1" opacity={0.6 + 0.4 * luz} />
    <rect x={-16} y={-30} width={32} height={6} rx={3} fill="#4A5468" />
    <rect x={-16} y={-18} width={24} height={6} rx={3} fill="#4A5468" />
  </g>
);

/** Lua e janela da noite (canto do quarto). */
const Noite: React.FC<{ p: number }> = ({ p }) => (
  <g opacity={clamp01(p * 1.5)}>
    <rect x={640} y={1120} width={300} height={240} rx={12} fill="#0E1420" stroke="#C9CED6" strokeWidth={6} />
    <line x1={790} y1={1120} x2={790} y2={1360} stroke="#C9CED6" strokeWidth={5} />
    <circle cx={720} cy={1190} r={34} fill="#E9ECF1" />
    <circle cx={736} cy={1180} r={30} fill="#0E1420" />
    {[[860, 1170], [900, 1250], [700, 1300]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={4} fill="#E9ECF1" />)}
  </g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.g_pergunta - 0.5;
  const tB = c.g_internet - 0.6;
  const tC = c.u_palavra - 0.5;
  const tD = c.v_confia - 0.6;
  const tE = c.a_traduza - 0.4;
  const tF = c.d_entende - 0.7;
  const tFim = c.cta_quer - 0.05;
  const tMat = tl.captions.filter((k) => k.seg === "s5").flatMap((k) => k.words).find((w) => /^matr/i.test(w.text))?.start ?? c.a_certidao - 0.9;
  return [
    {
      id: "1 o jargão", a: 0, b: tA, clima: "pergunta", vin: 0.84, push: 0.012, hits: [c.h_itbi, c.h_matricula, c.h_nada], punch: [{ at: c.h_nada, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={860} p={pop(t, 0)} />
          <Personagem t={t} x={290} y={FLOOR} s={0.62} v={VIS.A} acentos={ac} humor="feliz" fala={t < c.h_balanca - 0.2} braco={gesto(t, c.h_itbi - 0.2, 10, 70)} />
          <Personagem t={t} x={780} y={FLOOR} s={0.64} v={VIS.comprador} seed={2} flip humor={t > c.h_nada - 0.2 ? "espanto" : "neutro"} acentos={[c.h_balanca, c.h_balanca + 0.4, c.h_balanca + 0.8, c.h_balanca + 1.2]} olhar={0.6} />
          {t >= c.h_itbi - 0.2 && t < c.h_registro - 0.1 ? <Pop t={t} at={c.h_itbi - 0.2} x={300} y={1170}><Balao texto="ITBI" w={240} size={56} /></Pop> : null}
          {t >= c.h_registro - 0.1 && t < c.h_balanca ? <Pop t={t} at={c.h_registro - 0.1} x={330} y={1170}><Balao texto="REGISTRO NA MATRÍCULA" w={560} size={36} /></Pop> : null}
          {t >= c.h_nada - 0.3 ? <Pop t={t} at={c.h_nada - 0.3} x={800} y={1180}><Balao texto="?" w={130} size={70} cauda={-1} /></Pop> : null}
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={0.15} x={540} y={480} texto="VOCÊ EXPLICA" cor="white" size={46} />
          <Etiqueta t={t} at={c.h_balanca - 0.2} x={540} y={600} texto="ELE BALANÇA A CABEÇA" cor="dark" size={40} />
          <Carimbo t={t} at={c.h_nada - 0.05} x={540} y={760} texto="NÃO ENTENDEU NADA" cor="red" size={58} rot={-5} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="NA VIDA REAL" />,
    },
    {
      id: "2 a vergonha", a: tA, b: tB, clima: "tensao", vin: 0.82, push: 0.012, hits: [c.g_vergonha, c.g_sabe], punch: [{ at: c.g_vergonha, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={620} p={0.7} />
          <Personagem t={t} x={540} y={FLOOR} s={0.7} v={VIS.comprador} seed={2} humor={t > c.g_vergonha - 0.2 ? "triste" : "neutro"} olhar={-0.6} bracoE={-20} />
          {t >= c.g_pergunta - 0.2 ? <Pop t={t} at={c.g_pergunta - 0.2} x={760} y={1190}><Balao texto="…" w={150} size={60} cauda={-1} /></Pop> : null}
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.g_pergunta - 0.2} x={540} y={480} texto="ELE NÃO PERGUNTA" cor="white" size={46} />
          <Carimbo t={t} at={c.g_vergonha - 0.05} x={540} y={630} texto="VERGONHA" cor="red" size={72} rot={-5} />
          <Etiqueta t={t} at={c.g_sabe - 0.2} x={540} y={790} texto="DE PARECER QUE NÃO SABE" cor="dark" size={38} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="O SILÊNCIO" cor="red" />,
    },
    {
      id: "3 sozinho na internet", a: tB, b: tC, clima: "dilema", vin: 0.88, push: 0.014, hits: [c.g_internet, c.g_sozinho], punch: [{ at: c.g_sozinho, s: 1.05 }],
      svg: (t) => (
        <>
          <Noite p={prog(t, tB, 0.4)} />
          <Holofote x={420} chao={FLOOR} w={520} p={0.55} />
          <Personagem t={t} x={420} y={FLOOR} s={0.72} v={VIS.comprador} seed={2} humor="triste" braco={150} item={<Celular luz={0.7 + 0.3 * Math.sin(t * 6)} />} olhar={0.4} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.g_internet - 0.2} x={540} y={480} texto="PESQUISA NA INTERNET" cor="white" size={44} />
          <Carimbo t={t} at={c.g_sozinho - 0.05} x={540} y={640} texto="SOZINHO" cor="red" size={72} rot={-5} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="DEPOIS" />,
    },
    {
      id: "4 dúvidas sem resposta", a: tC, b: tD, clima: "tensao", vin: 0.82, push: 0.012, hits: [c.u_palavra, c.u_duvida, c.u_resposta], punch: [{ at: c.u_resposta, s: 1.06 }],
      svg: (t) => {
        const qs = [
          { x: 250, y: 1190, at: c.u_palavra - 0.1, k: "ITBI?" },
          { x: 830, y: 1200, at: c.u_duvida - 0.3, k: "MATRÍCULA?" },
          { x: 540, y: 1130, at: c.u_duvida + 0.15, k: "?" },
          { x: 300, y: 1330, at: c.u_resposta - 0.25, k: "?" },
          { x: 800, y: 1350, at: c.u_resposta, k: "?" },
        ];
        return (
          <>
            <Holofote x={540} chao={FLOOR} w={620} p={0.6} />
            <Personagem t={t} x={540} y={FLOOR} s={0.6} v={VIS.comprador} seed={2} humor="espanto" olhar={Math.sin(t * 2) * 0.8} />
            {qs.map((q, i) => (t >= q.at ? <Pop key={i} t={t} at={q.at} x={q.x} y={q.y}><Balao texto={q.k} w={q.k.length > 2 ? 60 + q.k.length * 26 : 120} size={q.k.length > 2 ? 40 : 60} cauda={q.x > 540 ? -1 : 1} /></Pop> : null))}
          </>
        );
      },
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.u_palavra - 0.2} x={540} y={480} texto="CADA PALAVRA QUE NÃO ENTENDE" cor="white" size={38} />
          <Etiqueta t={t} at={c.u_duvida - 0.2} x={540} y={600} texto="= UMA DÚVIDA" cor="dark" size={44} />
          <Carimbo t={t} at={c.u_resposta - 0.05} x={540} y={760} texto="SEM RESPOSTA" cor="red" size={64} rot={-5} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="O ACÚMULO" cor="red" />,
    },
    {
      id: "5 a virada", a: tD, b: tE, clima: "explica", vin: 0.78, push: 0.014, hits: [c.v_confia, c.v_entende], punch: [{ at: c.v_entende, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} p={0.7} />
          <Personagem t={t} x={300} y={FLOOR} s={0.6} v={VIS.A} acentos={ac} humor="neutro" olhar={0.8} />
          <Personagem t={t} x={780} y={FLOOR} s={0.62} v={VIS.comprador} seed={2} flip humor="bravo" bracoE={-40} braco={-30} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tD + 0.1} x={540} y={500} texto="O CLIENTE NÃO CONFIA" cor="white" size={46} />
          <Carimbo t={t} at={c.v_entende - 0.1} x={540} y={680} texto="NO QUE NÃO ENTENDE" cor="red" size={58} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "6 a tradução", a: tE, b: tF, clima: "explica", vin: 0.76, push: 0.01, hits: [c.a_traduza, c.a_imposto, c.a_certidao], punch: [{ at: c.a_imposto, s: 1.04 }, { at: c.a_certidao, s: 1.04 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={860} cor={aa(1)} p={0.75} />
          <Personagem t={t} x={290} y={FLOOR} s={0.62} v={VIS.A} acentos={ac} humor="feliz" fala={t > c.a_traduza && t < c.a_nascimento + 0.6} braco={gesto(t, c.a_imposto - 0.2, 10, 80)} />
          <Personagem t={t} x={780} y={FLOOR} s={0.64} v={VIS.comprador} seed={2} flip humor={t > c.a_prefeitura ? "feliz" : "neutro"} olhar={0.6} />
          {t >= c.a_frase && t < tMat ? <Pop t={t} at={c.a_frase} x={300} y={1170}><Balao texto="ITBI" w={240} size={56} /></Pop> : null}
          {t >= tMat ? <Pop t={t} at={tMat} x={330} y={1170}><Balao texto="MATRÍCULA" w={360} size={48} /></Pop> : null}
          {t >= c.a_prefeitura ? <Pop t={t} at={c.a_prefeitura} x={820} y={1180}><Balao texto="AH!" w={170} size={56} cor={aa(1)} cauda={-1} /></Pop> : null}
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.a_traduza - 0.2} x={540} y={480} texto="TRADUZA NA HORA" cor="green" size={46} />
          {t < tMat - 0.1 ? <Carimbo t={t} at={c.a_imposto - 0.1} x={540} y={680} texto="ITBI" sub="IMPOSTO DA PREFEITURA SOBRE A COMPRA" cor="green" size={74} rot={-3} /> : null}
          <Carimbo t={t} at={tMat - 0.05} x={540} y={680} texto="MATRÍCULA" sub="CERTIDÃO DE NASCIMENTO DO IMÓVEL" cor="green" size={74} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="NA MESMA FRASE" cor="green" />,
    },
    {
      id: "7 segue até o fim", a: tF, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_passo, c.d_segue, c.d_fim], punch: [{ at: c.d_fim, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={880} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={360} y={FLOOR} s={0.64} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.d_segue - 0.2, 10, 120)} />
          <Personagem t={t} x={700} y={FLOOR} s={0.66} v={VIS.comprador} seed={2} flip humor="feliz" olhar={Math.sin(t * 1.4) * 0.6} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.d_entende - 0.2} x={540} y={480} texto="ENTENDE CADA PASSO" cor="green" size={46} />
          <Carimbo t={t} at={c.d_segue - 0.1} x={540} y={650} texto="SEGUE COM VOCÊ" cor="green" size={64} rot={-4} />
          <Etiqueta t={t} at={c.d_fim - 0.2} x={540} y={800} texto="ATÉ O FIM" cor="dark" size={44} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tF + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_fim,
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
