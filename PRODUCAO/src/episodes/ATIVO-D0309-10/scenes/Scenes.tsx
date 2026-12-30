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
 * ATIVO-D0309-10 — "Os trinta mil do contrato" (grade 09/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Linha de trinta mil no contrato → seis por cento de quinhentos mil → um aponta o outro → caneta na mesa → o dia em que apareceu → quem contrata paga → quanto, quem e quando → lançamento → preço e comissão separados → mensagem antes da visita → segunda-feira, não no cartório → escondida ou explicada.
 * Exemplo: imóvel de 500 mil, 6% = 30 mil. Fontes na Parte A do roteiro.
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
/** Contrato aberto com a linha surpresa (`n` 0–2). */
export const Ctt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-240 -205 H170 L230 -145 V205 H-240 Z" fill="#F4F4F2" /><Tx x={-20} y={-120} s={62} cor={INK}>contrato</Tx><path d="M-190 -78 H170 M-190 -42 H120" strokeWidth={12} stroke="#C9CDD4" /><g opacity={n > 0 ? 1 : 0.3}><rect x={-330} y={-8} width={660} height={116} rx={24} fill={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx y={78} s={88} cor={INK}>{n > 1 ? "R$ 30.000" : "?"}</Tx></g><path d="M-190 160 H40" strokeWidth={12} stroke="#C9CDD4" /></g>;
/** Seis por cento do preço (`n` 0–2). */
export const Fat: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-340} y={-170} width={680} height={150} rx={28} fill="#F4F4F2" /><Tx x={-40} y={-70} s={78} cor={INK}>500 mil</Tx><path d="M262 -170 H312 Q340 -170 340 -142 V-48 Q340 -20 312 -20 H262 Z" fill={DS.cor.alerta.hex} /><path d="M300 0 V44" stroke={DS.cor.alerta.hex} strokeWidth={16} /><g transform="translate(40 118)" opacity={n > 1 ? 1 : 0.35}><rect x={-300} y={-72} width={600} height={144} rx={30} fill={n > 1 ? DS.cor.alerta.hex : "#59606E"} /><Tx x={-160} y={30} s={86} cor={n > 1 ? INK : "#C9CDD4"}>6%</Tx><Tx x={-36} y={28} s={78} cor={n > 1 ? INK : "#C9CDD4"}>=</Tx><Tx x={136} y={28} s={78} cor={n > 1 ? INK : "#C9CDD4"}>30 mil</Tx></g></g>;
/** Um aponta para o outro (`n` 0–2). */
export const Jga: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["comprador", "é do dono"], ["dono", "nem falou"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(${-180 + i * 360} 0)`} opacity={on ? 1 : 0.35}><rect x={-165} y={-165} width={330} height={250} rx={34} fill="#F4F4F2" /><Tx y={-84} s={54} cor={INK}>{a}</Tx><rect x={-145} y={-44} width={290} height={98} rx={24} fill={on ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={24} s={50} cor={INK}>{b}</Tx></g>; })}<path d="M-190 140 H-60 M-98 106 L-60 140 L-98 174" fill="none" stroke="#F4F4F2" strokeWidth={20} opacity={n > 0 ? 1 : 0} /><path d="M190 140 H60 M98 106 L60 140 L98 174" fill="none" stroke="#F4F4F2" strokeWidth={20} opacity={n > 1 ? 1 : 0} /></g>;
/** Caneta largada em cima do contrato: `p` 0–1 cai. */
export const Cnt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-190} width={600} height={380} rx={26} fill="#F4F4F2" /><path d="M-240 -130 H240 M-240 -84 H240 M-240 -38 H120" strokeWidth={13} stroke="#C9CDD4" /><path d="M-240 120 H60" strokeWidth={13} /><Tx x={-90} y={172} s={42} cor={INK}>assinatura</Tx><g transform={`translate(${120} ${30 - 150 * (1 - p)}) rotate(${-34 + 44 * p})`}><rect x={-170} y={-24} width={280} height={48} rx={20} fill="#59606E" /><path d="M110 -24 L180 0 L110 24 Z" fill="#C9CDD4" /><rect x={-170} y={-24} width={70} height={48} rx={20} fill={DS.cor.alerta.hex} /></g></g>;
/** Primeiro dia e último dia: `p` 0–1 mostra onde o valor apareceu. */
export const Dds: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["primeiro dia", "nada"], ["último dia", "30 mil"]] as [string, string][]).map(([a, b], i) => <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={i === 0 || p > 0.05 ? 1 : 0.35}><rect x={-160} y={-185} width={320} height={370} rx={32} fill="#F4F4F2" /><path d="M-160 -86 V-153 Q-160 -185 -128 -185 H128 Q160 -185 160 -153 V-86 Z" fill={i ? DS.cor.alerta.hex : "#59606E"} /><Tx y={-116} s={46} cor={i ? INK : "#F4F4F2"}>{a}</Tx>{i ? <g transform={`translate(0 50) scale(${0.6 + 0.4 * p})`} opacity={p}><Tx y={30} s={86} cor={INK}>{b}</Tx></g> : <Tx y={74} s={74} cor="#8E9096">{b}</Tx>}</g>)}</g>;
/** Quem contrata paga (`n` 0–2). */
export const Qpg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-200 0)"><path d="M-140 -10 L0 -130 L140 -10 V150 H-140 Z" fill="#F4F4F2" /><path d="M-172 4 L0 -146 L172 4" fill="none" strokeWidth={20} /><Tx y={76} s={66} cor={INK}>dono</Tx></g><path d="M-10 30 H70 M34 -8 L74 30 L34 68" fill="none" stroke="#F4F4F2" strokeWidth={20} opacity={n > 0 ? 1 : 0.3} /><g transform="translate(225 20)" opacity={n > 1 ? 1 : 0.35}><rect x={-125} y={-120} width={250} height={240} rx={34} fill={n > 1 ? A.hex : "#59606E"} /><Tx y={-26} s={50} cor={n > 1 ? INK : "#C9CDD4"}>chamou,</Tx><Tx y={56} s={76} cor={n > 1 ? INK : "#C9CDD4"}>paga</Tx></g></g>;
/** Três linhas da ficha e a assinatura (`n` 0–4). */
export const Tln: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-340} y={-205} width={680} height={410} rx={30} fill="#F4F4F2" />{([["quanto", "6%"], ["quem paga", "o dono"], ["em que dia", "na escritura"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-145 + i * 96})`} opacity={on ? 1 : 0.3}><rect x={-316} y={-40} width={270} height={80} rx={20} fill={on ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx x={-181} y={17} s={46} cor={INK}>{a}</Tx><Tx x={140} y={18} s={50} cor={INK}>{b}</Tx></g>; })}<path d="M-300 162 H60" strokeWidth={11} />{n > 3 ? <path d="M-270 146 q34 -64 58 -10 t58 -6 t60 -4 t64 0" fill="none" stroke={A.hex} strokeWidth={15} /> : null}<Tx x={200} y={174} s={46} cor={INK}>assinou</Tx></g>;
/** Lançamento: a conta vai para o comprador, avisado (`n` 0–2). */
export const Lnc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-215 10)"><rect x={-110} y={-190} width={220} height={370} rx={16} fill="#C9CDD4" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-84 + (i % 3) * 62} y={-162 + Math.floor(i / 3) * 66} width={44} height={44} rx={8} fill="#F4F4F2" strokeWidth={8} />)}<rect x={-26} y={110} width={52} height={70} fill="#59606E" strokeWidth={9} /></g><g transform="translate(150 -78)" opacity={n > 0 ? 1 : 0.35}><rect x={-200} y={-86} width={400} height={150} rx={30} fill="#F4F4F2" /><Tx y={-24} s={48} cor={INK}>pode pagar</Tx><Tx y={36} s={56} cor={INK}>o comprador</Tx></g><g transform="translate(150 118)" opacity={n > 1 ? 1 : 0.35}><rect x={-200} y={-62} width={400} height={124} rx={28} fill={n > 1 ? A.hex : "#59606E"} /><Tx y={20} s={56} cor={n > 1 ? INK : "#C9CDD4"}>se já souber</Tx></g></g>;
/** Preço de um lado, comissão do outro (`n` 0–2). */
export const Dsp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["preço", "470 mil"], ["comissão", "30 mil"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}><path d="M-160 -90 L0 -190 L160 -90 V170 Q160 190 140 190 H-140 Q-160 190 -160 170 Z" fill={on && i ? A.hex : "#F4F4F2"} /><circle cy={-118} r={20} fill="#59606E" strokeWidth={9} /><Tx y={-10} s={54} cor={INK}>{a}</Tx><Tx y={94} s={72} cor={INK}>{b}</Tx></g>; })}</g>;
/** Mensagem que sai antes da visita: `p` 0–1. */
export const Msg: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-190 0)"><rect x={-140} y={-205} width={280} height={410} rx={38} fill="#262C38" /><rect x={-114} y={-172} width={228} height={332} rx={14} fill="#F4F4F2" strokeWidth={8} /><g transform={`translate(0 ${40 * (1 - p)})`} opacity={p}><rect x={-98} y={-130} width={196} height={210} rx={22} fill={A.hex} strokeWidth={9} /><Tx y={-66} s={38} cor={INK}>comissão</Tx><Tx y={-2} s={52} cor={INK}>30 mil</Tx><Tx y={54} s={40} cor={INK}>à parte</Tx></g></g><g transform="translate(180 0)"><rect x={-165} y={-160} width={330} height={320} rx={32} fill="#F4F4F2" /><path d="M-165 -70 V-128 Q-165 -160 -133 -160 H133 Q165 -160 165 -128 V-70 Z" fill="#59606E" /><Tx y={-94} s={52} cor="#F4F4F2">visita</Tx><Tx y={30} s={72} cor={INK}>sábado</Tx><Tx y={104} s={46} cor={INK}>às 10h</Tx></g></g>;
/** Reclamar na segunda, e não no cartório (`n` 0–2). */
export const Sgd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-178 0)"><rect x={-160} y={-185} width={320} height={370} rx={32} fill={n > 0 ? A.hex : "#F4F4F2"} /><Tx y={-92} s={50} cor={INK}>reclamou</Tx><Tx y={6} s={64} cor={INK}>segunda</Tx><Tx y={104} s={50} cor={INK}>dá tempo</Tx></g><g transform="translate(178 0)" opacity={n > 1 ? 1 : 0.35}><rect x={-160} y={-185} width={320} height={370} rx={32} fill="#F4F4F2" /><Tx y={-92} s={50} cor={INK}>reclamou</Tx><Tx y={2} s={60} cor={INK}>cartório</Tx>{n > 1 ? <path d="M-60 60 L60 150 M60 60 L-60 150" stroke={DS.cor.alerta.hex} strokeWidth={30} /> : null}</g></g>;
/** Escondida ou explicada (`n` 0–2). */
export const Ecd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["escondida", "parece golpe", DS.cor.alerta.hex], ["explicada", "é trabalho", A.hex]] as [string, string, string][]).map(([a, b, k], i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-105 + i * 210})`} opacity={on ? 1 : 0.35}><rect x={-345} y={-90} width={690} height={180} rx={34} fill={on ? k : "#59606E"} /><Tx y={-14} s={56} cor={on ? INK : "#C9CDD4"}>{a}</Tx><Tx y={62} s={80} cor={on ? INK : "#C9CDD4"}>{b}</Tx></g>; })}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_comissao - 0.95;
  const t3 = c.p_dono - 1.9;
  const t4 = c.p_caneta - 0.35;
  const t5 = c.v_dia - 2.4;
  const t6 = c.a_contrata - 0.95;
  const t7 = c.a_captacao - 0.35;
  const t8 = c.a_lancamento - 0.2;
  const t9 = c.a_preco - 0.95;
  const t10 = c.a_mensagem - 1.0;
  const t11 = c.a_mensagem + 1.9;
  const t12 = c.d_escondida - 0.7;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a linha surpresa", a: 0, b: t2, clima: "tensao", vin: 0.74, push: 0.015, hits: [c.h_comprador, c.h_trinta], punch: [{ at: c.h_comprador, s: 1.0 }, { at: c.h_trinta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ctt n={(t > c.h_comprador - 0.3 ? 1 : 0) + (t > c.h_trinta - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={gesto(t, 8, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="QUE VALOR É ESSE?" cor="red" size={62} />,
      flash: c.h_trinta - 0.05,
    },
    {
      id: "2 seis por cento", a: t2, b: t3, clima: "dados", vin: 0.8, push: 0.015, hits: [c.t_comissao, c.t_quinhentos], punch: [{ at: c.t_comissao, s: 1.0 }, { at: c.t_quinhentos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fat n={(t > c.t_comissao - 0.3 ? 1 : 0) + (t > c.t_comissao + 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="A SUA COMISSÃO" size={72} />,
    },
    {
      id: "3 um aponta o outro", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_dono, c.p_falou], punch: [{ at: c.p_dono, s: 1.0 }, { at: c.p_falou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Jga n={(t > c.p_dono - 0.9 ? 1 : 0) + (t > c.p_falou - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="QUEM PAGA?" cor="red" size={88} />,
    },
    {
      id: "4 a caneta voltou", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_caneta], punch: [{ at: c.p_caneta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cnt p={prog(t, c.p_caneta - 0.2, 0.45, ease.in)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NINGUÉM ASSINOU" cor="red" size={68} />,
    },
    {
      id: "5 o dia errado", a: t5, b: t6, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_dia], punch: [{ at: c.v_dia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dds p={prog(t, c.v_dia - 0.3, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NÃO ERA O VALOR" size={68} />,
    },
    {
      id: "6 quem contrata", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_contrata, c.a_paga], punch: [{ at: c.a_contrata, s: 1.0 }, { at: c.a_paga, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qpg n={(t > c.a_contrata - 0.3 ? 1 : 0) + (t > c.a_paga - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="EM GERAL" size={92} />,
    },
    {
      id: "7 tres linhas", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_captacao, c.a_quanto, c.a_assina], punch: [{ at: c.a_captacao, s: 1.0 }, { at: c.a_quanto, s: 1.0 }, { at: c.a_assina, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tln n={(t > c.a_quanto - 0.3 ? 1 : 0) + (t > c.a_quanto + 0.4 ? 1 : 0) + (t > c.a_quanto + 1.2 ? 1 : 0) + (t > c.a_assina - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="NA CAPTAÇÃO" cor="green" size={80} />,
    },
    {
      id: "8 no lancamento", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_lancamento], punch: [{ at: c.a_lancamento, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lnc n={(t > c.a_lancamento + 0.9 ? 1 : 0) + (t > c.a_preco - 1.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="NO LANÇAMENTO" size={72} />,
    },
    {
      id: "9 separados", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_preco, c.a_comissao], punch: [{ at: c.a_preco, s: 1.0 }, { at: c.a_comissao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dsp n={(t > c.a_preco - 0.3 ? 1 : 0) + (t > c.a_comissao - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="SEPARADOS" cor="green" size={92} />,
    },
    {
      id: "10 antes da visita", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_mensagem], punch: [{ at: c.a_mensagem, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Msg p={prog(t, c.a_mensagem - 0.4, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ANTES DA VISITA" cor="green" size={70} />,
    },
    {
      id: "11 segunda feira", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_cartorio], punch: [{ at: c.a_cartorio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sgd n={(t > c.a_cartorio - 2.2 ? 1 : 0) + (t > c.a_cartorio - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="MELHOR ANTES" size={82} />,
    },
    {
      id: "12 explicada", a: t12, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_escondida, c.d_explicada], punch: [{ at: c.d_escondida, s: 1.0 }, { at: c.d_explicada, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={664}><Ecd n={(t > c.d_escondida - 0.3 ? 1 : 0) + (t > c.d_explicada - 0.3 ? 1 : 0)} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="A COMISSÃO" size={84} />,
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
