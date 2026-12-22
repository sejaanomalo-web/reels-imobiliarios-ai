import React from "react";
import type { Timeline } from "../../types";
import { aa } from "../../NOV26/kit";
import { C } from "../../../theme";
import {
  CamCartoon, Carimbo, Checklist, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, type Visual, acentosDe, gesto, pop,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D1226-21 — "Ligação, áudio ou texto?" (grade 26/12/2026 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * O corretor manda áudio para quem odeia áudio e liga para quem não atende → três clientes, três canais (lua = só lê à
 * noite, telefone = ligação no almoço, áudio riscado) → sem resposta, PARECE QUE SUMIU → O CLIENTE NÃO SUMIU, porta errada
 * → a ficha NO PRIMEIRO CONTATO (canal, horário, cadastro) → no canal dele, a resposta volta. Personagens ilustrativos.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const CLI2: Visual = { terno: "#5B6B8C", sombraTerno: "#46546F", pele: "#E0B08A", cabelo: "#5A3A22", calca: "#2E3442", camisa: "#5B6B8C", cabeloTipo: "curto" };
const CLI3: Visual = { terno: "#8A6A4A", sombraTerno: "#6E543A", pele: "#9A6444", cabelo: "#151012", calca: "#2E3442", camisa: "#8A6A4A", cabeloTipo: "careca" };
const INK = "#16181D";
/** Ícones de canal num círculo branco. */
const Canal: React.FC<{ x: number; y: number; tipo: "lua" | "fone" | "audio"; risco?: boolean; s?: number }> = ({ x, y, tipo, risco = false, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={58} fill="#F4F1EA" stroke={INK} strokeWidth={7} />
    {tipo === "lua" ? <path d="M12 -30 a32 32 0 1 0 18 52 a26 26 0 1 1 -18 -52 Z" fill={INK} /> : null}
    {tipo === "fone" ? <path d="M-24 -30 q-10 6 -4 24 q14 32 46 46 q18 6 24 -4 l-14 -16 q-8 6 -16 0 q-14 -10 -22 -24 q-4 -8 2 -14 Z" fill={INK} /> : null}
    {tipo === "audio" ? <g stroke={INK} strokeWidth={7} strokeLinecap="round">{[-24, -12, 0, 12, 24].map((dx, i) => <line key={dx} x1={dx} y1={-8 - (i % 2) * 14} x2={dx} y2={8 + (i % 2) * 14} />)}</g> : null}
    {risco ? <line x1={-42} y1={42} x2={42} y2={-42} stroke={C.warn} strokeWidth={10} strokeLinecap="round" /> : null}
  </g>
);
/** Celular simples. */
const Fone: React.FC<{ x: number; y: number; s?: number; aceso?: number }> = ({ x, y, s = 1, aceso = 0 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-46} y={-80} width={92} height={160} rx={16} fill="#22252C" stroke={INK} strokeWidth={6} />
    <rect x={-36} y={-64} width={72} height={118} rx={6} fill={aceso > 0.5 ? aa(0.85) : "#3A3F4A"} />
  </g>
);

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const tA = c.t_noite - 1.5;
  const tB = c.p_canal - 0.9;
  const tC = c.v_sumiu - 1.0;
  const tD = c.a_primeiro - 0.8;
  const tE = c.d_canal - 0.8;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 espelho", a: 0, b: tA, clima: "conflito", vin: 0.8, push: 0.012, hits: [c.h_audio, c.h_odeia, c.h_atende], punch: [{ at: c.h_atende, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} p={pop(t, 0)} />
          <Personagem t={t} x={300} y={FLOOR} s={0.6} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.h_audio - 0.3, 10, 150)} />
          <Fone x={420} y={1250} s={0.7} aceso={1} />
          <Personagem t={t} x={790} y={FLOOR} s={0.58} v={VIS.comprador} seed={2} flip humor={t > c.h_odeia - 0.2 ? "bravo" : "neutro"} olhar={-0.5} />
          <Pop t={t} at={c.h_odeia - 0.1} x={820} y={1180}><Canal x={0} y={0} tipo="audio" risco /></Pop>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.h_audio - 0.2} x={540} y={480} texto="ÁUDIO DE TRÊS MINUTOS" cor="white" size={44} />
          <Carimbo t={t} at={c.h_atende - 0.1} x={540} y={680} texto="NÃO ATENDE" cor="red" size={60} rot={4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.1} texto="VOCÊ FAZ ISSO?" cor="red" />,
    },
    {
      id: "2 perfis", a: tA, b: tB, clima: "explica", vin: 0.8, push: 0.012, hits: [c.t_noite, c.t_ligacao, c.t_audio], punch: [{ at: c.t_audio, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} p={0.85} />
          <Personagem t={t} x={210} y={FLOOR} s={0.5} v={VIS.comprador} seed={2} humor="neutro" />
          <Personagem t={t} x={540} y={FLOOR} s={0.5} v={CLI2} seed={4} humor="feliz" />
          <Personagem t={t} x={870} y={FLOOR} s={0.5} v={CLI3} seed={6} flip humor="neutro" />
          <Pop t={t} at={c.t_noite - 0.1} x={210} y={1215}><Canal x={0} y={0} tipo="lua" s={0.85} /></Pop>
          <Pop t={t} at={c.t_ligacao - 0.1} x={540} y={1215}><Canal x={0} y={0} tipo="fone" s={0.85} /></Pop>
          <Pop t={t} at={c.t_audio - 0.1} x={870} y={1215}><Canal x={0} y={0} tipo="audio" risco s={0.85} /></Pop>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.t_noite - 0.15} x={540} y={470} texto="SÓ LÊ À NOITE" cor="white" size={40} />
          <Etiqueta t={t} at={c.t_ligacao - 0.15} x={540} y={590} texto="LIGAÇÃO NO ALMOÇO" cor="white" size={40} />
          <Etiqueta t={t} at={c.t_audio - 0.15} x={540} y={710} texto="NUNCA OUVE ÁUDIO" cor="dark" size={40} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tA + 0.05} texto="TRÊS CLIENTES" />,
    },
    {
      id: "3 efeito", a: tB, b: tC, clima: "dilema", vin: 0.82, push: 0.014, hits: [c.p_errado, c.p_sumiu], punch: [{ at: c.p_sumiu, s: 1.07 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={760} p={0.8} />
          <Personagem t={t} x={540} y={FLOOR} s={0.64} v={VIS.A} acentos={ac} humor="triste" />
          <Fone x={680} y={1240} s={0.75} aceso={0} />
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.p_errado - 0.15} x={540} y={490} texto="CANAL ERRADO = SEM RESPOSTA" cor="white" size={40} />
          <Carimbo t={t} at={c.p_sumiu - 0.1} x={540} y={680} texto="PARECE QUE SUMIU" cor="red" size={58} rot={-4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tB + 0.05} texto="O EFEITO" cor="red" />,
    },
    {
      id: "4 porta errada", a: tC, b: tD, clima: "ganho", vin: 0.8, push: 0.012, hits: [c.v_sumiu, c.v_errada], punch: [{ at: c.v_sumiu, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.85} />
          {[260, 540, 820].map((x, i) => (
            <g key={x}>
              <rect x={x - 90} y={1180} width={180} height={360} rx={6} fill={i === 2 && t > c.v_errada - 0.2 ? aa(0.85) : "#3A3F4A"} stroke={INK} strokeWidth={7} />
              <circle cx={x + 56} cy={1370} r={12} fill={INK} />
            </g>
          ))}
          <Personagem t={t} x={400} y={FLOOR} s={0.56} v={VIS.A} acentos={ac} humor={t > c.v_errada - 0.2 ? "espanto" : "neutro"} braco={gesto(t, c.v_porta - 0.3, 10, 120)} />
        </>
      ),
      html: (t) => (
        <>
          <Carimbo t={t} at={c.v_sumiu - 0.1} x={540} y={520} texto="O CLIENTE NÃO SUMIU" cor="green" size={56} rot={-3} />
          <Etiqueta t={t} at={c.v_errada - 0.15} x={540} y={720} texto="VOCÊ BATEU NA PORTA ERRADA" cor="white" size={40} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tC + 0.05} texto="A VIRADA" cor="green" />,
    },
    {
      id: "5 metodo", a: tD, b: tE, clima: "explicacao", vin: 0.78, push: 0.01, hits: [c.a_ligacao, c.a_manha, c.a_cadastro], punch: [{ at: c.a_cadastro, s: 1.04 }],
      svg: (t) => (
        <g transform="translate(540 1345) scale(0.7)">
          <Pop t={t} at={tD + 0.2} x={0} y={0}>
            <Checklist t={t} w={860} titulo="NO PRIMEIRO CONTATO" itens={[
              { k: "LIGAÇÃO, ÁUDIO OU MENSAGEM?", at: c.a_ligacao - 0.05 },
              { k: "DE MANHÃ OU À NOITE?", at: c.a_manha - 0.05 },
              { k: "ANOTE NO CADASTRO", at: c.a_cadastro - 0.05 },
            ]} />
          </Pop>
        </g>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={tD + 0.1} x={540} y={500} texto="UMA PERGUNTA, UMA VEZ" cor="white" size={42} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tD + 0.05} texto="O MÉTODO" cor="green" />,
    },
    {
      id: "6 volta", a: tE, b: tFim, clima: "ganho", vin: 0.7, push: 0.01, hits: [c.d_dele, c.d_volta], punch: [{ at: c.d_volta, s: 1.05 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={330} y={FLOOR} s={0.6} v={VIS.A} acentos={ac} humor="feliz" braco={gesto(t, c.d_volta - 0.3, 10, 160)} />
          <Personagem t={t} x={760} y={FLOOR} s={0.58} v={VIS.comprador} seed={2} flip humor="feliz" olhar={-0.5} />
          <Fone x={640} y={1240} s={0.7} aceso={t > c.d_volta - 0.2 ? 1 : 0} />
          <Pop t={t} at={c.d_dele - 0.1} x={860} y={1190}><Canal x={0} y={0} tipo="lua" s={0.8} /></Pop>
        </>
      ),
      html: (t) => (
        <>
          <Etiqueta t={t} at={c.d_dele - 0.15} x={540} y={500} texto="NO CANAL DELE" cor="white" size={42} />
          <Carimbo t={t} at={c.d_volta - 0.1} x={540} y={700} texto="A RESPOSTA VOLTA" cor="green" size={58} rot={-3} />
        </>
      ),
      selo: (t) => <Selo t={t} at={tE + 0.05} texto="O RESULTADO" cor="green" />,
      flash: c.d_volta,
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
