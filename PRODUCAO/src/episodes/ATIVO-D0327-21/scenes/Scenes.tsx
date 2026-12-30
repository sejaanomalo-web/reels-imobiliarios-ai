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
 * ATIVO-D0327-21 — "Avise antes de ligar" (grade 27/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Mensagem antes do botão → telefone toca no mercado, no trabalho e no banho → cliente sumiu → mais da metade dos jovens → susto → três pedaços → dois horários → hora marcada → três minutos → duas linhas → urgência com motivo → cinco clientes → toque que não assusta.
 * Método proposto, sem resultado medido. Fontes na Parte A do roteiro.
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
/** Busto (centro em 0): `k` roupa; `d` tracejado. */
const Bst: React.FC<{ x: number; y: number; s?: number; k: string; d?: boolean; m?: boolean }> = ({ x, y, s = 1, k, d, m }) => <g transform={`translate(${x} ${y}) scale(${s})`} strokeDasharray={d ? "22 18" : undefined}><path d="M-66 76 V48 Q-66 6 0 6 Q66 6 66 48 V76 Z" fill={d ? "none" : k} stroke={d ? "#8E9096" : INK} /><circle cx={0} cy={-34} r={44} fill={d ? "none" : DS.apoio.pele[m ? 1 : 0]} stroke={d ? "#8E9096" : INK} />{d ? null : <path d="M-44 -38 Q-44 -82 0 -82 Q44 -82 44 -38 Q20 -58 -44 -38 Z" fill={INK} strokeWidth={0} />}</g>;
/** Celular (centro em 0, 190 × 330): `k` botão; `z` treme. */
const Cel: React.FC<{ x: number; y: number; s?: number; k: string; z?: number; children?: React.ReactNode }> = ({ x, y, s = 1, k, z = 0, children }) => <g transform={`translate(${x + 5 * Math.sin(z * 40)} ${y}) rotate(${4 * Math.sin(z * 34)}) scale(${s})`}><rect x={-95} y={-165} width={190} height={330} rx={30} fill="#59606E" /><rect x={-74} y={-138} width={148} height={276} rx={14} fill="#F4F4F2" strokeWidth={9} />{children ?? <><circle cy={-52} r={40} fill="#C9CDD4" strokeWidth={9} /><circle cy={74} r={42} fill={k} strokeWidth={10} /><path d="M-18 62 q4 34 34 36 l6 -14 l-14 -8 l-6 5 q-8 -4 -11 -13 l7 -5 l-5 -15 Z" fill={INK} strokeWidth={0} /></>}</g>;
/** Balão de mensagem (centro em 0). */
const Bal: React.FC<{ x: number; y: number; w: number; h: number; k: string; children?: React.ReactNode }> = ({ x, y, w, h, k, children }) => <g transform={`translate(${x} ${y})`}><path d={`M${-w / 2 + 22} ${-h / 2} H${w / 2 - 22} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 22} V${h / 2 - 22} Q${w / 2} ${h / 2} ${w / 2 - 22} ${h / 2} H${-w / 2 + 80} L${-w / 2 + 26} ${h / 2 + 40} V${h / 2} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 22} V${-h / 2 + 22} Q${-w / 2} ${-h / 2} ${-w / 2 + 22} ${-h / 2} Z`} fill={k} />{children}</g>;
/** Mensagem antes da ligação: `n` 0–2. */
export const Mbt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 1 : 0.4}><Bal x={-170} y={-20} w={320} h={210} k={n > 1 ? A.hex : "#C9CDD4"}><Tx y={-22} s={84} cor={INK}>1º</Tx><Tx y={56} s={50} cor={INK}>mensagem</Tx></Bal></g><Cel x={196} y={0} s={1.12} k={n > 1 ? "#C9CDD4" : n > 0 ? A.hex : "#C9CDD4"} />{n > 1 ? <g transform="translate(288 -156)"><circle r={50} fill="#F4F4F2" /><Tx y={20} s={56} cor={INK}>2º</Tx></g> : null}</g>;
/** Telefone toca na hora errada: `n` 0–3; `t` treme. */
export const Toc: React.FC<{ n: number; t: number }> = ({ n, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cel x={-200} y={0} s={1.08} k={DS.cor.alerta.hex} z={t % 1.2 < 0.7 ? t : 0} />{[1, 2].map((i) => <path key={i} d={`M${-78 + i * 16} ${-70 - i * 14} Q${-48 + i * 26} -20 ${-78 + i * 16} ${30 + i * 14}`} fill="none" stroke={DS.cor.alerta.hex} strokeWidth={16} opacity={0.4 + 0.6 * Math.abs(Math.sin(t * 6 + i))} />)}{["mercado", "trabalho", "banho"].map((a, i) => <g key={a} transform={`translate(180 ${-130 + i * 130})`} opacity={n > i ? 1 : 0.38}><rect x={-150} y={-52} width={300} height={106} rx={22} fill={n > i ? "#F4F4F2" : "#C9CDD4"} /><Tx y={19} s={56} cor={INK}>{a}</Tx></g>)}</g>;
/** Cliente que sumiu: `n` 0–1. */
export const Sum: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Bst x={-170} y={10} s={2.1} k="#C9CDD4" d={n > 0} m /><g opacity={n > 0 ? 1 : 0.35}><rect x={40} y={-90} width={296} height={180} rx={26} fill={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={188} y={24} s={72} cor={INK}>sumiu?</Tx></g></g>;
/** Mais da metade: `p` 0–1 barra; `n` 0–1 susto. */
export const Psq: React.FC<{ p: number; n: number }> = ({ p, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-336} y={-176} width={672} height={130} rx={26} fill="#C9CDD4" /><rect x={-336} y={-176} width={Math.max(60, 672 * 0.56 * p)} height={130} rx={26} fill={n > 0 ? DS.cor.alerta.hex : A.hex} /><path d="M0 -206 V-20" strokeDasharray="20 16" strokeWidth={11} stroke="#F4F4F2" /><Tx x={-168} y={-92} s={50} cor={INK}>{p > 0.6 ? "+ da metade" : ""}</Tx><g opacity={n > 0 ? 1 : 0.38}><rect x={-336} y={30} width={672} height={146} rx={26} fill={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx y={126} s={72} cor={INK}>“é notícia ruim”</Tx></g></g>;
/** Fugiu do susto: `n` 0–2. */
export const Sst: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.55 : 1}><Bst x={-190} y={-30} s={1.75} k={n > 0 ? A.hex : "#C9CDD4"} /><rect x={-320} y={118} width={260} height={76} rx={18} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={-190} y={172} s={48} cor={INK}>você não</Tx></g><g opacity={n > 1 ? 1 : 0.4}><path d="M190 -196 L232 -120 L316 -140 L280 -62 L336 -4 L254 10 L250 92 L190 42 L130 92 L126 10 L44 -4 L100 -62 L64 -140 L148 -120 Z" fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={190} y={-10} s={104} cor={INK}>!</Tx><rect x={60} y={118} width={260} height={76} rx={18} fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={190} y={172} s={50} cor={INK}>o susto</Tx></g></g>;
/** Três pedaços do aviso: `n` 0–3. */
export const Trs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["o assunto", "3 minutos", "2 horários"].map((a, i) => <g key={a} transform={`translate(0 ${-130 + i * 130})`} opacity={n > i ? 1 : 0.38}><rect x={-336} y={-54} width={672} height={112} rx={24} fill={n > i ? A.hex : "#C9CDD4"} /><circle cx={-268} r={38} fill="#F4F4F2" strokeWidth={10} /><Tx x={-268} y={18} s={50} cor={INK}>{`${i + 1}`}</Tx><Tx x={42} y={22} s={72} cor={INK}>{a}</Tx></g>)}</g>;
/** Hora marcada: `n` 0–1; `t` toca. */
export const Mrc: React.FC<{ n: number; t: number }> = ({ n, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-180 0)"><circle r={164} fill="#F4F4F2" />{[0, 1, 2, 3].map((i) => <path key={i} d="M0 -138 V-112" transform={`rotate(${i * 90})`} strokeWidth={13} />)}<path d="M0 0 V96 M0 0 V-108" strokeWidth={20} stroke={n > 0 ? A.hex : INK} /><circle r={14} fill={INK} /></g><Cel x={190} y={0} s={1.12} k={n > 0 ? A.hex : "#C9CDD4"} z={n > 0 && t % 1.2 < 0.7 ? t : 0} /></g>;
/** Três minutos e pergunta: `p` 0–1 relógio; `n` 0–1. */
export const Cnt: React.FC<{ p: number; n: number }> = ({ p, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-210 0)"><rect x={-20} y={-170} width={40} height={34} fill="#8E9096" /><circle r={126} fill="#F4F4F2" /><path d={`M0 0 L0 -98 A98 98 0 ${p > 0.5 ? 1 : 0} 1 ${98 * Math.sin(p * 6.1)} ${-98 * Math.cos(p * 6.1)} Z`} fill={p > 0.95 ? DS.cor.alerta.hex : A.hex} strokeWidth={8} /><Tx y={186} s={50} cor="#F4F4F2">3 min</Tx></g><g opacity={n > 0 ? 1 : 0.38}><Bal x={146} y={-20} w={380} h={220} k={n > 0 ? A.hex : "#C9CDD4"}><Tx y={-20} s={66} cor={INK}>posso</Tx><Tx y={58} s={66} cor={INK}>continuar?</Tx></Bal></g></g>;
/** Notícia em duas linhas: `n` 0–1. */
export const Lin: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Bal x={0} y={-16} w={672} h={300} k={n > 0 ? A.hex : "#C9CDD4"}><Tx y={-26} s={66} cor={INK}>Dono aceitou.</Tx><Tx y={68} s={66} cor={INK}>Prazo: 60 dias.</Tx></Bal></g>;
/** Urgência com motivo escrito: `n` 0–1; `t` toca. */
export const Urg: React.FC<{ n: number; t: number }> = ({ n, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Cel x={-200} y={0} s={1.12} k={DS.cor.alerta.hex} z={t % 1.0 < 0.6 ? t : 0} /><g opacity={n > 0 ? 1 : 0.38}><Bal x={160} y={-20} w={340} h={230} k={n > 0 ? A.hex : "#C9CDD4"}><Tx y={-20} s={66} cor={INK}>liguei</Tx><Tx y={58} s={66} cor={INK}>porque…</Tx></Bal></g></g>;
/** Cinco clientes e a contagem: `n` 0–5. */
export const Cnc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2, 3, 4].map((i) => <g key={i} transform={`translate(${-268 + i * 134} 0)`}><Bst x={0} y={-50} s={0.92} k={n > i ? A.hex : "#8E9096"} m={i % 2 > 0} /><rect x={-46} y={70} width={92} height={92} rx={18} fill="#F4F4F2" />{n > i ? <path d="M-24 116 l18 20 l32 -40" fill="none" stroke={A.hex} strokeWidth={17} /> : null}</g>)}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_toca - 0.75;
  const t3 = c.t_sumiu - 1.75;
  const t4 = c.p_pesquisa - 0.45;
  const t5 = c.v_fugiu - 0.6;
  const t6 = c.a_pedacos - 1.2;
  const t7 = c.a_horarios + 0.7;
  const t8 = c.a_marcada - 0.7;
  const t9 = c.a_continuar - 2.2;
  const t10 = c.a_linhas - 2.4;
  const t11 = c.a_urgente - 1.1;
  const t12 = c.a_cinco - 1.1;
  const t13 = c.d_boa - 0.7;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 mensagem", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_ligar, c.h_mensagem], punch: [{ at: c.h_ligar, s: 1.0 }, { at: c.h_mensagem, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mbt n={(t > 0.05 ? 1 : 0) + (t > c.h_mensagem - 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ESPERE UM POUCO" size={74} />,
    },
    {
      id: "2 toca", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_toca, c.t_mercado], punch: [{ at: c.t_toca, s: 1.0 }, { at: c.t_mercado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Toc n={(t > c.t_mercado - 0.3 ? 1 : 0) + (t > c.t_mercado + 0.55 ? 1 : 0) + (t > c.t_mercado + 1.3 ? 1 : 0)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="HORA ERRADA" cor="red" size={84} />,
    },
    {
      id: "3 sumiu", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_sumiu], punch: [{ at: c.t_sumiu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sum n={t > c.t_sumiu - 0.45 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NINGUÉM ATENDEU" cor="red" size={74} />,
    },
    {
      id: "4 pesquisa", a: t4, b: t5, clima: "dados", vin: 0.8, push: 0.015, hits: [c.p_pesquisa, c.p_ruim], punch: [{ at: c.p_pesquisa, s: 1.0 }, { at: c.p_ruim, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Psq p={prog(t, c.p_pesquisa + 0.4, 1.2, ease.out)} n={t > c.p_ruim - 0.7 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="JOVENS BRITÂNICOS" size={68} />,
    },
    {
      id: "5 susto", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_fugiu, c.v_susto], punch: [{ at: c.v_fugiu, s: 1.0 }, { at: c.v_susto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sst n={(t > c.v_fugiu - 0.3 ? 1 : 0) + (t > c.v_susto - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t5, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="DO QUE ELE FUGIU?" size={70} />,
    },
    {
      id: "6 pedacos", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_pedacos, c.a_tempo, c.a_horarios], punch: [{ at: c.a_pedacos, s: 1.0 }, { at: c.a_tempo, s: 1.0 }, { at: c.a_horarios, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trs n={(t > c.a_pedacos + 0.5 ? 1 : 0) + (t > c.a_tempo - 0.35 ? 1 : 0) + (t > c.a_horarios - 0.45 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="O AVISO TEM 3 PARTES" cor="green" size={62} />,
    },
    {
      id: "7 horarios", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [t7 + 1.0], punch: [{ at: t7 + 1.0, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t7 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={90}>Meio-dia ou</Tx><Tx y={80} s={90}>seis da tarde?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ELE ESCOLHE" cor="green" size={84} />,
    },
    {
      id: "8 marcada", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_marcada], punch: [{ at: c.a_marcada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mrc n={t > c.a_marcada - 0.3 ? 1 : 0} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="LIGUE MESMO" cor="green" size={84} />,
    },
    {
      id: "9 continuar", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_continuar], punch: [{ at: c.a_continuar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cnt p={Math.min(1, prog(t, t9, 1.5, ease.linear))} n={t > c.a_continuar - 0.6 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="PASSOU DO TEMPO?" size={74} />,
    },
    {
      id: "10 linhas", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_linhas], punch: [{ at: c.a_linhas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lin n={t > c.a_linhas - 0.9 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="SEM RESPOSTA? ESCREVA" cor="green" size={58} />,
    },
    {
      id: "11 urgente", a: t11, b: t12, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_urgente], punch: [{ at: c.a_urgente, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Urg n={t > c.a_urgente + 1.0 ? 1 : 0} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="É URGENTE?" cor="red" size={86} />,
    },
    {
      id: "12 cinco", a: t12, b: t13, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_cinco], punch: [{ at: c.a_cinco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cnc n={Math.floor(5.9 * prog(t, c.a_cinco - 0.2, 1.4, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="TESTE E CONTE" cor="green" size={82} />,
    },
    {
      id: "13 boa", a: t13, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_boa, c.d_tocar], punch: [{ at: c.d_boa, s: 1.0 }, { at: c.d_tocar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mbt n={t > c.d_boa - 0.3 ? 2 : 1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SEM SUSTO" cor="green" size={90} />,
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
