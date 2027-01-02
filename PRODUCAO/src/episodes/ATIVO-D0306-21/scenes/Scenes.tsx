import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { ease, prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0306-21 — "O comprador com data marcada" (grade 06/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Dia circulado → contrato com data → fico, mudo ou compro → sem corretor por perto → pilha sem datas → três anotações → mensagem → três contas → fique → lembrança → contrato vira agenda.
 * Nomes e datas inventados. Fontes na Parte A do roteiro.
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
const CLI = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
/** Calendário com o dia circulado: `p` 0–1 o círculo; `m` 0–1 a mala. */
export const Dia: React.FC<{ p: number; m: number }> = ({ p, m }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-90 0)"><rect x={-240} y={-190} width={480} height={390} rx={34} fill="#F4F4F2" /><path d="M-240 -92 V-156 Q-240 -190 -206 -190 H206 Q240 -190 240 -156 V-92 Z" fill="#59606E" /><path d="M-126 -222 V-156 M126 -222 V-156" strokeWidth={24} /><Tx y={-116} s={58} cor="#F4F4F2">julho</Tx>{Array.from({ length: 15 }, (_, i) => <rect key={i} x={-198 + (i % 5) * 84} y={-58 + Math.floor(i / 5) * 82} width={60} height={56} rx={10} fill={i === 8 && p > 0.3 ? A.hex : "#C9CDD4"} strokeWidth={0} />)}<circle cx={84} cy={52} r={58} fill="none" stroke={DS.cor.alerta.hex} strokeWidth={17} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - p)} opacity={p > 0.02 ? 1 : 0} /></g><g transform={`translate(${250 + 60 * (1 - m)} 110)`} opacity={m}><path d="M-40 -84 V-124 H40 V-84" fill="none" strokeWidth={17} /><rect x={-90} y={-84} width={180} height={174} rx={20} fill={A.hex} /><path d="M-46 -84 V90 M46 -84 V90" strokeWidth={9} /></g></g>;
/** Contrato de aluguel: `p` 0–1 acende a data do fim. */
export const Ctr: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-300 -205 H240 L300 -145 V205 H-300 Z" fill="#F4F4F2" /><Tx y={-116} s={54} cor={INK}>contrato de aluguel</Tx><path d="M-240 -62 H240 M-240 -14 H150" strokeWidth={13} stroke="#C9CDD4" /><rect x={-256} y={40} width={512} height={116} rx={24} fill={p > 0.5 ? A.hex : "#C9CDD4"} /><Tx y={118} s={58} cor={INK}>até 30 de julho</Tx></g>;
/** Placa com três caminhos (`n` 0–3). */
export const Cmh: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-20} y={-200} width={40} height={410} rx={10} fill="#59606E" />{["fico?", "mudo?", "compro?"].map((x, i) => { const on = n > i, e = i === 1; return <g key={x} transform={`translate(${e ? -40 : 40} ${-132 + i * 128})`}><path d={e ? "M-250 0 L-196 -54 H210 V54 H-196 Z" : "M250 0 L196 -54 H-210 V54 H196 Z"} fill={on ? (i === 2 ? A.hex : "#F4F4F2") : "#8E9096"} /><Tx y={22} s={64} cor={INK}>{x}</Tx></g>; })}</g>;
/** Três contratos na gaveta: `n` 0 fechados · 1 mostram data em branco · 2 cobram. */
export const Plc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["Ana", "Beto", "Carla"].map((x, i) => <g key={x} transform={`translate(${-226 + i * 226} ${i === 1 ? -14 : 8})`}><path d="M-100 -180 H70 L100 -150 V180 H-100 Z" fill="#F4F4F2" /><Tx y={-92} s={50} cor={INK}>{x}</Tx><path d="M-60 -46 H60 M-60 -8 H30" strokeWidth={11} stroke="#C9CDD4" /><rect x={-76} y={44} width={152} height={98} rx={18} fill={n > 1 ? DS.cor.alerta.hex : n > 0 ? "#C9CDD4" : "#F4F4F2"} strokeWidth={n > 0 ? 10 : 0} />{n > 0 ? <Tx y={n > 1 ? 122 : 108} s={n > 1 ? 84 : 48} cor={INK}>{n > 1 ? "?" : "data"}</Tx> : null}</g>)}</g>;
/** Página da agenda (`n` 0–3 linhas preenchidas). */
export const Agd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-335} y={-205} width={670} height={410} rx={26} fill="#F4F4F2" /><rect x={-335} y={-205} width={86} height={410} rx={26} fill={A.hex} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={-292} cy={-140 + i * 94} r={15} fill={INK} strokeWidth={0} />)}{([["nome", "Ana"], ["endereço", "rua B, 20"], ["vence em", "julho"]] as [string, string][]).map(([x, y], i) => { const on = n > i; return <g key={x} transform={`translate(42 ${-126 + i * 126})`}><rect x={-256} y={-52} width={512} height={104} rx={22} fill={on ? (i === 2 ? A.hex : "#C9CDD4") : "#8E9096"} strokeWidth={10} /><Tx x={-124} y={17} s={46} cor={INK}>{x}</Tx>{on ? <Tx x={118} y={18} s={54} cor={INK}>{y}</Tx> : null}</g>; })}</g>;
/** As três contas na mesma folha (`n` 0–3). */
export const Tcs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["ficar", "novo aluguel"], ["mudar", "custo da mudança"], ["comprar", "entrada + parcela"]] as [string, string][]).map(([x, y], i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-138 + i * 138})`} opacity={on ? 1 : 0.5}><rect x={-345} y={-60} width={690} height={120} rx={26} fill={on ? "#F4F4F2" : "#59606E"} /><rect x={-345} y={-60} width={240} height={120} rx={26} fill={on ? A.hex : "#8E9096"} /><Tx x={-225} y={18} s={50} cor={INK}>{x}</Tx><Tx x={120} y={15} s={42} cor={on ? INK : "#C9CDD4"}>{y}</Tx></g>; })}</g>;
/** O corretor na lembrança do cliente: `p` 0–1. */
export const Lmb: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`scale(${0.75 + 0.25 * p})`} opacity={p}><path d="M-210 60 Q-300 40 -270 -50 Q-280 -150 -160 -150 Q-110 -220 0 -196 Q110 -230 170 -150 Q290 -140 272 -40 Q310 50 200 72 Q150 140 40 112 Q-60 150 -110 100 Q-180 120 -210 60 Z" fill="#F4F4F2" /><circle cx={-96} cy={188} r={26} fill="#F4F4F2" /><circle cx={-142} cy={236} r={15} fill="#F4F4F2" /><g transform="translate(0 -30)"><circle cy={-58} r={46} fill={DS.apoio.pele[0]} /><path d="M-86 92 Q-82 -4 0 -4 Q82 -4 86 92 Z" fill="#2A3B63" /><path d="M-16 2 H16 L10 26 L20 76 L0 92 L-20 76 L-10 26 Z" fill={A.hex} strokeWidth={8} /></g></g></g>;
/** Contrato vira página de agenda: `p` 0–1. */
export const Vir: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-200 0)" opacity={1 - 0.45 * p}><path d="M-130 -180 H90 L130 -140 V180 H-130 Z" fill="#F4F4F2" /><Tx y={-84} s={48} cor={INK}>contrato</Tx><path d="M-86 -36 H86 M-86 10 H86 M-86 56 H40" strokeWidth={12} stroke="#C9CDD4" /><rect x={-92} y={92} width={184} height={58} rx={14} fill={A.hex} strokeWidth={9} /></g><path d="M-36 0 H40 M10 -36 L46 0 L10 36" fill="none" stroke="#F4F4F2" strokeWidth={22} opacity={p} /><g transform={`translate(205 0) scale(${0.8 + 0.2 * p})`} opacity={0.2 + 0.8 * p}><rect x={-140} y={-180} width={280} height={360} rx={22} fill="#F4F4F2" /><path d="M-140 -92 V-158 Q-140 -180 -118 -180 H118 Q140 -180 140 -158 V-92 Z" fill={A.hex} /><path d="M-70 -208 V-152 M70 -208 V-152" strokeWidth={20} /><Tx y={-20} s={48} cor={INK}>agenda</Tx><path d="M-66 74 L-18 122 L74 26" fill="none" stroke={INK} strokeWidth={44} /><path d="M-66 74 L-18 122 L74 26" fill="none" stroke={A.hex} strokeWidth={22} /></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_aluguel - 0.5;
  const t3 = c.p_fico - 1.9;
  const t4 = c.p_corretor - 0.75;
  const t5 = c.v_quantas - 1.9;
  const t6 = c.a_agenda - 0.45;
  const t7 = c.a_mensagem - 1.5;
  const t8 = c.a_folha - 1.4;
  const t9 = c.a_fique - 2.2;
  const t10 = c.a_empurrou - 1.6;
  const t11 = c.d_contrato - 0.3;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 dia circulado", a: 0, b: t2, clima: "explicacao", vin: 0.74, push: 0.015, hits: [c.h_comprador, c.h_sair], punch: [{ at: c.h_comprador, s: 1.0 }, { at: c.h_sair, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 676)"><Dia p={prog(t, 0.35, 0.8, ease.inOut)} m={prog(t, c.h_sair - 0.4, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="JÁ TEM DATA" size={84} />,
      flash: c.h_comprador - 0.05,
    },
    {
      id: "2 contrato de aluguel", a: t2, b: t3, clima: "dados", vin: 0.8, push: 0.015, hits: [c.t_aluguel, c.t_acaba], punch: [{ at: c.t_aluguel, s: 1.0 }, { at: c.t_acaba, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ctr p={prog(t, c.t_acaba - 0.3, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ESTÁ ESCRITO" size={78} />,
    },
    {
      id: "3 tres caminhos", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_fico, c.p_compro], punch: [{ at: c.p_fico, s: 1.0 }, { at: c.p_compro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cmh n={(t > c.p_fico - 0.3 ? 1 : 0) + (t > (c.p_fico + c.p_compro) / 2 - 0.25 ? 1 : 0) + (t > c.p_compro - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="A MESMA DÚVIDA" size={72} />,
    },
    {
      id: "4 sem corretor", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_corretor], punch: [{ at: c.p_corretor, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.p_corretor - 0.4} x={540} y={650}><g transform="scale(0.98)"><Cartao k="E O CORRETOR?" on={true} s={82} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NINGUÉM POR PERTO" cor="red" size={60} />,
    },
    {
      id: "5 sem datas", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_quantas, c.v_data], punch: [{ at: c.v_quantas, s: 1.0 }, { at: c.v_data, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Plc n={(t > c.v_quantas - 0.2 ? 1 : 0) + (t > c.v_data - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="DE QUANTAS VOCÊ SABE?" cor="red" size={50} />,
    },
    {
      id: "6 tres anotacoes", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_agenda, c.a_nome, c.a_mes], punch: [{ at: c.a_agenda, s: 1.0 }, { at: c.a_nome, s: 1.0 }, { at: c.a_mes, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Agd n={(t > c.a_nome - 0.3 ? 1 : 0) + (t > c.a_nome + 0.45 ? 1 : 0) + (t > c.a_mes - 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ANOTE TRÊS COISAS" size={60} />,
    },
    {
      id: "7 mensagem", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_mensagem, c.a_julho], punch: [{ at: c.a_mensagem, s: 1.0 }, { at: c.a_julho, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.a_mensagem - 0.6} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={82}>seu contrato</Tx><Tx y={80} s={82}>acaba em julho</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="QUATRO MESES ANTES" cor="green" size={58} />,
    },
    {
      id: "8 tres contas", a: t8, b: t9, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_folha, c.a_reajuste, c.a_mudanca, c.a_entrada], punch: [{ at: c.a_folha, s: 1.0 }, { at: c.a_reajuste, s: 1.0 }, { at: c.a_mudanca, s: 1.0 }, { at: c.a_entrada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tcs n={(t > c.a_reajuste - 0.4 ? 1 : 0) + (t > c.a_mudanca - 0.4 ? 1 : 0) + (t > c.a_entrada - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="NA MESMA FOLHA" size={70} />,
    },
    {
      id: "9 fale fique", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_fique], punch: [{ at: c.a_fique, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={82}>a melhor conta</Tx><Tx y={80} s={82}>é ficar? fique</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="DIGA A VERDADE" cor="green" size={70} />,
    },
    {
      id: "10 ele lembra", a: t10, b: t11, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_empurrou], punch: [{ at: c.a_empurrou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 630)"><Lmb p={prog(t, c.a_empurrou - 1.3, 0.35)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={gesto(t, 10, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ELE VAI LEMBRAR" cor="green" size={66} />,
    },
    {
      id: "11 vira agenda", a: t11, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_contrato, c.d_agenda], punch: [{ at: c.d_contrato, s: 1.0 }, { at: c.d_agenda, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Vir p={prog(t, c.d_agenda - 0.7, 0.5)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="UMA SERVE À OUTRA" cor="green" size={60} />,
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
