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
 * ATIVO-D0317-21 — "O RG na sua galeria" (grade 17/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Galeria com cachorro, almoço e RG → renda e certidão → dois anos → celular no ônibus → documentos de todos → duas regras → pasta com senha → na hora de usar → sai da conversa → o que a lei manda guardar → apagar → mensagem → cliente lembra → empréstimo.
 * Documentos ilustrativos, sem dado real. Fontes na Parte A do roteiro.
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
/** Documento chapado (260 × 170, centro em 0) com rótulo curto. */
const Rg: React.FC<{ x: number; y: number; s?: number; r?: number; cor?: string; nm?: string }> = ({ x, y, s = 1, r = 0, cor = "#F4F4F2", nm = "RG" }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><rect x={-130} y={-85} width={260} height={170} rx={16} fill={cor} /><rect x={-108} y={-60} width={84} height={104} rx={8} fill="#8E9096" strokeWidth={8} /><circle cx={-66} cy={-20} r={20} fill={DS.apoio.pele[0]} strokeWidth={7} /><path d="M-98 40 Q-98 8 -66 8 Q-34 8 -34 40 Z" fill="#6E7480" strokeWidth={7} /><Tx x={52} y={-8} s={62} cor={INK}>{nm}</Tx><path d="M4 26 H104 M4 54 H76" stroke="#8E9096" strokeWidth={12} /></g>;
/** Folha de documento (150 × 190). */
const Fl: React.FC<{ x: number; y: number; s?: number; r?: number; cor?: string; o?: number }> = ({ x, y, s = 1, r = 0, cor = "#F4F4F2", o = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}><rect x={-75} y={-95} width={150} height={190} rx={12} fill={cor} /><path d="M-46 -54 H46 M-46 -18 H46 M-46 18 H20 M-46 54 H36" stroke={INK} strokeWidth={11} /></g>;
/** Foto do cachorro ou do almoço (dentro de um quadro de 200 × 200). */
const Fto: React.FC<{ k: number }> = ({ k }) => k ? <g><ellipse cy={18} rx={78} ry={62} fill="#F4F4F2" strokeWidth={9} /><ellipse cy={14} rx={50} ry={38} fill="#C9CDD4" strokeWidth={8} /><circle cx={-14} cy={8} r={18} fill="#8E9096" strokeWidth={7} /><path d="M12 22 Q30 -6 40 18" fill="none" strokeWidth={12} /></g> : <g><path d="M-58 -34 Q-82 -20 -72 34 Q-46 34 -42 -6 Z M58 -34 Q82 -20 72 34 Q46 34 42 -6 Z" fill="#59606E" strokeWidth={8} /><path d="M-52 -10 Q-52 -58 0 -58 Q52 -58 52 -10 V20 Q52 72 0 72 Q-52 72 -52 20 Z" fill="#C9CDD4" strokeWidth={9} /><circle cx={-22} cy={0} r={8} fill={INK} strokeWidth={0} /><circle cx={22} cy={0} r={8} fill={INK} strokeWidth={0} /><path d="M-13 24 H13 L0 38 Z" fill={INK} strokeWidth={6} /></g>;
/** Galeria do celular: três fotos (`n` 0–3) e o RG em destaque. */
export const Gal: React.FC<{ n: number; d?: number }> = ({ n, d = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-190} width={690} height={370} rx={42} fill={INK} stroke="#F4F4F2" strokeWidth={13} /><Tx y={-116} s={54} cor="#F4F4F2">galeria</Tx>{[0, 1, 2].map((i) => { const on = n > i; return <g key={i} transform={`translate(${-212 + i * 212} 36)`} opacity={on ? 1 : 0.3}><rect x={-98} y={-104} width={196} height={208} rx={14} fill={i === 2 ? (on && d > 0.4 ? DS.cor.alerta.hex : "#C9CDD4") : "#8E9096"} strokeWidth={9} />{i === 2 ? <Rg x={0} y={0} s={0.68} /> : <Fto k={i} />}</g>; })}</g>;
/** Mais documentos na galeria: grade 4 × 2 (`n` 0–5 documentos). */
export const Grd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-200} width={690} height={390} rx={42} fill={INK} stroke="#F4F4F2" strokeWidth={13} />{[0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const j = [2, 5, 7, 0, 3].indexOf(i), on = j >= 0 && n > j; return <g key={i} transform={`translate(${-246 + (i % 4) * 164} ${-88 + Math.floor(i / 4) * 170})`}><rect x={-76} y={-78} width={152} height={156} rx={12} fill={on ? DS.cor.alerta.hex : "#8E9096"} strokeWidth={8} />{on ? <Fl x={0} y={0} s={0.72} /> : <g transform="scale(0.72)"><Fto k={i % 2} /></g>}</g>; })}</g>;
/** Dois anos parados: folhas de calendário caindo (`p` 0–1). */
export const Ant: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-170 0)">{[2, 1, 0].map((k) => <rect key={k} x={-150 + k * 14} y={-180 + k * 14} width={300} height={340} rx={24} fill={k ? "#8E9096" : "#F4F4F2"} />)}<rect x={-150} y={-180} width={300} height={78} rx={22} fill={DS.cor.alerta.hex} /><Tx y={46} s={170} cor={INK}>{String(Math.round(2 * p))}</Tx><Tx y={128} s={72} cor={INK}>anos</Tx></g><Rg x={195} y={-6} s={1.02} r={-6} cor="#C9CDD4" /></g>;
/** Celular esquecido no banco do ônibus: `p` 0–1 o ônibus anda. */
export const Bus: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(${-20 + 60 * p} 0)`}><rect x={-310} y={-165} width={620} height={290} rx={40} fill="#6E7480" /><rect x={-280} y={-135} width={440} height={130} rx={16} fill="#C9CDD4" /><path d="M-130 -135 V-5 M20 -135 V-5" strokeWidth={13} /><rect x={184} y={-135} width={98} height={230} rx={12} fill="#C9CDD4" /><path d="M-310 52 H184" strokeWidth={11} />{[-180, 170].map((k) => <g key={k} transform={`translate(${k} 130)`}><circle r={54} fill={INK} /><circle r={24} fill="#C9CDD4" strokeWidth={0} /></g>)}<g transform="translate(-55 -68) rotate(12)"><rect x={-34} y={-56} width={68} height={112} rx={12} fill={DS.cor.alerta.hex} strokeWidth={10} /><path d="M-12 38 H12" strokeWidth={8} /></g></g><path d={`M-345 ${-60} H${-345 + 10 + 40 * p} M-345 20 H${-345 + 6 + 30 * p}`} stroke="#8E9096" strokeWidth={13} /><path d="M-345 186 H345" stroke="#8E9096" strokeWidth={14} /></g>;
/** O celular leva os documentos de todos (`n` 0–4). */
export const Prd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([[-228, -100, -8], [228, -100, 8], [-228, 96, 6], [228, 96, -6]] as [number, number, number][]).map(([x, y, r], i) => n > i ? <Rg key={i} x={x} y={y} s={0.84} r={r} /> : <Rg key={i} x={x * 0.4} y={y * 0.4} s={0.3} />)}<rect x={-88} y={-170} width={176} height={330} rx={28} fill={INK} stroke="#F4F4F2" strokeWidth={13} /><rect x={-66} y={-132} width={132} height={240} rx={10} fill={DS.cor.alerta.hex} strokeWidth={8} /><Tx y={32} s={130} cor={INK}>!</Tx></g>;
/** As duas regras da lei (`n` 0–2). */
export const Rgr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["só o", "necessário"], ["só enquanto", "precisa"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={b} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}><rect x={-165} y={-200} width={330} height={390} rx={26} fill="#F4F4F2" />{i ? <g transform="translate(0 -88)"><circle r={76} fill={on ? A.hex : "#8E9096"} /><path d="M0 -44 V4 L32 24" fill="none" strokeWidth={16} /></g> : <g transform="translate(0 -88) scale(0.86)">{[-1, 0, 1].map((k) => <Fl key={k} x={k * 74} y={0} s={0.86} cor={k === 0 && on ? A.hex : "#C9CDD4"} o={k === 0 ? 1 : 0.55} />)}</g>}<Tx y={78} s={46} cor={INK}>{a}</Tx><Tx y={142} s={52} cor={INK}>{b}</Tx></g>; })}</g>;
/** Pasta com cadeado: `p` 0–1 os documentos entram, `f` 0–1 fecha. */
const Pas: React.FC<{ x: number; y: number; s?: number; f?: number }> = ({ x, y, s = 1, f = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-170 -90 H-60 L-30 -60 H170 V120 H-170 Z" fill={A.hex} /><g transform="translate(0 34)"><path d={`M-28 -10 V${-34 - 14 * (1 - f)} Q-28 ${-66 - 14 * (1 - f)} 0 ${-66 - 14 * (1 - f)} Q28 ${-66 - 14 * (1 - f)} 28 ${-34 - 14 * (1 - f)} V${-10 - 30 * (1 - f)}`} fill="none" strokeWidth={20} /><rect x={-50} y={-14} width={100} height={76} rx={14} fill="#F4F4F2" /><path d="M0 14 V34" strokeWidth={14} /></g></g>;
export const Pst: React.FC<{ p: number; f: number }> = ({ p, f }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[-1, 0, 1].map((k) => <Fl key={k} x={k * 150 * (1 - p)} y={-110 + 110 * p} s={0.92 - 0.25 * p} r={k * 9} />)}<Pas x={0} y={60} s={1.12} f={f} /></g>;
/** Da conversa para a pasta (`p` 0–1). */
export const Cnv: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-335} y={-190} width={290} height={375} rx={32} fill={INK} stroke="#F4F4F2" strokeWidth={13} /><rect x={-300} y={-148} width={150} height={56} rx={18} fill="#59606E" strokeWidth={8} /><rect x={-302} y={-66} width={226} height={150} rx={22} fill="#59606E" strokeWidth={8} strokeDasharray={p > 0.15 ? "22 16" : undefined} stroke={p > 0.15 ? "#C9CDD4" : INK} /><rect x={-230} y={108} width={150} height={48} rx={16} fill="#59606E" strokeWidth={8} /><Pas x={190} y={36} s={0.86} f={prog(p, 0.85, 0.15)} /><Rg x={-189 + 379 * p} y={8 - 190 * Math.sin(Math.PI * p) + 20 * p} s={0.74 - 0.3 * p} r={10 * Math.sin(Math.PI * p)} /></g>;
/** Fechou: fica só o que a lei manda (`p` 0–1 separa). */
export const Fch: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-178 0)"><rect x={-162} y={-195} width={324} height={385} rx={26} fill="#59606E" /><rect x={-162} y={-195} width={324} height={90} rx={24} fill={A.hex} /><Tx y={-132} s={52} cor={INK}>a lei pede</Tx></g><g transform="translate(178 0)" opacity={0.4 + 0.6 * p}><rect x={-162} y={-195} width={324} height={385} rx={26} fill="#59606E" /><rect x={-162} y={-195} width={324} height={90} rx={24} fill="#C9CDD4" /><Tx y={-132} s={52} cor={INK}>o resto</Tx></g><Fl x={-250 + 26 * p} y={42} s={0.94} r={-4} cor={p > 0.5 ? A.hex : "#F4F4F2"} /><Fl x={-150 + 20 * p} y={42} s={0.94} r={4} cor={p > 0.5 ? A.hex : "#F4F4F2"} /><Fl x={-200 + 330 * p} y={42} s={0.94} r={8 * (1 - p) - 6 * p} o={1 - 0.4 * p} /><Fl x={-120 + 350 * p} y={42} s={0.94} r={6 * p} o={1 - 0.4 * p} /></g>;
/** Apagar: documento descendo para a lixeira (`p` 0–1). */
export const Apg: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fl x={0} y={-130 + 160 * p} s={1.05 - 0.35 * p} r={-8 + 12 * p} o={1 - 0.6 * p} /><path d="M-128 -20 H128 L104 190 H-104 Z" fill="#8E9096" /><path d="M-150 -24 H150 M-50 26 L-42 146 M0 26 V146 M50 26 L42 146" strokeWidth={20} />{p > 0.95 ? <g transform="translate(190 -90)"><circle r={62} fill={A.hex} /><path d="M-27 3 L-6 25 L31 -22" fill="none" strokeWidth={18} /></g> : null}</g>;
/** O cliente guarda você na memória: contato com coração (`p` 0–1). */
export const Lmb: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-320} y={-130} width={640} height={260} rx={40} fill="#F4F4F2" /><circle cx={-200} cy={0} r={86} fill="#2F3E6E" /><circle cx={-200} cy={-22} r={32} fill={DS.apoio.pele[0]} strokeWidth={9} /><path d="M-256 62 Q-250 18 -200 18 Q-150 18 -144 62 Q-172 84 -200 84 Q-228 84 -256 62 Z" fill="#F4F4F2" strokeWidth={9} /><Tx x={42} y={-18} s={62} cor={INK}>corretor</Tx><Tx x={42} y={62} s={62} cor={INK}>de confiança</Tx><g transform={`translate(268 -120) scale(${0.4 + 1.0 * p})`} opacity={0.2 + 0.8 * p}><path d="M0 52 C-80 0 -56 -58 -22 -50 Q-6 -46 0 -28 Q6 -46 22 -50 C56 -58 80 0 0 52 Z" fill={A.hex} /></g></g>;
/** Lembrança × empréstimo (`n` 0–2). */
export const Emp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-178 0)"><rect x={-160} y={-170} width={320} height={290} rx={12} fill="#8E9096" /><rect x={-128} y={-138} width={256} height={226} fill="#C9CDD4" strokeWidth={9} /><Rg x={0} y={-26} s={0.82} /><path d="M-60 120 L-96 184 M60 120 L96 184" strokeWidth={22} />{n > 0 ? <path d="M-140 -160 L140 110" stroke={DS.cor.alerta.hex} strokeWidth={30} /> : null}</g><g transform="translate(178 0)" opacity={n > 1 ? 1 : 0.35}><Rg x={0} y={-60} s={1.06} cor={n > 1 ? A.hex : "#C9CDD4"} /><path d="M120 60 Q110 156 0 156 Q-92 156 -108 92 m-34 44 l32 -46 l48 32" fill="none" stroke={n > 1 ? A.hex : "#8E9096"} strokeWidth={24} /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_renda - 1.1;
  const t3 = c.t_anos - 1.3;
  const t4 = c.p_onibus - 2.1;
  const t5 = c.p_documentos - 2.05;
  const t6 = c.v_necessario - 3.1;
  const t7 = c.a_senha - 2.7;
  const t8 = c.a_hora - 1.9;
  const t9 = c.a_conversa - 2.0;
  const t10 = c.a_fechou - 0.75;
  const t11 = c.a_desistiu - 0.8;
  const t12 = c.a_mensagem - 0.65;
  const t13 = c.a_mensagem + 2.7;
  const t14 = c.d_lembranca - 1.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 galeria", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_galeria, c.h_cachorro, c.h_cliente], punch: [{ at: c.h_galeria, s: 1.0 }, { at: c.h_cachorro, s: 1.0 }, { at: c.h_cliente, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Gal n={(t > 0.25 ? 1 : 0) + (t > c.h_cachorro - 0.2 ? 1 : 0) + (t > c.h_cliente - 1.5 ? 1 : 0)} d={prog(t, c.h_cliente - 0.9, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ABRA A GALERIA" size={72} />,
    },
    {
      id: "2 tem mais", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_renda, c.t_casamento], punch: [{ at: c.t_renda, s: 1.0 }, { at: c.t_casamento, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Grd n={[0, 1, 2, 3, 4].filter((i) => t > c.t_renda - 0.6 + i * 0.5).length} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="E TEM MAIS" cor="red" size={80} />,
    },
    {
      id: "3 dois anos", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_anos], punch: [{ at: c.t_anos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ant p={prog(t, c.t_anos - 0.9, 0.7, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="HÁ DOIS ANOS" cor="red" size={78} />,
    },
    {
      id: "4 onibus", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_onibus], punch: [{ at: c.p_onibus, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bus p={prog(t, t4, 2.4, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="FICOU NO ÔNIBUS" cor="red" size={66} />,
    },
    {
      id: "5 de todo mundo", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_documentos], punch: [{ at: c.p_documentos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prd n={[0, 1, 2, 3].filter((i) => t > c.p_documentos - 1.0 + i * 0.3).length} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NÃO FOI SÓ O SEU" cor="red" size={66} />,
    },
    {
      id: "6 duas regras", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_necessario, c.v_enquanto], punch: [{ at: c.v_necessario, s: 1.0 }, { at: c.v_enquanto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rgr n={(t > c.v_necessario - 0.5 ? 1 : 0) + (t > c.v_enquanto - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t6, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="A LEI PEDE DUAS" size={70} />,
    },
    {
      id: "7 pasta", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_senha], punch: [{ at: c.a_senha, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pst p={prog(t, c.a_senha - 0.9, 0.7, ease.inOut)} f={prog(t, c.a_senha - 0.1, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="PASTA COM SENHA" cor="green" size={66} />,
    },
    {
      id: "8 na hora", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_hora], punch: [{ at: c.a_hora, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Agora preciso</Tx><Tx y={80} s={92}>do seu RG.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="SÓ NA HORA DE USAR" cor="green" size={60} />,
    },
    {
      id: "9 conversa", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_conversa], punch: [{ at: c.a_conversa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cnv p={prog(t, t9 + 0.5, 1.4, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="TIRE DA CONVERSA" cor="green" size={66} />,
    },
    {
      id: "10 fechou", a: t10, b: t11, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_fechou], punch: [{ at: c.a_fechou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fch p={prog(t, c.a_fechou + 0.5, 0.9, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="FECHOU NEGÓCIO?" size={66} />,
    },
    {
      id: "11 desistiu", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_desistiu], punch: [{ at: c.a_desistiu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Apg p={prog(t, c.a_desistiu + 0.1, 0.6, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="DESISTIU? APAGUE" cor="green" size={64} />,
    },
    {
      id: "12 mensagem", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_mensagem], punch: [{ at: c.a_mensagem, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t12 + 0.05} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={70}>Seus documentos</Tx><Tx y={80} s={70}>já foram apagados.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="AVISE O CLIENTE" cor="green" size={66} />,
    },
    {
      id: "13 lembra", a: t13, b: t14, clima: "ganho", vin: 0.8, push: 0.015, hits: [t13 + 0.8], punch: [{ at: t13 + 0.8, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lmb p={prog(t, t13 + 0.3, 0.4, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="ELE VAI LEMBRAR" cor="green" size={66} />,
    },
    {
      id: "14 emprestimo", a: t14, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_lembranca, c.d_emprestimo], punch: [{ at: c.d_lembranca, s: 1.0 }, { at: c.d_emprestimo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Emp n={(t > c.d_lembranca - 0.35 ? 1 : 0) + (t > c.d_emprestimo - 0.15 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="É EMPRÉSTIMO" cor="green" size={78} />,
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
