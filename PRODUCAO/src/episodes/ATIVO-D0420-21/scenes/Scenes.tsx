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
 * ATIVO-D0420-21 — "Ninguém mora em pé" (grade 20/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Trilha pela casa e cadeira vazia → fila andando → sofá e mureta que tampa a vista → em pé × sentada → dois banquinhos → três minutos → janela e sol → rua → varanda → travesseiro e poste → ele conta → melhor hoje → cadeira do morador → ele se muda.
 * Cena inventada. Fontes na Parte A do roteiro.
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
/** Pessoa-ícone (base em 0, ~170 × 260). */
const Pes: React.FC<{ x: number; y: number; s?: number; k: string; p: string }> = ({ x, y, s = 1, k, p }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-196} r={52} fill={p} /><path d="M-84 0 Q-84 -126 0 -126 Q84 -126 84 0 Z" fill={k} /></g>;
/** Selo de certo (`c`) ou de errado (centro em 0). */
const Sel: React.FC<{ x: number; y: number; c: boolean; r?: number }> = ({ x, y, c, r = 44 }) => <g transform={`translate(${x} ${y}) scale(${r / 44})`}><circle r={44} fill={c ? A.hex : DS.cor.alerta.hex} strokeWidth={11} /><path d={c ? "M-19 2 l13 14 l25 -31" : "M-16 -16 L16 16 M16 -16 L-16 16"} fill="none" strokeWidth={12} /></g>;
/** Pessoa sentada num banquinho (base em 0, ~170 × 260). */
const Snt: React.FC<{ x: number; y: number; s?: number; k: string; p: string; f?: number }> = ({ x, y, s = 1, k, p, f = 1 }) => <g transform={`translate(${x} ${y}) scale(${s * f} ${s})`}><path d="M-52 -84 H52 M-36 -84 L-52 0 M36 -84 L52 0" stroke="#A98A6A" strokeWidth={17} /><path d="M10 -108 H84 V0 H112" fill="none" stroke="#8E9096" strokeWidth={34} /><path d="M-54 -90 Q-60 -214 0 -214 Q60 -214 54 -90 Z" fill={k} /><circle cy={-266} r={46} fill={p} /></g>;
/** Banquinho (base em 0). */
const Bnq: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-60 0 L56 -130 M60 0 L-56 -130" strokeWidth={26} /><path d="M-60 0 L56 -130 M60 0 L-56 -130" stroke="#C9CDD4" strokeWidth={9} /><rect x={-86} y={-160} width={172} height={36} rx={12} fill={k} /></g>;
/** Janela com vista (centro em 0, 300 × 260): `q` altura da mureta 0–1. */
const Jnv: React.FC<{ x: number; y: number; s?: number; q: number; sol?: boolean }> = ({ x, y, s = 1, q, sol = false }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-150} y={-130} width={300} height={260} fill="#6E86B0" /><path d="M-150 60 L-70 -40 L0 40 L70 -60 L150 50 V130 H-150 Z" fill="#59606E" strokeWidth={9} /><circle cx={-92} cy={-80} r={27} fill="#F4F4F2" strokeWidth={9} /><rect x={-150} y={130 - 236 * q} width={300} height={Math.max(1, 236 * q)} fill="#8E9096" strokeWidth={q > 0.05 ? 11 : 0} /><rect x={-150} y={-130} width={300} height={260} fill="none" />{sol ? <path d="M-92 -80 L-250 190 H-60 Z" fill="#F4F4F2" opacity={0.3} strokeWidth={0} /> : null}</g>;
/** A casa vista de cima, a trilha e a cadeira vazia: `q` 0–1, `n` 0–1. */
export const Peg: React.FC<{ q: number; n: number }> = ({ q, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-286} y={-186} width={572} height={372} fill="#59606E" /><path d="M-20 -186 V-70 M-20 10 V186 M-286 40 H-150 M-90 40 H-20 M-20 40 H110 M180 40 H286" strokeWidth={15} /><path d="M-230 150 V90 Q-230 64 -200 64 H-120 V-30 H210 V110 H80" fill="none" stroke="#F4F4F2" strokeWidth={17} strokeDasharray="6 32" opacity={0.95 * Math.min(1, q * 3)} /><g transform="translate(-166 -96) scale(0.72)"><Bnq x={0} y={80} s={1.0} k={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /></g>{n > 0 ? <g><rect x={24} y={-156} width={224} height={80} rx={16} fill={DS.cor.alerta.hex} /><Tx x={136} y={-98} s={52} cor="#F4F4F2">vazia</Tx></g> : null}</g>;
/** Fila andando pela casa: `t` passo, `n` rótulo. */
export const Fil: React.FC<{ t: number; n: boolean }> = ({ t, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-290 176 H290" stroke="#8E9096" strokeWidth={15} />{[0, 1, 2].map((i) => <Pes key={i} x={170 - i * 165} y={172 - 9 * Math.abs(Math.sin(t * 5 + i))} s={0.98} k={i ? ["", "#6E7480", "#C98C94"][i] : "#2C3444"} p={DS.apoio.pele[i * 2]} />)}{n ? <g><rect x={-130} y={-196} width={260} height={96} rx={18} fill="#F4F4F2" /><Tx y={-128} s={62} cor={INK}>20 min</Tx></g> : null}</g>;
/** Sofá e a vista que some: `q` 0–1. */
export const Sfa: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Jnv x={130} y={-50} s={1.0} q={q} /><g transform="translate(-160 190)"><circle cx={10} cy={-212} r={46} fill={DS.apoio.pele[3]} /><path d="M-50 -60 Q-50 -162 10 -162 Q70 -162 70 -60 Z" fill="#6E7480" /><path d="M-116 0 V-150 Q-116 -176 -90 -176 Q-64 -176 -64 -150 V-76 H96 V0 Z" fill="#A98A6A" /></g>{q > 0.9 ? <Tx x={130} y={0} s={60} cor={INK}>mureta</Tx> : null}{q > 0.6 ? <Sel x={262} y={-160} c={false} r={40} /> : null}</g>;
/** Em pé × sentada: `n` 0–2. */
export const Eps: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.5 : 1}><Pes x={-160} y={130} s={1.16} k="#6E7480" p={DS.apoio.pele[3]} /><Tx x={-160} y={194} s={52} cor="#F4F4F2">a visita</Tx></g><g opacity={n > 1 ? 1 : 0.35}><Snt x={130} y={130} s={1.06} k={n > 1 ? A.hex : "#6E7480"} p={DS.apoio.pele[3]} /><Tx x={150} y={194} s={52} cor="#F4F4F2">a vida</Tx></g></g>;
/** Porta-malas com dois banquinhos: `n` 0–1. */
export const Crr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-240 40 Q-236 -150 -150 -180 H150 Q236 -150 240 40 Z" fill="#2C3444" /><path d="M-190 20 Q-186 -116 -126 -136 H126 Q186 -116 190 20 Z" fill="#59606E" strokeWidth={10} /><Bnq x={-86} y={30} s={0.86} k={n > 0 ? A.hex : "#C9CDD4"} /><Bnq x={86} y={30} s={0.86} k={n > 0 ? A.hex : "#C9CDD4"} /><rect x={-270} y={40} width={540} height={110} rx={24} fill="#6E86B0" /><rect x={-80} y={66} width={160} height={56} rx={8} fill="#F4F4F2" strokeWidth={9} /><circle cx={-216} cy={94} r={22} fill={DS.cor.alerta.hex} strokeWidth={9} /><circle cx={216} cy={94} r={22} fill={DS.cor.alerta.hex} strokeWidth={9} /><path d="M-200 156 V186 M200 156 V186" strokeWidth={44} /></g>;
/** Os dois sentados por três minutos: `n` 0–1. */
export const Tms: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-290 190 H290" stroke="#8E9096" strokeWidth={13} /><Snt x={-190} y={186} s={0.96} k="#6E7480" p={DS.apoio.pele[3]} /><Snt x={190} y={186} s={0.96} f={-1} k="#2C3444" p={DS.apoio.pele[1]} /><rect x={-92} y={-186} width={184} height={92} rx={18} fill={n > 0 ? A.hex : "#F4F4F2"} /><Tx y={-122} s={56} cor={INK}>3 min</Tx></g>;
/** A janela vista de quem está sentado: `n` 0–2 (2 = sol no rosto). */
export const Jns: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Jnv x={120} y={-50} s={1.06} q={0.3} sol={n > 1} /><path d="M-130 -26 L-34 -60" stroke={A.hex} strokeWidth={17} strokeDasharray="22 16" opacity={n > 0 ? 1 : 0.2} /><Snt x={-190} y={190} s={0.84} k="#6E7480" p={DS.apoio.pele[3]} /></g>;
/** Varanda na altura do café: `n` 0–1. */
export const Vrd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-10 -170 L70 -70 L140 -150 L290 20 V190 H-10 Z" fill="#59606E" strokeWidth={9} /><path d="M60 20 H290 M84 20 V186 M138 20 V186 M192 20 V186 M246 20 V186" stroke="#C9CDD4" strokeWidth={13} /><Snt x={-190} y={190} s={0.9} k="#6E7480" p={DS.apoio.pele[3]} /><path d="M-40 60 H46 M4 60 V190" stroke="#A98A6A" strokeWidth={19} /><path d="M-24 10 H24 L18 50 H-18 Z" fill="#F4F4F2" strokeWidth={9} /><path d="M-120 -50 H250" stroke={A.hex} strokeWidth={17} strokeDasharray="24 18" opacity={n > 0 ? 1 : 0.15} /></g>;
/** A luz do poste no travesseiro: `n` 0–1. */
export const Trv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={60} y={-190} width={226} height={200} fill="#2C3444" /><path d="M230 10 V-120 Q230 -150 196 -150 H176" fill="none" stroke="#8E9096" strokeWidth={15} /><circle cx={166} cy={-136} r={24} fill="#F4F4F2" strokeWidth={9} />{n > 0 ? <path d="M166 -136 L-240 60 L-90 96 Z" fill="#F4F4F2" opacity={0.36} strokeWidth={0} /> : null}<rect x={-280} y={100} width={560} height={74} rx={16} fill="#6E86B0" /><rect x={-262} y={50} width={180} height={62} rx={26} fill={n > 0 ? DS.cor.alerta.hex : "#F4F4F2"} /><path d="M-282 190 V0 M282 190 V90" stroke="#A98A6A" strokeWidth={24} /></g>;
/** Defeito hoje × depois da mudança: `n` 0–2. */
export const Hje: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[["hoje", A.hex], ["depois", DS.cor.alerta.hex]].map(([a, k], i) => <g key={a} transform={`translate(${-150 + i * 300} 0)`} opacity={n > i ? 1 : 0.3}><rect x={-132} y={-140} width={264} height={270} rx={18} fill="#F4F4F2" /><rect x={-132} y={-140} width={264} height={80} rx={18} fill={n > i ? k : "#C9CDD4"} /><Tx y={-84} s={50} cor={INK}>{a}</Tx><Sel x={0} y={42} c={i === 0} r={58} /></g>)}</g>;
/** O cliente sentado e a casa acesa: `n` 0–1. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M0 -196 L-280 -40 H-230 V190 H230 V-40 H280 Z" fill={n > 0 ? A.hex : "#59606E"} />{n > 0 ? <Snt x={-10} y={176} s={0.94} k="#6E7480" p={DS.apoio.pele[3]} /> : <Pes x={0} y={176} s={0.98} k="#6E7480" p={DS.apoio.pele[3]} />}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_sala - 0.35;
  const t3 = c.p_sofa - 1.9;
  const t4 = c.v_pe - 1.2;
  const t5 = c.a_banquinhos - 1.0;
  const t6 = c.a_minutos - 2.9;
  const t7 = c.a_janela - 1.1;
  const t8 = c.a_rua - 1.1;
  const t9 = c.a_varanda - 0.6;
  const t10 = c.a_travesseiro - 2.4;
  const t11 = c.a_contar - 1.6;
  const t12 = c.a_defeito - 0.8;
  const t13 = c.a_morador - 0.8;
  const t14 = c.d_pe - 0.4;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 trilha", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_inteira, c.h_sentou], punch: [{ at: c.h_inteira, s: 1.0 }, { at: c.h_sentou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Peg q={prog(t, 0.1, 0.8, ease.out)} n={t > c.h_sentou - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NINGUÉM SE SENTOU" cor="red" size={70} />,
    },
    {
      id: "2 fila", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_sala, c.t_andando], punch: [{ at: c.t_sala, s: 1.0 }, { at: c.t_andando, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fil t={t} n={t > c.t_andando - 0.9} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="SÓ ANDANDO" size={98} />,
    },
    {
      id: "3 sofa", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_sofa, c.p_mureta], punch: [{ at: c.p_sofa, s: 1.0 }, { at: c.p_mureta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sfa q={prog(t, c.p_vista - 0.1, 0.9, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="E A VISTA SUMIU" cor="red" size={78} />,
    },
    {
      id: "4 virada", a: t4, b: t5, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_pe, c.v_sentada], punch: [{ at: c.v_pe, s: 1.0 }, { at: c.v_sentada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Eps n={(t > c.v_pe - 0.2 ? 1 : 0) + (t > c.v_sentada - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="EM PÉ × SENTADA" cor="green" size={76} />,
    },
    {
      id: "5 banquinhos", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_banquinhos], punch: [{ at: c.a_banquinhos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Crr n={t > c.a_banquinhos - 0.1 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="DOIS BANQUINHOS" cor="green" size={76} />,
    },
    {
      id: "6 minutos", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_minutos], punch: [{ at: c.a_minutos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tms n={t > c.a_minutos - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NO LUGAR DO SOFÁ" size={74} />,
    },
    {
      id: "7 janela", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_janela, c.a_sol], punch: [{ at: c.a_janela, s: 1.0 }, { at: c.a_sol, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Jns n={(t > c.a_janela - 0.3 ? 1 : 0) + (t > c.a_sol ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="O QUE APARECE?" size={82} />,
    },
    {
      id: "8 rua", a: t8, b: t9, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_rua], punch: [{ at: c.a_rua, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t8 - 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={88}>Dá para ouvir</Tx><Tx y={80} s={88}>a rua daqui?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ESCUTE" cor="green" size={112} />,
    },
    {
      id: "9 varanda", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_varanda, c.a_varanda + 1.0], punch: [{ at: c.a_varanda, s: 1.0 }, { at: c.a_varanda + 1.0, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vrd n={t > c.a_varanda + 0.8 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ALTURA DO CAFÉ" size={80} />,
    },
    {
      id: "10 travesseiro", a: t10, b: t11, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_travesseiro, c.a_travesseiro + 0.9], punch: [{ at: c.a_travesseiro, s: 1.0 }, { at: c.a_travesseiro + 0.9, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trv n={t > c.a_travesseiro + 0.7 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ENTRA LUZ DO POSTE?" size={64} />,
    },
    {
      id: "11 contar", a: t11, b: t12, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_contar], punch: [{ at: c.a_contar, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t11 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Eu não tinha</Tx><Tx y={80} s={92}>visto isso.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="DEIXE ELE CONTAR" cor="green" size={76} />,
    },
    {
      id: "12 hoje", a: t12, b: t13, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_defeito, c.a_defeito + 1.1], punch: [{ at: c.a_defeito, s: 1.0 }, { at: c.a_defeito + 1.1, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Hje n={(t > c.a_defeito + 0.2 ? 1 : 0) + (t > c.a_defeito + 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="MELHOR HOJE" cor="green" size={92} />,
    },
    {
      id: "13 morador", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_morador, c.a_cadeira], punch: [{ at: c.a_morador, s: 1.0 }, { at: c.a_cadeira, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t13 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={88}>Posso usar</Tx><Tx y={80} s={88}>esta cadeira?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t13, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="PEÇA LICENÇA" size={92} />,
    },
    {
      id: "14 final", a: t14, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_pe, c.d_sentado], punch: [{ at: c.d_pe, s: 1.0 }, { at: c.d_sentado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={t > c.d_sentado - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="SENTADO, SE MUDA" cor="green" size={76} />,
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
