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
 * ATIVO-D0308-21 — "A renda que o banco não vê" (grade 08/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Oito mil na mão e zero no banco → dinheiro espalhado → holerite e extrato → faltava rastro → leva tempo → comece hoje → uma conta por seis meses → declaração e contador → sem empréstimo → a lista do banco → o que ele consegue provar.
 * Caso inventado. Fontes na Parte A do roteiro.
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
/** Dinheiro de um lado, tela do banco do outro (`n` 0–2). */
export const Zer: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-180 0)">{[2, 1, 0].map((i) => <g key={i} transform={`translate(${i * 12} ${-40 + i * 46})`}><rect x={-150} y={-80} width={290} height={150} rx={18} fill={i === 0 ? A.hex : "#C9CDD4"} /></g>)}<g transform="translate(-5 -44)"><Tx y={24} s={86} cor={INK}>8 mil</Tx></g><Tx y={176} s={48} cor="#F4F4F2">por mês</Tx></g><g transform="translate(190 0)" opacity={n > 1 ? 1 : 0.4}><rect x={-155} y={-180} width={310} height={270} rx={26} fill="#262C38" /><rect x={-128} y={-154} width={256} height={216} rx={12} fill={n > 1 ? DS.cor.alerta.hex : "#59606E"} strokeWidth={8} /><Tx y={-92} s={50} cor={n > 1 ? INK : "#C9CDD4"}>renda</Tx><Tx y={40} s={138} cor={n > 1 ? INK : "#C9CDD4"}>0</Tx><path d="M0 90 V140 M-90 146 H90" strokeWidth={22} stroke="#8E9096" /></g></g>;
/** Três caminhos do dinheiro (`n` 0–3). */
export const Esp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["na mão", ""], ["conta da", "esposa"], ["conta", "dele"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(${-236 + i * 236} 0)`} opacity={on ? 1 : 0.35}><rect x={-108} y={-60} width={216} height={240} rx={26} fill="#F4F4F2" /><Tx y={b ? 60 : 86} s={42} cor={INK}>{a}</Tx>{b ? <Tx y={116} s={48} cor={INK}>{b}</Tx> : null}<circle cy={-112} r={56} fill={i === 2 ? A.hex : "#C9CDD4"} /><Tx y={-90} s={64} cor={INK}>$</Tx><path d="M-60 -18 H60" strokeWidth={14} stroke={INK} /></g>; })}</g>;
/** Holerite que não existe e extrato quase vazio (`n` 0–2). */
export const Hol: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["holerite", "extrato"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-178 + i * 356} 0)`} opacity={on || i === 0 ? 1 : 0.35}><path d="M-155 -195 H105 L155 -145 V195 H-155 Z" fill="#F4F4F2" strokeDasharray={i ? "none" : "34 24"} /><Tx x={-6} y={-88} s={58} cor={INK}>{x}</Tx>{i ? <><path d="M-104 -30 H104 M-104 30 H104 M-104 90 H104" strokeWidth={10} stroke="#C9CDD4" /><Tx y={164} s={44} cor={INK}>quase nada</Tx></> : null}{on && i === 0 ? <path d="M-74 -30 L74 118 M74 -30 L-74 118" stroke={DS.cor.alerta.hex} strokeWidth={32} /> : null}</g>; })}</g>;
/** Dinheiro sem pegada e com pegada: `p` 0–1 acende o rastro. */
export const Rst: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-220 -30)"><rect x={-130} y={-80} width={260} height={150} rx={18} fill={A.hex} /><circle cy={-5} r={44} fill="#F4F4F2" strokeWidth={9} /><Tx y={18} s={62} cor={INK}>$</Tx></g>{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${-50 + i * 78} ${i % 2 ? 6 : -56}) rotate(80)`} opacity={p > i / 4 ? 1 : 0.3}><ellipse rx={18} ry={30} fill="none" stroke="#F4F4F2" strokeWidth={9} strokeDasharray="14 12" /></g>)}<g transform="translate(272 -20)"><circle r={66} fill="#F4F4F2" /><Tx y={34} s={100} cor={DS.cor.alerta.hex}>?</Tx></g><g transform="translate(0 150)" opacity={p}><rect x={-300} y={-54} width={600} height={108} rx={26} fill={DS.cor.alerta.hex} /><Tx y={20} s={58} cor={INK}>sem rastro</Tx></g></g>;
/** Calendário com o dia de hoje: `p` 0–1 marca. */
export const Hje: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-230} y={-195} width={460} height={390} rx={34} fill="#F4F4F2" /><path d="M-230 -96 V-161 Q-230 -195 -196 -195 H196 Q230 -195 230 -161 V-96 Z" fill="#59606E" /><path d="M-120 -228 V-168 M120 -228 V-168" strokeWidth={22} />{p > 0.03 ? <g transform={`translate(0 50) scale(${1.4 - 0.4 * p})`} opacity={p}><rect x={-176} y={-88} width={352} height={176} rx={30} fill={A.hex} /><Tx y={40} s={116} cor={INK}>HOJE</Tx></g> : null}</g>;
/** Tudo numa conta só: `p` 0–1 junta; `m` 0–6 meses. */
export const Uma: React.FC<{ p: number; m: number }> = ({ p, m }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[-1, 0, 1].map((k) => <g key={k} transform={`translate(${k * 220 * (1 - 0.9 * p)} ${-160 + 60 * p})`} opacity={1 - 0.7 * p}><circle r={44} fill="#C9CDD4" /><Tx y={18} s={52} cor={INK}>$</Tx></g>)}<rect x={-300} y={-104} width={600} height={132} rx={30} fill={p > 0.6 ? A.hex : "#F4F4F2"} /><Tx y={-20} s={52} cor={INK}>conta no nome dele</Tx>{Array.from({ length: 6 }, (_, i) => { const on = m > i; return <g key={i} transform={`translate(${-275 + i * 110} 130)`}><rect x={-46} y={-62} width={92} height={124} rx={18} fill={on ? "#F4F4F2" : "#59606E"} strokeWidth={9} /><Tx y={2} s={52} cor={on ? INK : "#C9CDD4"}>{i + 1}</Tx>{on ? <path d="M-20 26 L-6 40 L22 12" fill="none" stroke={A.hex} strokeWidth={12} /> : null}</g>; })}</g>;
/** Declaração em dia e documento do contador (`n` 0–2). */
export const Dcl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["imposto", "de renda", "em dia"], ["renda", "do cliente", "contador"]] as [string, string, string][]).map(([a, b, d], i) => { const on = n > i; return <g key={b} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}><path d="M-155 -195 H105 L155 -145 V195 H-155 Z" fill="#F4F4F2" /><Tx x={-6} y={-94} s={54} cor={INK}>{a}</Tx><Tx y={-34} s={54} cor={INK}>{b}</Tx><path d="M-100 10 H100 M-100 46 H60" strokeWidth={11} stroke="#C9CDD4" /><rect x={-122} y={84} width={244} height={82} rx={20} fill={on ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={142} s={48} cor={INK}>{d}</Tx></g>; })}</g>;
/** Empréstimo novo riscado: `p` 0–1. */
export const Epr: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-320} y={-150} width={640} height={300} rx={36} fill="#F4F4F2" /><rect x={-320} y={-96} width={640} height={56} fill="#59606E" strokeWidth={9} /><Tx y={44} s={76} cor={INK}>empréstimo</Tx><Tx y={112} s={54} cor={INK}>novo</Tx>{p > 0.02 ? <path d="M-290 170 L290 -170" stroke={INK} strokeWidth={62} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - p)} /> : null}{p > 0.02 ? <path d="M-290 170 L290 -170" stroke={DS.cor.alerta.hex} strokeWidth={34} pathLength={100} strokeDasharray={100} strokeDashoffset={100 * (1 - p)} /> : null}</g>;
/** Banco e a lista de papéis (`n` 0–4). */
export const Lst: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-200 10)"><path d="M-140 -70 L0 -170 L140 -70 Z" fill="#F4F4F2" /><rect x={-140} y={-70} width={280} height={36} fill="#C9CDD4" />{[-96, -32, 32, 96].map((x) => <rect key={x} x={x - 20} y={-34} width={40} height={140} fill="#F4F4F2" />)}<rect x={-154} y={106} width={308} height={50} rx={10} fill="#C9CDD4" /></g><g transform="translate(165 0)"><rect x={-175} y={-200} width={350} height={400} rx={28} fill="#F4F4F2" />{["extrato", "imposto", "recibos", "contador"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-132 + i * 90})`} opacity={on ? 1 : 0.3}><rect x={-148} y={-28} width={56} height={56} rx={12} fill={on ? A.hex : "#C9CDD4"} strokeWidth={8} />{on ? <path d="M-134 2 L-122 14 L-102 -12" fill="none" strokeWidth={10} /> : null}<Tx x={42} y={17} s={48} cor={INK}>{x}</Tx></g>; })}</g></g>;
/** O que ganha e o que prova (`n` 0–2). */
export const Prv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-190 0)" opacity={n > 1 ? 0.45 : 1}>{[2, 1, 0].map((i) => <rect key={i} x={-145 + i * 10} y={-90 + i * 40} width={280} height={130} rx={18} fill="#C9CDD4" />)}<Tx x={-4} y={-6} s={62} cor={INK}>ganha</Tx></g><g transform="translate(170 0)" opacity={n > 1 ? 1 : 0.4}><path d="M-170 -130 V-166 Q-170 -190 -146 -190 H-50 L-20 -148 H146 Q170 -148 170 -124 V180 H-170 Z" fill={n > 1 ? A.hex : "#59606E"} /><rect x={-136} y={-104} width={272} height={170} rx={12} fill="#F4F4F2" strokeWidth={9} /><path d="M-60 -20 L-14 24 L70 -62" fill="none" strokeWidth={22} /><Tx y={142} s={62} cor={n > 1 ? INK : "#C9CDD4"}>prova</Tx></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_dinheiro - 2.6;
  const t3 = c.p_holerite - 1.8;
  const t4 = c.v_rastro - 2.1;
  const t5 = c.v_rastro + 0.7;
  const t6 = c.v_rastro + 2.3;
  const t7 = c.a_hoje - 0.9;
  const t8 = c.a_conta - 1.7;
  const t9 = c.a_declaracao - 0.55;
  const t10 = c.a_emprestimo - 0.95;
  const t11 = c.a_lista - 2.5;
  const t12 = c.d_ganha - 1.8;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 oito mil e zero", a: 0, b: t2, clima: "tensao", vin: 0.74, push: 0.015, hits: [c.h_oito, c.h_zero], punch: [{ at: c.h_oito, s: 1.0 }, { at: c.h_zero, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Zer n={(t > c.h_oito - 0.3 ? 1 : 0) + (t > c.h_zero - 0.25 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="PARA O BANCO, ZERO" cor="red" size={60} />,
      flash: c.h_zero - 0.05,
    },
    {
      id: "2 espalhado", a: t2, b: t3, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_dinheiro, c.t_esposa, c.t_dele], punch: [{ at: c.t_dinheiro, s: 1.0 }, { at: c.t_esposa, s: 1.0 }, { at: c.t_dele, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Esp n={(t > c.t_dinheiro - 0.4 ? 1 : 0) + (t > c.t_esposa - 0.4 ? 1 : 0) + (t > c.t_dele - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="RECEBE ESPALHADO" size={64} />,
    },
    {
      id: "3 holerite e extrato", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_holerite, c.p_extrato], punch: [{ at: c.p_holerite, s: 1.0 }, { at: c.p_extrato, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Hol n={(t > c.p_holerite + 0.3 ? 1 : 0) + (t > c.p_extrato - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O BANCO PEDIU" size={76} />,
    },
    {
      id: "4 faltava rastro", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_rastro], punch: [{ at: c.v_rastro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rst p={prog(t, c.v_rastro - 0.6, 0.4, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="A RENDA EXISTIA" size={70} />,
    },
    {
      id: "5 leva tempo", a: t5, b: t6, clima: "dados", vin: 0.8, push: 0.015, hits: [t5 + 0.1], punch: [{ at: t5 + 0.1, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={640}><g transform="scale(0.98)"><Cartao k="LEVA TEMPO" on={true} s={98} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="FAZER RASTRO" size={78} />,
    },
    {
      id: "6 ano que vem", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [t6 + 0.1], punch: [{ at: t6 + 0.1, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>quero comprar</Tx><Tx y={80} s={92}>ano que vem</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={gesto(t, t6, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="O AUTÔNOMO DIZ" size={70} />,
    },
    {
      id: "7 comece hoje", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_hoje], punch: [{ at: c.a_hoje, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Hje p={prog(t, c.a_hoje - 0.3, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="COMECE AGORA" cor="green" size={74} />,
    },
    {
      id: "8 uma conta so", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_conta, c.a_seis], punch: [{ at: c.a_conta, s: 1.0 }, { at: c.a_seis, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Uma p={prog(t, c.a_conta - 0.7, 0.6, ease.inOut)} m={Math.floor(6 * prog(t, c.a_seis - 0.8, 0.9, ease.linear) + 0.01)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="UMA CONTA SÓ" cor="green" size={80} />,
    },
    {
      id: "9 os papeis", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_declaracao, c.a_contador], punch: [{ at: c.a_declaracao, s: 1.0 }, { at: c.a_contador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dcl n={(t > c.a_declaracao - 0.4 ? 1 : 0) + (t > c.a_contador - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="TUDO EM DIA" size={80} />,
    },
    {
      id: "10 sem emprestimo", a: t10, b: t11, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_emprestimo], punch: [{ at: c.a_emprestimo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 660)"><Epr p={prog(t, c.a_emprestimo - 0.15, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NESSE TEMPO, NÃO" cor="red" size={62} />,
    },
    {
      id: "11 a lista do banco", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_lista], punch: [{ at: c.a_lista, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lst n={Math.floor(4 * prog(t, c.a_lista - 0.5, 1.6, ease.linear) + 0.01)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="PEÇA A LISTA" cor="green" size={76} />,
    },
    {
      id: "12 o que prova", a: t12, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_ganha, c.d_provar], punch: [{ at: c.d_ganha, s: 1.0 }, { at: c.d_provar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prv n={(t > c.d_ganha - 0.3 ? 1 : 0) + (t > c.d_provar - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="O QUE O BANCO OLHA" size={60} />,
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
