import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0403-21 — "A casa que ele quase comprou" (grade 03/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Quartos riscado e casa com coração → mesa embaixo da janela → um dia de demora → filtros sem resposta → o que ama e o que trava → três perguntas → banco → prazo → a pessoa que faltou → procurar o detalhe → mensagem → nova × aquela.
 * Cliente e casa inventados, telas ilustrativas. Fontes na Parte A do roteiro.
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
/** Coração (centro em 0, ~120 × 110). */
const Cor: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <path transform={`translate(${x} ${y}) scale(${s})`} d="M0 54 C-78 2 -62 -56 -26 -52 C-8 -50 0 -32 0 -26 C0 -32 8 -50 26 -52 C62 -56 78 2 0 54 Z" fill={k} />;
/** Casa (base em 0, ~260 × 240): `k` parede, `j` janela. */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string; j?: string }> = ({ x, y, s = 1, k, j = "#2C3E66" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-112} y={-136} width={224} height={136} fill={k} /><path d="M-146 -130 L0 -240 L146 -130 Z" fill="#59606E" /><rect x={-84} y={-100} width={74} height={62} fill={j} strokeWidth={11} /><rect x={26} y={-96} width={56} height={96} fill="#8E9096" strokeWidth={11} /></g>;
/** Pergunta de formulário × a casa quase comprada: `n` 0–2. */
export const Frm: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.5 : 1} transform="translate(-174 0)"><rect x={-160} y={-190} width={320} height={376} rx={20} fill="#F4F4F2" /><Tx y={-108} s={46} cor={INK}>quartos?</Tx>{["1", "2", "3"].map((a, i) => <g key={a} transform={`translate(${-94 + i * 94} 30)`}><rect x={-38} y={-42} width={76} height={84} rx={14} fill="#C9CDD4" strokeWidth={10} /><Tx y={22} s={60} cor={INK}>{a}</Tx></g>)}{n > 0 ? <><path d="M-140 130 L140 -150" strokeWidth={42} /><path d="M-140 130 L140 -150" stroke={DS.cor.alerta.hex} strokeWidth={22} /></> : null}</g><g opacity={n > 1 ? 1 : 0.35} transform="translate(180 0)"><Lar x={0} y={178} s={1.12} k={n > 1 ? A.hex : "#C9CDD4"} /><Cor x={0} y={-140} s={0.96} k={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /></g></g>;
/** A mesa embaixo da janela: `n` 0–2. */
export const Msa: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-320} y={-206} width={640} height={404} rx={18} fill="#59606E" /><rect x={-150} y={-176} width={300} height={186} fill={n > 1 ? A.hex : "#C9CDD4"} /><path d="M0 -176 V10 M-150 -82 H150" strokeWidth={12} /><g opacity={n > 1 ? 1 : 0.4}><rect x={-210} y={56} width={420} height={36} rx={8} fill="#C9CDD4" /><path d="M-172 92 V186 M172 92 V186" strokeWidth={22} /><path d="M-40 56 V16 H18 V56" fill="#F4F4F2" strokeWidth={11} /><path d="M18 26 h20 v20 h-20" fill="none" strokeWidth={10} /></g>{n > 0 ? <Cor x={258} y={-132} s={0.7} k={DS.cor.alerta.hex} /> : null}</g>;
/** Demorou um dia e outro fechou: `n` 0–2. */
export const Dia: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-186 0)" opacity={n > 0 ? 1 : 0.4}><rect x={-140} y={-150} width={280} height={320} rx={24} fill="#F4F4F2" /><rect x={-140} y={-150} width={280} height={78} rx={24} fill={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><path d="M-70 -184 V-120 M70 -184 V-120" strokeWidth={16} /><Tx y={66} s={150} cor={INK}>1</Tx><Tx y={138} s={62} cor={INK}>dia</Tx></g><path d="M-26 6 H26 m-24 -26 l26 26 l-26 26" fill="none" stroke="#F4F4F2" strokeWidth={17} /><g opacity={n > 1 ? 1 : 0.4}><Lar x={192} y={176} s={1.08} k="#C9CDD4" />{n > 1 ? <g transform="translate(192 60) rotate(-6)"><rect x={-140} y={-50} width={280} height={104} rx={18} fill={DS.cor.alerta.hex} /><Tx y={24} s={62} cor={INK}>vendida</Tx></g> : null}</g></g>;
/** Filtros do site: `n` 0–1. */
export const Flt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-206} width={620} height={404} rx={26} fill="#59606E" />{["quartos", "vagas", "preço", "?"].map((a, i) => <g key={a} transform={`translate(${-148 + (i % 2) * 296} ${-104 + Math.floor(i / 2) * 200})`}><rect x={-134} y={-80} width={268} height={164} rx={18} fill={i > 2 ? (n > 0 ? DS.cor.alerta.hex : "#C9CDD4") : "#F4F4F2"} /><Tx y={i > 2 ? 44 : 24} s={i > 2 ? 130 : 62} cor={INK}>{a}</Tx></g>)}</g>;
/** O que ama e o que trava: `n` 0–2. */
export const Amt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["ama", "trava"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-160} y={-196} width={320} height={384} rx={20} fill={n > i ? (i ? "#F4F4F2" : A.hex) : "#C9CDD4"} />{i ? <g transform="translate(0 -30)"><path d="M-56 -20 V-62 Q-56 -116 0 -116 Q56 -116 56 -62 V-20" fill="none" strokeWidth={26} /><rect x={-86} y={-22} width={172} height={118} rx={16} fill={DS.cor.alerta.hex} /><circle cy={36} r={15} fill={INK} strokeWidth={0} /></g> : <Cor x={0} y={-36} s={1.7} k={DS.cor.alerta.hex} />}<Tx y={150} s={84} cor={INK}>{a}</Tx></g>)}</g>;
/** As três perguntas: `n` 0–3. */
export const Trs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["qual casa foi?", "o que ela tinha?", "o que faltou?"].map((a, i) => <g key={a} transform={`translate(0 ${-134 + i * 134})`} opacity={n > i ? 1 : 0.35}><rect x={-330} y={-58} width={660} height={116} rx={20} fill="#F4F4F2" /><circle cx={-258} r={42} fill={n > i ? A.hex : "#C9CDD4"} strokeWidth={11} /><Tx x={-258} y={22} s={60} cor={INK}>{String(i + 1)}</Tx><Tx x={50} y={22} s={60} cor={INK}>{a}</Tx></g>)}</g>;
/** Banco antes da visita: `n` 0–1. */
export const Bnc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-172 0)"><path d="M-150 -84 L0 -190 L150 -84 Z" fill="#8E9096" /><rect x={-130} y={-84} width={260} height={74} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx y={-28} s={56} cor={INK}>banco</Tx><rect x={-120} y={-10} width={240} height={150} fill="#F4F4F2" />{[-76, 0, 76].map((q) => <path key={q} d={`M${q} -4 V136`} strokeWidth={21} />)}<rect x={-152} y={140} width={304} height={32} fill="#8E9096" /></g><path d="M8 20 H64 m-26 -28 l28 28 l-28 28" fill="none" stroke="#F4F4F2" strokeWidth={17} /><g opacity={0.55}><Lar x={212} y={172} s={0.94} k="#C9CDD4" /></g><g transform="translate(-300 -160)"><circle r={42} fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={11} /><Tx y={22} s={60} cor={INK}>1</Tx></g><g transform="translate(300 -160)"><circle r={42} fill="#C9CDD4" strokeWidth={11} /><Tx y={22} s={60} cor={INK}>2</Tx></g></g>;
/** Prazo combinado: `n` 0–1. */
export const Prz: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-160} width={600} height={344} rx={26} fill="#F4F4F2" /><rect x={-300} y={-160} width={600} height={86} rx={26} fill="#C9CDD4" /><path d="M-160 -200 V-124 M160 -200 V-124" strokeWidth={18} />{["seg", "ter", "qua", "qui"].map((a, i) => <g key={a} transform={`translate(${-219 + i * 146} 54)`}><rect x={-62} y={-94} width={124} height={184} rx={16} fill={n > 0 && i === 3 ? A.hex : "#C9CDD4"} strokeWidth={10} /><Tx y={-34} s={46} cor={INK}>{a}</Tx>{n > 0 && i === 3 ? <path d="M-28 34 l20 22 l36 -46" fill="none" strokeWidth={17} /> : null}</g>)}</g>;
/** A pessoa que faltou entra: `n` 0–2. */
export const Pss: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-336 176 H336" stroke="#C9CDD4" strokeWidth={18} />{[-214, 0, 214].map((x, i) => { const on = i < 1 || n > i - 1; return <g key={x} transform={`translate(${x} 0)`}><circle cy={-74} r={58} fill={on ? DS.apoio.pele[[2, 4, 0][i]] : "#59606E"} strokeDasharray={on ? undefined : "24 20"} /><path d="M-90 166 Q-90 6 0 6 Q90 6 90 166 Z" fill={on ? ["#6E7480", "#6E86B0", "#C9CDD4"][i] : "#59606E"} strokeDasharray={on ? undefined : "24 20"} />{on ? null : <Tx y={-46} s={76} cor="#F4F4F2">?</Tx>}</g>; })}{n > 1 ? <g transform="translate(214 -178)"><circle r={36} fill={A.hex} strokeWidth={10} /><path d="M-16 2 l11 12 l21 -26" fill="none" strokeWidth={12} /></g> : null}</g>;
/** Procurar aquele detalhe: `n` 0–1. */
export const Dtl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[-226, 0, 226].map((x, i) => <g key={x} opacity={i === 1 ? 1 : 0.45}><Lar x={x} y={164} s={i === 1 ? 1.02 : 0.78} k={i === 1 && n > 0 ? "#F4F4F2" : "#C9CDD4"} j={i === 1 && n > 0 ? A.hex : "#2C3E66"} /></g>)}<g transform="translate(-48 86)"><circle r={78} fill="none" strokeWidth={44} /><circle r={78} fill="none" stroke={n > 0 ? A.hex : "#F4F4F2"} strokeWidth={20} /><path d="M58 58 L120 118" strokeWidth={46} /><path d="M58 58 L120 118" stroke="#8E9096" strokeWidth={22} /></g></g>;
/** Nova × aquela: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["nova", "aquela"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={n > i ? (i === 0 && n > 1 ? 0.45 : 1) : 0.35}><Lar x={0} y={104} s={1.12} k={i && n > 1 ? A.hex : "#C9CDD4"} j={i && n > 1 ? "#F4F4F2" : "#2C3E66"} />{i ? <Cor x={0} y={-94} s={0.7} k={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /> : null}<Tx y={184} s={72} cor="#F4F4F2">{a}</Tx></g>)}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_sorri - 1.1;
  const t3 = c.p_perdeu - 1.4;
  const t4 = c.p_outro + 0.75;
  const t5 = c.v_ama - 1.0;
  const t6 = c.a_tres - 1.7;
  const t7 = c.a_dinheiro - 0.65;
  const t8 = c.a_tempo - 0.9;
  const t9 = c.a_concordar - 1.2;
  const t10 = c.a_detalhe - 1.3;
  const t11 = c.a_mande + 0.6;
  const t12 = c.d_nova - 1.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 pergunta", a: 0, b: t2, clima: "pergunta", vin: 0.74, push: 0.015, hits: [c.h_quartos, c.h_quase], punch: [{ at: c.h_quartos, s: 1.0 }, { at: c.h_quase, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Frm n={(t > c.h_quartos - 0.1 ? 1 : 0) + (t > c.h_quase - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="TROQUE A PERGUNTA" size={64} />,
    },
    {
      id: "2 mesa", a: t2, b: t3, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_sorri, c.t_mesa], punch: [{ at: c.t_sorri, s: 1.0 }, { at: c.t_mesa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Msa n={(t > c.t_sorri - 0.3 ? 1 : 0) + (t > c.t_mesa - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ELE LEMBRA DE TUDO" cor="green" size={62} />,
    },
    {
      id: "3 perdeu", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_perdeu, c.p_outro], punch: [{ at: c.p_perdeu, s: 1.0 }, { at: c.p_outro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dia n={(t > c.p_perdeu + 0.3 ? 1 : 0) + (t > c.p_outro - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="UM DIA TARDE" cor="red" size={88} />,
    },
    {
      id: "4 filtro", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [t4 + 0.8], punch: [{ at: t4 + 0.8, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Flt n={t > t4 + 0.8 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NENHUM FILTRO MOSTRA" size={56} />,
    },
    {
      id: "5 ama", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_ama, c.v_trava], punch: [{ at: c.v_ama, s: 1.0 }, { at: c.v_trava, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Amt n={(t > c.v_ama - 0.3 ? 1 : 0) + (t > c.v_trava - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ESTÁ NA HISTÓRIA" cor="green" size={72} />,
    },
    {
      id: "6 tres", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_tres, c.a_tinha, c.a_faltou], punch: [{ at: c.a_tres, s: 1.0 }, { at: c.a_tinha, s: 1.0 }, { at: c.a_faltou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trs n={(t > c.a_tres + 0.6 ? 1 : 0) + (t > c.a_tinha - 0.5 ? 1 : 0) + (t > c.a_faltou - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NA 1ª CONVERSA" size={84} />,
    },
    {
      id: "7 banco", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_dinheiro], punch: [{ at: c.a_dinheiro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bnc n={t > c.a_dinheiro + 0.6 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="FALTOU DINHEIRO?" size={72} />,
    },
    {
      id: "8 prazo", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_tempo], punch: [{ at: c.a_tempo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><g opacity={0.4 + 0.6 * prog(t, t8, 0.3)}><Prz n={t > c.a_tempo + 0.9 ? 1 : 0} /></g></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="FALTOU TEMPO?" size={82} />,
    },
    {
      id: "9 pessoa", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_concordar, c.a_pessoa], punch: [{ at: c.a_concordar, s: 1.0 }, { at: c.a_pessoa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pss n={(t > c.a_concordar - 0.3 ? 1 : 0) + (t > c.a_pessoa - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="FALTOU ALGUÉM?" size={80} />,
    },
    {
      id: "10 detalhe", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_detalhe], punch: [{ at: c.a_detalhe, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dtl n={t > c.a_detalhe - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="PROCURE O DETALHE" cor="green" size={66} />,
    },
    {
      id: "11 mande", a: t11, b: t12, clima: "ganho", vin: 0.8, push: 0.015, hits: [t11 + 0.5], punch: [{ at: t11 + 0.5, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t11 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={74}>Achei uma mesa</Tx><Tx y={80} s={74}>embaixo da janela</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t11, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="MANDE ASSIM" cor="green" size={90} />,
    },
    {
      id: "12 final", a: t12, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_nova, c.d_aquela], punch: [{ at: c.d_nova, s: 1.0 }, { at: c.d_aquela, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_nova - 0.4 ? 1 : 0) + (t > c.d_aquela - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="AQUELA, SEM O ERRO" cor="green" size={64} />,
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
