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
 * ATIVO-D0217-10 — "O dono viajou, e a proposta chegou" (grade 17/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Dono de mala → proposta → risquinho e barco → comprador esfria → faltou combinar → três perguntas → a resposta não viaja.
 * Mensagens, prazos e pessoas ilustrativos; procuração conforme Código Civil, arts. 108 e 657.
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
/** Mala de viagem com etiqueta. */
export const Mal: React.FC = () => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-80 -130 V-196 Q-80 -214 -62 -214 H62 Q80 -214 80 -196 V-130" fill="none" strokeWidth={24} /><path d="M-80 -130 V-196 Q-80 -214 -62 -214 H62 Q80 -214 80 -196 V-130" fill="none" stroke="#C9CDD4" strokeWidth={8} /><rect x={-230} y={-134} width={460} height={310} rx={40} fill="#59606E" /><path d="M-130 -134 V176 M130 -134 V176" stroke="#3A4A60" strokeWidth={26} /><rect x={-60} y={-30} width={120} height={90} rx={14} fill={A.hex} strokeWidth={10} /><path d="M-30 6 H30 M-30 32 H10" stroke={DS.cor.acento.ink} strokeWidth={10} /><circle cx={-150} cy={196} r={24} fill="#1B2433" strokeWidth={9} /><circle cx={150} cy={196} r={24} fill="#1B2433" strokeWidth={9} /></g>;
/** Papel da proposta: `s` 0–1 carimbo verde. */
export const Prop: React.FC<{ s: number }> = ({ s }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={-215} width={500} height={430} rx={20} fill="#F4F4F2" /><rect x={-250} y={-215} width={500} height={104} rx={20} fill="#3A4A60" /><Tx y={-144} s={66} cor="#F4F4F2">proposta</Tx><path d="M-200 -60 H200 M-200 -10 H130 M-200 40 H200" stroke="#C9CDD4" strokeWidth={18} /><path d="M-200 150 H20" strokeWidth={9} />{s > 0.02 ? <g transform={`translate(136 126) scale(${1.5 - 0.5 * s}) rotate(-10)`} opacity={s}><circle r={66} fill={A.hex} /><path d="M-30 0 L-8 24 L32 -24" fill="none" stroke={DS.cor.acento.ink} strokeWidth={18} /></g> : null}</g>;
/** Conversa no celular: `txt` na bolha, `k` 1 um risquinho cinza, 2 dois verdes. */
export const Bol: React.FC<{ a: string; b: string; k: number; p?: number }> = ({ a, b, k, p = 1 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={26} fill="#3A4A60" /><path d="M-300 -170 H300 Q318 -170 318 -152 V150 L260 110 H-300 Q-318 110 -318 92 V-152 Q-318 -170 -300 -170 Z" fill="#F4F4F2" /><Tx x={-10} y={-76} s={64} cor={INK}>{a}</Tx><Tx x={-10} y={14} s={64} cor={INK}>{b}</Tx><g opacity={p} transform={`translate(230 74) scale(${1.6 - 0.6 * p})`}><path d="M-26 0 L-8 18 L28 -18" fill="none" stroke={k > 1 ? DS.cor.acento.deep : "#8E9096"} strokeWidth={13} />{k > 1 ? <path d="M4 14 L10 18 L50 -18" fill="none" stroke={DS.cor.acento.deep} strokeWidth={13} /> : null}</g></g>;
/** Dono no barco, no meio do mar, com o sinal cortado. */
export const Barco: React.FC<{ t: number }> = ({ t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={26} fill="#3A4A60" /><circle cx={-230} cy={-120} r={46} fill="#F4F4F2" strokeWidth={10} /><g transform={`translate(0 ${8 * Math.sin(t * 2.4)}) rotate(${3 * Math.sin(t * 2)})`}><path d="M0 60 V-160" strokeWidth={16} /><path d="M14 -150 L150 20 H14 Z" fill="#F4F4F2" /><circle cx={-66} cy={-22} r={34} fill={DS.apoio.pele[0]} strokeWidth={10} /><path d="M-108 66 V44 Q-66 8 -24 44 V66 Z" fill="#8E9096" strokeWidth={10} /><path d="M-180 62 H180 L128 142 H-128 Z" fill="#C9CDD4" /></g><path d={`M-335 ${136} q42 -30 84 0 t84 0 t84 0 t84 0 t84 0 t84 0 t84 0 t84 0 V200 H-335 Z`} fill="#59606E" strokeWidth={10} /><g transform="translate(250 -130)">{[0, 1, 2].map((i) => <rect key={i} x={-52 + i * 36} y={20 - 26 * i} width={24} height={26 + 26 * i} rx={5} fill="#8E9096" strokeWidth={8} />)}<path d="M-66 -44 L66 58" stroke={DS.cor.alerta.hex} strokeWidth={20} /></g></g>;
/** Quarta e sexta: `n` 1 só quarta, 2 as duas. */
export const Dias: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["quarta", "sexta"].map((x, i) => { const on = n > i, d = i === 0; return <g key={x} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.3}><rect x={-162} y={-215} width={324} height={430} rx={24} fill={on ? "#F4F4F2" : "#59606E"} /><path d="M-162 -120 V-191 Q-162 -215 -138 -215 H138 Q162 -215 162 -191 V-120 Z" fill={on ? (d ? A.hex : DS.cor.alerta.hex) : "#59606E"} /><Tx y={-146} s={66} cor={d ? DS.cor.acento.ink : INK}>{x}</Tx>{on ? <g transform="translate(0 40)"><circle r={92} fill={DS.apoio.pele[1] ?? DS.apoio.pele[0]} /><circle cx={d ? -32 : -2} cy={-16} r={11} fill={INK} stroke="none" /><circle cx={d ? 32 : 58} cy={-16} r={11} fill={INK} stroke="none" /><path d={d ? "M-40 26 Q0 66 40 26" : "M-6 40 H50"} fill="none" strokeWidth={13} /></g> : null}{on ? <Tx y={190} s={46} cor={INK}>{d ? "eu quero!" : "e aquele?"}</Tx> : null}</g>; })}</g>;
/** Quadro COMBINADO com três linhas vazias. */
export const Vazio: React.FC = () => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-215} width={620} height={430} rx={26} fill="#F4F4F2" /><path d="M-310 -118 V-191 Q-310 -215 -286 -215 H286 Q310 -215 310 -191 V-118 Z" fill="#59606E" /><Tx y={-144} s={64} cor="#F4F4F2">combinado</Tx>{[-56, 40, 136].map((y) => <rect key={y} x={-264} y={y - 34} width={528} height={72} rx={16} fill="none" stroke={DS.cor.alerta.hex} strokeWidth={9} strokeDasharray="26 20" />)}</g>;
/** Três perguntas para o dono: `n` 0–3. */
export const Tres: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["que horário?", "quem abre?", "quem responde?"].map((x, i) => <g key={x} transform={`translate(0 ${-140 + i * 140})`} opacity={n > i ? 1 : 0.35}><rect x={-345} y={-58} width={690} height={116} rx={30} fill={n > i ? A.hex : "#59606E"} />{n > i ? <Tx x={46} y={22} s={62} cor={DS.cor.acento.ink}>{x}</Tx> : null}<circle cx={-280} r={40} fill="#F4F4F2" /><Tx x={-280} y={20} s={56} cor={INK}>{String(i + 1)}</Tx></g>)}</g>;
/** Mala e, ao lado, o celular com a resposta. */
export const Ferias: React.FC<{ p: number }> = ({ p }) => <g><g transform="translate(-170 40) scale(0.78)"><Mal /></g><g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(210 0) scale(${0.8 + 0.2 * p})`} opacity={0.35 + 0.65 * p}><rect x={-110} y={-200} width={220} height={400} rx={36} fill="#1B2433" /><rect x={-84} y={-160} width={168} height={310} rx={14} fill={A.hex} /><path d="M-44 -4 L-12 30 L48 -40" fill="none" stroke={DS.cor.acento.ink} strokeWidth={24} /></g></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_proposta - 0.4;
  const t3 = c.t_risquinho - 1.6;
  const t4 = c.t_caixa - 0.75;
  const t5 = c.t_barco - 1.0;
  const t6 = c.p_animado - 2.5;
  const t7 = c.p_animado - 0.75;
  const t8 = c.v_viagem - 1.35;
  const t9 = c.v_combinado - 1.0;
  const t10 = c.a_perguntas - 1.8;
  const t11 = c.a_horario - 0.55;
  const t12 = c.a_escrito - 1.7;
  const t13 = c.a_procuracao - 1.6;
  const t14 = c.a_comprador - 0.7;
  const t15 = c.d_ferias - 1.25;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o dono viajou", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_viajou], punch: [{ at: c.h_viajou, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Mal /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O DONO VIAJOU" size={68} />,
      flash: c.h_viajou - 0.05,
    },
    {
      id: "2 a proposta", a: t2, b: t3, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.h_proposta], punch: [{ at: c.h_proposta, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Prop s={prog(t, c.h_proposta + 0.1, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="E CHEGOU PROPOSTA" cor="green" size={66} />,
    },
    {
      id: "3 um risquinho", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_risquinho], punch: [{ at: c.t_risquinho, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Bol a="Chegou proposta" b="do seu imóvel!" k={1} p={prog(t, c.t_risquinho - 0.2, 0.25, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t3, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="UM RISQUINHO SÓ" size={66} />,
    },
    {
      id: "4 caixa postal", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_caixa], punch: [{ at: c.t_caixa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><g transform="scale(0.98)"><Cartao k="CAIXA POSTAL" on={false} s={76} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="VOCÊ LIGA" cor="red" size={72} />,
    },
    {
      id: "5 no barco", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_barco], punch: [{ at: c.t_barco, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Barco t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="SEM SINAL ATÉ DOMINGO" size={60} />,
    },
    {
      id: "6 e aí?", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [t6 + 0.9], punch: [{ at: t6 + 0.9, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>E aí,</Tx><Tx y={80} s={98}>ele aceitou?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="O COMPRADOR PERGUNTA" cor="red" size={60} />,
    },
    {
      id: "7 esfria", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_animado, c.p_olhando], punch: [{ at: c.p_animado, s: 1.02 }, { at: c.p_olhando, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Dias n={t > c.p_olhando - 0.35 ? 2 : 1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="O COMPRADOR ESFRIA" cor="red" size={62} />,
    },
    {
      id: "8 não foi a viagem", a: t8, b: t9, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_viagem], punch: [{ at: c.v_viagem, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Mal /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="NÃO FOI A VIAGEM" size={66} />,
    },
    {
      id: "9 combinado", a: t9, b: t10, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_combinado], punch: [{ at: c.v_combinado, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Vazio /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="FALTOU COMBINAR" cor="red" size={68} />,
    },
    {
      id: "10 três perguntas", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_perguntas], punch: [{ at: c.a_perguntas, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><g transform="scale(0.98)"><Cartao k="3 PERGUNTAS" on={true} s={84} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ANTES DA VIAGEM" cor="green" size={68} />,
    },
    {
      id: "11 as perguntas", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_horario, c.a_abre, c.a_responde], punch: [{ at: c.a_horario, s: 1.02 }, { at: c.a_abre, s: 1.02 }, { at: c.a_responde, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tres n={(t > c.a_horario - 0.35 ? 1 : 0) + (t > c.a_abre - 0.35 ? 1 : 0) + (t > c.a_responde - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="PERGUNTE AO DONO" cor="green" size={66} />,
    },
    {
      id: "12 por escrito", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_escrito], punch: [{ at: c.a_escrito, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Bol a="Quem responde" b="é a minha filha" k={2} p={prog(t, c.a_escrito - 0.1, 0.25, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="POR ESCRITO" size={72} />,
    },
    {
      id: "13 procuração", a: t13, b: t14, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_procuracao], punch: [{ at: c.a_procuracao, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={610}><g transform="scale(0.98)"><Cartao k="PROCURAÇÃO" on={false} s={92} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="PARA ASSINAR" size={72} />,
    },
    {
      id: "14 avise o comprador", a: t14, b: t15, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_comprador], punch: [{ at: c.a_comprador, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={80}>Domingo à noite</Tx><Tx y={80} s={80}>eu te respondo.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="AVISE ANTES" cor="green" size={70} />,
    },
    {
      id: "15 a resposta não", a: t15, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_ferias, c.d_resposta], punch: [{ at: c.d_ferias, s: 1.02 }, { at: c.d_resposta, s: 1.02 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Ferias p={prog(t, c.d_resposta - 0.3, 0.35, ease.out)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="A RESPOSTA NÃO VIAJA" cor="green" size={60} />,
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
