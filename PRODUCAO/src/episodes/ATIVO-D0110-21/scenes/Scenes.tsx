import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0110-21 — "Posso parar de te mandar imóveis?" (grade 10/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * A mensagem que parece desistência → a fila de cobranças → cordas × porta aberta → dois botões fáceis → o texto para a Marina →
 * parar de verdade → um NÃO claro contra dez visualizações. Mensagens e nome ilustrativos.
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
/** Celular grande deitado sobre o palco: recorta o que rola dentro. */
const Tela: React.FC<{ id: string; children: React.ReactNode }> = ({ id, children }) => (
  <g transform="translate(0 14) scale(0.9)"><defs><clipPath id={id}><rect x={-372} y={-222} width={744} height={444} rx={26} /></clipPath></defs><rect x={-400} y={-250} width={800} height={500} rx={48} fill="#22252C" stroke={INK} strokeWidth={12} /><rect x={-372} y={-222} width={744} height={444} rx={26} fill="#3A4A60" /><g clipPath={`url(#${id})`}>{children}</g></g>
);
/** Balão de mensagem do corretor na tela, com dois tracinhos de visualizado. */
const Msg: React.FC<{ y: number; txt: string; p: number; verde?: boolean; w?: number }> = ({ y, txt, p, verde = false, w = 470 }) => p < 0.01 ? null : <g opacity={p} transform={`translate(${342 - w / 2 + 40 * (1 - p)} ${y})`}><rect x={-w / 2} y={-50} width={w} height={100} rx={28} fill={verde ? A.hex : "#C4C8D0"} stroke={INK} strokeWidth={8} /><Tx x={-24} y={17} s={46} cor={verde ? DS.cor.acento.ink : INK}>{txt}</Tx><path d={`M${w / 2 - 62} 18 l10 12 l20 -26 M${w / 2 - 44} 24 l6 6 l20 -26`} fill="none" stroke={verde ? DS.cor.acento.ink : "#3A4A60"} strokeWidth={6} strokeLinecap="round" /></g>;
/** Porta que abre com luz verde. */
export const Saida: React.FC<{ k: number }> = ({ k }) => <g stroke={INK} strokeWidth={12} strokeLinejoin="round"><rect x={-150} y={-210} width={300} height={420} fill="#5D4636" /><rect x={-118} y={-178} width={236} height={388} fill={k > 0.05 ? A.hex : "#22252C"} />{k > 0.4 ? <path d="M-40 20 H60 M22 -20 L62 20 L22 60" fill="none" stroke={DS.cor.acento.ink} strokeWidth={22} strokeLinecap="round" /> : null}<path d={`M-118 -178 L${118 - 190 * k} ${-178 + 34 * k} V${210 + 26 * k} L-118 210 Z`} fill="#8F8A80" /><circle cx={84 - 176 * k} cy={24 + 20 * k} r={13} fill="#F4F4F2" strokeWidth={7} /></g>;
/** Olho de visualizado. */
const Olho: React.FC = () => <g stroke={INK} strokeWidth={7}><path d="M-46 0 Q0 -46 46 0 Q0 46 -46 0 Z" fill="#C4C8D0" /><circle r={15} fill="#3A4A60" /></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_desistencia - 0.75;
  const t3 = c.p_cobram - 0.75;
  const t4 = c.v_nao - 1.05;
  const t5 = c.a_marina - 0.8;
  const t6 = c.a_pedir - 0.75;
  const t7 = c.d_claro - 0.7;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a mensagem", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.014, hits: [c.h_parou, c.h_parar], punch: [{ at: c.h_parar, s: 1.05 }],
      svg: (t) => { const k = prog(t, c.h_mande - 0.2, 0.25); return (
        <>
          <Pop t={t} at={-0.4} x={540} y={620}><Tela id="c1"><g opacity={1 - k}><Msg y={-140} txt="Oi, tudo bem?" p={1} /><Msg y={-10} txt="Viu esse?" p={1} w={360} /><Msg y={120} txt="E aí, gostou?" p={1} /></g>{k > 0.01 ? <g opacity={k}><rect x={-340} y={-140} width={680} height={270} rx={36} fill={A.hex} stroke={INK} strokeWidth={9} /><Tx y={-24} s={70} cor={DS.cor.acento.ink}>Posso parar de te</Tx><Tx y={62} s={70} cor={DS.cor.acento.ink}>mandar imóveis?</Tx></g> : null}</Tela></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.9} v={VIS.A} seed={3} acentos={ac} humor={k > 0.5 ? "feliz" : "triste"} olhar={0.3} braco={gesto(t, c.h_mande - 0.2, 10, 140)} />
        </>
      ); },
      html: (t) => t < c.h_mande - 0.2 ? <Carimbo t={t} at={c.h_parou - 0.35} x={540} y={850} texto="SEM RESPOSTA" cor="red" size={72} rot={-3} /> : null,
      selo: (t) => <Selo t={t} at={0.02} texto={t > c.h_mande - 0.2 ? "MANDE ESTA" : "O CLIENTE SUMIU"} cor={t > c.h_mande - 0.2 ? "green" : "white"} size={52} />,
    },
    {
      id: "2 a fila", a: t2, b: t3, clima: "dilema", vin: 0.82, push: 0.014, hits: [c.t_desistencia, c.t_oi, c.t_gostou], punch: [{ at: c.t_gostou, s: 1.05 }],
      svg: (t) => { const k = prog(t, c.t_mensagens - 0.9, 0.25); return (
        <>
          {k < 0.5 ? <Pop t={t} at={t2 - 0.05} x={540} y={610}><g stroke={INK} strokeWidth={10} strokeLinejoin="round"><path d="M-120 190 V-190" strokeWidth={30} /><path d="M-120 190 V-190" stroke="#8C939F" strokeWidth={14} /><path d={`M-112 -186 Q-20 ${-240 + 18 * Math.sin(t * 5)} 70 -186 T250 -186 V30 Q160 ${80 - 18 * Math.sin(t * 5)} 70 30 T-112 30 Z`} fill="#F4F4F2" /></g></Pop> : <Pop t={t} at={c.t_mensagens - 0.75} x={540} y={620}><Tela id="c2"><Msg y={-140} txt="Oi, tudo bem?" p={prog(t, c.t_oi - 0.3, 0.2)} /><Msg y={-10} txt="Viu esse?" p={prog(t, c.t_oi + 0.8, 0.2)} w={360} /><Msg y={120} txt="E aí, gostou?" p={prog(t, c.t_gostou - 0.6, 0.2)} /></Tela></Pop>}
          <Personagem t={t} x={540} y={FLOOR} s={0.9} v={VIS.A} seed={3} acentos={ac} humor={k > 0.5 ? "triste" : "espanto"} olhar={0.5 * Math.sin(t * 2.5)} braco={gesto(t, k > 0.5 ? c.t_oi - 0.2 : c.t_desistencia - 0.3, 10, 120)} />
        </>
      ); },
      html: (t) => t < c.t_mensagens - 0.9 ? <Carimbo t={t} at={c.t_desistencia - 0.2} x={540} y={852} texto="DESISTIU?" cor="white" size={84} rot={-3} /> : null,
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto={t > c.t_mensagens - 0.9 ? "AS ÚLTIMAS" : "PARECE QUE"} />,
    },
    {
      id: "3 cordas e saída", a: t3, b: t4, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.p_cobram, c.p_saida], punch: [{ at: c.p_saida, s: 1.06 }],
      svg: (t) => { const k = prog(t, c.p_saida - 0.55, 0.5); const tr = 8 * Math.sin(t * 16) * (1 - k); return (
        <>
          {k < 0.35 ? <g stroke={INK} strokeWidth={10}>{[[230, 470], [540, 430], [850, 470]].map(([x, y], i) => <g key={i}><path d={`M${x} ${y + 60} Q${(x + 540) / 2 + tr} ${y + 330} 540 1180`} fill="none" stroke={INK} strokeWidth={20} /><path d={`M${x} ${y + 60} Q${(x + 540) / 2 + tr} ${y + 330} 540 1180`} fill="none" stroke="#C4C0B6" strokeWidth={9} /><Pop t={t} at={t3 - 0.05 + i * 0.14} x={x} y={y + 30}><g><rect x={-120} y={-70} width={240} height={140} rx={34} fill={DS.cor.alerta.fundo} /><Tx y={38} s={110} cor="#F4F4F2">?</Tx></g></Pop></g>)}</g> : <Pop t={t} at={c.p_saida - 0.4} x={540} y={640}><Saida k={prog(t, c.p_saida - 0.3, 0.45)} /></Pop>}
          {k > 0.35 ? <Holofote x={540} chao={FLOOR} w={620} cor={aa(1)} p={0.8} /> : null}
          <Personagem t={t} x={540 + tr} y={FLOOR} s={0.92} v={VIS.comprador} seed={2} acentos={ac} humor={k > 0.35 ? "feliz" : "triste"} olhar={k > 0.35 ? 0 : 0.8 * Math.sin(t * 5)} braco={gesto(t, c.p_saida - 0.2, 10, 150)} />
        </>
      ); },
      html: (t) => t < c.p_saida - 0.5 ? <Carimbo t={t} at={c.p_cobram - 0.1} x={540} y={852} texto="COBRANÇA" cor="red" size={84} rot={-3} /> : <Carimbo t={t} at={c.p_saida - 0.05} x={540} y={866} texto="UMA SAÍDA" cor="green" size={72} rot={-3} />,
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="COMO ELA RECEBE" />,
    },
    {
      id: "4 dois botões", a: t4, b: t5, clima: "memoria", vin: 0.8, push: 0.014, hits: [c.v_nao, c.v_quer], punch: [{ at: c.v_quer, s: 1.06 }],
      svg: (t) => { const a = prog(t, c.v_nao - 0.25, 0.18), d = prog(t, c.v_quer - 0.3, 0.18); return (
        <>
          <Pop t={t} at={t4 - 0.05} x={540} y={490}><g transform={`scale(${1 + 0.06 * Math.sin(Math.min(1, a) * Math.PI)})`}><rect x={-330} y={-82} width={660} height={164} rx={82} fill={a > 0.5 ? "#F4F4F2" : "#8C939F"} stroke={INK} strokeWidth={12} /><Tx y={25} s={72}>NÃO, OBRIGADA</Tx></g></Pop>
          <Pop t={t} at={t4 + 0.1} x={540} y={710}><g transform={`scale(${1 + 0.06 * Math.sin(Math.min(1, d) * Math.PI)})`}><rect x={-330} y={-82} width={660} height={164} rx={82} fill={d > 0.5 ? A.hex : "#8C939F"} stroke={INK} strokeWidth={12} /><Tx y={25} s={72} cor={d > 0.5 ? DS.cor.acento.ink : INK}>AINDA QUERO</Tx></g></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={2} acentos={ac} humor="feliz" olhar={0.4} braco={gesto(t, c.v_nao - 0.2, 10, 150)} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="AS DUAS FICAM FÁCEIS" cor="green" size={50} />,
    },
    {
      id: "5 o texto", a: t5, b: t6, clima: "explicacao", vin: 0.76, push: 0.01, hits: [c.a_marina, c.a_paro, c.a_mudou], punch: [{ at: c.a_paro, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t5 - 0.05} x={540} y={630}><Tela id="c5"><rect x={-350} y={-196} width={700} height={392} rx={34} fill={A.hex} stroke={INK} strokeWidth={9} />{([["Marina, já te mandei seis", c.a_marina - 0.35], ["casas e acho que errei a mão.", c.a_seis], ["Paro por aqui, ou você ainda", c.a_paro], ["procura e mudou algo?", c.a_mudou - 0.7]] as [string, number][]).map(([q, at], i) => <g key={q} opacity={prog(t, at - 0.25, 0.25)}><Tx y={-104 + i * 80} s={43} cor={DS.cor.acento.ink}>{q}</Tx></g>)}</Tela></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.3} braco={gesto(t, c.a_marina - 0.3, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ESCREVA ASSIM" cor="green" size={52} />,
    },
    {
      id: "6 pare de verdade", a: t6, b: t7, clima: "neutra", vin: 0.78, push: 0.014, hits: [c.a_pedir, c.a_verdade], punch: [{ at: c.a_verdade, s: 1.06 }],
      svg: (t) => { const k = prog(t, c.a_verdade - 0.55, 0.25); return (
        <>
          <Pop t={t} at={t6 - 0.05} x={540} y={600}><g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-360} y={-150} width={720} height={270} rx={34} fill="#E8E2D6" /><Tx x={-130} y={-46} s={70}>MARINA</Tx><Tx x={-116} y={50} s={46}>enviar imóveis</Tx><rect x={110} y={-74} width={200} height={106} rx={53} fill={k > 0.5 ? "#8C939F" : A.hex} /><circle cx={257 - 94 * k} cy={-21} r={42} fill="#F4F4F2" /></g></Pop>
          <Personagem t={t} x={300} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.a_verdade - 0.5, 10, 140)} />
          <Personagem t={t} x={785} y={FLOOR} s={0.86} v={VIS.comprador} flip seed={2} humor="feliz" olhar={0.5} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.a_verdade - 0.2} x={540} y={840} texto="PARE DE VERDADE" cor="white" size={76} rot={-3} />,
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="SE ELA PEDIR" size={52} />,
    },
    {
      id: "7 um não claro", a: t7, b: tFim, clima: "ganho", vin: 0.7, push: 0.012, hits: [c.d_claro, c.d_visualizadas], punch: [{ at: c.d_claro, s: 1.06 }],
      svg: (t) => { const n = Math.floor(10 * prog(t, c.d_visualizadas - 1.0, 0.9)); return (
        <>
          <Pop t={t} at={t7 - 0.05} x={315} y={600}><g stroke={INK} strokeWidth={12} strokeLinejoin="round"><path d="M-170 -130 H170 Q206 -130 206 -94 V84 Q206 120 170 120 H20 L-50 190 L-46 120 H-170 Q-206 120 -206 84 V-94 Q-206 -130 -170 -130 Z" fill={A.hex} /><Tx y={44} s={140} cor={DS.cor.acento.ink}>NÃO</Tx></g></Pop>
          {Array.from({ length: n }).map((_, i) => <g key={i} transform={`translate(${650 + (i % 3) * 122} ${470 + Math.floor(i / 3) * 100})`} opacity={0.75}><Olho /></g>)}
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={300} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.d_claro, 10, 140)} />
          <Personagem t={t} x={785} y={FLOOR} s={0.86} v={VIS.comprador} flip seed={2} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.d_claro + 0.4, 10, 120)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.d_claro + 0.15} x={315} y={856} texto="CLARO" cor="green" size={72} rot={-3} />,
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="O QUE AJUDA MAIS" cor="green" size={52} />,
      flash: c.d_claro,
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
