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
 * ATIVO-D0305-21 — "Um mês de graça sai mais barato" (grade 05/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Pedido de desconto → mês de graça → dois mil por trinta meses → seis mil contra dois mil → reajuste sobre o valor cheio → mudança apertada → folha para o dono → linha no contrato → o que continua valendo → pintura como troca → para quem não serve → desconto repete, mês acaba.
 * Valores ilustrativos, sem reajuste. Fontes na Parte A do roteiro.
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
/** Folha do primeiro mês: `p` 0–1 acende. */
export const Mes: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-230} y={-190} width={460} height={390} rx={34} fill="#F4F4F2" /><path d="M-230 -92 V-156 Q-230 -190 -196 -190 H196 Q230 -190 230 -156 V-92 Z" fill={p > 0.5 ? A.hex : "#59606E"} /><path d="M-120 -222 V-156 M120 -222 V-156" strokeWidth={24} /><Tx y={-116} s={58} cor={p > 0.5 ? INK : "#C9CDD4"}>1º mês</Tx><Tx y={86} s={p > 0.5 ? 130 : 92} cor={INK}>{p > 0.5 ? "R$ 0" : "R$ 2 mil"}</Tx></g>;
/** Aluguel e prazo (`n` 0–2). */
export const Alp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["aluguel", "R$ 2 mil"], ["contrato", "30 meses"]] as [string, string][]).map(([x, y], i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-102 + i * 204})`}><rect x={-330} y={-90} width={660} height={180} rx={34} fill={on ? (i ? "#F4F4F2" : A.hex) : "#59606E"} /><Tx y={-22} s={50} cor={on ? INK : "#C9CDD4"}>{x}</Tx><Tx y={60} s={84} cor={on ? INK : "#C9CDD4"}>{y}</Tx></g>; })}</g>;
/** Pilha de notas de `q` maços. */
const Pil: React.FC<{ q: number; cor: string }> = ({ q, cor }) => <g>{Array.from({ length: q }, (_, i) => <g key={i} transform={`translate(${i % 2 ? 6 : -6} ${-i * 46})`}><rect x={-120} y={-42} width={240} height={42} rx={9} fill={cor} strokeWidth={10} /><path d="M-30 -42 V0 M30 -42 V0" strokeWidth={8} /></g>)}</g>;
/** Seis mil contra dois mil: `a` e `b` 0–1 crescem as pilhas. */
export const Plh: React.FC<{ a: number; b: number }> = ({ a, b }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-180 110)"><Pil q={Math.max(1, Math.round(6 * a))} cor={DS.cor.alerta.hex} /><Tx y={66} s={62} cor="#F4F4F2">{a > 0.9 ? "R$ 6 mil" : "…"}</Tx><Tx y={118} s={44} cor="#C9CDD4">desconto</Tx></g><g transform="translate(180 110)" opacity={0.3 + 0.7 * b}><Pil q={Math.max(1, Math.round(2 * b))} cor={A.hex} /><Tx y={66} s={62} cor="#F4F4F2">{b > 0.6 ? "R$ 2 mil" : "…"}</Tx><Tx y={118} s={44} cor="#C9CDD4">um mês</Tx></g></g>;
/** Reajuste sobre o valor cheio (`n` 0–2). */
export const Rjt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-60 -100)" opacity={n > 0 ? 1 : 0.4}><rect x={-240} y={-84} width={480} height={168} rx={32} fill={n > 0 ? A.hex : "#59606E"} /><Tx y={32} s={94} cor={n > 0 ? INK : "#C9CDD4"}>R$ 2.000</Tx></g><g transform="translate(270 -100)" opacity={n > 0 ? 1 : 0.2}><path d="M0 66 V-50 M-44 -10 L0 -58 L44 -10" fill="none" strokeWidth={48} /><path d="M0 66 V-50 M-44 -10 L0 -58 L44 -10" fill="none" strokeWidth={26} stroke={A.hex} /></g><g transform="translate(-60 104)" opacity={n > 1 ? 1 : 0.35}><rect x={-240} y={-84} width={480} height={168} rx={32} fill={n > 1 ? "#C9CDD4" : "#59606E"} /><Tx y={32} s={94} cor={n > 1 ? INK : "#C9CDD4"}>R$ 1.800</Tx>{n > 1 ? <><path d="M-200 0 H200" strokeWidth={34} /><path d="M-200 0 H200" strokeWidth={17} stroke={DS.cor.alerta.hex} /></> : null}</g></g>;
/** Caminhão de mudança: `p` 0–1 entra; `n` 0–3 contas do mês. */
export const Cmn: React.FC<{ p: number; n: number }> = ({ p, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(${-90 * (1 - p)} -70)`}><rect x={-290} y={-130} width={370} height={230} rx={18} fill="#F4F4F2" /><path d="M80 -60 H190 L260 20 V100 H80 Z" fill={A.hex} /><path d="M112 -32 H176 L218 20 H112 Z" fill="#262C38" strokeWidth={9} />{[-190, 160].map((x) => <g key={x}><circle cx={x} cy={104} r={48} fill="#262C38" /><circle cx={x} cy={104} r={16} fill="#C9CDD4" strokeWidth={8} /></g>)}<Tx x={-105} y={10} s={64} cor={INK}>mudança</Tx></g>{["frete", "caução", "cortina"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-230 + i * 230} 158)`} opacity={on ? 1 : 0.3}><rect x={-106} y={-46} width={212} height={92} rx={22} fill={on ? DS.cor.alerta.hex : "#59606E"} strokeWidth={10} /><Tx y={16} s={46} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Folha com as duas contas (`n` 0–2). */
export const Flh: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-345 -200 H285 L345 -140 V200 H-345 Z" fill="#F4F4F2" />{([["200 × 30", "6 mil", DS.cor.alerta.hex], ["1 mês", "2 mil", A.hex]] as [string, string, string][]).map(([x, y, cor], i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-78 + i * 168})`} opacity={on ? 1 : 0.3}><rect x={-300} y={-66} width={600} height={132} rx={24} fill={on ? cor : "#C9CDD4"} strokeWidth={10} /><Tx x={-130} y={22} s={62} cor={INK}>{x}</Tx><Tx x={62} y={22} s={62} cor={INK}>=</Tx><Tx x={186} y={24} s={70} cor={INK}>{y}</Tx></g>; })}</g>;
/** Linha escrita no contrato: `p` 0–1. */
export const Ctl: React.FC<{ p: number }> = ({ p }) => { const tx = "1º mês: não cobrado"; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-195} width={690} height={390} rx={24} fill="#F4F4F2" /><Tx y={-112} s={62} cor={INK}>contrato</Tx><rect x={-315} y={-72} width={630} height={106} rx={20} fill="#C9CDD4" strokeWidth={10} /><Tx y={2} s={58} cor={INK}>aluguel: R$ 2.000</Tx><rect x={-315} y={56} width={630} height={112} rx={20} fill={p > 0.02 ? A.hex : "#C9CDD4"} strokeWidth={10} /><Tx y={132} s={56} cor={INK}>{tx.slice(0, Math.round(tx.length * p)) || " "}</Tx></g>; };
/** O que continua valendo (`n` 0–3). */
export const Cnv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["condomínio", "luz", "IPTU"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-138 + i * 138})`}><rect x={-300} y={-60} width={600} height={120} rx={28} fill={on ? "#F4F4F2" : "#59606E"} /><circle cx={-232} r={34} fill={on ? A.hex : "#8E9096"} strokeWidth={10} />{on ? <path d="M-248 0 L-236 14 L-214 -14" fill="none" strokeWidth={12} /> : null}<Tx x={44} y={24} s={68} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Rolo pintando a parede: `p` 0–1. */
export const Rol: React.FC<{ p: number }> = ({ p }) => { const y = -150 + 260 * p; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-195} width={600} height={390} rx={20} fill="#C9CDD4" /><path d="M-250 -60 L-190 -20 L-206 40 M170 60 L220 120" fill="none" stroke="#8E9096" strokeWidth={9} /><rect x={-150} y={-188} width={300} height={Math.max(8, y + 188)} fill={A.hex} strokeWidth={0} /><rect x={-168} y={y - 38} width={336} height={84} rx={30} fill="#F4F4F2" /><path d={`M168 ${y} H214 V${y + 74} H0 V${y + 128}`} fill="none" strokeWidth={18} /><rect x={-24} y={y + 118} width={48} height={96} rx={18} fill="#59606E" /></g>; };
/** Desconto que repete × mês que acaba: `n` 0–5 etiquetas; `fim` risca o mês. */
export const Rpt: React.FC<{ n: number; fim: number }> = ({ n, fim }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{Array.from({ length: 5 }, (_, i) => n > i ? <g key={i} transform={`translate(${-190 + (i % 2) * 22} ${-168 + i * 76})`}><rect x={-130} y={-44} width={260} height={88} rx={20} fill={DS.cor.alerta.hex} strokeWidth={10} /><Tx y={22} s={62} cor={INK}>- 200</Tx></g> : null)}<g transform="translate(180 0) scale(0.66)" opacity={0.35 + 0.65 * fim}><rect x={-230} y={-190} width={460} height={390} rx={34} fill="#F4F4F2" /><path d="M-230 -92 V-156 Q-230 -190 -196 -190 H196 Q230 -190 230 -156 V-92 Z" fill={A.hex} /><path d="M-120 -222 V-156 M120 -222 V-156" strokeWidth={24} /><Tx y={-112} s={72} cor={INK}>1º mês</Tx><path d="M-100 56 L-28 128 L110 -20" fill="none" strokeWidth={62} /><path d="M-100 56 L-28 128 L110 -20" fill="none" strokeWidth={34} stroke={A.hex} strokeDasharray={320} strokeDashoffset={320 * (1 - fim)} /></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_graca - 1.4;
  const t3 = c.t_loucura - 0.45;
  const t4 = c.p_duzentos - 0.35;
  const t5 = c.v_reajuste - 1.3;
  const t6 = c.a_mudanca - 1.7;
  const t7 = c.a_folha - 2.2;
  const t8 = c.a_contrato - 0.9;
  const t9 = c.a_condominio - 1.7;
  const t10 = c.a_tinta - 1.0;
  const t11 = c.a_consegue - 1.9;
  const t12 = c.d_repete - 0.7;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 pediu desconto", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_duzentos], punch: [{ at: c.h_duzentos, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={0.05} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={88}>tira duzentos</Tx><Tx y={80} s={88}>reais por mês?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ELE PEDIU DESCONTO" size={58} />,
      flash: c.h_duzentos - 0.05,
    },
    {
      id: "2 um mes de graca", a: t2, b: t3, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.h_graca], punch: [{ at: c.h_graca, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 680)"><Mes p={prog(t, c.h_graca - 0.55, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, 2, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="OFEREÇA ISTO" cor="green" size={78} />,
    },
    {
      id: "3 a conta", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_loucura, c.t_aluguel, c.t_trinta], punch: [{ at: c.t_loucura, s: 1.0 }, { at: c.t_aluguel, s: 1.0 }, { at: c.t_trinta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 660)"><Alp n={(t > c.t_aluguel - 0.35 ? 1 : 0) + (t > c.t_trinta - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="FAÇA A CONTA" size={78} />,
    },
    {
      id: "4 seis contra dois", a: t4, b: t5, clima: "dados", vin: 0.8, push: 0.015, hits: [c.p_duzentos, c.p_seis, c.p_graca], punch: [{ at: c.p_duzentos, s: 1.0 }, { at: c.p_seis, s: 1.0 }, { at: c.p_graca, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 680)"><Plh a={prog(t, c.p_duzentos + 0.1, Math.max(0.6, c.p_seis - c.p_duzentos - 0.2), ease.linear)} b={prog(t, c.p_graca - 0.1, 0.8, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="QUAL É MAIS CARO?" size={64} />,
    },
    {
      id: "5 reajuste cheio", a: t5, b: t6, clima: "dados", vin: 0.8, push: 0.015, hits: [c.v_reajuste, c.v_oitocentos], punch: [{ at: c.v_reajuste, s: 1.0 }, { at: c.v_oitocentos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 660)"><Rjt n={(t > c.v_reajuste - 0.3 ? 1 : 0) + (t > c.v_oitocentos - 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="O REAJUSTE DE 2028" size={62} />,
    },
    {
      id: "6 mes da mudanca", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_mudanca, c.a_frete], punch: [{ at: c.a_mudanca, s: 1.0 }, { at: c.a_frete, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 670)"><Cmn p={prog(t, c.a_mudanca - 1.4, 1.2, ease.out)} n={(t > c.a_frete - 0.3 ? 1 : 0) + (t > c.a_frete + 0.4 ? 1 : 0) + (t > c.a_frete + 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ONDE MAIS APERTA" size={66} />,
    },
    {
      id: "7 folha para o dono", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_folha], punch: [{ at: c.a_folha, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Flh n={(t > c.a_folha - 1.5 ? 1 : 0) + (t > c.a_folha - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="MOSTRE AO DONO" cor="green" size={72} />,
    },
    {
      id: "8 escreva no contrato", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_contrato, c.a_cobrado], punch: [{ at: c.a_contrato, s: 1.0 }, { at: c.a_cobrado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ctl p={prog(t, c.a_cobrado - 1.6, 1.4, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ESCREVA ASSIM" cor="green" size={76} />,
    },
    {
      id: "9 o que continua", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_condominio], punch: [{ at: c.a_condominio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 660)"><Cnv n={(t > c.a_condominio - 0.35 ? 1 : 0) + (t > c.a_condominio + 0.45 ? 1 : 0) + (t > c.a_condominio + 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ISTO CONTINUA" size={76} />,
    },
    {
      id: "10 a troca", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_tinta], punch: [{ at: c.a_tinta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 660)"><Rol p={prog(t, c.a_tinta - 0.7, 1.8, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="PODE SER A TROCA" cor="green" size={66} />,
    },
    {
      id: "11 nao serve", a: t11, b: t12, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_consegue], punch: [{ at: c.a_consegue, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={560}><g transform="scale(0.98)"><Cartao k="NÃO PAGA DEPOIS?" on={false} s={64} /></g></Pop><Pop t={t} at={c.a_consegue - 0.35} x={540} y={785}><g transform="scale(0.94)"><Cartao k="NÃO OFEREÇA" on={true} s={84} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="NÃO É PARA TODOS" cor="red" size={66} />,
    },
    {
      id: "12 repete e acaba", a: t12, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_repete, c.d_acaba], punch: [{ at: c.d_repete, s: 1.0 }, { at: c.d_acaba, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Rpt n={Math.floor(5 * prog(t, c.d_repete - 0.6, 1.3, ease.linear) + 0.3)} fim={prog(t, c.d_acaba - 0.5, 0.5)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="UM REPETE, UM ACABA" cor="green" size={56} />,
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
