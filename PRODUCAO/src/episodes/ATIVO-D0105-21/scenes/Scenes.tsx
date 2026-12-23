import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, type Clima, Etiqueta, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0105-21 — "O desconto que ninguém pediu" (grade 05/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * O preço, o silêncio, o cupom → 4 segundos viram um NÃO na cabeça → o estudo de 2011 (pausa de 4 s, mais rejeição) → o cliente faz conta →
 * boca fechada, contar até cinco, perguntar, esperar → o silêncio fica com o cliente. Fonte: Koudenburg, Postmes e Gordijn (2011).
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
/** Cronômetro de quatro segundos: `k` 0→1 enche o mostrador. */
const Crono: React.FC<{ k: number; n: number }> = ({ k, n }) => { const R = 168; const a = Math.min(0.9999, Math.max(0.001, k)) * 2 * Math.PI - Math.PI / 2; return (
  <g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-34} y={-262} width={68} height={50} rx={10} fill="#8A93A3" /><circle r={206} fill="#59606E" /><circle r={176} fill="#F4F4F2" /><path d={`M0 0 V${-R} A${R} ${R} 0 ${k > 0.5 ? 1 : 0} 1 ${R * Math.cos(a)} ${R * Math.sin(a)} Z`} fill={DS.cor.alerta.fundo} strokeWidth={6} /><circle r={104} fill="#16181D" /><text y={40} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={116} fill="#F4F4F2" stroke="none">{n}</text></g>
); };
/** Calculadora com a conta aparecendo. */
export const Calc: React.FC<{ t: number; at: number }> = ({ t, at }) => { const n = Math.max(0, Math.min(7, Math.floor((t - at) * 7))); return (
  <g stroke={INK} strokeWidth={9} strokeLinejoin="round"><rect x={-130} y={-190} width={260} height={380} rx={26} fill="#3A3F4A" /><rect x={-102} y={-160} width={204} height={84} rx={10} fill="#C9CDD4" /><text x={86} y={-98} textAnchor="end" fontFamily={F.sans} fontWeight={800} fontSize={56} fill={INK} stroke="none">{"480÷360".slice(0, n)}</text>
    {[0, 1, 2].map((l) => [0, 1, 2].map((k) => <rect key={`${l}${k}`} x={-102 + k * 72} y={-50 + l * 74} width={60} height={56} rx={10} fill={l === 2 && k === 2 ? A.hex : (n + l * 3 + k) % 7 === 0 ? "#F4F4F2" : "#8A93A3"} strokeWidth={6} />))}</g>
); };
/** Boca com zíper: `k` fecha. */
const Boca: React.FC<{ k: number }> = ({ k }) => (
  <g strokeLinejoin="round"><path d={`M-250 0 Q-120 ${-120 - 10 * (1 - k)} 0 -78 Q120 ${-120 - 10 * (1 - k)} 250 0 Q120 ${150 - 30 * k} 0 ${150 - 30 * k} Q-120 ${150 - 30 * k} -250 0 Z`} fill="#A5483F" stroke={INK} strokeWidth={11} />
    <path d={`M${-210 + 420 * k} 4 Q${100 * k} ${-60 * (1 - k)} 212 4 Q${100 * k} ${90 * (1 - k)} ${-210 + 420 * k} 4 Z`} fill="#22252C" stroke={INK} strokeWidth={8} opacity={1 - k} />
    {k > 0.01 ? <g><path d={`M-212 4 H${-212 + 424 * k}`} stroke={INK} strokeWidth={34} /><path d={`M-212 4 H${-212 + 424 * k}`} stroke="#C9CDD4" strokeWidth={20} strokeDasharray="11 9" /><g transform={`translate(${-212 + 424 * k} 4)`} stroke={INK} strokeWidth={7}><rect x={-24} y={-26} width={48} height={52} rx={9} fill={A.hex} /><path d="M0 26 v46" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M0 26 v46" stroke={A.hex} strokeWidth={13} strokeLinecap="round" /></g></g> : null}</g>
);
const Suor: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => <g>{[0, 1, 2].map((i) => { const k = (t * 1.3 + i / 3) % 1; return <path key={i} transform={`translate(${x + (i - 1) * 96} ${y + 90 * k}) scale(${1 - 0.4 * k})`} d="M0 -26 Q22 6 0 20 Q-22 6 0 -26 Z" fill="#8FA7B8" stroke={INK} strokeWidth={5} opacity={1 - k} />; })}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_quatro - 0.75;
  const t3 = c.p_holandeses - 1.0;
  const t4 = c.v_recusando - 1.6;
  const t5 = c.a_preco - 0.75;
  const t6 = c.a_cinco - 0.55;
  const t7 = c.a_pergunte - 0.45;
  const t8 = c.d_silencio - 0.45;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o desconto", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.014, hits: [c.h_preco, c.h_quieto, c.h_desconto], punch: [{ at: c.h_desconto, s: 1.06 }],
      svg: (t) => { const q = t > c.h_quieto - 0.25, d = t > c.h_desconto - 0.35; return (
        <>
          <Pop t={t} at={-0.3} x={310} y={600}><Balao w={470} h={200} t={t} bico={-0.4}><text y={26} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={74} fill={INK}>R$ 480 mil</text></Balao></Pop>
          {q ? <Pop t={t} at={c.h_quieto - 0.25} x={815} y={600}><Balao w={320} h={200} t={t} pontos bico={0.4} /></Pop> : null}
          <Personagem t={t} x={290} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor={d ? "espanto" : q ? "neutro" : "feliz"} olhar={0.7} braco={d ? gesto(t, c.h_desconto - 0.35, 40, 100) : 40} />
          {q && !d ? <Suor x={290} y={1080} t={t} /> : null}
          <Personagem t={t} x={790} y={FLOOR} s={0.86} v={VIS.comprador} flip seed={2} humor="neutro" olhar={0.4} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.h_desconto - 0.1} x={540} y={820} texto="DOU DESCONTO!" cor="red" size={84} rot={-4} />,
      selo: (t) => <Selo t={t} at={0.02} texto="DEPOIS DO PREÇO" />,
    },
    {
      id: "2 quatro segundos", a: t2, b: t3, clima: "conflito", vin: 0.84, push: 0.014, hits: [c.t_quatro, c.t_nao], punch: [{ at: c.t_nao, s: 1.06 }],
      svg: (t) => { const k = prog(t, c.t_quatro - 0.45, 1.25); const nao = t > c.t_nao - 0.6; return (
        <>
          {!nao ? <Pop t={t} at={t2 - 0.1} x={540} y={670}><g transform="scale(0.86)"><Crono k={k} n={Math.max(1, Math.min(4, Math.ceil(k * 4)))} /></g></Pop>
            : <g><Pop t={t} at={c.t_nao - 0.6} x={540} y={600}><g fill="#F4F4F2" stroke={INK} strokeWidth={10}><path d="M-230 60 a110 110 0 0 1 20 -200 a130 130 0 0 1 230 -40 a120 120 0 0 1 210 100 a100 100 0 0 1 -40 190 H-150 a90 90 0 0 1 -80 -50 Z" /></g></Pop><circle cx={540} cy={800} r={26} fill="#F4F4F2" stroke={INK} strokeWidth={8} /><circle cx={540} cy={868} r={15} fill="#F4F4F2" stroke={INK} strokeWidth={7} /></g>}
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor={nao ? "espanto" : "triste"} olhar={0.6 * Math.sin(t * 4)} />
          <Suor x={540} y={1110} t={t} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.t_nao - 0.1} x={540} y={590} texto="NÃO" cor="red" size={130} rot={-5} />,
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="SÓ 4 SEGUNDOS" cor="red" />,
    },
    {
      id: "3 o estudo", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.01, hits: [c.p_holandeses, c.p_pausa, c.p_rejeitadas], punch: [{ at: c.p_rejeitadas, s: 1.05 }],
      svg: (t) => { const pa = prog(t, c.p_pausa - 0.2, 0.3), rj = t > c.p_rejeitadas - 0.3; return (
        <>
          <Pop t={t} at={t3 - 0.1} x={540} y={590}><g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-370} y={-195} width={740} height={390} rx={26} fill="#22252C" /><rect x={-342} y={-168} width={684} height={336} rx={8} fill="#3A4A60" />
            {[-220, 0, 220].map((x, i) => <g key={x} transform={`translate(${x} 60)`}><path d="M-66 108 C-66 10 66 10 66 108 Z" fill={["#6E3A2C", "#2C3E66", "#59606E"][i]} /><circle cy={-28} r={46} fill={["#C98C64", "#E8B48C", "#9A6444"][i]} />{pa < 0.5 && Math.floor(t * 3) % 3 === i ? <g transform="translate(0 -132)"><rect x={-52} y={-28} width={104} height={52} rx={18} fill="#F4F4F2" strokeWidth={7} /><path d="M-28 -2 H28" strokeWidth={9} /></g> : null}</g>)}
            {pa > 0.01 ? <g opacity={pa}><rect x={-342} y={-168} width={684} height={336} rx={8} fill="#000" opacity={0.45} stroke="none" /><rect x={-62} y={-70} width={42} height={140} rx={8} fill="#F4F4F2" /><rect x={20} y={-70} width={42} height={140} rx={8} fill="#F4F4F2" /></g> : null}</g></Pop>
          <Holofote x={540} chao={FLOOR} w={900} p={0.85} />
          {[290, 540, 790].map((x, i) => <Personagem key={x} t={t} x={x} y={FLOOR} s={0.76} v={[VIS.B, VIS.comprador, VIS.lider][i]} seed={i * 3} humor={rj ? "triste" : "neutro"} acentos={ac} />)}
        </>
      ); },
      html: (t) => (<>{t < c.p_pausa - 0.25 ? <Etiqueta t={t} at={c.p_holandeses - 0.1} x={540} y={840} texto="GRONINGEN, 2011" cor="white" size={52} /> : t < c.p_rejeitadas - 0.35 ? <Etiqueta t={t} at={c.p_pausa - 0.15} x={540} y={840} texto="PAUSA DE 4 SEGUNDOS" cor="white" size={52} /> : <Carimbo t={t} at={c.p_rejeitadas - 0.25} x={540} y={835} texto="MAIS REJEIÇÃO" cor="red" size={76} rot={-3} />}</>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O ESTUDO" />,
    },
    {
      id: "4 fazendo conta", a: t4, b: t5, clima: "explicacao", vin: 0.78, push: 0.014, hits: [c.v_recusando, c.v_conta], punch: [{ at: c.v_conta, s: 1.05 }],
      svg: (t) => { const k = t > c.v_conta - 0.7; return (
        <>
          {!k ? <g><g transform="translate(540 610)"><Balao w={420} h={230} t={t} bico={0}><text y={44} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={120} fill={INK}>NÃO?</text></Balao></g></g>
            : <Pop t={t} at={c.v_conta - 0.7} x={540} y={620}><Calc t={t} at={c.v_conta - 0.5} /></Pop>}
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.9} v={VIS.comprador} seed={2} acentos={ac} humor={k ? "feliz" : "neutro"} olhar={k ? 0 : 0.3} braco={k ? gesto(t, c.v_conta - 0.6, 10, 120) : 10} />
        </>
      ); },
      html: (t) => <Etiqueta t={t} at={c.v_conta - 0.15} x={540} y={865} texto="FAZENDO CONTA" cor="green" size={60} />,
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E SE ELE ESTIVER…" cor="green" />,
    },
    {
      id: "5 feche a boca", a: t5, b: t6, clima: "explicacao", vin: 0.76, push: 0.014, hits: [c.a_preco, c.a_boca], punch: [{ at: c.a_boca, s: 1.06 }],
      svg: (t) => { const f = t > c.a_boca - 0.75; return (
        <>
          {!f ? <Pop t={t} at={c.a_preco - 0.4} x={540} y={620}><Balao w={540} h={220} t={t} bico={0}><text y={28} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={80} fill={INK}>R$ 480 mil</text></Balao></Pop>
            : <Pop t={t} at={c.a_boca - 0.75} x={540} y={620}><Boca k={prog(t, c.a_boca - 0.35, 0.5)} /></Pop>}
          <Holofote x={540} chao={FLOOR} w={760} p={0.85} />
          <Personagem t={t} x={540} y={FLOOR} s={0.9} v={VIS.A} seed={3} acentos={ac} humor={f ? "neutro" : "feliz"} />
        </>
      ); },
      html: (t) => <Etiqueta t={t} at={c.a_boca + 0.05} x={540} y={850} texto="BOCA FECHADA" cor="green" size={60} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="FALE O PREÇO E…" cor="green" />,
    },
    {
      id: "6 até cinco", a: t6, b: t7, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_cinco, c.a_cinco + 0.6], punch: [{ at: c.a_cinco, s: 1.04 }],
      svg: (t) => (
        <>
          {[1, 2, 3, 4, 5].map((n, i) => { const on = t > t6 + 0.15 + i * Math.min(0.36, (t7 - t6 - 0.4) / 5); return <g key={n} transform={`translate(${172 + i * 184} 640) scale(${on ? 1.06 : 0.92})`}><circle r={80} fill={on ? A.hex : "#22252C"} stroke={INK} strokeWidth={10} /><text y={32} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={92} fill={on ? DS.cor.acento.ink : "#8A93A3"}>{n}</text></g>; })}
          <Personagem t={t} x={310} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.7} />
          <Personagem t={t} x={780} y={FLOOR} s={0.86} v={VIS.comprador} flip seed={2} humor="neutro" olhar={-0.3} braco={110} />
        </>
      ),
      html: (t) => <Etiqueta t={t} at={c.a_cinco - 0.1} x={540} y={840} texto="CONTE EM SILÊNCIO" cor="green" size={54} />,
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ATÉ CINCO" cor="green" />,
    },
    {
      id: "7 pergunte e espere", a: t7, b: t8, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_pergunte, c.a_valor, c.a_espere], punch: [{ at: c.a_espere, s: 1.04 }],
      svg: (t) => { const e = t > c.a_espere - 0.2; return (
        <>
          {!e ? <Pop t={t} at={c.a_pergunte - 0.2} x={500} y={620}><Balao w={760} h={270} t={t} bico={-1.6}><text y={-16} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={66} fill={INK}>Como esse valor</text><text y={66} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={66} fill={INK}>fica para você?</text></Balao></Pop>
            : <Pop t={t} at={c.a_espere - 0.2} x={760} y={620}><Balao w={360} h={210} t={t} pontos bico={0.4} cor={A.hex} /></Pop>}
          <Personagem t={t} x={310} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.7} braco={e ? 10 : gesto(t, c.a_pergunte - 0.1, 10, 80)} />
          <Personagem t={t} x={780} y={FLOOR} s={0.86} v={VIS.comprador} flip seed={2} humor={e ? "feliz" : "neutro"} olhar={0.4} />
        </>
      ); },
      html: (t) => <Etiqueta t={t} at={c.a_espere - 0.1} x={300} y={640} texto="ESPERE" cor="green" size={74} />,
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="SÓ ENTÃO PERGUNTE" cor="green" />,
    },
    {
      id: "8 deixe com ele", a: t8, b: tFim, clima: "ganho", vin: 0.7, push: 0.012, hits: [c.d_silencio, c.d_deixe], punch: [{ at: c.d_deixe, s: 1.05 }],
      svg: (t) => { const k = prog(t, c.d_silencio + 0.5, 0.7); return (
        <>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <g transform={`translate(${310 + 470 * k} ${610 - 70 * Math.sin(Math.PI * k)})`}><Balao w={340} h={200} t={t} pontos bico={k > 0.5 ? 0.3 : -0.3} /></g>
          <Personagem t={t} x={310} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.7} braco={gesto(t, c.d_silencio + 0.4, 10, 95)} />
          <Personagem t={t} x={780} y={FLOOR} s={0.86} v={VIS.comprador} flip seed={2} humor={k > 0.8 ? "feliz" : "neutro"} olhar={0.4} braco={k > 0.8 ? 110 : 10} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.d_deixe - 0.1} x={540} y={835} texto="DEIXE COM ELE" cor="green" size={84} rot={-3} />,
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="O SILÊNCIO É DELE" cor="green" />,
      flash: c.d_deixe,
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
