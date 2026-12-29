import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { ease, prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0307-10 — "O nome sujo não era o dele" (grade 07/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Pedido negado → conta de celular esquecida → o banco analisa os dois → casal na sua frente → pergunta cedo → cada um consulta → paga e guarda → cinco dias úteis → pedido ao banco → discrição → casa e lupa dos dois.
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
/** Pedido do casal: `p` 0–1 carimbo de não; `q` 0–1 acende o outro nome. */
export const Pdc: React.FC<{ p: number; q: number }> = ({ p, q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-300 -205 H240 L300 -145 V205 H-300 Z" fill="#F4F4F2" /><Tx x={-60} y={-116} s={58} cor={INK}>financiamento</Tx>{["ele", "ela"].map((x, i) => { const r = i === 1 && q > 0.5; return <g key={x} transform={`translate(${-150 + i * 300} 50)`}><rect x={-130} y={-104} width={260} height={222} rx={26} fill={r ? DS.cor.alerta.hex : "#C9CDD4"} /><circle cy={-38} r={34} fill={r ? INK : "#59606E"} strokeWidth={0} /><path d="M-60 60 Q-56 6 0 6 Q56 6 60 60 Z" fill={r ? INK : "#59606E"} strokeWidth={0} /><Tx y={104} s={46} cor={INK}>{x}</Tx></g>; })}{p > 0.03 ? <g transform={`translate(-20 -14) rotate(-12) scale(${1.6 - 0.6 * p})`} opacity={p * (1 - 0.86 * q)}><rect x={-190} y={-84} width={380} height={168} rx={24} fill="#F4F4F2" stroke={DS.cor.alerta.hex} strokeWidth={20} /><Tx y={46} s={128} cor={DS.cor.alerta.hex}>NÃO</Tx></g> : null}</g>;
/** Conta de celular esquecida na caixa da mudança: `p` 0–1 a caixa chega. */
export const Cdc: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="rotate(-5) translate(-120 0)"><path d="M-170 -200 H170 V200 L128 172 L85 200 L42 172 L0 200 L-42 172 L-85 200 L-128 172 L-170 200 Z" fill="#F4F4F2" /><rect x={-34} y={-164} width={68} height={112} rx={14} fill="#59606E" strokeWidth={9} /><Tx y={12} s={56} cor={INK}>celular</Tx><rect x={-128} y={44} width={256} height={84} rx={18} fill={DS.cor.alerta.hex} strokeWidth={9} /><Tx y={104} s={48} cor={INK}>em aberto</Tx></g><g transform={`translate(${200 + 160 * (1 - p)} 70)`} opacity={p}><rect x={-140} y={-110} width={280} height={240} rx={14} fill="#C9CDD4" /><path d="M-140 -110 L-172 -170 H-20 L0 -110 L20 -170 H172 L140 -110" fill="#8E9096" /><path d="M-26 -110 V130 M26 -110 V130" strokeWidth={9} stroke="#8E9096" /><Tx y={60} s={48} cor={INK}>mudança</Tx></g></g>;
/** As duas rendas e o cadeado (`n` 0–3). */
export const Drd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["renda dele", "renda dela"].map((x, i) => <g key={x} transform={`translate(${-184 + i * 368} -90)`} opacity={n > i ? 1 : 0.4}><rect x={-160} y={-82} width={320} height={164} rx={28} fill={i === 1 && n > 2 ? DS.cor.alerta.hex : "#F4F4F2"} /><Tx y={18} s={52} cor={INK}>{x}</Tx></g>)}<path d="M-28 -90 H28 M0 -118 V-62" stroke="#F4F4F2" strokeWidth={18} opacity={n > 1 ? 1 : 0} /><path d="M-184 14 V60 H184 V14 M0 60 V92" fill="none" stroke="#F4F4F2" strokeWidth={14} opacity={n > 1 ? 1 : 0.3} /><g transform="translate(0 150)"><rect x={-250} y={-58} width={500} height={116} rx={28} fill={n > 2 ? DS.cor.alerta.hex : "#59606E"} /><Tx x={n > 2 ? 34 : 0} y={20} s={58} cor={n > 2 ? INK : "#C9CDD4"}>{n > 2 ? "travado" : "o pedido"}</Tx>{n > 2 ? <g transform="translate(-160 6)"><path d="M-24 -6 V-24 Q-24 -44 0 -44 Q24 -44 24 -24 V-6" fill="none" strokeWidth={12} /><rect x={-36} y={-8} width={72} height={48} rx={9} fill={INK} strokeWidth={0} /></g> : null}</g></g>;
/** Dois celulares, cada um com a sua consulta (`n` 0–2). */
export const Csp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["ele", "ela"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-165 + i * 330} 0)`}><rect x={-120} y={-205} width={240} height={410} rx={38} fill="#262C38" /><rect x={-96} y={-172} width={192} height={332} rx={14} fill={on ? "#F4F4F2" : "#59606E"} strokeWidth={8} /><Tx y={-104} s={60} cor={on ? INK : "#C9CDD4"}>CPF</Tx><circle cy={0} r={48} fill="none" stroke={on ? A.hex : "#8E9096"} strokeWidth={20} /><path d="M34 34 L70 70" stroke={on ? A.hex : "#8E9096"} strokeWidth={22} /><Tx y={138} s={48} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Conta paga e comprovante guardado: `n` 0–2. */
export const Pgc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-165 0)"><path d="M-145 -190 H145 V190 L109 164 L73 190 L36 164 L0 190 L-36 164 L-73 190 L-109 164 L-145 190 Z" fill="#F4F4F2" /><Tx y={-108} s={56} cor={INK}>conta</Tx><path d="M-94 -56 H94 M-94 -14 H40" strokeWidth={12} stroke="#C9CDD4" />{n > 0 ? <g transform="translate(0 70) rotate(-8)"><rect x={-114} y={-50} width={228} height={100} rx={18} fill={A.hex} /><Tx y={22} s={62} cor={INK}>PAGA</Tx></g> : null}</g><g transform="translate(175 0)" opacity={n > 1 ? 1 : 0.3}><path d="M-150 -110 V-150 Q-150 -170 -130 -170 H-40 L-10 -130 H130 Q150 -130 150 -110 V170 H-150 Z" fill={n > 1 ? A.hex : "#59606E"} /><rect x={-120} y={-96} width={240} height={190} rx={10} fill="#F4F4F2" strokeWidth={9} /><path d="M-84 -56 H84 M-84 -18 H30" strokeWidth={11} stroke="#C9CDD4" /><path d="M-40 44 L-10 72 L48 14" fill="none" strokeWidth={18} /><Tx y={146} s={44} cor={n > 1 ? INK : "#C9CDD4"}>guarde</Tx></g></g>;
/** Cinco dias úteis (`n` 0–5) e a baixa (`f` 0–1). */
export const Cdu: React.FC<{ n: number; f: number }> = ({ n, f }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["seg", "ter", "qua", "qui", "sex"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-276 + i * 138} -92)`}><rect x={-60} y={-96} width={120} height={192} rx={20} fill={on ? "#F4F4F2" : "#59606E"} /><path d="M-60 -36 V-76 Q-60 -96 -40 -96 H40 Q60 -96 60 -76 V-36 Z" fill={on ? A.hex : "#8E9096"} /><Tx y={-52} s={42} cor={INK}>{x}</Tx><Tx y={62} s={84} cor={on ? INK : "#C9CDD4"}>{i + 1}</Tx></g>; })}<g transform="translate(0 118)" opacity={0.35 + 0.65 * f}><rect x={-336} y={-62} width={672} height={124} rx={28} fill={f > 0.5 ? A.hex : "#59606E"} /><Tx y={20} s={56} cor={f > 0.5 ? INK : "#C9CDD4"}>nome fora da lista</Tx></g></g>;
/** Pasta indo para o banco: `p` 0–1. */
export const Pbn: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(180 0)"><path d="M-170 -76 L0 -186 L170 -76 Z" fill="#F4F4F2" /><rect x={-170} y={-76} width={340} height={40} fill="#C9CDD4" />{[-116, -39, 39, 116].map((x) => <rect key={x} x={x - 24} y={-36} width={48} height={160} fill="#F4F4F2" />)}<rect x={-186} y={124} width={372} height={56} rx={10} fill={p > 0.9 ? A.hex : "#C9CDD4"} /></g><g transform={`translate(${-330 + 130 * p} 20)`}><path d="M-120 -70 V-100 Q-120 -120 -100 -120 H-30 L-6 -86 H100 Q120 -86 120 -66 V110 H-120 Z" fill={A.hex} /><path d="M-44 14 L-10 48 L54 -22" fill="none" strokeWidth={20} /></g></g>;
/** Casa com lupa e as duas pessoas (`n` 0–2). */
export const Cld: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-250 -20 V200 H90 V-20" fill="#F4F4F2" /><path d="M-300 -8 L-80 -196 L140 -8 Z" fill={A.hex} />{[-150, -10].map((x, i) => <g key={x} transform={`translate(${x} 92)`}><circle cy={-44} r={30} fill={i ? "#59606E" : INK} strokeWidth={0} /><path d="M-52 60 Q-48 0 0 0 Q48 0 52 60 Z" fill={i ? "#59606E" : INK} strokeWidth={0} /></g>)}{n > 1 ? <g><circle cx={226} cy={34} r={104} fill="#F4F4F2" stroke={INK} strokeWidth={46} /><circle cx={226} cy={34} r={104} fill="#F4F4F2" stroke={A.hex} strokeWidth={24} /><path d="M298 110 L344 160" stroke={INK} strokeWidth={48} /><path d="M298 110 L344 160" stroke={A.hex} strokeWidth={26} /><Tx x={226} y={34} s={56} cor={INK}>CPF</Tx><Tx x={226} y={82} s={42} cor={INK}>dos dois</Tx></g> : null}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_esposa - 0.5;
  const t3 = c.p_renda - 1.2;
  const t4 = c.v_frente - 1.9;
  const t5 = c.a_visita - 1.7;
  const t6 = c.a_cpf - 1.9;
  const t7 = c.a_conta - 0.6;
  const t8 = c.a_cinco - 0.75;
  const t9 = c.a_banco - 1.2;
  const t10 = c.a_espalhe - 2.3;
  const t11 = c.d_imovel - 0.25;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 pedido negado", a: 0, b: t2, clima: "tensao", vin: 0.74, push: 0.015, hits: [c.h_nao, c.h_sujo], punch: [{ at: c.h_nao, s: 1.0 }, { at: c.h_sujo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pdc p={prog(t, c.h_nao - 0.3, 0.2, ease.in)} q={prog(t, c.h_sujo - 0.1, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O BANCO DISSE NÃO" cor="red" size={62} />,
      flash: c.h_nao - 0.05,
    },
    {
      id: "2 conta esquecida", a: t2, b: t3, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_esposa, c.t_celular, c.t_mudanca], punch: [{ at: c.t_esposa, s: 1.0 }, { at: c.t_celular, s: 1.0 }, { at: c.t_mudanca, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cdc p={prog(t, c.t_mudanca - 0.6, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="UMA CONTA ESQUECIDA" size={54} />,
    },
    {
      id: "3 o banco olha os dois", a: t3, b: t4, clima: "dados", vin: 0.8, push: 0.015, hits: [c.p_renda, c.p_travar], punch: [{ at: c.p_renda, s: 1.0 }, { at: c.p_travar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 660)"><Drd n={(t > c.p_renda - 0.7 ? 1 : 0) + (t > c.p_renda - 0.2 ? 1 : 0) + (t > c.p_travar - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="OLHAM OS DOIS" size={76} />,
    },
    {
      id: "4 na sua frente", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_frente], punch: [{ at: c.v_frente, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.v_frente - 1.2} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>você não</Tx><Tx y={80} s={98}>me contou?</Tx></Balao></Pop><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0.5} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="espanto" olhar={-0.5} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NA SUA FRENTE" cor="red" size={76} />,
    },
    {
      id: "5 pergunta cedo", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_visita, c.a_financiament], punch: [{ at: c.a_visita, s: 1.0 }, { at: c.a_financiament, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.a_visita - 0.2} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>quem mais</Tx><Tx y={80} s={92}>vai financiar?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ANTES DA VISITA" cor="green" size={70} />,
    },
    {
      id: "6 cada um consulta", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_cpf], punch: [{ at: c.a_cpf, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Csp n={(t > c.a_cpf - 0.5 ? 1 : 0) + (t > c.a_cpf ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="CADA UM O SEU" size={76} />,
    },
    {
      id: "7 pague e guarde", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_conta, c.a_comprovante], punch: [{ at: c.a_conta, s: 1.0 }, { at: c.a_comprovante, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pgc n={(t > c.a_conta + 0.35 ? 1 : 0) + (t > c.a_comprovante - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="PAGUE E GUARDE" cor="green" size={70} />,
    },
    {
      id: "8 cinco dias uteis", a: t8, b: t9, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_cinco, c.a_saiu], punch: [{ at: c.a_cinco, s: 1.0 }, { at: c.a_saiu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cdu n={Math.floor(1 + 5 * prog(t, c.a_cinco - 0.35, 1.3, ease.linear))} f={prog(t, c.a_saiu - 0.4, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="CINCO DIAS ÚTEIS" size={66} />,
    },
    {
      id: "9 agora o banco", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_banco], punch: [{ at: c.a_banco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pbn p={prog(t, c.a_banco - 0.7, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="AÍ SIM, O PEDIDO" cor="green" size={64} />,
    },
    {
      id: "10 nao espalhe", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_espalhe], punch: [{ at: c.a_espalhe, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={560}><g transform="scale(0.98)"><Cartao k="SÓ ENTRE NÓS" on={false} s={76} /></g></Pop><Pop t={t} at={c.a_espalhe - 0.45} x={540} y={785}><g transform="scale(0.94)"><Cartao k="NÃO ESPALHE" on={true} s={84} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, 10, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="UM CONTOU PARA VOCÊ" size={54} />,
    },
    {
      id: "11 dos dois", a: t11, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_imovel, c.d_consulta], punch: [{ at: c.d_imovel, s: 1.0 }, { at: c.d_consulta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Cld n={(t > c.d_imovel - 0.2 ? 1 : 0) + (t > c.d_consulta - 0.35 ? 1 : 0)} /></g><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.5} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={-0.5} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="É DOS DOIS" cor="green" size={84} />,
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
