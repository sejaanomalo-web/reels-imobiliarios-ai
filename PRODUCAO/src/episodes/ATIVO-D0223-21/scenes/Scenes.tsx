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
 * ATIVO-D0223-21 — "Peça uma opinião" (grade 23/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Discurso contra Franklin → um livro emprestado → bilhete e amizade → dois meses sem resposta → cobra ou valoriza → foto e opinião → obrigado → dúvida de verdade.
 * Episódio contado pelo próprio Franklin; conversa e foto ilustrativas.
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
/** Adversário no púlpito: `p` 0–1 linhas de grito. */
export const Dis: React.FC<{ p: number; t?: number }> = ({ p, t = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-190 200 L-160 20 H100 L130 200 Z" fill="#8E9096" /><path d="M-176 20 H116" strokeWidth={22} /><path d="M-116 12 Q-110 -76 -30 -76 Q50 -76 56 12 Z" fill="#3A4A60" /><circle cx={-30} cy={-132} r={60} fill={DS.apoio.pele[0]} /><path d="M-96 -132 Q-106 -206 -30 -206 Q46 -206 36 -132 Q24 -178 -30 -176 Q-84 -178 -96 -132 Z" fill="#F4F4F2" /><path d="M-58 -152 l22 10 M-2 -152 l-22 10" strokeWidth={9} /><ellipse cx={-30} cy={-104} rx={16} ry={10 + 8 * Math.abs(Math.sin(t * 9))} fill={INK} strokeWidth={0} /><g transform={`rotate(${8 * Math.sin(t * 9)} 50 -40)`}><path d="M44 -40 L108 -120" strokeWidth={34} stroke="#3A4A60" /><circle cx={118} cy={-136} r={28} fill={DS.apoio.pele[0]} /></g><g opacity={p}><path d="M180 -120 h100 M176 -60 l92 34 M176 -180 l92 -34" fill="none" stroke={DS.cor.alerta.hex} strokeWidth={17} /></g></g>;
/** Livro raro: `o` 0–1 bilhete de obrigado. */
export const Liv: React.FC<{ o: number; x?: number }> = ({ o, x = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(${x} 0)`}><path d="M-150 -190 H130 Q160 -190 160 -160 V190 H-120 Q-150 190 -150 160 Z" fill="#3A4A60" /><path d="M-150 160 Q-150 130 -120 130 H160 V190 H-120 Q-150 190 -150 160 Z" fill="#F4F4F2" /><path d="M-96 -190 V128" strokeWidth={10} /><rect x={-56} y={-130} width={170} height={110} rx={10} fill="#C9CDD4" strokeWidth={9} /><path d="M-30 -94 H88 M-30 -56 H52" strokeWidth={9} />{o > 0.02 ? <g transform={`translate(70 ${60 - 40 * (1 - o)}) rotate(-6)`} opacity={o}><rect x={-160} y={-62} width={320} height={124} rx={16} fill={A.hex} /><Tx y={20} s={60} cor={DS.cor.acento.ink}>obrigado!</Tx></g> : null}</g></g>;
/** Dois retratos: `p` 0–1 elo aceso. */
export const Ami: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-110 20 H110" strokeWidth={26} stroke={p > 0.5 ? A.hex : "#59606E"} />{[-210, 210].map((x, i) => <g key={x} transform={`translate(${x} 0)`}><circle r={150} fill={p > 0.5 ? DS.cor.acento.deep : "#3A4A60"} stroke={p > 0.5 ? A.hex : INK} /><path d="M-92 104 Q-86 22 0 22 Q86 22 92 104 Q0 168 -92 104 Z" fill={i ? "#C9CDD4" : "#8E9096"} strokeWidth={10} /><circle cy={-34} r={56} fill={DS.apoio.pele[0]} /><path d="M-60 -30 Q-72 -102 0 -102 Q72 -102 60 -30 Q48 -74 0 -72 Q-48 -74 -60 -30 Z" fill={i ? "#F4F4F2" : "#8E9096"} strokeWidth={9} /><path d={p > 0.5 ? "M-20 -18 Q0 6 20 -18" : "M-16 -8 H16"} fill="none" strokeWidth={8} /><circle cx={-20} cy={-42} r={6} fill={INK} strokeWidth={0} /><circle cx={20} cy={-42} r={6} fill={INK} strokeWidth={0} /></g>)}</g>;
/** Conversa parada: `a` 0–1 mensagem, `n` 0–1 silêncio, `cb` carimbo. */
export const Prd: React.FC<{ a: number; n: number }> = ({ a, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-210} width={690} height={420} rx={34} fill="#3A4A60" /><rect x={-150} y={-184} width={300} height={74} rx={24} fill="#59606E" strokeWidth={8} /><Tx y={-130} s={44} cor="#F4F4F2">há 2 meses</Tx>{a > 0.02 ? <g opacity={a} transform={`translate(${40 * (1 - a)} 0)`}><rect x={-250} y={-86} width={566} height={120} rx={32} fill="#C9CDD4" /><Tx x={33} y={-10} s={48} cor={INK}>Ainda tem interesse?</Tx></g> : null}{n > 0.02 ? <g opacity={n}><rect x={-316} y={66} width={250} height={112} rx={32} fill="none" stroke={DS.cor.alerta.hex} strokeDasharray="22 18" /><Tx x={-191} y={142} s={52} cor={DS.cor.alerta.hex}>nada</Tx></g> : null}</g>;
/** Cobra × valoriza: `p` 0–1 segundo cartão aceso. */
export const Cob: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-178 0)" opacity={1 - 0.4 * p}><rect x={-164} y={-180} width={328} height={360} rx={28} fill={DS.cor.alerta.hex} /><rect x={-70} y={-130} width={140} height={170} rx={12} fill="#F4F4F2" strokeWidth={10} /><path d="M-40 -90 H40 M-40 -50 H40 M-40 -10 H10" strokeWidth={9} /><Tx y={132} s={62} cor={INK}>cobra</Tx></g><g transform="translate(178 0)"><rect x={-164} y={-180} width={328} height={360} rx={28} fill={p > 0.5 ? A.hex : "#59606E"} /><path d="M-90 -130 H90 V0 H10 L-30 44 V0 H-90 Z" fill="#F4F4F2" strokeWidth={10} /><Tx y={-42} s={76} cor={INK}>?</Tx><Tx y={132} s={62} cor={p > 0.5 ? DS.cor.acento.ink : "#F4F4F2"}>valoriza</Tx></g></g>;
/** Foto da sala: `q` 0–1 pergunta, `r` 0–1 resposta, `m` 0–1 mesa sai da foto. */
export const Fts: React.FC<{ q: number; r?: number; m?: number }> = ({ q, r = 0, m = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-214} width={690} height={300} rx={26} fill="#C9CDD4" /><path d="M-345 20 H345 V60 Q345 86 319 86 H-319 Q-345 86 -345 60 Z" fill="#8E9096" strokeWidth={9} /><rect x={-290} y={-170} width={180} height={130} fill="#F4F4F2" strokeWidth={9} /><path d="M-200 -170 V-40" strokeWidth={8} /><path d="M60 46 V-36 H300 V46 Z M60 -6 H300 M180 -36 V46" fill="#3A4A60" strokeWidth={9} />{m < 0.98 ? <g opacity={1 - m} transform={`translate(${-60 - 200 * m} 0)`}><path d="M-60 -24 H90" strokeWidth={18} /><path d="M-40 -16 V54 M70 -16 V54" strokeWidth={13} /></g> : null}{q > 0.02 ? <g opacity={q}><rect x={-345} y={106} width={690} height={104} rx={26} fill={r > 0.5 ? A.hex : "#F4F4F2"} /><Tx y={178} s={54} cor={r > 0.5 ? DS.cor.acento.ink : INK}>{r > 0.5 ? "Dá! Só tire a mesa." : "Dá pra ver que é grande?"}</Tx></g> : null}</g>;
/** Empurrar imóvel: `p` 0–1 riscado. */
export const Emp: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[-230, 0, 230].map((x, i) => <g key={x} transform={`translate(${x} ${i === 1 ? -20 : 20})`}><path d="M-92 120 V-40 L0 -128 L92 -40 V120 Z" fill="#8E9096" /><path d="M-26 120 V40 H26 V120" fill="#3A4A60" strokeWidth={9} /></g>)}<path d={`M-310 -170 L${-310 + 620 * p} ${-170 + 340 * p}`} stroke={DS.cor.alerta.hex} strokeWidth={26} /></g>;
/** Resposta do cliente: `p` 0–1. */
export const Vlt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-200} width={690} height={400} rx={34} fill="#3A4A60" /><rect x={-30} y={-164} width={340} height={120} rx={32} fill={A.hex} /><Tx x={140} y={-86} s={56} cor={DS.cor.acento.ink}>Obrigado!</Tx>{p > 0.02 ? <g opacity={p} transform={`translate(${-40 * (1 - p)} 0)`}><rect x={-310} y={6} width={590} height={150} rx={36} fill="#F4F4F2" /><Tx x={-15} y={100} s={53} cor={INK}>Ainda procuro, viu?</Tx></g> : null}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_livro - 2.1;
  const t3 = c.t_semana - 0.9;
  const t4 = c.t_amigos - 1.6;
  const t5 = c.p_parado - 1.4;
  const t6 = c.v_cobra - 0.7;
  const t7 = c.a_ajuda - 1.1;
  const t8 = c.a_foto - 0.9;
  const t9 = c.a_rapido - 1.0;
  const t10 = c.a_agradeca - 0.9;
  const t11 = c.a_empurre - 0.6;
  const t12 = c.a_procurando - 1.2;
  const t13 = c.a_verdade - 2.6;
  const t14 = c.d_ajuda - 0.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o discurso", a: 0, b: t2, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_discurso], punch: [{ at: c.h_discurso, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dis p={prog(t, 0.2, 0.3)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="CONTRA FRANKLIN" cor="red" size={68} />,
      flash: c.h_discurso - 0.05,
    },
    {
      id: "2 o livro emprestado", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.h_livro, c.t_raro], punch: [{ at: c.h_livro, s: 1.0 }, { at: c.t_raro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 662)"><Liv o={0} x={340 * (1 - prog(t, c.h_livro - 0.9, 0.5, ease.out))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ME EMPRESTA?" cor="green" size={74} />,
    },
    {
      id: "3 o bilhete", a: t3, b: t4, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_semana, c.t_bilhete], punch: [{ at: c.t_semana, s: 1.0 }, { at: c.t_bilhete, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 662)"><Liv o={prog(t, c.t_bilhete - 0.3, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="UMA SEMANA DEPOIS" size={62} />,
    },
    {
      id: "4 amigos", a: t4, b: t5, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_amigos], punch: [{ at: c.t_amigos, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Ami p={prog(t, c.t_amigos - 0.25, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="VIRARAM AMIGOS" cor="green" size={70} />,
    },
    {
      id: "5 parado", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_parado, c.p_interesse, c.p_nada], punch: [{ at: c.p_parado, s: 1.0 }, { at: c.p_interesse, s: 1.0 }, { at: c.p_nada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 648)"><Prd a={prog(t, c.p_interesse - 0.9, 0.25)} n={prog(t, c.p_nada - 0.15, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="CLIENTE PARADO" cor="red" size={70} />,
    },
    {
      id: "6 cobra ou valoriza", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_cobra, c.v_opiniao], punch: [{ at: c.v_cobra, s: 1.02 }, { at: c.v_opiniao, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cob p={prog(t, c.v_opiniao - 0.15, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="UMA MENSAGEM" size={72} />,
    },
    {
      id: "7 ajuda pequena", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_ajuda], punch: [{ at: c.a_ajuda, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Você entende</Tx><Tx y={80} s={92}>desse bairro!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="PEÇA UMA AJUDA" cor="green" size={70} />,
    },
    {
      id: "8 a foto", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_foto, c.a_sala], punch: [{ at: c.a_foto, s: 1.02 }, { at: c.a_sala, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Fts q={prog(t, c.a_sala - 0.9, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PERGUNTE ISTO" cor="green" size={74} />,
    },
    {
      id: "9 responde rápido", a: t9, b: t10, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_rapido], punch: [{ at: c.a_rapido, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Fts q={1} r={t > c.a_rapido - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ELE RESPONDE" cor="green" size={74} />,
    },
    {
      id: "10 mostre o que mudou", a: t10, b: t11, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_agradeca, c.a_mudou], punch: [{ at: c.a_agradeca, s: 1.02 }, { at: c.a_mudou, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Fts q={0} m={prog(t, c.a_mudou - 0.5, 0.5, ease.inOut)} /></g><Pop t={t} at={c.a_mudou - 0.1} x={540} y={800}><g transform="scale(0.8)"><Cartao k="MUDEI. OBRIGADO!" on={true} s={62} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="MOSTRE A MUDANÇA" cor="green" size={64} />,
    },
    {
      id: "11 não empurre", a: t11, b: t12, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_empurre], punch: [{ at: c.a_empurre, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Emp p={prog(t, c.a_empurre - 0.1, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="NÃO EMPURRE NADA" cor="red" size={64} />,
    },
    {
      id: "12 ele conta", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_procurando], punch: [{ at: c.a_procurando, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Vlt p={prog(t, c.a_procurando - 0.3, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ELE MESMO CONTA" cor="green" size={66} />,
    },
    {
      id: "13 dúvida real", a: t13, b: t14, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_verdade], punch: [{ at: c.a_verdade, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={610}><g transform="scale(0.98)"><Cartao k="DÚVIDA REAL" on={true} s={86} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SÓ SE FOR VERDADE" size={64} />,
    },
    {
      id: "14 volta para a conversa", a: t14, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_ajuda, c.d_volta], punch: [{ at: c.d_ajuda, s: 1.02 }, { at: c.d_volta, s: 1.02 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Vlt p={prog(t, c.d_volta - 0.4, 0.25)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="DE VOLTA À CONVERSA" cor="green" size={60} />,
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
