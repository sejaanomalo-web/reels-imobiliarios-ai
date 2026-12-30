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
 * ATIVO-D0313-21 — "A visita que nunca aconteceu" (grade 13/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Imóvel mostrado → três meses → comprador e dono fecham sem ele → a lei reconhece → como provar → sem registro, a visita some → quatro linhas → mensagem na saída → resposta → aviso ao dono → pasta por imóvel → advogado → registro × favor.
 * Fontes na Parte A do roteiro.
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
/** Pessoa chapada (~160 × 290, base em 0). */
const Pes: React.FC<{ x: number; y: number; s?: number; cor: string; o?: number }> = ({ x, y, s = 1, cor, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><circle cy={-226} r={54} fill={DS.apoio.pele[0]} /><path d="M-78 0 V-90 Q-78 -160 0 -160 Q78 -160 78 -90 V0 Z" fill={cor} /></g>;
/** Imóvel mostrado: `p` 0–1 abre a porta. */
export const Mst: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-340 190 H340" stroke="#8E9096" strokeWidth={14} /><path d="M-60 190 V-60 L130 -200 L320 -60 V190 Z" fill="#F4F4F2" /><rect x={70} y={20} width={120} height={170} fill={p > 0.3 ? A.hex : "#59606E"} /><path d={`M70 20 L${190 - 86 * p} ${20 + 22 * p} V190 H70 Z`} fill="#8E9096" /><rect x={216} y={-10} width={66} height={66} fill="#C9CDD4" strokeWidth={9} /><Pes x={-250} y={190} s={0.86} cor="#6E7480" /><Pes x={-120} y={190} s={0.86} cor="#2F3E6E" /></g>;
/** Três meses caem do calendário (`n` 0–3). */
export const Ms3: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((i) => { const on = n > i; return <g key={i} transform={`translate(${-225 + i * 225} 0) rotate(${(i - 1) * 4})`} opacity={on ? 1 : 0.25}><rect x={-96} y={-150} width={192} height={270} rx={22} fill="#F4F4F2" /><rect x={-96} y={-150} width={192} height={64} rx={20} fill={i === 2 ? DS.cor.alerta.hex : "#8E9096"} /><Tx y={32} s={110} cor={INK}>{String(i + 1)}</Tx><Tx y={94} s={44} cor={INK}>mês</Tx></g>; })}</g>;
/** Comprador e dono fecham: `p` 0–1 aproxima; o corretor fica de fora. */
export const Drt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-340 190 H340" stroke="#8E9096" strokeWidth={14} /><Pes x={-230 + 70 * p} y={190} s={1.1} cor="#6E7480" /><Pes x={230 - 70 * p} y={190} s={1.1} cor={INK} /><path d={`M${-150 + 70 * p} 70 L0 60 L${150 - 70 * p} 70`} fill="none" stroke={DS.apoio.pele[0]} strokeWidth={30} opacity={p} />{p > 0.9 ? <circle cy={58} r={32} fill={A.hex} strokeWidth={10} /> : null}<g transform="translate(0 -160)"><rect x={-150} y={-44} width={300} height={88} rx={24} fill={DS.cor.alerta.hex} /><Tx y={19} s={58} cor={INK}>direto</Tx></g></g>;
/** Artigo da lei: `p` 0–1 acende a comissão. */
export const Art: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-320 -170 Q-160 -210 0 -160 Q160 -210 320 -170 V170 Q160 130 0 180 Q-160 130 -320 170 Z" fill="#F4F4F2" /><path d="M0 -160 V180" strokeWidth={11} /><Tx x={-165} y={-60} s={60} cor={INK}>a lei</Tx><path d="M-262 -10 H-70 M-262 34 H-70 M-262 78 H-130" stroke="#C9CDD4" strokeWidth={14} /><g transform="translate(168 0)"><rect x={-134} y={-70} width={268} height={130} rx={28} fill={p > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={10} /><Tx y={12} s={52} cor={INK}>{p > 0.5 ? "é devida" : "comissão"}</Tx></g></g>;
/** Fio entre os dois: `p` 0–1; interrogação no meio. */
export const Fio: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-250} y={170} s={1.0} cor="#6E7480" /><Pes x={250} y={170} s={1.0} cor={INK} /><path d="M-170 30 H-96 M96 30 H170" stroke="#F4F4F2" strokeWidth={15} strokeDasharray="22 20" /><circle cy={30} r={90} fill={p > 0.5 ? DS.cor.alerta.hex : "#59606E"} /><Tx y={78} s={136} cor="#F4F4F2">?</Tx></g>;
/** A visita some: `p` 0–1 apaga. */
export const Smd: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={1 - 0.88 * p}><path d="M-60 190 V-60 L130 -200 L320 -60 V190 Z" fill="#F4F4F2" /><rect x={70} y={20} width={120} height={170} fill={A.hex} /><Pes x={-250} y={190} s={0.86} cor="#6E7480" /><Pes x={-120} y={190} s={0.86} cor="#2F3E6E" /></g><g opacity={p}><path d="M-60 190 V-60 L130 -200 L320 -60 V190 Z" fill="none" stroke="#F4F4F2" strokeWidth={13} strokeDasharray="26 24" /><path d="M-316 190 V60 Q-316 20 -250 20 Q-184 20 -184 60 V190 M-250 -50 m-46 0 a46 46 0 1 0 92 0 a46 46 0 1 0 -92 0" fill="none" stroke="#F4F4F2" strokeWidth={13} strokeDasharray="22 20" /></g></g>;
/** Ficha de quatro linhas (`n` 0–4). */
export const Fch: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-320} y={-205} width={640} height={400} rx={28} fill="#F4F4F2" />{["nome", "endereço", "dia e hora", "assinatura"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-150 + i * 98})`} opacity={on ? 1 : 0.3}><circle cx={-262} r={28} fill={on ? A.hex : "#C9CDD4"} strokeWidth={8} /><g style={{ fontFamily: "Manrope", fontWeight: 800 }}><text x={-212} y={18} fontSize={50} fill={INK} stroke="none">{x}</text></g>{i === 3 ? <path d="M90 14 Q116 -34 140 8 T196 2 T270 -14" stroke={on ? A.hex : "#C9CDD4"} strokeWidth={14} fill="none" /> : <path d="M90 14 H270" stroke={on ? "#8E9096" : "#C9CDD4"} strokeWidth={12} />}</g>; })}</g>;
/** Mensagem na saída e resposta (`n` 0–2). */
export const Msa: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.3}><path d="M-200 -200 H310 Q340 -200 340 -170 V10 Q340 40 310 40 H-200 Q-230 40 -230 10 V-170 Q-230 -200 -200 -200 Z" fill={A.hex} /><Tx x={55} y={-120} s={52} cor={INK}>obrigado pela visita</Tx><Tx x={55} y={-54} s={52} cor={INK}>de hoje, às dez,</Tx><Tx x={55} y={12} s={52} cor={INK}>na rua tal</Tx></g><g opacity={n > 1 ? 1 : 0.2}><path d="M-310 84 H110 Q140 84 140 114 V166 Q140 196 110 196 H-310 Q-340 196 -340 166 V114 Q-340 84 -310 84 Z" fill="#F4F4F2" /><Tx x={-100} y={160} s={54} cor={INK}>eu que agradeço</Tx></g></g>;
/** Aviso ao dono: `p` 0–1 voa. */
export const Avs: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-225 20)"><rect x={-90} y={-160} width={180} height={320} rx={30} fill={INK} stroke="#F4F4F2" strokeWidth={11} /><rect x={-66} y={-122} width={132} height={230} rx={10} fill="#59606E" strokeWidth={8} /></g><path d="M-110 0 H110" stroke="#8E9096" strokeWidth={13} strokeDasharray="22 22" /><g transform={`translate(${-100 + 210 * p} ${-70 * Math.sin(p * Math.PI)})`}><rect x={-62} y={-42} width={124} height={84} rx={12} fill={A.hex} /><path d="M-58 -36 L0 12 L58 -36" fill="none" strokeWidth={11} /></g><Pes x={250} y={180} s={1.05} cor={INK} /></g>;
/** Pasta por imóvel (`n` 0–3 folhas). */
export const Pst: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-290 -110 H-90 L-50 -64 H290 V190 H-290 Z" fill="#8E9096" />{["ficha", "mensagem", "aviso"].map((a, i) => n > i ? <g key={a} transform={`translate(${-170 + i * 170} ${-62 + (i % 2) * 14})`}><rect x={-78} y={-118} width={156} height={230} rx={12} fill="#F4F4F2" strokeWidth={10} /><path d="M-46 -76 H46 M-46 -42 H20" stroke="#C9CDD4" strokeWidth={11} /></g> : null)}<path d="M-320 -10 H320 L290 190 H-290 Z" fill={n > 2 ? A.hex : "#C9CDD4"} /><Tx y={122} s={66} cor={INK}>imóvel 12</Tx></g>;
/** Registro × favor (`n` 0–2). */
export const Fvr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["com registro", "trabalho"], ["sem registro", "favor"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-105 + i * 210})`} opacity={on ? 1 : 0.35}><rect x={-345} y={-90} width={690} height={180} rx={34} fill={on ? "#F4F4F2" : "#59606E"} /><Tx x={-150} y={17} s={50} cor={on ? INK : "#C9CDD4"}>{a}</Tx><rect x={48} y={-60} width={276} height={120} rx={26} fill={on ? (i ? DS.cor.alerta.hex : A.hex) : "#8E9096"} strokeWidth={10} /><Tx x={186} y={19} s={i ? 62 : 52} cor={INK}>{b}</Tx></g>; })}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_mostrou + 0.95;
  const t3 = c.h_direto - 1.25;
  const t4 = c.h_comissao - 0.75;
  const t5 = c.t_lei - 0.6;
  const t6 = c.p_prova - 2.0;
  const t7 = c.v_registro - 0.5;
  const t8 = c.a_nome - 1.5;
  const t9 = c.a_mensagem - 1.6;
  const t10 = c.a_avise - 1.2;
  const t11 = c.a_guarde - 0.45;
  const t12 = c.a_advogado - 2.1;
  const t13 = c.d_registro - 0.8;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 mostrou", a: 0, b: t2, clima: "solucao", vin: 0.74, push: 0.015, hits: [c.h_mostrou], punch: [{ at: c.h_mostrou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mst p={prog(t, 0.15, 0.4, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="VOCÊ MOSTROU" cor="green" size={76} />,
    },
    {
      id: "2 tres meses", a: t2, b: t3, clima: "neutra", vin: 0.8, push: 0.015, hits: [t2 + 0.6], punch: [{ at: t2 + 0.6, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ms3 n={[0, 1, 2].filter((i) => t > t2 + 0.1 + i * 0.25).length} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="PASSOU O TEMPO" size={72} />,
    },
    {
      id: "3 direto", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_direto], punch: [{ at: c.h_direto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Drt p={prog(t, t3, 0.7, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="FECHARAM SEM VOCÊ" cor="red" size={64} />,
      flash: c.h_direto - 0.3,
    },
    {
      id: "4 e a comissao", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.h_comissao, c.h_comissao + 1.2], punch: [{ at: c.h_comissao, s: 1.0 }, { at: c.h_comissao + 1.2, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>E a minha</Tx><Tx y={80} s={100}>comissão?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E AGORA?" cor="red" size={90} />,
    },
    {
      id: "5 a lei", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.t_lei, c.t_devida], punch: [{ at: c.t_lei, s: 1.0 }, { at: c.t_devida, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Art p={prog(t, c.t_devida - 0.3, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="AINDA PODE SER SUA" cor="green" size={60} />,
    },
    {
      id: "6 como prova", a: t6, b: t7, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.p_prova, c.p_dois], punch: [{ at: c.p_prova, s: 1.0 }, { at: c.p_dois, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fio p={prog(t, c.p_prova - 0.2, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="QUEM APRESENTOU?" cor="red" size={66} />,
    },
    {
      id: "7 nunca aconteceu", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_registro, c.v_aconteceu], punch: [{ at: c.v_registro, s: 1.0 }, { at: c.v_aconteceu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Smd p={prog(t, c.v_aconteceu - 0.8, 0.8, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="SEM REGISTRO" cor="red" size={80} />,
    },
    {
      id: "8 quatro linhas", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_nome, c.a_endereco, c.a_hora, c.a_assinatura], punch: [{ at: c.a_nome, s: 1.0 }, { at: c.a_endereco, s: 1.0 }, { at: c.a_hora, s: 1.0 }, { at: c.a_assinatura, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fch n={(t > c.a_nome - 0.15 ? 1 : 0) + (t > c.a_endereco - 0.15 ? 1 : 0) + (t > c.a_hora - 0.5 ? 1 : 0) + (t > c.a_assinatura - 0.15 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t8, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="QUATRO LINHAS" cor="green" size={78} />,
    },
    {
      id: "9 mensagem", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_mensagem, c.a_resposta], punch: [{ at: c.a_mensagem, s: 1.0 }, { at: c.a_resposta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Msa n={(t > c.a_mensagem - 0.1 ? 1 : 0) + (t > c.a_resposta - 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="NÃO QUER PAPEL?" size={74} />,
    },
    {
      id: "10 avise o dono", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_avise], punch: [{ at: c.a_avise, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Avs p={prog(t, c.a_avise - 0.2, 0.8, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="AVISE O DONO" size={78} />,
    },
    {
      id: "11 guarde", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_guarde], punch: [{ at: c.a_guarde, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pst n={[0, 1, 2].filter((i) => t > c.a_guarde - 0.2 + i * 0.3).length} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="TUDO NUM LUGAR SÓ" cor="green" size={62} />,
    },
    {
      id: "12 advogado", a: t12, b: t13, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_advogado], punch: [{ at: c.a_advogado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pst n={3} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="DEU BRIGA? LEVE ISTO" size={58} />,
    },
    {
      id: "13 vira favor", a: t13, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_registro, c.d_favor], punch: [{ at: c.d_registro, s: 1.0 }, { at: c.d_favor, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fvr n={(t > t13 + 0.15 ? 1 : 0) + (t > c.d_registro - 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="NÃO TRABALHE DE GRAÇA" cor="red" size={54} />,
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
