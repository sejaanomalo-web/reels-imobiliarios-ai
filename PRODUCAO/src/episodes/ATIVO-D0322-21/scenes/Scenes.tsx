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
 * ATIVO-D0322-21 — "Sim para qual?" (grade 22/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Cinco perguntas e um sim → vaga, sábado ou valor → melhor não insistir → imóvel errado → fila do mercado e a última pergunta → uma por vez → até quanto por mês → metade some → três números → três perguntas → três respostas → bloco com o resto → pilha × uma.
 * Conversa inventada para ilustrar. Fontes na Parte A do roteiro.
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
/** Barra de pergunta (canto em x,y). */
const Bar: React.FC<{ x: number; y: number; w: number; h?: number; k: string; a?: string; sz?: number }> = ({ x, y, w, h = 58, k, a = "?", sz = 44 }) => <g transform={`translate(${x} ${y})`}><rect width={w} height={h} rx={h / 2.6} fill={k} strokeWidth={10} /><path d={`M34 ${h / 2} H${w - 84}`} stroke="#8E9096" strokeWidth={12} /><Tx x={w - 44} y={h / 2 + 15} s={sz} cor={INK}>{a}</Tx></g>;
/** Cinco perguntas e um sim: `n` 0–5; `r` 0–1 resposta. */
export const Cin: React.FC<{ n: number; r: number }> = ({ n, r }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={n > i ? 1 : 0.18}><Bar x={-330} y={-206 + i * 72} w={450} k="#F4F4F2" /></g>)}<g transform={`translate(222 128) scale(${0.6 + 0.4 * r})`} opacity={r}><path d="M-104 -72 H96 Q120 -72 120 -48 V44 Q120 68 96 68 H-104 Q-128 68 -128 44 V-48 Q-128 -72 -104 -72 Z" fill={A.hex} /><Tx x={-4} y={32} s={92} cor={INK}>sim</Tx></g></g>;
/** Sim sozinho e três dúvidas: `n` 0–3. */
export const Qul: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-206 0)"><path d="M-104 -84 H104 Q132 -84 132 -56 V56 Q132 84 104 84 H-104 Q-132 84 -132 56 V-56 Q-132 -84 -104 -84 Z" fill={A.hex} /><Tx y={34} s={100} cor={INK}>sim</Tx></g>{["vaga?", "sábado?", "valor?"].map((a, i) => { const on = n > i; return <g key={a} opacity={on ? 1 : 0.35}><path d={`M-62 ${(i - 1) * 24} L-4 ${(i - 1) * 130}`} stroke="#F4F4F2" strokeWidth={13} strokeDasharray="20 16" /><rect x={14} y={-190 + i * 130} width={320} height={112} rx={24} fill={on ? "#F4F4F2" : "#C9CDD4"} /><Tx x={174} y={-112 + i * 130} s={66} cor={INK}>{a}</Tx></g>; })}</g>;
/** Imóvel que não serve: `p` 0–1 risca. */
export const Erd: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-196} width={620} height={384} rx={26} fill="#F4F4F2" /><g transform="translate(-140 120)"><path d="M-112 0 V-136 H112 V0 Z" fill="#8E9096" /><path d="M-146 -130 L0 -250 L146 -130 Z" fill="#59606E" /><rect x={-30} y={-82} width={60} height={82} fill={INK} strokeWidth={0} /></g><Tx x={160} y={-70} s={54} cor={INK}>sem vaga</Tx><Tx x={160} y={6} s={54} cor={INK}>domingo</Tx><Tx x={160} y={82} s={54} cor={INK}>mais caro</Tx><g opacity={p}><path d={`M-270 150 L${-270 + 540 * p} ${150 - 310 * p}`} stroke={DS.cor.alerta.hex} strokeWidth={30} /></g></g>;
/** Celular na fila: só a última pergunta acende. `p` 0–1. */
export const Fil: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-196 0)"><path d="M-140 -96 H-104 L-70 60 H86 L118 -58 H-92" fill="none" stroke="#F4F4F2" strokeWidth={18} /><path d="M-80 -24 H106 M-34 -58 L-22 56 M34 -58 L30 56" fill="none" stroke="#C9CDD4" strokeWidth={9} /><circle cx={-44} cy={112} r={24} fill="#C9CDD4" /><circle cx={62} cy={112} r={24} fill="#C9CDD4" /></g><rect x={-24} y={-206} width={366} height={404} rx={36} fill={INK} stroke="#F4F4F2" strokeWidth={14} />{[0, 1, 2, 3, 4].map((i) => <g key={i} opacity={i < 4 ? 1 - 0.68 * p : 1}><Bar x={10} y={-176 + i * 71} w={298} k={i === 4 && p > 0.5 ? A.hex : "#F4F4F2"} /></g>)}</g>;
/** Uma pergunta só: `p` 0–1 acende. */
export const Uma: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={0.45 * (1 - p)}>{[0, 1, 2, 3].map((i) => <Bar key={i} x={-260} y={-190 + i * 92} w={520} k="#C9CDD4" />)}</g><g transform={`scale(${0.8 + 0.2 * p})`} opacity={0.2 + 0.8 * p}><path d="M-270 -150 H270 Q300 -150 300 -120 V76 Q300 106 270 106 H-120 L-190 176 L-184 106 H-270 Q-300 106 -300 76 V-120 Q-300 -150 -270 -150 Z" fill={A.hex} /><Tx y={52} s={190} cor={INK}>1</Tx></g></g>;
/** A pergunta que muda tudo: `p` 0–1. */
export const Mes: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-300 -170 H300 Q330 -170 330 -140 V60 Q330 90 300 90 H-130 L-204 164 L-196 90 H-300 Q-330 90 -330 60 V-140 Q-330 -170 -300 -170 Z" fill={p > 0.5 ? A.hex : "#F4F4F2"} /><Tx y={-54} s={84} cor={INK}>até quanto</Tx><Tx y={48} s={84} cor={INK}>por mês?</Tx></g>;
/** Metade das perguntas some: `p` 0–1. */
export const Mtd: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["tamanho?", "bairro?", "condomínio?", "vaga?"].map((a, i) => { const f = i === 1 || i === 2 ? 0 : p; return <g key={a} transform={`translate(0 ${-150 + i * 102})`} opacity={1 - 0.62 * f}><rect x={-300} y={-42} width={600} height={84} rx={24} fill={f > 0.5 ? "#8E9096" : "#F4F4F2"} /><Tx y={19} s={54} cor={INK}>{a}</Tx>{f > 0.02 ? <path d={`M-250 0 H${-250 + 500 * f}`} stroke={DS.cor.alerta.hex} strokeWidth={18} /> : null}</g>; })}</g>;
/** Três números grandes: `n` 0–3. */
export const Nms: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[1, 2, 3].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(${-226 + i * 226} -6)`} opacity={on ? 1 : 0.35}><rect x={-100} y={-130} width={200} height={260} rx={30} fill={on ? A.hex : "#C9CDD4"} /><Tx y={56} s={160} cor={INK}>{String(a)}</Tx></g>; })}</g>;
/** Lista numerada: `n` 0–3; `r` respostas acesas. */
export const Per: React.FC<{ n: number; r?: boolean }> = ({ n, r }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{(r ? ["sábado", "com vaga", "junho"] : ["sábado ou domingo?", "com ou sem vaga?", "mudar até quando?"]).map((a, i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-134 + i * 134})`} opacity={on ? 1 : 0.4}><rect x={-338} y={-58} width={676} height={116} rx={24} fill={on ? (r ? A.hex : "#F4F4F2") : "#C9CDD4"} /><circle cx={-272} r={41} fill={on ? (r ? "#F4F4F2" : A.hex) : "#8E9096"} strokeWidth={10} /><Tx x={-272} y={20} s={56} cor={INK}>{String(i + 1)}</Tx><Tx x={46} y={20} s={r ? 66 : 50} cor={INK}>{a}</Tx></g>; })}</g>;
/** Bloco de notas com as que sobraram: `n` 0–2; `p` 0–1 solta a primeira. */
export const Blo: React.FC<{ n: number; p: number }> = ({ n, p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-120 0)"><rect x={-210} y={-186} width={420} height={374} rx={22} fill="#F4F4F2" />{[-140, -70, 0, 70, 140].map((x) => <path key={x} d={`M${x} -210 V-160`} stroke="#8E9096" strokeWidth={15} />)}<Tx y={-88} s={56} cor={INK}>depois</Tx><g opacity={n > 0 ? 1 - 0.75 * p : 0.2}><Tx y={4} s={50} cor={INK}>elevador?</Tx></g><g opacity={n > 1 ? 1 : 0.2}><Tx y={92} s={50} cor={INK}>varanda?</Tx></g></g><g transform={`translate(${120 + 90 * p} ${-10 - 60 * p})`} opacity={p}><path d="M-96 -62 H110 Q134 -62 134 -38 V30 Q134 54 110 54 H-20 L-64 96 L-60 54 H-96 Q-120 54 -120 30 V-38 Q-120 -62 -96 -62 Z" fill={A.hex} /><Tx x={7} y={12} s={42} cor={INK}>elevador?</Tx></g></g>;
/** Pilha com um sim × uma com resposta: `n` 0–2. */
export const Cmr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.5 : 1}>{[0, 1, 2, 3, 4].map((i) => <Bar key={i} x={-338} y={-200 + i * 56} w={300} h={48} sz={36} k="#F4F4F2" />)}<rect x={-300} y={102} width={224} height={88} rx={22} fill={n > 0 ? DS.cor.alerta.hex : "#8E9096"} /><Tx x={-188} y={166} s={58} cor={INK}>sim?</Tx></g><path d="M0 -190 V186" stroke="#8E9096" strokeWidth={11} /><g opacity={n > 1 ? 1 : 0.35}><rect x={36} y={-150} width={300} height={110} rx={28} fill="#F4F4F2" /><Tx x={186} y={-74} s={56} cor={INK}>pergunta</Tx><path d="M186 -18 V24 m-22 -20 l22 22 l22 -22" fill="none" stroke="#F4F4F2" strokeWidth={16} /><rect x={36} y={56} width={300} height={110} rx={28} fill={n > 1 ? A.hex : "#C9CDD4"} /><Tx x={186} y={132} s={56} cor={INK}>resposta</Tx></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_vaga - 1.35;
  const t3 = c.p_chato - 1.3;
  const t4 = c.p_errado - 1.35;
  const t5 = c.v_mercado - 2.6;
  const t6 = c.a_vez - 1.4;
  const t7 = c.a_pagar - 1.75;
  const t8 = c.a_metade - 1.15;
  const t9 = c.a_numero - 2.4;
  const t10 = c.a_domingo - 1.35;
  const t11 = c.a_responde - 0.6;
  const t12 = c.a_bloco - 1.45;
  const t13 = c.d_um - 1.45;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 cinco", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_cinco, c.h_sim], punch: [{ at: c.h_cinco, s: 1.0 }, { at: c.h_sim, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cin n={[0, 1, 2, 3, 4].filter((i) => t > c.h_cinco - 0.75 + i * 0.16).length} r={prog(t, c.h_sim - 0.15, 0.25, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="5 PERGUNTAS" size={80} />,
    },
    {
      id: "2 qual", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_vaga, c.t_sabado, c.t_valor], punch: [{ at: c.t_vaga, s: 1.0 }, { at: c.t_sabado, s: 1.0 }, { at: c.t_valor, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qul n={(t > c.t_vaga - 0.3 ? 1 : 0) + (t > c.t_sabado - 0.3 ? 1 : 0) + (t > c.t_valor - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="SIM PARA QUAL?" cor="green" size={70} />,
    },
    {
      id: "3 chato", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_chato], punch: [{ at: c.p_chato, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t3 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Melhor não</Tx><Tx y={80} s={104}>insistir…</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="E VOCÊ PENSA" size={74} />,
    },
    {
      id: "4 errado", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_errado], punch: [{ at: c.p_errado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Erd p={prog(t, c.p_errado - 0.05, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ADIVINHOU" cor="red" size={88} />,
    },
    {
      id: "5 fila", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_mercado, c.v_ultima], punch: [{ at: c.v_mercado, s: 1.0 }, { at: c.v_ultima, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fil p={prog(t, c.v_ultima - 0.35, 0.35)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NA FILA DO MERCADO" size={60} />,
    },
    {
      id: "6 uma", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_vez], punch: [{ at: c.a_vez, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Uma p={prog(t, c.a_vez - 0.75, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t6, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="UMA POR VEZ" cor="green" size={80} />,
    },
    {
      id: "7 quanto", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_pagar], punch: [{ at: c.a_pagar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mes p={prog(t, c.a_pagar - 0.35, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="A QUE MUDA TUDO" cor="green" size={66} />,
    },
    {
      id: "8 metade", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_metade], punch: [{ at: c.a_metade, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mtd p={prog(t, c.a_metade - 0.2, 0.5, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="METADE SOME" size={80} />,
    },
    {
      id: "9 numero", a: t9, b: t10, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_numero], punch: [{ at: c.a_numero, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nms n={[0, 1, 2].filter((i) => t > t9 + 0.55 + i * 0.5).length} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="NO MÁXIMO 3" cor="green" size={80} />,
    },
    {
      id: "10 lista", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_domingo, c.a_mudar], punch: [{ at: c.a_domingo, s: 1.0 }, { at: c.a_mudar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Per n={(t > c.a_domingo - 1.0 ? 1 : 0) + (t > c.a_domingo + 0.7 ? 1 : 0) + (t > c.a_mudar - 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="COM NÚMERO" size={82} />,
    },
    {
      id: "11 responde", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_responde, c.a_junho], punch: [{ at: c.a_responde, s: 1.0 }, { at: c.a_junho, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Per r n={(t > c.a_responde + 0.6 ? 1 : 0) + (t > c.a_junho - 1.1 ? 1 : 0) + (t > c.a_junho - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ELE RESPONDE ASSIM" cor="green" size={60} />,
    },
    {
      id: "12 bloco", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_bloco], punch: [{ at: c.a_bloco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Blo n={(t > c.a_bloco - 0.5 ? 1 : 0) + (t > c.a_bloco - 0.1 ? 1 : 0)} p={prog(t, c.a_bloco + 1.0, 0.45, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="GUARDE O RESTO" size={68} />,
    },
    {
      id: "13 uma", a: t13, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_um, c.d_resposta], punch: [{ at: c.d_um, s: 1.0 }, { at: c.d_resposta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cmr n={(t > c.d_um - 0.3 ? 1 : 0) + (t > c.d_resposta - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="5 × 1" cor="green" size={100} />,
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
