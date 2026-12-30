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
 * ATIVO-D0319-10 — "O carro da semana errada" (grade 19/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Aprovado, carro e casa indo embora → já é meu → banco com a lupa → parcela em sessenta vezes → troféu × foto → a foto muda → mensagem → três nãos → fiador → emprego → conta em dia → ligação ao banco → pergunta → data da assinatura → carro espera, casa não.
 * Cena de exemplo, documentos ilustrativos. Fontes na Parte A do roteiro.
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
/** Carro de lado (~330 × 170, rodas em 0): `lc` laço no teto. */
const Car: React.FC<{ x: number; y: number; s?: number; cor?: string; lc?: boolean }> = ({ x, y, s = 1, cor = "#F4F4F2", lc }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-165 -28 V-82 Q-160 -100 -120 -104 L-78 -160 H52 L104 -104 Q160 -98 165 -70 V-28 Z" fill={cor} /><path d="M-92 -106 L-62 -142 H-16 V-106 Z M8 -106 V-142 H42 L76 -106 Z" fill="#59606E" strokeWidth={9} />{[-92, 92].map((k) => <g key={k}><circle cx={k} cy={-26} r={36} fill={INK} strokeWidth={0} /><circle cx={k} cy={-26} r={15} fill="#C9CDD4" strokeWidth={0} /></g>)}{lc ? <g transform="translate(-14 -164)"><path d="M0 0 C-60 -56 -84 -10 0 0 C60 -56 84 -10 0 0 Z" fill={DS.cor.alerta.hex} strokeWidth={10} /><circle r={11} fill={DS.cor.alerta.hex} strokeWidth={8} /></g> : null}</g>;
/** Casinha de frente (~250 × 260, base em 0). */
const Lar: React.FC<{ x: number; y: number; s?: number; cor?: string; on?: boolean }> = ({ x, y, s = 1, cor = "#F4F4F2", on }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-105} y={-150} width={210} height={150} fill={cor} /><path d="M-136 -146 L0 -256 L136 -146 Z" fill={on ? A.hex : "#8E9096"} /><rect x={-26} y={-88} width={52} height={88} fill={INK} strokeWidth={0} />{[-70, 70].map((k) => <rect key={k} x={k - 22} y={-112} width={44} height={46} fill="#59606E" strokeWidth={9} />)}</g>;
/** Banco de frente (~300 × 250, base em 0). */
const Bnc: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-160 -160 L0 -250 L160 -160 Z" fill="#C9CDD4" />{[-106, -36, 36, 106].map((k) => <rect key={k} x={k - 19} y={-156} width={38} height={118} fill="#F4F4F2" strokeWidth={10} />)}<rect x={-164} y={-38} width={328} height={38} fill="#C9CDD4" /></g>;
/** Pessoa chapada (~160 × 280, base em 0). */
const Pes: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-226} r={54} fill={DS.apoio.pele[0]} /><path d="M-78 0 V-90 Q-78 -160 0 -160 Q78 -160 78 -90 V0 Z" fill={cor} /></g>;
/** Aprovado, carro novo e a casa se afastando: `n` 0–2; `f` 0–1 a casa foge. */
export const Tri: React.FC<{ n: number; f: number }> = ({ n, f }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-196 -118) rotate(-5)"><rect x={-146} y={-70} width={292} height={134} rx={18} fill={A.hex} /><Tx y={20} s={58} cor={INK}>aprovado</Tx></g><path d="M-345 186 H345" stroke="#8E9096" strokeWidth={14} />{n > 0 ? <Car x={-168} y={180} s={1.02} lc /> : null}<g opacity={1 - 0.35 * f}><Lar x={168 + 44 * f} y={180} s={1.2 - 0.22 * f} /></g>{f > 0.3 ? <path d="M62 60 H20 M74 104 H12 M62 148 H20" stroke={DS.cor.alerta.hex} strokeWidth={16} opacity={f} /> : null}</g>;
/** Banco olhando a ficha com a lupa (`p` 0–1). */
export const Olh: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Bnc x={-178} y={176} s={1.05} /><g transform="translate(180 -4)"><rect x={-140} y={-184} width={280} height={366} rx={18} fill="#F4F4F2" /><Tx y={-112} s={66} cor={INK}>ficha</Tx>{[-60, -8, 44, 96, 142].map((y, i) => <path key={y} d={`M-100 ${y} H${i % 2 ? 44 : 96}`} stroke="#C9CDD4" strokeWidth={17} />)}</g><g transform={`translate(${60 + 130 * p} ${-90 + 110 * p})`}><circle r={78} fill="none" stroke="#F4F4F2" strokeWidth={30} /><circle r={78} fill="none" stroke={INK} strokeWidth={14} /><path d="M56 58 L122 128" stroke={INK} strokeWidth={36} /><path d="M58 60 L120 126" stroke={A.hex} strokeWidth={18} /></g></g>;
/** A linha nova na ficha: `p` 0–1. */
export const Par: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-320} y={-200} width={640} height={390} rx={26} fill="#F4F4F2" />{["salário", "aluguel"].map((a, i) => <g key={a} transform={`translate(0 ${-128 + i * 92})`}><Tx x={-180} y={18} s={52} cor="#59606E">{a}</Tx><path d="M-30 0 H260" stroke="#C9CDD4" strokeWidth={20} /></g>)}<g transform={`translate(${(1 - p) * 90} 96)`} opacity={0.25 + 0.75 * p}><rect x={-290} y={-72} width={580} height={140} rx={22} fill={p > 0.5 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={-120} y={22} s={64} cor={INK}>carro</Tx><Tx x={140} y={30} s={92} cor={INK}>60x</Tx></g></g>;
/** Troféu × foto (`n` 0–2). */
export const Trf: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-180 0)" opacity={n > 1 ? 0.5 : 1}><rect x={-160} y={-195} width={320} height={384} rx={26} fill="#59606E" /><path d="M-62 -130 H62 V-60 Q62 16 0 24 Q-62 16 -62 -60 Z M-62 -108 H-104 Q-104 -30 -52 -26 M62 -108 H104 Q104 -30 52 -26 M0 24 V78 M-56 84 H56 V124 H-56 Z" fill="#C9CDD4" />{n > 0 ? <path d="M-120 146 L120 -152" stroke={DS.cor.alerta.hex} strokeWidth={28} /> : null}</g><g transform="translate(180 0) rotate(3)" opacity={n > 1 ? 1 : 0.4}><rect x={-150} y={-195} width={300} height={384} rx={12} fill="#F4F4F2" /><rect x={-122} y={-166} width={244} height={234} fill={n > 1 ? A.hex : "#C9CDD4"} strokeWidth={10} /><g transform="translate(0 66)"><Pes x={0} y={0} s={0.72} cor="#6E7480" /></g><Tx y={134} s={43} cor={INK}>naquele dia</Tx></g></g>;
/** A foto muda e a resposta muda junto: `p` 0–1. */
export const Mud: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-196 0) rotate(-3)"><rect x={-140} y={-185} width={280} height={360} rx={12} fill="#F4F4F2" /><rect x={-114} y={-158} width={228} height={236} fill="#C9CDD4" strokeWidth={10} /><g transform="translate(0 76)"><Pes x={-30 * p} y={0} s={0.62} cor="#6E7480" /></g>{p > 0.03 ? <g opacity={p}><Car x={48} y={74} s={0.36} /></g> : null}<Tx y={142} s={50} cor={INK}>a renda</Tx></g><path d="M-30 0 H44 m-28 -28 l28 28 l-28 28" fill="none" stroke="#F4F4F2" strokeWidth={22} /><g transform={`translate(202 0) rotate(${-6 * p})`}><rect x={-134} y={-110} width={268} height={210} rx={24} fill={p > 0.5 ? DS.cor.alerta.hex : A.hex} /><Tx y={p > 0.5 ? 52 : 18} s={p > 0.5 ? 170 : 54} cor={INK}>{p > 0.5 ? "?" : "aprovado"}</Tx></g></g>;
/** Três coisas que esperam (`n` 0–3). */
export const Tns: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["carro", "móvel", "dinheiro"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(${-230 + i * 230} 0)`} opacity={on ? 1 : 0.45}><rect x={-106} y={-190} width={212} height={375} rx={24} fill="#F4F4F2" />{i === 0 ? <Car x={0} y={20} s={0.56} cor="#C9CDD4" /> : i === 1 ? <g transform="translate(0 -30)"><path d="M-74 -46 Q-74 -76 -44 -76 H44 Q74 -76 74 -46 V2 H-74 Z" fill="#8E9096" /><path d="M-88 -14 H-58 V20 H58 V-14 H88 V56 H-88 Z" fill="#C9CDD4" /></g> : <g transform="translate(0 -30)"><rect x={-80} y={-56} width={160} height={104} rx={12} fill="#C9CDD4" /><circle cy={-4} r={30} fill="#F4F4F2" strokeWidth={9} /><Tx y={14} s={46} cor={INK}>$</Tx></g>}{on ? <path d="M-78 48 L78 -116" stroke={DS.cor.alerta.hex} strokeWidth={26} /> : null}<Tx y={144} s={46} cor={INK}>{a}</Tx></g>; })}</g>;
/** Contrato de outra pessoa: assinatura de fiador riscada (`p` 0–1). */
export const Fia: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-200} width={600} height={388} rx={24} fill="#F4F4F2" /><Tx y={-120} s={58} cor={INK}>contrato do primo</Tx><path d="M-250 -66 H250 M-250 -20 H170" stroke="#C9CDD4" strokeWidth={18} /><path d="M-230 86 Q-196 20 -170 74 T-104 64 T-34 72 T40 58" fill="none" stroke="#59606E" strokeWidth={14} /><path d="M-250 112 H120" stroke={INK} strokeWidth={9} /><Tx x={-66} y={164} s={46} cor="#59606E">fiador</Tx>{p > 0.03 ? <g transform={`translate(190 62) scale(${1.4 - 0.4 * p})`} opacity={p}><circle r={80} fill={DS.cor.alerta.hex} /><path d="M-34 -34 L34 34 M34 -34 L-34 34" strokeWidth={26} /></g> : null}</g>;
/** Dois crachás: troca de emprego com aviso (`p` 0–1). */
export const Crh: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["emprego", -186], ["outro", 186]] as [string, number][]).map(([a, x], i) => <g key={a} transform={`translate(${x} 10) rotate(${i ? 4 : -4})`} opacity={i ? 0.5 + 0.5 * p : 1}><path d="M-40 -150 L0 -206 L40 -150" fill="none" stroke="#C9CDD4" strokeWidth={16} /><rect x={-132} y={-150} width={264} height={324} rx={22} fill={i && p > 0.5 ? DS.cor.alerta.hex : "#F4F4F2"} /><g transform="translate(0 62)"><Pes x={0} y={0} s={0.6} cor={i ? "#59606E" : "#6E7480"} /></g><Tx y={138} s={52} cor={INK}>{a}</Tx></g>)}<g transform={`scale(${0.8 + 0.2 * p})`}><circle r={52} fill="#F4F4F2" /><path d="M-22 0 H22 m-18 -18 l18 18 l-18 18" fill="none" strokeWidth={15} /></g></g>;
/** Contas pagas no dia (`n` 0–3). */
export const Emd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["luz", "cartão", "aluguel"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(${-230 + i * 230} 0)`}><rect x={-104} y={-185} width={208} height={365} rx={18} fill="#F4F4F2" /><Tx y={-110} s={44} cor={INK}>{a}</Tx><path d="M-66 -66 H66 M-66 -28 H30" stroke="#C9CDD4" strokeWidth={15} /><circle cy={78} r={62} fill={on ? A.hex : "#C9CDD4"} /><path d="M-26 78 l19 20 l36 -44" fill="none" strokeWidth={18} opacity={on ? 1 : 0.3} /></g>; })}</g>;
/** Ligação do cliente para o banco: `p` 0–1; `t` anda as ondas. */
export const Tel: React.FC<{ p: number; t: number }> = ({ p, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Bnc x={176} y={172} s={1.0} /><g transform="translate(-200 0) rotate(-6)"><rect x={-104} y={-195} width={208} height={380} rx={34} fill={INK} stroke="#F4F4F2" strokeWidth={14} /><rect x={-78} y={-150} width={156} height={230} rx={10} fill="#F4F4F2" strokeWidth={8} /><Tx y={-30} s={42} cor={INK}>banco</Tx><circle cy={128} r={32} fill={A.hex} strokeWidth={9} /></g>{[0, 1, 2].map((i) => <path key={i} d={`M${-60 + i * 44} ${-70 - i * 14} q28 ${50 + i * 14} 0 ${100 + i * 28}`} fill="none" stroke={p > 0.5 ? A.hex : "#8E9096"} strokeWidth={17} opacity={0.35 + 0.65 * Math.abs(Math.sin(t * 3 - i * 0.7))} />)}</g>;
/** Calendário até a assinatura: `n` dias riscados 0–6; `p` 0–1 acende o dia. */
export const Cal: React.FC<{ n: number; p: number }> = ({ n, p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-180} width={660} height={370} rx={26} fill="#F4F4F2" /><path d="M-330 -154 Q-330 -180 -304 -180 H304 Q330 -180 330 -154 V-92 H-330 Z" fill="#8E9096" />{[-190, 190].map((x) => <path key={x} d={`M${x} -206 V-152`} strokeWidth={24} />)}<Tx y={-112} s={50} cor={INK}>até assinar</Tx>{Array.from({ length: 8 }, (_, i) => { const x = -240 + (i % 4) * 160, y = -28 + Math.floor(i / 4) * 134, u = i === 7; return <g key={i} transform={`translate(${x} ${y})`}><rect x={-64} y={-50} width={128} height={102} rx={16} fill={u && p > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={9} />{u ? <path d="M-34 14 Q-20 -30 -6 6 T22 4 T38 -8" fill="none" strokeWidth={12} /> : n > i ? <path d="M-28 -22 L28 24 M28 -22 L-28 24" stroke="#59606E" strokeWidth={14} /> : null}</g>; })}</g>;
/** Carro que espera × casa que vai embora: `n` 0–2; `f` 0–1. */
export const Esp: React.FC<{ n: number; f: number }> = ({ n, f }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-345 150 H345" stroke="#8E9096" strokeWidth={14} /><g opacity={n > 0 ? 1 : 0.5}><Car x={-180} y={144} s={0.98} /><g transform="translate(-180 -110)"><rect x={-130} y={-52} width={260} height={96} rx={20} fill="#F4F4F2" /><Tx y={16} s={50} cor={INK}>1 mês</Tx></g></g><Lar x={170 + 30 * f} y={144} s={1.16 - 0.1 * f} on={n > 1} />{f > 0.05 ? <path d="M36 40 H-6 M44 84 H-14 M36 128 H-6" stroke={DS.cor.alerta.hex} strokeWidth={16} opacity={f} /> : null}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_feliz - 0.8;
  const t3 = c.p_banco - 0.75;
  const t4 = c.p_parcela - 1.9;
  const t5 = c.v_trofeu - 1.0;
  const t6 = c.v_muda - 1.15;
  const t7 = c.a_aviso - 2.95;
  const t8 = c.a_carro - 0.65;
  const t9 = c.a_fiador - 0.65;
  const t10 = c.a_emprego - 1.25;
  const t11 = c.a_contas - 0.95;
  const t12 = c.a_ligue - 1.45;
  const t13 = c.a_ligue + 1.25;
  const t14 = c.a_data - 1.0;
  const t15 = c.d_mes - 1.35;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 aprovado", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_credito + 0.9, c.h_carro, c.h_casa], punch: [{ at: c.h_credito + 0.9, s: 1.0 }, { at: c.h_carro, s: 1.0 }, { at: c.h_casa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tri n={t > c.h_carro - 0.35 ? 1 : 0} f={prog(t, c.h_casa - 0.1, 0.7, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="CRÉDITO APROVADO" cor="green" size={66} />,
    },
    {
      id: "2 meu", a: t2, b: t3, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_meu], punch: [{ at: c.t_meu, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t2 + 0.5} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={108}>Aprovou!</Tx><Tx y={80} s={108}>Já é meu.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ELE COMEMOROU" size={72} />,
    },
    {
      id: "3 banco", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_banco], punch: [{ at: c.p_banco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Olh p={prog(t, t3 + 0.5, 1.0, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O BANCO OLHA DE NOVO" size={58} />,
    },
    {
      id: "4 parcela", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_parcela], punch: [{ at: c.p_parcela, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Par p={prog(t, c.p_parcela - 0.35, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="PARCELA NOVA" cor="red" size={80} />,
      flash: c.p_parcela,
    },
    {
      id: "5 foto", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_trofeu, c.v_foto], punch: [{ at: c.v_trofeu, s: 1.0 }, { at: c.v_foto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trf n={(t > c.v_trofeu - 0.3 ? 1 : 0) + (t > c.v_foto - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t5, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="É UMA FOTO" cor="green" size={84} />,
    },
    {
      id: "6 muda", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_muda], punch: [{ at: c.v_muda, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mud p={prog(t, c.v_muda - 0.3, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="MUDOU A FOTO?" cor="red" size={74} />,
    },
    {
      id: "7 aviso", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_aviso], punch: [{ at: c.a_aviso, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t7 + 0.9} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={80}>Até assinar,</Tx><Tx y={80} s={80}>me avise antes.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="MANDE NO MESMO DIA" cor="green" size={62} />,
    },
    {
      id: "8 nada", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_carro, c.a_movel, c.a_emprestimo], punch: [{ at: c.a_carro, s: 1.0 }, { at: c.a_movel, s: 1.0 }, { at: c.a_emprestimo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tns n={(t > c.a_carro - 0.3 ? 1 : 0) + (t > c.a_movel - 0.3 ? 1 : 0) + (t > c.a_emprestimo - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="NADA PARCELADO" cor="red" size={72} />,
    },
    {
      id: "9 fiador", a: t9, b: t10, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_fiador], punch: [{ at: c.a_fiador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fia p={prog(t, c.a_fiador - 0.15, 0.22, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="NEM FIADOR" cor="red" size={86} />,
    },
    {
      id: "10 emprego", a: t10, b: t11, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_emprego], punch: [{ at: c.a_emprego, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Crh p={prog(t, c.a_emprego - 0.4, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="EMPREGO? AVISE" size={74} />,
    },
    {
      id: "11 contas", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_contas], punch: [{ at: c.a_contas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Emd n={[0, 1, 2].filter((i) => t > c.a_contas - 0.45 + i * 0.22).length} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="CONTAS NO DIA" cor="green" size={78} />,
    },
    {
      id: "12 ligue", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_ligue], punch: [{ at: c.a_ligue, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tel p={prog(t, c.a_ligue - 0.35, 0.3)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="LIGUE ANTES" cor="green" size={84} />,
    },
    {
      id: "13 pergunta", a: t13, b: t14, clima: "pergunta", vin: 0.8, push: 0.015, hits: [t13 + 1.2], punch: [{ at: t13 + 1.2, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t13 + 0.3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Isso muda a</Tx><Tx y={80} s={98}>aprovação?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="PERGUNTE" size={86} />,
    },
    {
      id: "14 data", a: t14, b: t15, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_data], punch: [{ at: c.a_data, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cal n={[0, 1, 2, 3, 4, 5, 6].filter((i) => t > c.a_data + 0.9 + i * 0.25).length} p={prog(t, c.a_data - 0.35, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="TEM DATA PARA ACABAR" cor="green" size={60} />,
    },
    {
      id: "15 espera", a: t15, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_mes, c.d_casa], punch: [{ at: c.d_mes, s: 1.0 }, { at: c.d_casa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Esp n={(t > c.d_mes - 0.8 ? 1 : 0) + (t > c.d_casa - 0.3 ? 1 : 0)} f={prog(t, c.d_casa - 0.2, 0.8, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="QUEM ESPERA?" cor="green" size={78} />,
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
