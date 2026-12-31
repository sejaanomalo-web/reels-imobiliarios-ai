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
 * ATIVO-D0412-10 — "Quatro anos de aluguel, tudo de boca" (grade 12/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Casa à venda com gente → quatro anos → mandar sair → também vale → difícil provar → extrato, mensagens, data → escrever → fotos → assinar → avisar o inquilino → comprador → advogado → balões que se desencontram.
 * Casa e pessoas inventadas. Fontes na Parte A do roteiro.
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
/** Casa de frente (base em 0, ~420 × 390): `g` gente na janela, `v` vidro. */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string; g?: string; v?: string }> = ({ x, y, s = 1, k, g, v = "#F4F4F2" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-230} width={340} height={230} fill={k} /><path d="M-214 -224 L0 -390 L214 -224 Z" fill="#59606E" /><rect x={-96} y={-190} width={192} height={150} rx={10} fill={v} strokeWidth={12} />{g ? <g>{[[-42, 3, 1], [42, 1, 1], [0, 2, 0.72]].map(([q, p, e]) => <g key={q} transform={`translate(${q} -42) scale(${e})`}><circle cy={-86} r={27} fill={DS.apoio.pele[p]} strokeWidth={9} /><path d="M-42 0 Q-42 -56 0 -56 Q42 -56 42 0 Z" fill={g} strokeWidth={9} /></g>)}</g> : null}</g>;
/** Selo de certo (`c`) ou de errado (centro em 0). */
const Sel: React.FC<{ x: number; y: number; c: boolean; r?: number }> = ({ x, y, c, r = 44 }) => <g transform={`translate(${x} ${y}) scale(${r / 44})`}><circle r={44} fill={c ? A.hex : DS.cor.alerta.hex} strokeWidth={11} /><path d={c ? "M-19 2 l13 14 l25 -31" : "M-16 -16 L16 16 M16 -16 L-16 16"} fill="none" strokeWidth={12} /></g>;
/** Porta (base em 0, 170 × 300): `a` aberta. */
const Prt: React.FC<{ x: number; y: number; s?: number; k: string; a?: boolean }> = ({ x, y, s = 1, k, a }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-85} y={-300} width={170} height={300} rx={8} fill={a ? "#2C3444" : k} />{a ? <path d="M-85 -300 L34 -264 V26 L-85 0 Z" fill={k} /> : null}<circle cx={a ? 8 : 52} cy={-130} r={12} fill={INK} stroke="none" /></g>;
/** Balão de fala (centro em 0, `w` × `h`, bico em `b`). */
const Blo: React.FC<{ x: number; y: number; w: number; h?: number; k: string; b?: number }> = ({ x, y, w, h = 120, k, b = 0 }) => <path transform={`translate(${x} ${y})`} d={`M${-w / 2 + 22} ${-h / 2} H${w / 2 - 22} Q${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 22} V${h / 2 - 22} Q${w / 2} ${h / 2} ${w / 2 - 22} ${h / 2} H${b + 26} L${b} ${h / 2 + 42} L${b - 20} ${h / 2} H${-w / 2 + 22} Q${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 22} V${-h / 2 + 22} Q${-w / 2} ${-h / 2} ${-w / 2 + 22} ${-h / 2} Z`} fill={k} />;
/** Folha escrita (centro em 0, 260 × 340): `n` linhas prontas, `a` assinaturas. */
const Fol: React.FC<{ x: number; y: number; s?: number; k: string; n?: number; a?: number }> = ({ x, y, s = 1, k, n = 4, a = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-130} y={-170} width={260} height={340} rx={16} fill="#F4F4F2" /><rect x={-130} y={-170} width={260} height={56} rx={16} fill={k} />{[0, 1, 2, 3].map((i) => n > i ? <path key={i} d={`M-94 ${-74 + i * 44} H${i % 2 ? 40 : 90}`} stroke="#C9CDD4" strokeWidth={15} /> : null)}{[0, 1].map((i) => <g key={i}><path d={`M${-104 + i * 116} 136 h92`} stroke="#8E9096" strokeWidth={7} />{a > i ? <path d={`M${-96 + i * 116} 122 q16 -36 30 -4 t28 -6 t20 -2`} fill="none" strokeWidth={10} /> : null}</g>)}</g>;
/** Casa à venda com gente dentro: `n` 0–2. */
export const Vnd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-90} y={190} s={1.0} k={n > 1 ? "#6E86B0" : "#8E9096"} g={n > 1 ? "#2F3F66" : undefined} /><g opacity={n > 0 ? 1 : 0.3}><path d="M232 190 V-20" strokeWidth={26} /><rect x={134} y={-140} width={196} height={130} rx={14} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={232} y={-56} s={58} cor={INK}>vende</Tx></g></g>;
/** Quatro anos e nenhum papel: `n` 0–4 anos, `b` balões. */
export const Ans: React.FC<{ n: number; b: boolean }> = ({ n, b }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[1, 2, 3, 4].map((q, i) => <g key={q} transform={`translate(${-234 + i * 156} -110)`} opacity={n > i ? 1 : 0.3}><rect x={-66} y={-76} width={132} height={152} rx={14} fill="#F4F4F2" /><rect x={-66} y={-76} width={132} height={40} rx={14} fill="#6E86B0" /><Tx y={44} s={72} cor={INK}>{String(q)}</Tx></g>)}<g opacity={b ? 1 : 0.3}><Pes x={-190} y={194} s={0.68} k="#59606E" p={DS.apoio.pele[2]} /><Pes x={190} y={194} s={0.68} k="#6E86B0" p={DS.apoio.pele[4]} /><Blo x={0} y={76} w={210} h={92} k={b ? DS.cor.alerta.hex : "#C9CDD4"} b={-70} /><Tx y={94} s={52} cor={INK}>tá bom</Tx></g></g>;
/** Mandar sair: `n` 0–2. */
export const Sai: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Prt x={200} y={186} s={1.1} k="#C9CDD4" a={n > 1} /><Pes x={-190} y={190} s={1.2} k="#59606E" p={DS.apoio.pele[2]} /><g opacity={n > 0 ? 1 : 0.3}><rect x={-88} y={-196} width={130} height={160} rx={12} fill="none" stroke="#F4F4F2" strokeWidth={11} strokeDasharray="20 16" /><path d="M-64 -160 L18 -72 M18 -160 L-64 -72" stroke={DS.cor.alerta.hex} strokeWidth={18} /></g><g opacity={n > 1 ? 1 : 0.25}><path d="M-60 70 H70 m-40 -40 l40 40 l-40 40" fill="none" stroke={DS.cor.alerta.hex} strokeWidth={26} /></g></g>;
/** A palavra também vale: `n` 0–2. */
export const Val: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-172 -10)"><Blo x={0} y={-24} w={290} h={200} k={n > 0 ? A.hex : "#C9CDD4"} b={-60} /><Tx y={-6} s={62} cor={INK}>aluguel</Tx>{n > 0 ? <Sel x={132} y={-130} c r={46} /> : null}</g><g transform="translate(178 -6)" opacity={n > 1 ? 1 : 0.35}><path d="M0 -190 L126 -142 V-40 Q126 90 0 176 Q-126 90 -126 -40 V-142 Z" fill={n > 1 ? A.hex : "#C9CDD4"} /><Lar x={0} y={96} s={0.42} k="#F4F4F2" v="#6E86B0" /></g></g>;
/** Duas coisas ficam mais difíceis: `n` 0–2. */
export const Dif: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["pedir de volta", "provar"].map((a, i) => <g key={a} transform={`translate(0 ${-102 + i * 206})`} opacity={n > i ? 1 : 0.35}><rect x={-310} y={-90} width={620} height={180} rx={24} fill={n > i ? "#F4F4F2" : "#C9CDD4"} /><Sel x={-240} y={0} c={false} r={46} /><Tx x={52} y={22} s={62} cor={INK}>{a}</Tx></g>)}</g>;
/** Três provas: `n` 0–3. */
export const Prv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["extrato", "conversa", "entrada"].map((a, i) => <g key={a} transform={`translate(${-216 + i * 216} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-100} y={-190} width={200} height={380} rx={20} fill={n > i ? "#F4F4F2" : "#C9CDD4"} />{i === 0 ? <g>{[0, 1, 2, 3].map((q) => <g key={q}><path d={`M-68 ${-138 + q * 52} H4`} stroke="#C9CDD4" strokeWidth={14} /><path d={`M32 ${-138 + q * 52} H68`} stroke={A.hex} strokeWidth={16} /></g>)}</g> : i === 1 ? <g><rect x={-72} y={-150} width={110} height={56} rx={16} fill="#C9CDD4" strokeWidth={8} /><rect x={-38} y={-78} width={110} height={56} rx={16} fill={A.hex} strokeWidth={8} /><rect x={-72} y={-6} width={110} height={56} rx={16} fill="#C9CDD4" strokeWidth={8} /></g> : <g><rect x={-68} y={-140} width={136} height={150} rx={12} fill="#C9CDD4" strokeWidth={9} /><rect x={-68} y={-140} width={136} height={38} rx={12} fill="#6E86B0" strokeWidth={9} /><circle cy={-42} r={28} fill={A.hex} strokeWidth={9} /></g>}<Tx y={136} s={38} cor={INK}>{a}</Tx></g>)}</g>;
/** O papel que se escreve: `n` 0–4. */
export const Esv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-200} width={580} height={396} rx={20} fill="#F4F4F2" />{["valor", "dia", "reajuste", "conserto"].map((a, i) => <g key={a} transform={`translate(0 ${-146 + i * 98})`} opacity={n > i ? 1 : 0.25}><circle cx={-224} r={30} fill={n > i ? A.hex : "#C9CDD4"} strokeWidth={9} />{n > i ? <path d="M-238 0 l10 11 l19 -23" fill="none" strokeWidth={9} /> : null}<text x={-160} y={21} fontSize={60} fontWeight={800} fontFamily={F.sans} fill={INK} stroke="none">{a}</text></g>)}</g>;
/** Fotos dos cômodos: `n` 0–4. */
export const Fts: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2, 3].map((i) => <g key={i} transform={`translate(${-156 + (i % 2) * 312} ${-100 + Math.floor(i / 2) * 206}) rotate(${i % 2 ? 2 : -2})`} opacity={n > i ? 1 : 0.25}><rect x={-140} y={-90} width={280} height={180} rx={12} fill="#F4F4F2" /><rect x={-118} y={-70} width={236} height={124} rx={6} fill="#6E86B0" strokeWidth={8} />{i === 0 ? <path d="M-70 50 V6 H70 V50 M-50 6 V-24 H50 V6" fill="#C9CDD4" strokeWidth={9} /> : i === 1 ? <path d="M-80 50 V-2 H80 V50 M-60 -2 V-22 H-10 V-2" fill="#F4F4F2" strokeWidth={9} /> : i === 2 ? <path d="M-60 50 V-50 H0 V50 M20 50 V0 H80 V50" fill="#C9CDD4" strokeWidth={9} /> : <path d="M-50 40 H50 L36 10 H-36 Z M0 10 V-44" fill="#F4F4F2" strokeWidth={9} />}</g>)}</g>;
/** Os dois assinam: `n` 0–2. */
export const Asn: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={0} y={0} s={1.14} k={n > 1 ? A.hex : "#6E86B0"} a={n} /><Pes x={-248} y={190} s={0.86} k="#59606E" p={DS.apoio.pele[2]} /><Pes x={248} y={190} s={0.86} k="#6E86B0" p={DS.apoio.pele[4]} /></g>;
/** O comprador sabe que tem gente morando: `n` 0–1. */
export const Cmp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-140} y={190} s={0.9} k="#8E9096" g="#6E86B0" />{n > 0 ? <circle cx={-140} cy={90} r={118} fill="none" stroke={A.hex} strokeWidth={18} /> : null}<Pes x={214} y={190} s={1.06} k="#2F3F66" p={DS.apoio.pele[1]} /><g opacity={n > 0 ? 1 : 0.3}><Blo x={196} y={-142} w={230} h={92} k="#F4F4F2" b={20} /><Tx x={196} y={-124} s={50} cor={INK}>eu sei</Tx></g></g>;
/** Travou? Advogado: `n` 0–1. */
export const Adg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={-160} y={0} s={1.08} k="#C9CDD4" n={3} /><g transform="translate(180 0)" opacity={n > 0 ? 1 : 0.4}><Pes x={0} y={190} s={1.16} k="#2F3F66" p={DS.apoio.pele[3]} /><path d="M0 48 L-24 88 L0 176 L24 88 Z" fill={n > 0 ? A.hex : "#F4F4F2"} strokeWidth={9} /></g>{n > 0 ? <Sel x={-28} y={-160} c r={50} /> : null}</g>;
/** Combinado que se desencontra: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-216} y={190} s={0.96} k="#59606E" p={DS.apoio.pele[2]} /><Pes x={216} y={190} s={0.96} k="#6E86B0" p={DS.apoio.pele[4]} />{["era dia 5", "era dia 10"].map((a, i) => <g key={a} opacity={n > 0 ? 1 : 0.3}><Blo x={i ? 164 : -164} y={-144} w={300} h={108} k={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} b={i ? 40 : -40} /><Tx x={i ? 164 : -164} y={-127} s={50} cor={INK}>{a}</Tx></g>)}<g opacity={n > 1 ? 1 : 0.25}><Fol x={0} y={82} s={0.62} k={n > 1 ? A.hex : "#C9CDD4"} a={2} /></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_quatro - 0.7;
  const t3 = c.p_papel - 1.4;
  const t4 = c.v_vale - 1.5;
  const t5 = c.a_volta - 2.2;
  const t6 = c.a_extrato - 1.9;
  const t7 = c.a_escreva - 0.7;
  const t8 = c.a_fotos - 1.2;
  const t9 = c.a_assinam - 0.7;
  const t10 = c.a_anunciar - 0.4;
  const t11 = c.a_comprador - 0.6;
  const t12 = c.a_advogado - 1.8;
  const t13 = c.d_boca - 0.9;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 venda", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_vender, c.h_inquilino], punch: [{ at: c.h_vender, s: 1.0 }, { at: c.h_inquilino, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vnd n={(t > c.h_vender - 0.4 ? 1 : 0) + (t > c.h_inquilino - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="TEM GENTE DENTRO" size={72} />,
    },
    {
      id: "2 anos", a: t2, b: t3, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.t_quatro, c.t_boca], punch: [{ at: c.t_quatro, s: 1.0 }, { at: c.t_boca, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ans n={Math.min(4, Math.max(0, Math.floor((t - c.t_quatro + 0.4) / 0.28) + 1))} b={t > c.t_boca - 0.4} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NENHUM PAPEL" cor="red" size={84} />,
    },
    {
      id: "3 sair", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_papel, c.p_sair], punch: [{ at: c.p_papel, s: 1.0 }, { at: c.p_sair, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sai n={(t > c.p_papel - 0.4 ? 1 : 0) + (t > c.p_sair - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="É SÓ MANDAR SAIR?" cor="red" size={68} />,
    },
    {
      id: "4 vale", a: t4, b: t5, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_vale, c.v_protege], punch: [{ at: c.v_vale, s: 1.0 }, { at: c.v_protege, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Val n={(t > c.v_vale - 0.4 ? 1 : 0) + (t > c.v_protege - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t4, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="TAMBÉM VALE" cor="green" size={86} />,
    },
    {
      id: "5 dificil", a: t5, b: t6, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_volta, c.a_provar], punch: [{ at: c.a_volta, s: 1.0 }, { at: c.a_provar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dif n={(t > c.a_volta - 0.4 ? 1 : 0) + (t > c.a_provar - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="FICA MAIS DIFÍCIL" size={68} />,
    },
    {
      id: "6 provas", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_extrato, c.a_mensagens, c.a_data], punch: [{ at: c.a_extrato, s: 1.0 }, { at: c.a_mensagens, s: 1.0 }, { at: c.a_data, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prv n={(t > c.a_extrato - 0.3 ? 1 : 0) + (t > c.a_mensagens - 0.2 ? 1 : 0) + (t > c.a_data - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="1 · JUNTE" size={92} />,
    },
    {
      id: "7 escreva", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_escreva], punch: [{ at: c.a_escreva, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Esv n={Math.min(4, Math.max(0, Math.floor(prog(t, c.a_escreva + 1.3, 2.6) * 4.01)))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="2 · ESCREVA" size={88} />,
    },
    {
      id: "8 fotos", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_fotos], punch: [{ at: c.a_fotos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fts n={Math.min(4, Math.max(0, Math.floor((t - c.a_fotos + 0.5) / 0.35) + 1))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="3 · FOTOGRAFE" size={80} />,
    },
    {
      id: "9 assinam", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_assinam], punch: [{ at: c.a_assinam, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Asn n={(t > c.a_assinam - 0.3 ? 1 : 0) + (t > c.a_assinam ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="4 · ASSINEM" cor="green" size={88} />,
    },
    {
      id: "10 avise", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_anunciar + 1.6], punch: [{ at: c.a_anunciar + 1.6, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={c.a_anunciar - 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Quer comprar</Tx><Tx y={80} s={92}>primeiro?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="5 · AVISE QUEM MORA" size={64} />,
    },
    {
      id: "11 comprador", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_comprador], punch: [{ at: c.a_comprador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cmp n={t > c.a_comprador - 0.1 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="6 · CONTE LOGO" size={80} />,
    },
    {
      id: "12 advogado", a: t12, b: t13, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_advogado], punch: [{ at: c.a_advogado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Adg n={t > c.a_advogado - 0.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="TRAVOU?" size={100} />,
    },
    {
      id: "13 final", a: t13, b: tFim, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.d_boca, c.d_concordam], punch: [{ at: c.d_boca, s: 1.0 }, { at: c.d_concordam, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_boca - 0.4 ? 1 : 0) + (t > c.d_concordam - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="PONHA NO PAPEL" size={76} />,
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
