import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, Casa, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0109-10 — "Faz quanto tempo que está à venda?" (grade 09/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * A pergunta e a resposta fraca → o anúncio de agosto com outro preço → a desconfiança → a enrolação pesa mais que o tempo → três respostas anotadas →
 * os motivos possíveis da demora → a data na mesa. Cena, datas e valores ilustrativos.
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
const Suor: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => <g>{[0, 1, 2].map((i) => { const k = (t * 1.3 + i / 3) % 1; return <path key={i} transform={`translate(${x + (i - 1) * 96} ${y + 90 * k}) scale(${1 - 0.4 * k})`} d="M0 -26 Q22 6 0 20 Q-22 6 0 -26 Z" fill="#8FA7B8" stroke={INK} strokeWidth={5} opacity={1 - k} />; })}</g>;
const Tx: React.FC<{ y: number; s?: number; x?: number; cor?: string; children: React.ReactNode }> = ({ y, s = 60, x = 0, cor = INK, children }) => <text x={x} y={y} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={s} fill={cor} stroke="none">{children}</text>;
const CLI = { ...VIS.comprador, cabeloTipo: "curto" as const };
/** Placa de venda na estaca, com fitas do tempo. */
export const Placa: React.FC<{ t: number; s?: number }> = ({ t, s = 1 }) => <g transform={`scale(${s}) rotate(${-3 + 2 * Math.sin(t * 1.6)})`} stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-18} y={90} width={36} height={150} fill="#5D4636" /><rect x={-240} y={-110} width={480} height={210} rx={18} fill="#E8E2D6" /><Tx y={28} s={96}>À VENDA</Tx><path d="M-240 -40 C-214 -52 -206 -84 -176 -110" fill="none" stroke="#8C939F" strokeWidth={5} /><path d="M-240 -10 C-190 -40 -186 -70 -140 -110" fill="none" stroke="#8C939F" strokeWidth={5} /></g>;
/** Anúncio salvo: mesma foto, data e preço. */
const Print: React.FC<{ data: string; preco: string; pp: number; novo?: boolean }> = ({ data, preco, pp, novo = false }) => <g stroke={INK} strokeWidth={9} strokeLinejoin="round"><rect x={-205} y={-210} width={410} height={420} rx={24} fill="#E8E2D6" /><rect x={-205} y={-210} width={410} height={74} rx={24} fill={novo ? "#3A4A60" : "#59606E"} /><Tx y={-156} s={48} cor="#F4F4F2">{data}</Tx><rect x={-175} y={-116} width={350} height={190} rx={12} fill="#8FA7B8" /><g transform="translate(0 66) scale(0.52)"><Casa w={300} /></g><g opacity={pp}><rect x={-175} y={98} width={350} height={88} rx={14} fill={DS.cor.alerta.fundo} strokeWidth={6} /><Tx y={160} s={54} cor="#F4F4F2">{preco}</Tx></g></g>;
/** Ficha com as três respostas. */
const Ficha: React.FC<{ itens: { k: string; p: number }[]; titulo: string }> = ({ itens, titulo }) => <g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-340} y={-210} width={680} height={424} rx={26} fill="#E8E2D6" /><Tx y={-146} s={52}>{titulo}</Tx><path d="M-300 -120 H300" strokeWidth={6} />{itens.map(({ k, p }, i) => <g key={k} transform={`translate(0 ${-58 + i * 98})`}><rect x={-304} y={-40} width={608} height={82} rx={16} fill={p > 0.5 ? A.hex : "#C4C0B6"} strokeWidth={6} />{p > 0.5 ? <Tx y={20} s={50} cor={DS.cor.acento.ink}>{k}</Tx> : null}</g>)}</g>;
const Cartao: React.FC<{ p: number; topo: string; k: string; cor?: string }> = ({ p, topo, k, cor = "#E8E2D6" }) => p < 0.01 ? null : <g opacity={p} transform={`scale(${0.7 + 0.3 * p})`} stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-128} y={-140} width={256} height={280} rx={26} fill={cor} /><Tx y={18} s={topo.length > 2 ? 78 : 104} cor={cor === A.hex ? DS.cor.acento.ink : INK}>{topo}</Tx><rect x={-128} y={58} width={256} height={82} fill="#F4F4F2" /><Tx y={117} s={k.length > 8 ? 38 : 46}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_responde - 0.6;
  const t3 = c.t_anuncio - 0.95;
  const t4 = c.p_pensando - 0.75;
  const t5 = c.v_parado - 0.75;
  const t6 = c.a_respostas - 1.45;
  const t7 = c.a_documento - 0.95;
  const t8 = c.d_demora - 0.85;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a pergunta", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.014, hits: [c.h_tempo], punch: [{ at: c.h_tempo, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={-0.4} x={540} y={560}><Placa t={t} /></Pop>
          <Personagem t={t} x={270} y={FLOOR} s={0.88} v={CLI} seed={2} acentos={ac} humor="neutro" olhar={0.6} braco={gesto(t, c.h_cliente - 0.3, 10, 130)} />
          <Personagem t={t} x={810} y={FLOOR} s={0.88} v={VIS.A} flip seed={3} humor="feliz" olhar={0.6} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.h_tempo - 0.35} x={540} y={850} texto="FAZ QUANTO TEMPO?" cor="white" size={78} rot={-3} />,
      selo: (t) => <Selo t={t} at={0.02} texto="NA VISITA" />,
    },
    {
      id: "2 não muito", a: t2, b: t3, clima: "tensao", vin: 0.84, push: 0.018, hits: [c.h_responde, c.h_muito], punch: [{ at: c.h_muito, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t2 - 0.05} x={540} y={600}><Balao w={560} h={250} t={t} bico={0.6} pontos={t < c.h_muito - 0.35}>{t > c.h_muito - 0.35 ? <Tx y={30} s={92} cor={DS.cor.alerta.fundo}>Não muito…</Tx> : null}</Balao></Pop>
          <Personagem t={t} x={270} y={FLOOR} s={0.86} v={CLI} seed={2} humor="neutro" olhar={0.7} />
          <Personagem t={t} x={790} y={FLOOR} s={0.92} v={VIS.A} flip seed={3} acentos={ac} humor="triste" olhar={0.8 * Math.sin(t * 4)} braco={gesto(t, c.h_responde, 10, 60)} />
          <Suor x={790} y={1060} t={t} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="A RESPOSTA" cor="red" />,
    },
    {
      id: "3 o anúncio de agosto", a: t3, b: t4, clima: "dados", vin: 0.78, push: 0.012, hits: [c.t_agosto, c.t_preco], punch: [{ at: c.t_preco, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.t_agosto - 0.45} x={315} y={630}><g transform="rotate(-3)"><Print data="AGOSTO" preco="R$ 520 mil" pp={prog(t, c.t_preco - 0.35, 0.2)} /></g></Pop>
          <Pop t={t} at={t3 - 0.05} x={765} y={630}><g transform="rotate(2)"><Print data="HOJE" preco="R$ 480 mil" pp={prog(t, c.t_preco - 0.15, 0.2)} novo /></g></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={CLI} seed={2} acentos={ac} humor={t > c.t_preco - 0.2 ? "espanto" : "neutro"} olhar={-0.8 + 1.6 * prog(t, c.t_foto, 0.5)} braco={gesto(t, c.t_agosto, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ELE JÁ TINHA VISTO" size={52} />,
    },
    {
      id: "4 a desconfiança", a: t4, b: t5, clima: "dilema", vin: 0.82, push: 0.016, hits: [c.p_comprou, c.p_errado], punch: [{ at: c.p_errado, s: 1.06 }],
      svg: (t) => { const r = prog(t, c.p_errado - 0.45, 0.35); return (
        <>
          <Pop t={t} at={t4 - 0.05} x={540} y={610}><g><path d="M-250 120 q-120 -10 -100 -110 q-10 -110 110 -110 q40 -90 160 -76 q90 -60 180 10 q130 -10 130 100 q90 90 -40 160 q-60 60 -160 26 q-120 50 -200 0 Z" fill="#F4F4F2" stroke={INK} strokeWidth={10} strokeLinejoin="round" /><g transform="translate(0 92) scale(0.72)"><Casa w={300} />{r > 0.01 ? <path d="M30 -210 L-14 -150 L26 -104 L-20 -48 L10 0" fill="none" stroke={DS.cor.alerta.fundo} strokeWidth={18} strokeLinejoin="round" pathLength={1} strokeDasharray={`${r} 1.01`} /> : null}</g>{r > 0.3 ? <Tx x={210} y={50} s={170} cor={DS.cor.alerta.fundo}>?</Tx> : null}</g></Pop>
          {[0, 1].map((i) => <circle key={i} cx={620 + i * 14} cy={822 + i * 48} r={22 - i * 8} fill="#F4F4F2" stroke={INK} strokeWidth={8} />)}
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} acentos={ac} humor={t > c.p_errado - 0.3 ? "espanto" : "neutro"} olhar={0.3} braco={gesto(t, c.p_pensando - 0.2, 10, 140)} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NA CABEÇA DELE" cor="red" />,
    },
    {
      id: "5 a enrolação pesa mais", a: t5, b: t6, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.v_parado, c.v_enrolacao], punch: [{ at: c.v_enrolacao, s: 1.06 }],
      svg: (t) => { const e = prog(t, c.v_enrolacao - 0.45, 0.4); const inc = 13 * e - 4 * (1 - e); return (
        <>
          <g transform="translate(540 480)" stroke={INK} strokeWidth={10} strokeLinejoin="round"><path d="M-22 0 L-34 330 H34 L22 0 Z" fill="#8F8A80" /><g transform={`rotate(${inc})`}><rect x={-330} y={-16} width={660} height={32} rx={14} fill="#C4C8D0" /></g><circle r={26} fill="#F4F4F2" />
            {[-1, 1].map((l) => { const a = (inc * Math.PI) / 180; const x = l * 310 * Math.cos(a), y = l * 310 * Math.sin(a); return <g key={l} transform={`translate(${x} ${y})`}><path d="M0 0 L-104 116 M0 0 L104 116" fill="none" strokeWidth={7} /><path d="M-126 116 H126 Q96 168 0 168 Q-96 168 -126 116 Z" fill="#59606E" />{l < 0 ? <g><rect x={-104} y={36} width={208} height={80} rx={14} fill="#E8E2D6" /><Tx y={93} s={48}>TEMPO</Tx></g> : <g opacity={e}><rect x={-168} y={24} width={336} height={92} rx={14} fill={DS.cor.alerta.fundo} /><Tx y={88} s={50} cor="#F4F4F2">ENROLAÇÃO</Tx></g>}</g>; })}</g>
          <Personagem t={t} x={300} y={FLOOR} s={0.86} v={CLI} seed={2} humor={e > 0.5 ? "bravo" : "neutro"} olhar={0.6} />
          <Personagem t={t} x={785} y={FLOOR} s={0.86} v={VIS.A} flip seed={3} acentos={ac} humor={e > 0.5 ? "espanto" : "neutro"} olhar={0.3} braco={gesto(t, c.v_enrolacao - 0.2, 10, 120)} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="O QUE PESA MAIS" size={52} />,
    },
    {
      id: "6 três respostas", a: t6, b: t7, clima: "explicacao", vin: 0.76, push: 0.01, hits: [c.a_respostas, c.a_venda, c.a_mudou, c.a_vendeu], punch: [{ at: c.a_vendeu, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t6 - 0.05} x={540} y={630}><Ficha titulo="TRÊS RESPOSTAS" itens={[{ k: "Desde quando", p: prog(t, c.a_venda - 0.6, 0.2) }, { k: "Quanto o preço mudou", p: prog(t, c.a_mudou - 0.6, 0.2) }, { k: "Por que não vendeu", p: prog(t, c.a_vendeu - 0.6, 0.2) }]} /></Pop>
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.a_respostas - 0.3, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="LEVE PARA A VISITA" cor="green" size={52} />,
    },
    {
      id: "7 os motivos", a: t7, b: t8, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_documento, c.a_alto, c.a_domingo], punch: [{ at: c.a_domingo, s: 1.05 }],
      svg: (t) => (
        <>
          {([["DOC", "ATRASOU", c.a_documento], ["R$", "COMEÇOU ALTO", c.a_alto - 0.35], ["DOM", "SÓ ABRIA", c.a_domingo - 0.15]] as [string, string, number][]).map(([a, k, at], i) => <g key={k} transform={`translate(${262 + i * 278} 640)`}><Cartao p={prog(t, at - 0.3, 0.18)} topo={a} k={k} /></g>)}
          <Personagem t={t} x={300} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.a_documento - 0.3, 10, 120)} />
          <Personagem t={t} x={785} y={FLOOR} s={0.86} v={CLI} flip seed={2} humor={t > c.a_alto ? "feliz" : "neutro"} olhar={0.5} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="POR QUE DEMOROU" cor="green" size={52} />,
    },
    {
      id: "8 a data na mesa", a: t8, b: tFim, clima: "ganho", vin: 0.7, push: 0.012, hits: [c.d_demora, c.d_data], punch: [{ at: c.d_data, s: 1.06 }],
      svg: (t) => { const k = prog(t, c.d_data - 0.4, 0.3); return (
        <>
          <Pop t={t} at={t8 - 0.05} x={540} y={600}><g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-270} y={-170} width={540} height={330} rx={26} fill="#E8E2D6" /><rect x={-270} y={-170} width={540} height={90} rx={26} fill={A.hex} /><Tx y={-106} s={54} cor={DS.cor.acento.ink}>À VENDA DESDE</Tx><Tx y={66} s={124}>AGOSTO</Tx>{k > 0.1 ? <g transform={`translate(256 130) scale(${k})`}><circle r={62} fill={A.hex} /><path d="M-26 2 l20 22 l36 -46" fill="none" stroke={DS.cor.acento.ink} strokeWidth={16} strokeLinecap="round" /></g> : null}</g></Pop>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={300} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.d_demora - 0.2, 10, 120)} />
          <Personagem t={t} x={785} y={FLOOR} s={0.86} v={CLI} flip seed={2} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.d_data, 10, 140)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.d_data - 0.1} x={540} y={856} texto="SEM ESCONDER" cor="green" size={84} rot={-3} />,
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="A DATA NA MESA" cor="green" />,
      flash: c.d_data,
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
