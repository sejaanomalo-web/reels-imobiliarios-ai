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
 * ATIVO-D0126-21 — "De onde veio a sua última venda?" (grade 26/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * A venda e o ponto de interrogação → quatro torneiras no mesmo balde → o boleto renovado no escuro → a pergunta que faltou → anotar e
 * contar quem chegou e quem visitou → reforçar uma, rever outra. Números do quadro são exemplo; nenhum portal citado.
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
/** Celular de frente com a conversa; `pts` = pontinhos (0–1), `msg` = linhas do balão. */
const Cel: React.FC<{ t: number; pts?: number; msg?: string[]; fs?: number; verde?: boolean; st?: string }> = ({ t, pts = 0, msg, fs = 60, verde = false, st = "" }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-400} y={-225} width={800} height={450} rx={60} fill="#22252C" /><rect x={-366} y={-192} width={732} height={384} rx={34} fill="#3A4A60" strokeWidth={8} /><path d="M-366 -110 H366" strokeWidth={6} /><circle cx={-310} cy={-150} r={24} fill="#C9CDD4" strokeWidth={6} /><text x={-268} y={-136} fontFamily={F.sans} fontWeight={700} fontSize={42} fill="#F4F4F2" strokeWidth={0}>Cliente</text>{st ? <text x={340} y={-136} textAnchor="end" fontFamily={F.sans} fontWeight={700} fontSize={38} fill={pts > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={0}>{st}</text> : null}
  {pts > 0.02 ? <g opacity={pts} transform="translate(0 45)"><rect x={-200} y={-80} width={400} height={160} rx={70} fill="#F4F4F2" strokeWidth={10} />{[0, 1, 2].map((i) => <circle key={i} cx={-96 + i * 96} cy={-26 * Math.max(0, Math.sin(t * 7 - i * 0.9))} r={28} fill="#22252C" strokeWidth={0} />)}</g> : null}
  {msg ? <g transform="translate(0 45)"><rect x={-345} y={-122} width={690} height={244} rx={34} fill={verde ? A.hex : "#F4F4F2"} strokeWidth={10} />{msg.map((m, i) => <Tx key={i} y={(i - (msg.length - 1) / 2) * fs * 1.22 + fs * 0.35} s={fs} cor={verde ? DS.cor.acento.ink : INK}>{m}</Tx>)}</g> : null}
</g>;
/** Torneira (bica em 0,0 apontando para baixo); `ab` abre, `cor` pinta o corpo. */
export const Torn: React.FC<{ cor?: string; r?: number }> = ({ cor = "#C9CDD4", r = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><path d="M-34 0 V-70 Q-34 -104 0 -104 H70 V-40 H34 V0 Z" fill={cor} /><rect x={70} y={-124} width={34} height={104} rx={8} fill="#8E9096" /><g transform={`translate(18 -104) rotate(${r})`}><path d="M0 4 V-26" stroke="#8E9096" strokeWidth={22} /><rect x={-60} y={-52} width={120} height={34} rx={16} fill={cor} /></g></g>;
/** Balde (boca em 0, 380 × 250); `n` nível. */
export const Balde: React.FC<{ n: number; verde?: boolean }> = ({ n, verde = false }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><path d="M-190 0 L-150 250 H150 L190 0 Z" fill="#59606E" /><path d={`M${-190 + 40 * (1 - n)} ${250 * (1 - n)} L-150 250 H150 L${190 - 40 * (1 - n)} ${250 * (1 - n)} Z`} fill={verde ? A.hex : "#C9CDD4"} opacity={n > 0.03 ? 1 : 0} /><path d="M-206 0 H206" strokeWidth={30} strokeLinecap="round" /><path d="M-206 0 H206" stroke="#8E9096" strokeWidth={10} strokeLinecap="round" /></g>;
/** Fio de água da bica até a boca do balde. */
const Fio: React.FC<{ t: number; x0: number; y0: number; x1: number; y1: number; p: number; cor?: string }> = ({ t, x0, y0, x1, y1, p, cor = "#C9CDD4" }) => p < 0.02 ? null : <path d={`M${x0} ${y0} Q${x0} ${(y0 + y1) / 2 + 40} ${x1} ${y1}`} stroke={cor} strokeWidth={16} strokeDasharray="34 22" strokeDashoffset={-t * 170} strokeLinecap="round" fill="none" opacity={p} />;
const CAMS = ["PORTAL", "PLACA", "VÍDEO", "INDICAÇÃO"];
export const Quatro: React.FC<{ t: number; p: number[]; n: number }> = ({ t, p, n }) => <g>{CAMS.map((k, i) => { const x = 190 + i * 230; return p[i] < 0.02 ? null : <g key={k} opacity={p[i]}><Fio t={t} x0={x} y0={630} x1={450 + i * 60} y1={740} p={p[i]} /><g transform={`translate(${x} 620) scale(0.86)`}><Torn r={18} /></g><Tx x={x + 12} y={448} s={k.length > 7 ? 36 : 44} cor="#F4F4F2">{k}</Tx></g>; })}<g transform="translate(540 740) scale(0.72)"><Balde n={n} /></g></g>;
const Bol: React.FC = () => <g stroke={INK} strokeWidth={13}><rect x={-300} y={-210} width={600} height={430} rx={22} fill="#F4F4F2" /><text x={-250} y={-116} fontFamily={F.sans} fontWeight={800} fontSize={64} fill={INK} strokeWidth={0}>Anúncio</text><path d="M-250 -70 H250 M-250 -14 H120" stroke="#C9CDD4" strokeWidth={16} strokeLinecap="round" />{Array.from({ length: 22 }, (_, i) => <path key={i} d={`M${-245 + i * 23} 60 V170`} strokeWidth={i % 3 === 0 ? 14 : 7} />)}</g>;
/** Quadro do mês, com números de exemplo. */
const Quadro: React.FC<{ a: number; b: number }> = ({ a, b }) => <g stroke={INK} strokeWidth={13}><rect x={-430} y={-230} width={860} height={470} rx={26} fill="#F4F4F2" /><path d="M-430 -110 H430 M-430 65 H430" strokeWidth={9} /><Tx x={20} y={-146} s={42} cor={INK}>CHEGARAM</Tx><g opacity={0.25 + 0.75 * b}><Tx x={295} y={-146} s={42} cor={INK}>VISITARAM</Tx></g>{([["Portal", 20, 1], ["Placa", 6, 4]] as const).map(([k, m, n], i) => <g key={k}><text x={-395} y={4 + i * 175} fontFamily={F.sans} fontWeight={800} fontSize={60} fill={INK} strokeWidth={0}>{k}</text>{a > 0.05 ? <g opacity={a}><Tx x={20} y={12 + i * 175} s={92} cor={INK}>{String(m)}</Tx></g> : null}{b > 0.05 ? <g opacity={b}><rect x={225} y={-86 + i * 175} width={150} height={126} rx={20} fill={i ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx x={300} y={12 + i * 175} s={92} cor={i ? DS.cor.acento.ink : INK}>{String(n)}</Tx></g> : null}</g>)}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_chutar - 0.6;
  const t3 = c.t_portal - 0.55;
  const t4 = c.t_balde - 0.9;
  const t5 = c.p_boleto - 0.65;
  const t6 = c.p_escuro - 0.85;
  const t7 = c.p_escuro + 0.95;
  const t8 = c.v_conversa - 1.25;
  const t9 = c.v_perguntar - 0.7;
  const t10 = c.a_achou - 2.1;
  const t11 = c.a_escreva - 0.3;
  const t12 = c.a_chegaram - 1.7;
  const t13 = c.a_reforca - 1.9;
  const t14 = c.a_curioso - 0.9;
  const t15 = c.d_paga - 0.4;
  const t16 = c.d_acham - 1.3;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 vendeu", a: 0, b: t2, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.h_venda], punch: [{ at: c.h_venda, s: 1.06 }],
      svg: (t) => (<><g transform={`translate(540 720) rotate(${5 * Math.sin(t * 3)})`}><Tx y={120} s={460} cor={A.hex}>?</Tx></g><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="VENDEU! MAS DE ONDE?" cor="green" size={50} />,
    },
    {
      id: "2 não vale chutar", a: t2, b: t3, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.h_chutar], punch: [{ at: c.h_chutar, s: 1.07 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={620}><g transform="scale(0.98)"><Cartao k="SEM CHUTAR" on={false} s={92} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.02} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="RESPONDA" cor="red" size={62} />,
      flash: c.h_chutar,
    },
    {
      id: "3 quatro torneiras", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_portal, c.t_placa, c.t_video, c.t_indicacao], punch: [{ at: c.t_portal, s: 1.03 }, { at: c.t_placa, s: 1.03 }, { at: c.t_video, s: 1.03 }, { at: c.t_indicacao, s: 1.03 }],
      svg: (t) => (<><Quatro t={t} p={[prog(t, c.t_portal - 0.2, 0.2), prog(t, c.t_placa - 0.2, 0.2), prog(t, c.t_video - 0.2, 0.2), prog(t, c.t_indicacao - 0.25, 0.2)]} n={0.15 + 0.6 * prog(t, t3, 3.4, ease.linear)} /><Personagem t={t} x={540} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="VOCÊ ABRE TUDO" size={56} />,
    },
    {
      id: "4 mesmo balde", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_balde], punch: [{ at: c.t_balde, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 590) scale(1.2)"><Balde n={0.8} /></g><Tx x={540} y={790} s={170} cor={INK}>?</Tx><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NO MESMO BALDE" size={58} />,
    },
    {
      id: "5 boleto", a: t5, b: t6, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_boleto], punch: [{ at: c.p_boleto, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(540 ${640 - 500 * (1 - prog(t, t5, 0.4, ease.out))}) rotate(-3)`}><Bol /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="CHEGOU A CONTA" size={58} />,
    },
    {
      id: "6 no escuro", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_escuro], punch: [{ at: c.p_escuro, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 640) rotate(-3)"><Bol /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /><rect x={-200} y={-200} width={1480} height={2320} fill={INK} opacity={0.72 * prog(t, c.p_escuro - 0.25, 0.25)} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="VOCÊ RENOVA" cor="red" size={60} />,
    },
    {
      id: "7 foi ele?", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.015, hits: [t7 + 0.3], punch: [{ at: t7 + 0.3, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 700) scale(1.5)"><Torn r={0} /></g><Pop t={t} at={t7 + 0.15} x={790} y={620}><Tx y={60} s={230} cor={A.hex}>?</Tx></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.6} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="FOI O PORTAL?" size={60} />,
    },
    {
      id: "8 a conversa", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_conversa], punch: [{ at: c.v_conversa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={650}><Cel t={t} msg={["Oi! Vi o seu", "apartamento."]} fs={80} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PRIMEIRA CONVERSA" cor="green" size={54} />,
    },
    {
      id: "9 faltou", a: t9, b: t10, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_perguntar], punch: [{ at: c.v_perguntar, s: 1.07 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={620}><g transform="scale(0.98)"><Cartao k="VIU ONDE?" on={false} s={112} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="FALTOU PERGUNTAR" cor="red" size={56} />,
      flash: c.v_perguntar,
    },
    {
      id: "10 como me achou", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_achou], punch: [{ at: c.a_achou, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={620}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Como você</Tx><Tx y={80} s={96}>me achou?</Tx></Balao></Pop><Personagem t={t} x={290} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} fala braco={gesto(t, t10, 10, 130)} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={CLI} seed={2} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="A TODO CLIENTE NOVO" cor="green" size={50} />,
    },
    {
      id: "11 escreva", a: t11, b: t12, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_escreva], punch: [{ at: c.a_escreva, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={640}><g stroke={INK} strokeWidth={13}><rect x={-380} y={-170} width={760} height={340} rx={30} fill="#F4F4F2" /><circle cx={-270} cy={-30} r={44} fill="#8E9096" /><path d="M-350 90 Q-270 -6 -190 90" fill="#8E9096" /></g><text x={-140} y={-24} fontFamily={F.sans} fontWeight={800} fontSize={84} fill={INK}>Ana</text><g opacity={prog(t, c.a_escreva + 0.1, 0.25)}><rect x={-140} y={20} width={470} height={108} rx={22} fill={A.hex} stroke={INK} strokeWidth={10} /><Tx x={95} y={96} s={64} cor={DS.cor.acento.ink}>veio da placa</Tx></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={110 + 8 * Math.sin(t * 9)} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="DO LADO DO NOME" cor="green" size={56} />,
      flash: c.a_escreva + 0.1,
    },
    {
      id: "12 duas contas", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_chegaram, c.a_visitaram], punch: [{ at: c.a_chegaram, s: 1.03 }, { at: c.a_visitaram, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 665)"><Quadro a={prog(t, c.a_chegaram - 0.2, 0.25)} b={prog(t, c.a_visitaram - 0.2, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="FIM DO MÊS (EXEMPLO)" cor="green" size={50} />,
    },
    {
      id: "13 reforce", a: t13, b: t14, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_reforca], punch: [{ at: c.a_reforca, s: 1.05 }],
      svg: (t) => (<><g><Fio t={t} x0={540} y0={600} x1={540} y1={700} p={1} cor={A.hex} /><g transform="translate(540 590) scale(0.95)"><Torn cor={A.hex} r={60} /></g><g transform="translate(540 715) scale(0.74)"><Balde n={0.3 + 0.6 * prog(t, t13, 1.4, ease.linear)} verde={true} /></g></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="TRAZ VISITA? REFORCE" cor="green" size={48} />,
    },
    {
      id: "14 reveja", a: t14, b: t15, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_curioso], punch: [{ at: c.a_curioso, s: 1.05 }],
      svg: (t) => (<><g><Fio t={t} x0={540} y0={600} x1={540} y1={700} p={1 - prog(t, c.a_curioso - 0.1, 0.5)} cor={"#C9CDD4"} /><g transform="translate(540 590) scale(0.95)"><Torn cor={"#C9CDD4"} r={60 - 60 * prog(t, c.a_curioso - 0.3, 0.6)} /></g><g transform="translate(540 715) scale(0.74)"><Balde n={0.12} verde={false} /></g></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="SÓ CURIOSO? REVEJA" size={50} />,
    },
    {
      id: "15 você paga", a: t15, b: t16, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.d_paga], punch: [{ at: c.d_paga, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t15} x={540} y={620}><g transform="scale(0.98)"><Cartao k="PARA SER ACHADO" on={false} s={64} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="VOCÊ JÁ PAGA" size={60} />,
    },
    {
      id: "16 por onde", a: t16, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_acham], punch: [{ at: c.d_acham, s: 1.05 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g><Fio t={t} x0={540} y0={600} x1={540} y1={700} p={1} cor={A.hex} /><g transform="translate(540 590) scale(0.95)"><Torn cor={A.hex} r={60} /></g><g transform="translate(540 715) scale(0.74)"><Balde n={0.85} verde={true} /></g></g><Personagem t={t} x={300} y={FLOOR} s={0.9} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, t16, 10, 150)} /><Personagem t={t} x={800} y={FLOOR} s={0.9} v={CLI} seed={2} humor="feliz" olhar={-0.5} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="É POR AQUI" cor="green" size={60} />,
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
