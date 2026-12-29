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
 * ATIVO-D0220-10 — "Quanto será que vale a minha casa?" (grade 20/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Churrasco → número com o prato na mão → três meses depois, porque você falou → ninguém pergunta à toa → devolver a pergunta, terça, vinte minutos → visita.
 * Convidado, casa e valor ilustrativos.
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
/** Casinha de frente (~230 × 250, chão em 0). */
const Csi: React.FC<{ cor?: string; ab?: number }> = ({ cor = "#F4F4F2", ab = 0 }) => <g><rect x={-100} y={-150} width={200} height={150} fill={cor} /><path d="M-128 -140 L0 -246 L128 -140 Z" fill="#59606E" /><rect x={-78} y={-116} width={54} height={50} fill="#3A4A60" strokeWidth={8} /><rect x={24} y={-116} width={54} height={50} fill="#3A4A60" strokeWidth={8} /><rect x={-28} y={-84} width={56} height={84} fill="#1B2433" strokeWidth={8} /><rect x={-28} y={-84} width={56 * (1 - 0.7 * ab)} height={84} fill="#8E9096" strokeWidth={8} /></g>;
/** Churrasqueira no quintal: `f` tempo da fumaça. */
export const Chur: React.FC<{ f: number }> = ({ f }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={26} fill="#3A4A60" /><path d="M-338 -150 Q0 -90 338 -150" fill="none" strokeWidth={8} />{[-250, -130, 0, 130, 250].map((x) => <circle key={x} cx={x} cy={-96 - Math.abs(x) * 0.1} r={17} fill="#F4F4F2" strokeWidth={7} />)}<g fill="none" stroke="#C9CDD4" strokeWidth={14}>{[-90, 0, 90].map((x, i) => <path key={x} d={`M${x} -34 q${18 * Math.sin(f * 3 + i)} -22 0 -44 q${-18 * Math.sin(f * 3 + i)} -22 0 -40`} opacity={0.75} />)}</g><path d="M-120 110 L-160 206 M120 110 L160 206" strokeWidth={16} /><path d="M-190 20 H190 Q176 140 0 140 Q-176 140 -190 20 Z" fill="#59606E" /><path d="M-206 12 H206" strokeWidth={18} />{[-120, 0, 120].map((x) => <g key={x}><path d={`M${x} -40 V30`} strokeWidth={8} /><rect x={x - 38} y={-24} width={76} height={34} rx={14} fill={DS.cor.alerta.hex} strokeWidth={8} /></g>)}</g>;
/** Prato na mão e o número solto: `p` 0–1. */
export const Pra: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><ellipse cx={-170} cy={90} rx={180} ry={56} fill="#F4F4F2" /><ellipse cx={-170} cy={80} rx={116} ry={32} fill="#C9CDD4" strokeWidth={8} /><path d="M-250 66 Q-240 6 -170 14 Q-96 20 -104 74 Q-170 96 -250 66 Z" fill={DS.cor.alerta.hex} /><path d="M-206 36 L-176 70 M-164 30 L-134 64" strokeWidth={8} /><g transform={`translate(${140 * p} ${-90 + 40 * (1 - p)}) scale(${0.5 + 0.5 * p})`} opacity={p}><rect x={-200} y={-86} width={400} height={156} rx={34} fill={DS.cor.alerta.hex} /><path d="M-120 66 L-176 120 L-60 70 Z" fill={DS.cor.alerta.hex} /><Tx y={24} s={86} cor={INK}>600 mil</Tx></g></g>;
/** Três folhas do calendário: `n` 0–3. */
export const Fls: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[1, 2, 3].map((m, i) => { const q = Math.max(0, Math.min(1, n - i)); return q < 0.02 ? null : <g key={m} transform={`translate(${-226 + i * 226} ${-60 * (1 - q)}) rotate(${(i - 1) * 4})`} opacity={q}><rect x={-102} y={-150} width={204} height={290} rx={20} fill="#F4F4F2" /><path d="M-102 -80 V-130 Q-102 -150 -82 -150 H82 Q102 -150 102 -130 V-80 Z" fill="#59606E" /><Tx y={-94} s={48} cor="#F4F4F2">mês</Tx><Tx y={78} s={150} cor={INK}>{String(m)}</Tx></g>; })}</g>;
/** Balão que vira do avesso: `p` 0 = pergunta, 1 = o que ela esconde. */
export const Virab: React.FC<{ p: number }> = ({ p }) => { const v = p > 0.5; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`scale(${Math.max(0.03, Math.abs(Math.cos(Math.PI * p)))} 1)`}><rect x={-345} y={-170} width={690} height={300} rx={40} fill={v ? A.hex : "#F4F4F2"} /><path d="M-60 126 L0 200 L60 126" fill={v ? A.hex : "#F4F4F2"} />{v ? <g><Tx y={-34} s={88} cor={DS.cor.acento.ink}>tô pensando</Tx><Tx y={72} s={88} cor={DS.cor.acento.ink}>em vender</Tx></g> : <Tx y={18} s={84} cor={INK}>quanto vale?</Tx>}</g></g>; };
/** Duas saídas para a pergunta: `n` 0–2 acesas. */
export const Esc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["quer vender?", "é curiosidade?"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-106 + i * 212})`}><rect x={-345} y={-90} width={690} height={180} rx={34} fill={on ? (i === 0 ? A.hex : "#F4F4F2") : "#59606E"} /><Tx y={28} s={80} cor={on ? (i === 0 ? DS.cor.acento.ink : INK) : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Folha da agenda: `p` 0–1 confirma os 20 minutos. */
export const Conv: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-205} width={580} height={410} rx={34} fill="#F4F4F2" /><path d="M-290 -90 V-171 Q-290 -205 -256 -205 H256 Q290 -205 290 -171 V-90 Z" fill={A.hex} /><path d="M-170 -236 V-176 M170 -236 V-176" strokeWidth={20} /><Tx y={-116} s={86} cor={DS.cor.acento.ink}>terça</Tx><g opacity={p} transform={`translate(0 ${30 * (1 - p)})`}><Tx y={66} s={128} cor={INK}>20 min</Tx><Tx y={156} s={58} cor="#59606E">na casa dele</Tx></g></g>;
/** Casas vendidas na região: `n` 0–3. */
export const Vnd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-345 150 H345" strokeWidth={14} />{[0, 1, 2].map((i) => { const q = Math.max(0, Math.min(1, n - i)); return <g key={i} transform={`translate(${-232 + i * 232} 144) scale(0.86)`}><Csi cor={q > 0.5 ? "#F4F4F2" : "#8E9096"} />{q > 0.02 ? <g transform={`translate(0 -190) rotate(-6) scale(${1.4 - 0.4 * q})`} opacity={q}><rect x={-124} y={-46} width={248} height={92} rx={18} fill={A.hex} /><Tx y={20} s={58} cor={DS.cor.acento.ink}>vendida</Tx></g> : null}</g>; })}</g>;
/** A casa olhada de perto: `l` 0–1 lupa passando, `v` 0–1 etiqueta de valor. */
export const Fren: React.FC<{ l: number; v: number }> = ({ l, v }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-345 190 H345" strokeWidth={14} /><g transform="translate(-90 184) scale(1.5)"><Csi /></g><g transform={`translate(${-190 + 210 * l} ${-20 + 70 * l})`}><circle r={82} fill={aa(0.25)} stroke={INK} strokeWidth={34} /><circle r={82} fill="none" stroke={A.hex} strokeWidth={16} /><path d="M60 60 L122 122" strokeWidth={34} /></g><g opacity={v} transform={`translate(226 ${-120 + 30 * (1 - v)})`}><rect x={-120} y={-62} width={240} height={124} rx={26} fill={A.hex} /><Tx y={24} s={76} cor={DS.cor.acento.ink}>valor</Tx></g></g>;
/** Desfecho: `a` 0–1 número riscado, `b` 0–1 porta aberta. */
export const Par: React.FC<{ a: number; b: number }> = ({ a, b }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-178 0)"><rect x={-164} y={-200} width={328} height={400} rx={28} fill="#59606E" /><Tx y={-30} s={74} cor="#F4F4F2">600 mil</Tx><path d="M-138 -54 L-138 -54" /><path d={`M-140 -20 L${-140 + 280 * a} ${-20 - 70 * a}`} stroke={DS.cor.alerta.hex} strokeWidth={20} /><Tx y={150} s={58} cor="#F4F4F2">promessa</Tx></g><g transform="translate(178 0)" opacity={0.4 + 0.6 * b}><rect x={-164} y={-200} width={328} height={400} rx={28} fill={b > 0.5 ? A.hex : "#59606E"} /><g transform="translate(0 84) scale(1.02)"><Csi ab={b} /></g><Tx y={164} s={62} cor={b > 0.5 ? DS.cor.acento.ink : "#F4F4F2"}>visita</Tx></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_casa - 2.0;
  const t3 = c.t_numero - 0.9;
  const t4 = c.p_meses - 0.6;
  const t5 = c.p_vender - 0.35;
  const t6 = c.p_falou - 0.7;
  const t7 = c.v_ninguem - 0.5;
  const t8 = c.a_devolva - 1.7;
  const t9 = c.a_pensando - 0.85;
  const t10 = c.a_mesa - 1.4;
  const t11 = c.a_fundo - 0.8;
  const t12 = c.a_terca - 1.2;
  const t13 = c.a_leve - 0.3;
  const t14 = c.a_valor - 1.5;
  const t15 = c.d_promessa - 2.3;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 churrasco", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_churrasco], punch: [{ at: c.h_churrasco, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Chur f={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="SÁBADO" size={76} />,
      flash: c.h_churrasco - 0.05,
    },
    {
      id: "2 a pergunta", a: t2, b: t3, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_casa], punch: [{ at: c.h_casa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={72}>Quanto será que</Tx><Tx y={80} s={72}>vale a minha casa?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="SEMPRE TEM UM" size={70} />,
    },
    {
      id: "3 o número", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_numero, c.t_prato, c.t_seiscentos], punch: [{ at: c.t_numero, s: 1.0 }, { at: c.t_prato, s: 1.0 }, { at: c.t_seiscentos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 648)"><Pra p={prog(t, c.t_seiscentos - 0.4, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={gesto(t, t3, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="COM O PRATO NA MÃO" cor="red" size={62} />,
    },
    {
      id: "4 três meses", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_meses], punch: [{ at: c.p_meses, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Fls n={3 * prog(t, t4 + 0.05, 0.9, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="O TEMPO PASSA" size={70} />,
    },
    {
      id: "5 quer vender", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_vender], punch: [{ at: c.p_vender, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Quero vender</Tx><Tx y={80} s={92}>por 600 mil.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ELE VOLTOU" cor="red" size={72} />,
    },
    {
      id: "6 você falou", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_falou], punch: [{ at: c.p_falou, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><g transform="scale(0.98)"><Cartao k="VOCÊ FALOU!" on={false} s={88} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="E A CULPA É SUA" cor="red" size={66} />,
    },
    {
      id: "7 à toa", a: t7, b: t8, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.v_ninguem, c.v_toa], punch: [{ at: c.v_ninguem, s: 1.02 }, { at: c.v_toa, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Virab p={prog(t, c.v_toa - 0.75, 0.45, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="O QUE ELA ESCONDE" cor="green" size={64} />,
    },
    {
      id: "8 devolva", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_devolva], punch: [{ at: c.a_devolva, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NÃO DÊ O NÚMERO" on={false} s={64} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="DEVOLVA A PERGUNTA" size={62} />,
    },
    {
      id: "9 duas saídas", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_pensando, c.a_curiosidade], punch: [{ at: c.a_pensando, s: 1.02 }, { at: c.a_curiosidade, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Esc n={(t > c.a_pensando - 0.2 ? 1 : 0) + (t > c.a_curiosidade - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="PERGUNTE ASSIM" cor="green" size={70} />,
    },
    {
      id: "10 volte para a mesa", a: t10, b: t11, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_mesa], punch: [{ at: c.a_mesa, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Chur f={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="CURIOSIDADE? TUDO BEM" size={58} />,
    },
    {
      id: "11 respirou fundo", a: t11, b: t12, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_fundo], punch: [{ at: c.a_fundo, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><g transform="scale(0.98)"><Cartao k="É AGORA" on={true} s={120} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="RESPIROU FUNDO?" cor="green" size={66} />,
    },
    {
      id: "12 terça", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_terca], punch: [{ at: c.a_terca, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 668)"><Conv p={prog(t, c.a_terca + 0.15, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="MARQUE ALI MESMO" cor="green" size={66} />,
    },
    {
      id: "13 vendidas no bairro", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_leve], punch: [{ at: c.a_leve, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Vnd n={3 * prog(t, c.a_leve + 0.2, 1.2, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="LEVE O DO BAIRRO DELE" size={58} />,
    },
    {
      id: "14 olhando a casa", a: t14, b: t15, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_valor, c.a_olhando], punch: [{ at: c.a_valor, s: 1.02 }, { at: c.a_olhando, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Fren l={prog(t, t14 + 0.1, 1.6, ease.inOut)} v={prog(t, c.a_valor - 0.2, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="OLHANDO PARA A CASA" cor="green" size={60} />,
    },
    {
      id: "15 promessa ou visita", a: t15, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_promessa, c.d_visita], punch: [{ at: c.d_promessa, s: 1.02 }, { at: c.d_visita, s: 1.02 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Par a={prog(t, c.d_promessa - 0.4, 0.35, ease.out)} b={prog(t, c.d_visita - 0.4, 0.35, ease.out)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="NÚMERO OU PERGUNTA?" cor="green" size={60} />,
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
