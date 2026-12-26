import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { ease, prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, Casa, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0116-21 — "O não do banco" (grade 16/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * A conversa que para depois da simulação → o papel do banco → contar para quem mostrou a casa inteira → as desculpas →
 * ele parado na frente da casa → a frase dita antes, o motivo, a data marcada → a porta aberta. Situação ilustrativa.
 */
const FLOOR = 1540;

export type Shot = {
  id: string; a: number; b: number; clima: Clima; vin?: number; push?: number;
  punch?: { at: number; s: number; x?: number; y?: number }[]; hits?: number[];
  svg?: (t: number) => React.ReactNode; html?: (t: number) => React.ReactNode; selo?: (t: number) => React.ReactNode; flash?: number;
};

const INK = "#16181D";
/** Balão de fala; `pontos` = silêncio (três pontos que pulsam). */
export const Balao: React.FC<{ w: number; h: number; t: number; pontos?: boolean; bico?: number; cor?: string; children?: React.ReactNode }> = ({ w, h, t, pontos = false, bico = 1, cor = "#F4F4F2", children }) => (
  <g strokeLinejoin="round"><path d={`M${-w / 2 + 40} ${-h / 2} H${w / 2 - 40} q40 0 40 40 V${h / 2 - 40} q0 40 -40 40 H${bico * 70 + 30} L${bico * 90} ${h / 2 + 62} L${bico * 70 - 40} ${h / 2} H${-w / 2 + 40} q-40 0 -40 -40 V${-h / 2 + 40} q0 -40 40 -40 Z`} fill={cor} stroke={INK} strokeWidth={10} />
    {pontos ? [-1, 0, 1].map((i) => <circle key={i} cx={i * 74} r={24 + 7 * Math.sin(t * 5 - i * 0.9)} fill={INK} />) : null}{children}</g>
);
const Tx: React.FC<{ y: number; s?: number; x?: number; cor?: string; children: React.ReactNode }> = ({ y, s = 60, x = 0, cor = INK, children }) => <text x={x} y={y} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={s} fill={cor} stroke="none">{children}</text>;
export const CLI = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
const RED = DS.cor.alerta.fundo;
/** Folha do banco com o resultado. */
export const Resultado: React.FC<{ nao: number }> = ({ nao }) => <g stroke={INK} strokeWidth={11} strokeLinejoin="round"><path d="M-200 -225 H200 V225 H-200 Z" fill="#F4F4F2" /><path d="M-60 -196 L0 -222 L60 -196 Z" fill="#59606E" strokeWidth={6} transform="translate(0 52) scale(1.4)" /><path d="M-60 -150 H60" transform="translate(0 0)" strokeWidth={10} /><Tx y={-92} s={48}>SIMULAÇÃO</Tx><path d="M-150 -44 H150 M-150 2 H90" stroke="#8C939F" strokeWidth={14} strokeLinecap="round" />{nao > 0.5 ? <><rect x={-166} y={54} width={332} height={130} rx={20} fill={RED} /><Tx y={150} s={92} cor="#F4F4F2">NÃO</Tx></> : null}</g>;
/** Porta grande; `k` abre e mostra a luz. */
export const Entrada: React.FC<{ k: number }> = ({ k }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-190} y={-620} width={380} height={620} fill="#5D4636" /><rect x={-155} y={-585} width={310} height={585} fill={k > 0.05 ? A.hex : "#2B3448"} opacity={1} /><path d={`M-155 0 V-585 L${155 - 230 * k} ${-585 + 50 * k} V${46 * k} Z`} fill="#B5483A" /><circle cx={118 - 205 * k} cy={-280 + 40 * k} r={16} fill="#F4F4F2" strokeWidth={8} /></g>;
const Nuvem: React.FC<{ k: string; s?: number }> = ({ k, s = 60 }) => <g><rect x={-340} y={-62} width={680} height={124} rx={62} fill="#F4F4F2" stroke={INK} strokeWidth={11} /><Tx y={s * 0.35} s={s}>{k}</Tx></g>;
const Calend: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={12} strokeLinejoin="round"><rect x={-210} y={-190} width={420} height={390} rx={32} fill="#F4F4F2" /><path d="M-210 -96 V-158 Q-210 -190 -178 -190 H178 Q210 -190 210 -158 V-96 Z" fill="#59606E" /><path d="M-110 -222 V-160 M110 -222 V-160" strokeWidth={20} strokeLinecap="round" />{[0, 1].flatMap((l) => [0, 1, 2].map((k) => { const alvo = l === 1 && k === 1; return <rect key={`${l}${k}`} x={-168 + k * 118} y={-60 + l * 122} width={100} height={100} rx={18} fill={alvo && p > 0.5 ? A.hex : "#D5D8DE"} strokeWidth={8} />; }))}{p > 0.5 ? <path d="M-30 112 l22 24 l42 -52" fill="none" stroke={DS.cor.acento.ink} strokeWidth={16} strokeLinecap="round" /> : null}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_sumiu - 0.35;
  const t3 = c.h_vergonha - 1.2;
  const t4 = c.t_nao - 1.05;
  const t5 = c.t_contar - 0.65;
  const t6 = c.p_pensar - 1.75;
  const t7 = c.p_problema - 0.95;
  const t8 = c.v_casa - 1.45;
  const t9 = c.v_voltar - 0.9;
  const t10 = c.a_antes - 0.95;
  const t11 = c.a_motivo - 0.95;
  const t12 = c.a_marcada - 0.8;
  const t13 = c.d_banco - 0.65;
  const t14 = c.d_porta - 0.55;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a simulação", a: 0, b: t2, clima: "evento", vin: 0.82, push: 0.016, hits: [c.h_simulacao], punch: [{ at: c.h_simulacao, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={-0.4} x={490} y={620}><Balao w={760} h={270} t={t} bico={-0.3}><Tx y={36} s={78}>Fiz a simulação!</Tx></Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, 0.05, 10, 140)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} humor="feliz" olhar={0.6} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto="O CLIENTE ANIMADO" size={54} />,
    },
    {
      id: "2 sumiu", a: t2, b: t3, clima: "tensao", vin: 0.82, push: 0.014, hits: [c.h_sumiu], punch: [{ at: c.h_sumiu, s: 1.08 }],
      svg: (t) => (
        <>
          <g transform={`translate(290 ${FLOOR}) scale(0.94)`} fill="none" stroke="#F4F4F2" strokeWidth={9} strokeDasharray="22 18" opacity={0.75}><circle cx={0} cy={-430} r={92} /><path d="M-110 0 V-240 Q-110 -330 0 -330 Q110 -330 110 -240 V0" /></g>
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} acentos={ac} humor="espanto" olhar={0.6} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.h_sumiu - 0.12} x={540} y={650} texto="SUMIU" cor="red" size={170} rot={-5} />,
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="DEPOIS DA SIMULAÇÃO" cor="red" size={54} />,
    },
    {
      id: "3 vergonha", a: t3, b: t4, clima: "memoria", vin: 0.86, push: 0.02, hits: [c.h_vergonha], punch: [{ at: c.h_vergonha, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={620} cor="#F4F4F2" p={0.5} />
          <Pop t={t} at={c.h_vergonha - 0.15} x={540} y={640}><Nuvem k="E agora, como eu conto?" s={50} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} acentos={ac} humor="triste" olhar={-0.4} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="TALVEZ SEJA VERGONHA" size={54} />,
    },
    {
      id: "4 o banco disse não", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.018, hits: [c.t_nao], punch: [{ at: c.t_nao, s: 1.08 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t4 - 0.05} x={540} y={640} rot={-3}><Resultado nao={prog(t, c.t_nao - 0.12, 0.05)} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} acentos={ac} humor={t > c.t_nao - 0.1 ? "triste" : "neutro"} olhar={0.1} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="O BANCO RESPONDEU" cor="red" size={54} />,
    },
    {
      id: "5 contar é ruim", a: t5, b: t6, clima: "dilema", vin: 0.82, push: 0.014, hits: [c.t_contar, c.t_casa], punch: [{ at: c.t_casa, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t5 - 0.05} x={740} y={840}><Casa w={400} /></Pop>
          <Personagem t={t} x={270} y={FLOOR} s={0.94} v={CLI} seed={2} humor="triste" olhar={-0.5} acentos={ac} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} humor="feliz" olhar={0.6} braco={gesto(t, c.t_casa - 0.5, 10, 140)} />
          <Pop t={t} at={c.t_contar} x={270} y={700}><Balao w={360} h={190} t={t} bico={0} pontos /></Pop>
        </>
      ),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="É RUIM CONTAR ISSO" size={54} />,
    },
    {
      id: "6 as desculpas", a: t6, b: t7, clima: "dados", vin: 0.84, push: 0.012, hits: [c.p_pensar, c.p_familia, c.p_ano], punch: [{ at: c.p_ano, s: 1.05 }],
      svg: (t) => (
        <>
          {([["Vou pensar…", c.p_pensar], ["A família não gostou", c.p_familia], ["O ano está difícil", c.p_ano]] as [string, number][]).map(([k, at], i) => <Pop key={k} t={t} at={at - 0.4} x={540 + (i - 1) * 44} y={500 + i * 146} rot={(i - 1) * 2}><Nuvem k={k} s={56} /></Pop>)}
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} acentos={ac} humor="neutro" olhar={0.9 * Math.sin(t * 2.4)} braco={gesto(t, c.p_pensar - 0.3, 10, 60)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ENTÃO VEM A DESCULPA" size={54} />,
    },
    {
      id: "7 o imóvel", a: t7, b: t8, clima: "conflito", vin: 0.82, push: 0.018, hits: [c.p_problema], punch: [{ at: c.p_problema + 0.5, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t7 - 0.05} x={540} y={840}><Casa w={420} /></Pop>
          {t > c.p_problema + 0.35 ? <Pop t={t} at={c.p_problema + 0.35} x={540} y={680}><path d="M-120 -120 L120 120 M120 -120 L-120 120" stroke={INK} strokeWidth={62} strokeLinecap="round" /><path d="M-120 -120 L120 120 M120 -120 L-120 120" stroke={RED} strokeWidth={38} strokeLinecap="round" /></Pop> : null}
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0.2} braco={gesto(t, c.p_problema, 10, 60)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="VOCÊ CULPA O IMÓVEL" cor="red" size={54} />,
    },
    {
      id: "8 ainda quer", a: t8, b: t9, clima: "ganho", vin: 0.78, push: 0.014, hits: [c.v_casa], punch: [{ at: c.v_casa, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={740} chao={FLOOR} w={700} cor={aa(1)} p={0.75} />
          <Pop t={t} at={t8 - 0.05} x={740} y={850}><Casa w={430} /></Pop>
          <Personagem t={t} x={300} y={FLOOR} s={0.96} v={CLI} seed={2} acentos={ac} humor="neutro" olhar={0.8} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ELE AINDA QUER A CASA" cor="green" size={54} />,
      flash: c.v_casa,
    },
    {
      id: "9 não sabe voltar", a: t9, b: t10, clima: "memoria", vin: 0.86, push: 0.018, hits: [c.v_voltar], punch: [{ at: c.v_voltar, s: 1.05 }],
      svg: (t) => (
        <>
          <g transform="translate(760 925) scale(0.8)"><Entrada k={0} /></g>
          <Personagem t={t} x={330} y={FLOOR} s={0.96} v={CLI} seed={2} acentos={ac} humor="triste" olhar={0.7} braco={gesto(t, t9 + 0.1, 10, 70)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="SÓ NÃO SABE VOLTAR" size={54} />,
    },
    {
      id: "10 fale antes", a: t10, b: t11, clima: "explicacao", vin: 0.76, push: 0.01, hits: [c.a_antes, c.a_conta], punch: [{ at: c.a_conta, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.a_antes - 0.25} x={550} y={620}><Balao w={820} h={350} t={t} bico={0.4} cor={A.hex} pontos={t < c.a_antes + 0.75}>{t > c.a_antes + 0.75 ? <Tx y={t > c.a_conta - 0.25 ? -44 : 28} s={80} cor={DS.cor.acento.ink}>Se vier um não,</Tx> : null}{t > c.a_conta - 0.25 ? <Tx y={48} s={80} cor={DS.cor.acento.ink}>me conta.</Tx> : null}{t > c.a_conta + 0.45 ? <Tx y={130} s={56} cor={DS.cor.acento.ink}>Isso acontece.</Tx> : null}</Balao></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.94} v={CLI} seed={2} humor={t > c.a_conta ? "feliz" : "neutro"} olhar={0.6} />
          <Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.a_antes, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="FALE ANTES DA SIMULAÇÃO" cor="green" size={50} />,
    },
    {
      id: "11 o motivo", a: t11, b: t12, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_motivo, c.a_mudar], punch: [{ at: c.a_mudar, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t11 - 0.05} x={540} y={640}><g stroke={INK} strokeWidth={11}><rect x={-400} y={-210} width={800} height={420} rx={32} fill="#F4F4F2" /></g><Tx y={-120} s={62}>Qual foi o motivo?</Tx>{(["Renda", "Entrada", "Prazo", "Documento"] as const).map((k, i) => { const on = prog(t, c.a_motivo + 0.35 + i * 0.28, 0.12), ok = t > c.a_mudar - 0.1 && (i === 1 || i === 2); return <g key={k} transform={`translate(${i % 2 ? 190 : -190} ${-8 + Math.floor(i / 2) * 124})`} opacity={on}><rect x={-172} y={-50} width={344} height={100} rx={20} fill={ok ? A.hex : "#D5D8DE"} stroke={INK} strokeWidth={8} /><Tx y={20} s={k.length > 7 ? 52 : 58} cor={ok ? DS.cor.acento.ink : INK}>{k}</Tx></g>; })}</Pop>
          <Personagem t={t} x={310} y={FLOOR} s={0.9} v={CLI} seed={2} humor="neutro" olhar={0.5} />
          <Personagem t={t} x={770} y={FLOOR} s={0.9} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.a_motivo, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="PERGUNTEM AO BANCO" cor="green" size={54} />,
    },
    {
      id: "12 data marcada", a: t12, b: t13, clima: "explicacao", vin: 0.76, push: 0.014, hits: [c.a_marcada], punch: [{ at: c.a_marcada, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t12 - 0.05} x={540} y={650}><Calend p={prog(t, c.a_marcada - 0.05, 0.1)} /></Pop>
          <Personagem t={t} x={270} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} />
          <Personagem t={t} x={810} y={FLOOR} s={0.92} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.a_marcada - 0.2, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="JÁ DEIXE MARCADA" cor="green" size={54} />,
    },
    {
      id: "13 é de hoje", a: t13, b: t14, clima: "dilema", vin: 0.8, push: 0.014, hits: [c.d_banco], punch: [{ at: c.d_banco + 0.7, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t13 - 0.05} x={540} y={640} rot={-3}><Resultado nao={1} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} acentos={ac} humor="neutro" olhar={0.2} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.d_banco + 0.6} x={540} y={540} texto="SÓ DE HOJE" cor="white" size={96} rot={5} />,
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="O NÃO DO BANCO" />,
    },
    {
      id: "14 porta aberta", a: t14, b: tFim, clima: "ganho", vin: 0.74, push: 0.014, hits: [c.d_porta, c.d_aberta], punch: [{ at: c.d_aberta, s: 1.06 }],
      svg: (t) => (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.8} />
          <g transform="translate(540 925) scale(0.8)"><Entrada k={prog(t, c.d_porta - 0.1, 0.9, ease.inOut)} /></g>
          <Personagem t={t} x={270} y={FLOOR} s={0.94} v={CLI} seed={2} humor="feliz" olhar={0.6} />
          <Personagem t={t} x={810} y={FLOOR} s={0.94} v={VIS.A} flip seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.d_porta, 10, 120)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="A SUA PORTA, ABERTA" cor="green" size={54} />,
      flash: c.d_aberta,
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
