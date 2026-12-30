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
 * ATIVO-D0309-21 — "O lugar na fila" (grade 09/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Prédio em obra e contrato na mão → pagou 60, pede 80 → "só oitenta?" → faltam trezentos → o saldo sobe → troca de mão o contrato → quatro conferências → regra e taxa → saldo de hoje → crédito antes do sinal → três assinaturas → lugar na fila com a dívida.
 * Valores de exemplo. Fontes na Parte A do roteiro.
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
/** Prédio em obra e o contrato: `p` 0–1 a pergunta. */
export const Obr: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-170 0)">{[0, 1, 2, 3].map((i) => <rect key={i} x={-130} y={110 - i * 96} width={260} height={84} rx={10} fill={i < 2 ? "#C9CDD4" : "#262C38"} stroke={i < 2 ? INK : "#C9CDD4"} strokeDasharray={i < 2 ? "none" : "26 20"} />)}{[0, 1].map((i) => [-80, 0, 80].map((x) => <rect key={x + i * 1000} x={x - 22} y={130 - i * 96} width={44} height={44} rx={7} fill="#F4F4F2" strokeWidth={8} />))}<path d="M160 194 V-196 M90 -176 H-90 M160 -176 H60" stroke={INK} strokeWidth={30} /><path d="M160 194 V-196 M160 -176 H-90 M-60 -176 V-216" stroke="#8E9096" strokeWidth={14} /></g><g transform={`translate(${205} ${24}) rotate(${6 * p})`}><path d="M-120 -160 H76 L120 -116 V160 H-120 Z" fill="#F4F4F2" /><Tx y={-62} s={46} cor={INK}>contrato</Tx><path d="M-84 -26 H84 M-84 8 H84" strokeWidth={11} stroke="#C9CDD4" /><rect x={-92} y={48} width={184} height={82} rx={20} fill={p > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={106} s={46} cor={INK}>vende?</Tx></g></g>;
/** O que pagou e o que pede (`n` 0–2). */
export const Pag: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["já pagou", "60 mil"], ["pede", "80 mil"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}>{[2, 1, 0].map((k) => <rect key={k} x={-150 + k * 8} y={-40 + k * 34} width={290} height={150} rx={20} fill={k === 0 ? (i ? A.hex : "#F4F4F2") : "#C9CDD4"} />)}<Tx x={-5} y={62} s={76} cor={INK}>{b}</Tx><Tx y={-90} s={60} cor="#F4F4F2">{a}</Tx></g>; })}</g>;
/** Oitenta e trezentos (`n` 0–2). */
export const Sld: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-230 0)"><rect x={-110} y={92} width={220} height={98} rx={18} fill="#F4F4F2" /><Tx y={160} s={58} cor={INK}>80 mil</Tx><Tx y={56} s={48} cor="#F4F4F2">agora</Tx></g><g transform="translate(125 0)" opacity={n > 0 ? 1 : 0.3}><rect x={-215} y={190 - 390 * Math.min(1, n)} width={430} height={Math.max(20, 390 * Math.min(1, n))} rx={26} fill={DS.cor.alerta.hex} />{n > 0.9 ? <><Tx y={-30} s={62} cor={INK}>falta</Tx><Tx y={70} s={100} cor={INK}>300 mil</Tx></> : null}</g></g>;
/** Saldo que sobe com o índice da obra: `p` 0–1. */
export const Sob: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2, 3, 4].map((i) => { const on = p > i / 5, h = 120 + i * 46; return <g key={i} opacity={on ? 1 : 0.3}><rect x={-330 + i * 134} y={120 - h} width={112} height={h} rx={16} fill={on ? DS.cor.alerta.hex : "#59606E"} /></g>; })}<path d="M-350 120 H350" stroke="#F4F4F2" strokeWidth={13} /><Tx y={186} s={50} cor="#F4F4F2">índice da obra, todo mês</Tx><path d="M-290 -70 L200 -206" stroke="#F4F4F2" strokeWidth={14} opacity={p} /><path d="M158 -222 L204 -207 L176 -168" fill="none" stroke="#F4F4F2" strokeWidth={14} opacity={p} /></g>;
/** Não é a chave, é o contrato: `p` 0–1 passa de um lado para o outro. */
export const Trm: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={0.95} transform="translate(-190 -110)"><circle cx={-70} r={48} fill="#C9CDD4" /><circle cx={-70} r={16} fill="#262C38" strokeWidth={8} /><path d="M-22 0 H110 M66 0 V40 M100 0 V34" stroke={INK} strokeWidth={34} /><path d="M-22 0 H110 M66 0 V38 M100 0 V32" stroke="#C9CDD4" strokeWidth={14} /><path d="M-130 70 L120 -70" stroke={DS.cor.alerta.hex} strokeWidth={26} /></g><Tx x={150} y={-90} s={54} cor="#F4F4F2">a chave, não</Tx><path d="M-330 176 H330" stroke="#8E9096" strokeWidth={13} strokeDasharray="26 22" /><g transform={`translate(${-190 + 380 * p} 70)`}><rect x={-140} y={-88} width={280} height={176} rx={22} fill={A.hex} /><Tx y={0} s={52} cor={INK}>contrato</Tx><path d="M-90 38 H90" strokeWidth={11} /></g></g>;
/** Quatro conferências (`n` 0–4). */
export const Qtr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["regra", "saldo", "crédito", "assinar"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-178 + (i % 2) * 356} ${-104 + Math.floor(i / 2) * 208})`} opacity={on ? 1 : 0.35}><rect x={-165} y={-88} width={330} height={176} rx={32} fill={on ? A.hex : "#59606E"} /><circle cx={-104} cy={0} r={40} fill="#F4F4F2" strokeWidth={9} /><Tx x={-104} y={19} s={54} cor={INK}>{String(i + 1)}</Tx><Tx x={48} y={17} s={50} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Regra de transferência e a taxa (`n` 0–2). */
export const Cls: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-340} y={-205} width={480} height={410} rx={28} fill="#F4F4F2" /><Tx x={-100} y={-132} s={56} cor={INK}>contrato</Tx><path d="M-290 -92 H90 M-290 100 H90 M-290 142 H20" strokeWidth={12} stroke="#C9CDD4" /><rect x={-310} y={-52} width={420} height={110} rx={22} fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx x={-100} y={22} s={54} cor={INK}>transferência</Tx><g transform="translate(235 60)" opacity={n > 1 ? 1 : 0.35}><circle r={106} fill={n > 1 ? DS.cor.alerta.hex : "#59606E"} /><Tx y={-14} s={48} cor={n > 1 ? INK : "#C9CDD4"}>taxa</Tx><Tx y={52} s={68} cor={n > 1 ? INK : "#C9CDD4"}>? %</Tx></g></g>;
/** Saldo de hoje e o do ano passado (`n` 0–2). */
export const Sdh: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["de hoje", "300 mil"], ["de 2026", "281 mil"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}><path d="M-155 -195 H105 L155 -145 V195 H-155 Z" fill={i ? "#C9CDD4" : "#F4F4F2"} /><Tx x={-10} y={-100} s={58} cor={INK}>saldo</Tx><Tx y={-30} s={54} cor={INK}>{a}</Tx><rect x={-130} y={24} width={260} height={110} rx={22} fill={i ? "#8E9096" : A.hex} strokeWidth={9} /><Tx y={98} s={60} cor={INK}>{b}</Tx>{i && on ? <path d="M-120 -150 L120 150 M120 -150 L-120 150" stroke={DS.cor.alerta.hex} strokeWidth={28} /> : null}</g>; })}</g>;
/** Banco aprova antes do sinal (`n` 0–3). */
export const Crd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-195 -10)"><path d="M-140 -80 L0 -180 L140 -80 Z" fill="#F4F4F2" /><rect x={-140} y={-80} width={280} height={34} fill="#C9CDD4" />{[-96, -32, 32, 96].map((x) => <rect key={x} x={x - 20} y={-46} width={40} height={130} fill="#F4F4F2" />)}<rect x={-154} y={84} width={308} height={46} rx={10} fill="#C9CDD4" />{n > 0 ? <g transform="translate(0 18)"><circle r={74} fill={A.hex} /><path d="M-32 2 L-8 28 L38 -24" fill="none" strokeWidth={20} /></g> : null}</g>{([["1", "crédito"], ["2", "sinal"], ["3", "financia"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(180 ${-136 + i * 136})`} opacity={on ? 1 : 0.35}><rect x={-160} y={-58} width={320} height={116} rx={28} fill={on ? (i === 0 ? A.hex : "#F4F4F2") : "#59606E"} /><Tx x={-112} y={20} s={56} cor={on ? INK : "#C9CDD4"}>{a}</Tx><Tx x={34} y={18} s={50} cor={on ? INK : "#C9CDD4"}>{b}</Tx></g>; })}</g>;
/** Três assinaturas no mesmo papel (`n` 0–3). */
export const Ass: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-340} y={-205} width={680} height={410} rx={28} fill="#F4F4F2" />{["cliente", "comprador", "construtora"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-118 + i * 128})`} opacity={on ? 1 : 0.35}><Tx x={-168} y={16} s={46} cor={INK}>{x}</Tx><path d="M-6 26 H300" strokeWidth={11} />{on ? <path d="M20 8 q32 -70 56 -10 t56 -6 t56 -6 t60 2" fill="none" stroke={A.hex} strokeWidth={17} /> : null}</g>; })}</g>;
/** Fila com um lugar aceso e a dívida presa nele (`n` 0–2). */
export const Fla: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2, 3, 4].map((i) => { const on = i === 2 && n > 0; return <g key={i} transform={`translate(${-280 + i * 140} ${on ? -46 : -30}) scale(${on ? 1.16 : 0.94})`} opacity={i === 2 || n < 1 ? 1 : 0.5}><circle cy={-104} r={36} fill={on ? A.hex : "#C9CDD4"} /><path d="M-50 60 V-10 Q-50 -56 0 -56 Q50 -56 50 -10 V60 Z" fill={on ? A.hex : "#C9CDD4"} /></g>; })}<path d="M-350 42 H350" stroke="#F4F4F2" strokeWidth={12} /><g opacity={n > 1 ? 1 : 0.25}><path d="M0 48 V88" stroke="#F4F4F2" strokeWidth={14} strokeDasharray="14 14" /><rect x={-225} y={88} width={450} height={112} rx={28} fill={n > 1 ? DS.cor.alerta.hex : "#59606E"} /><Tx y={164} s={62} cor={n > 1 ? INK : "#C9CDD4"}>+ 300 mil</Tx></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_sessenta - 1.7;
  const t3 = c.p_animado - 1.1;
  const t4 = c.p_trezentos - 1.2;
  const t5 = c.p_sobe - 0.5;
  const t6 = c.v_contrato - 2.9;
  const t7 = c.a_quatro - 0.8;
  const t8 = c.a_transferenci - 0.95;
  const t9 = c.a_saldo - 0.45;
  const t10 = c.a_credito - 0.75;
  const t11 = c.a_assinaturas - 0.85;
  const t12 = c.d_apartamento - 1.85;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 vender antes da chave", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_planta, c.h_vender], punch: [{ at: c.h_planta, s: 1.0 }, { at: c.h_vender, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Obr p={prog(t, c.h_vender - 0.3, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={gesto(t, 8, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ANTES DA CHAVE?" cor="red" size={68} />,
      flash: c.h_vender - 0.05,
    },
    {
      id: "2 pagou e pede", a: t2, b: t3, clima: "dados", vin: 0.8, push: 0.015, hits: [c.t_sessenta, c.t_oitenta], punch: [{ at: c.t_sessenta, s: 1.0 }, { at: c.t_oitenta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pag n={(t > c.t_sessenta - 0.4 ? 1 : 0) + (t > c.t_oitenta - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="EM GERAL, PODE" size={72} />,
    },
    {
      id: "3 so oitenta", a: t3, b: t4, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.p_animado], punch: [{ at: c.p_animado, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>apartamento</Tx><Tx y={80} s={98}>por 80 mil?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O COMPRADOR" size={80} />,
    },
    {
      id: "4 faltam trezentos", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_trezentos], punch: [{ at: c.p_trezentos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sld n={prog(t, c.p_trezentos - 0.5, 0.4)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="CALMA" cor="red" size={112} />,
    },
    {
      id: "5 sobe todo mes", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_sobe], punch: [{ at: c.p_sobe, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sob p={prog(t, c.p_sobe - 0.2, 1.4, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="E O SALDO SOBE" cor="red" size={72} />,
    },
    {
      id: "6 o contrato", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_contrato], punch: [{ at: c.v_contrato, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trm p={prog(t, c.v_contrato - 0.6, 0.7, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="O QUE TROCA DE MÃO" size={60} />,
    },
    {
      id: "7 quatro coisas", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_quatro], punch: [{ at: c.a_quatro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qtr n={Math.floor(4 * prog(t, c.a_quatro - 0.4, 0.8, ease.linear) + 0.01)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="CONFIRA" cor="green" size={98} />,
    },
    {
      id: "8 a regra", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_transferenci, c.a_taxa], punch: [{ at: c.a_transferenci, s: 1.0 }, { at: c.a_taxa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cls n={(t > c.a_transferenci - 0.3 ? 1 : 0) + (t > c.a_taxa - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="1. A REGRA" size={88} />,
    },
    {
      id: "9 o saldo de hoje", a: t9, b: t10, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_saldo], punch: [{ at: c.a_saldo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sdh n={(t > c.a_saldo - 0.2 ? 1 : 0) + (t > c.a_credito - 1.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="2. O SALDO" size={88} />,
    },
    {
      id: "10 o credito antes", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_credito, c.a_financiar], punch: [{ at: c.a_credito, s: 1.0 }, { at: c.a_financiar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Crd n={(t > c.a_credito - 0.2 ? 1 : 0) + (t > c.a_credito + 1.0 ? 1 : 0) + (t > c.a_financiar - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="3. O CRÉDITO" cor="green" size={80} />,
    },
    {
      id: "11 tres assinaturas", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_assinaturas], punch: [{ at: c.a_assinaturas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ass n={(t > c.a_assinaturas + 0.5 ? 1 : 0) + (t > c.a_assinaturas + 1.2 ? 1 : 0) + (t > c.a_assinaturas + 2.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="4. AS ASSINATURAS" cor="green" size={62} />,
    },
    {
      id: "12 lugar na fila", a: t12, b: tFim, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.d_apartamento, c.d_fila, c.d_divida], punch: [{ at: c.d_apartamento, s: 1.0 }, { at: c.d_fila, s: 1.0 }, { at: c.d_divida, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fla n={(t > c.d_fila - 0.4 ? 1 : 0) + (t > c.d_divida - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="UM LUGAR NA FILA" cor="green" size={66} />,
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
