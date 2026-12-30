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
 * ATIVO-D0325-21 — "O dono que vende sozinho" (grade 25/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Faixa na grade → ligação que irrita → dez telefones desligados → cansado de promessa → não peça nada → folha útil → só o nome → três semanas → três números → parabéns → onde travou → o que faria → porta que abre.
 * Dono inventado, abordagem autoral. Fontes na Parte A do roteiro.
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
/** Telefone (centro em 0, ~84 × 84). */
const Fon: React.FC<{ k: string }> = ({ k }) => <path d="M-36 -34 Q-40 -44 -28 -46 L-12 -46 L-4 -20 L-16 -10 Q-6 14 16 22 L26 10 L48 20 V34 Q46 46 34 42 Q-30 28 -36 -34 Z" fill={k} />;
/** Faixa na grade: `n` 0–2; `t` balança. */
export const Fxa: React.FC<{ n: number; t: number }> = ({ n, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[-300, -200, -100, 0, 100, 200, 300].map((x) => <path key={x} d={`M${x} -186 V186`} strokeWidth={26} stroke="#59606E" />)}<path d="M-340 -150 H340 M-340 150 H340" strokeWidth={26} stroke="#59606E" /><g transform={`rotate(${1.4 * Math.sin(t * 2.4)})`} opacity={n > 0 ? 1 : 0.75}><path d={`M-326 -104 Q0 ${-88 + 6 * Math.sin(t * 3)} 326 -104 V104 Q0 ${120 + 6 * Math.sin(t * 3)} -326 104 Z`} fill={n > 1 ? "#F4F4F2" : A.hex} /><Tx y={-4} s={98} cor={INK}>VENDO</Tx><Tx y={70} s={54} cor={INK}>direto com o dono</Tx></g></g>;
/** Ligação que irrita: `n` 0–2. */
export const Lig: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-232 10)" opacity={n > 0 ? 1 : 0.4}><circle r={104} fill={n > 0 ? A.hex : "#C9CDD4"} /><g transform="scale(1.35)"><Fon k="#F4F4F2" /></g></g><g transform="translate(120 0)" opacity={n > 1 ? 1 : 0.38}><path d="M-190 -140 H190 Q212 -140 212 -118 V98 Q212 120 190 120 H-120 L-206 156 L-184 104 Q-212 104 -212 80 V-118 Q-212 -140 -190 -140 Z" fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx y={-26} s={62} cor={INK}>sozinho</Tx><Tx y={58} s={62} cor={INK}>não dá!</Tx></g></g>;
/** Dez telefones desligados: `n` 0–10; `q` risco. */
export const Dez: React.FC<{ n: number; q: number }> = ({ n, q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{Array.from({ length: 10 }, (_, i) => <g key={i} transform={`translate(${-268 + (i % 5) * 134} ${-94 + Math.floor(i / 5) * 188})`} opacity={n > i ? 1 : 0.32}><circle r={60} fill={q * 10 > i ? DS.cor.alerta.hex : n > i ? "#F4F4F2" : "#C9CDD4"} /><g transform="scale(0.72)"><Fon k="#59606E" /></g>{q * 10 > i ? <path d="M-36 -36 L36 36" strokeWidth={16} /> : null}</g>)}</g>;
/** Contra você × cansado de promessa: `n` 0–2. */
export const Can: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(0 -96)" opacity={n > 1 ? 0.55 : n > 0 ? 1 : 0.4}><rect x={-300} y={-74} width={600} height={148} rx={28} fill="#C9CDD4" /><Tx y={24} s={72} cor={INK}>contra você</Tx>{n > 0 ? <path d="M-250 0 H250" strokeWidth={20} stroke={DS.cor.alerta.hex} /> : null}</g><g transform="translate(0 96)" opacity={n > 1 ? 1 : 0.4}><rect x={-336} y={-76} width={672} height={152} rx={28} fill={n > 1 ? A.hex : "#C9CDD4"} /><Tx y={24} s={60} cor={INK}>cansado de promessa</Tx></g></g>;
/** Folha útil: `n` 0–3 linhas; `a` 0–1 nome embaixo. */
export const Flh: React.FC<{ n: number; a?: number }> = ({ n, a = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-320} y={-200} width={640} height={400} rx={24} fill="#F4F4F2" />{["documentos", "perguntas", "comprovante falso"].map((b, i) => <g key={b} transform={`translate(0 ${-136 + i * 90})`} opacity={n > i ? 1 : 0.35}><circle cx={-262} r={29} fill={n > i ? (i === 2 ? DS.cor.alerta.hex : A.hex) : "#C9CDD4"} strokeWidth={9} /><text x={-208} y={19} fontFamily="Manrope" fontWeight={800} fontSize={55} fill={INK} stroke="none">{b}</text></g>)}<path d="M-280 158 H280" stroke="#C9CDD4" strokeWidth={8} /><g opacity={a}><rect x={-160} y={104} width={320} height={82} rx={18} fill={A.hex} strokeWidth={10} /><Tx y={162} s={50} cor={INK}>seu nome</Tx></g></g>;
/** Três semanas no calendário: `p` 0–1. */
export const Sem: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-196} width={620} height={392} rx={26} fill="#F4F4F2" /><path d="M-310 -170 Q-310 -196 -284 -196 H284 Q310 -196 310 -170 V-110 H-310 Z" fill="#8E9096" />{Array.from({ length: 21 }, (_, i) => <rect key={i} x={-280 + (i % 7) * 81} y={-84 + Math.floor(i / 7) * 88} width={70} height={74} rx={14} fill={i < Math.floor(p * 21.9) ? (i === 20 ? A.hex : "#8E9096") : "#C9CDD4"} strokeWidth={9} />)}</g>;
/** Três números: `n` 0–3. */
export const Num: React.FC<{ n: number; tr?: number }> = ({ n, tr = -1 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["ligaram", "visitaram", "propostas"].map((a, i) => { const on = n > i, w = 330 - i * 40; return <g key={a} transform={`translate(0 ${-134 + i * 134})`} opacity={on ? 1 : 0.38}><rect x={-w} y={-56} width={w * 2} height={114} rx={24} fill={on ? (tr === i ? DS.cor.alerta.hex : A.hex) : "#C9CDD4"} /><Tx x={-54} y={22} s={64} cor={INK}>{a}</Tx><circle cx={w - 74} r={42} fill="#F4F4F2" strokeWidth={11} /><Tx x={w - 74} y={19} s={54} cor={INK}>{tr === i ? "✕" : "?"}</Tx></g>; })}</g>;
/** Onde travou: `n` 0–2. */
export const Trv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["não ligam", "preço?", "foto?"], ["somem", "imóvel?", "conversa?"]] as [string, string, string][]).map(([a, b, d], i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-98 + i * 196})`} opacity={on ? 1 : 0.38}><rect x={-338} y={-84} width={286} height={168} rx={24} fill={on ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={-195} y={20} s={52} cor={INK}>{a}</Tx><path d="M-38 0 H4 m-16 -16 l16 16 l-16 16" fill="none" stroke="#F4F4F2" strokeWidth={15} />{[b, d].map((e, j) => <g key={e} transform={`translate(182 ${-44 + j * 88})`}><rect x={-154} y={-38} width={308} height={76} rx={18} fill="#F4F4F2" strokeWidth={11} /><Tx y={17} s={48} cor={INK}>{e}</Tx></g>)}</g>; })}</g>;
/** Porta que abre: `p` 0–1; `n` 0–2. */
export const Prt: React.FC<{ p: number; n: number }> = ({ p, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-190 0)"><rect x={-130} y={-190} width={260} height={380} rx={10} fill={p > 0.3 ? A.hex : INK} /><path d={`M-130 -190 L${130 - 170 * p} ${-190 + 40 * p} V${190 - 40 * p} L-130 190 Z`} fill="#8E9096" /><circle cx={96 - 160 * p} cy={8} r={13} fill="#F4F4F2" strokeWidth={8} /></g>{["ajudar", "convencer"].map((a, i) => <g key={a} transform={`translate(178 ${-88 + i * 176})`} opacity={n > i ? 1 : 0.38}><rect x={-160} y={-66} width={320} height={132} rx={24} fill={n > i ? (i ? "#C9CDD4" : A.hex) : "#C9CDD4"} /><Tx y={20} s={i ? 54 : 66} cor={INK}>{a}</Tx>{i && n > 1 ? <path d="M-138 0 H138" stroke={DS.cor.alerta.hex} strokeWidth={18} /> : null}</g>)}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_ligou - 0.4;
  const t3 = c.p_frase - 1.5;
  const t4 = c.v_contra - 1.4;
  const t5 = c.a_folha - 2.3;
  const t6 = c.a_folha - 0.55;
  const t7 = c.a_nome - 1.0;
  const t8 = c.a_semanas - 0.55;
  const t9 = c.a_ligaram - 1.7;
  const t10 = c.a_parabens - 0.85;
  const t11 = c.a_travou - 1.6;
  const t12 = c.a_travou + 0.6;
  const t13 = c.a_faria - 1.1;
  const t14 = c.d_ajudando - 0.95;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 faixa", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_faixa, c.h_reto], punch: [{ at: c.h_faixa, s: 1.0 }, { at: c.h_reto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fxa n={(t > 0.05 ? 1 : 0) + (t > c.h_reto - 0.4 ? 1 : 0)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="A FAIXA DA SUA RUA" size={64} />,
    },
    {
      id: "2 ligou", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_ligou, c.t_conseguir], punch: [{ at: c.t_ligou, s: 1.0 }, { at: c.t_conseguir, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lig n={(t > c.t_ligou - 0.3 ? 1 : 0) + (t > c.t_conseguir - 1.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="OU LIGOU PARA ISSO" cor="red" size={64} />,
    },
    {
      id: "3 dez", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_frase, c.p_desligou], punch: [{ at: c.p_frase, s: 1.0 }, { at: c.p_desligou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dez n={Math.floor(10.9 * prog(t, t3 + 0.1, 1.5, ease.linear))} q={prog(t, c.p_desligou - 0.4, 0.7, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="DEZ VEZES IGUAL" cor="red" size={76} />,
    },
    {
      id: "4 cansado", a: t4, b: t5, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_contra, c.v_promessa], punch: [{ at: c.v_contra, s: 1.0 }, { at: c.v_promessa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Can n={(t > c.v_contra - 0.3 ? 1 : 0) + (t > c.v_promessa - 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NÃO É COM VOCÊ" cor="green" size={76} />,
    },
    {
      id: "5 nada", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [t5 + 0.7], punch: [{ at: t5 + 0.7, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t5 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Hoje eu não</Tx><Tx y={80} s={98}>peço nada.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t5, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NO PRIMEIRO DIA" cor="green" size={74} />,
    },
    {
      id: "6 folha", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_folha], punch: [{ at: c.a_folha, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Flh n={(t > c.a_folha + 1.5 ? 1 : 0) + (t > c.a_folha + 2.9 ? 1 : 0) + (t > c.a_folha + 5.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="LEVE UMA FOLHA" cor="green" size={76} />,
    },
    {
      id: "7 nome", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_nome], punch: [{ at: c.a_nome, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Flh n={3} a={prog(t, c.a_nome - 0.35, 0.25, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="SÓ O SEU NOME" cor="green" size={76} />,
    },
    {
      id: "8 semanas", a: t8, b: t9, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_semanas], punch: [{ at: c.a_semanas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sem p={prog(t, t8 + 0.1, 0.9, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="VOLTE EM 3 SEMANAS" size={62} />,
    },
    {
      id: "9 numeros", a: t9, b: t10, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_ligaram, c.a_visitaram, c.a_proposta], punch: [{ at: c.a_ligaram, s: 1.0 }, { at: c.a_visitaram, s: 1.0 }, { at: c.a_proposta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Num n={(t > c.a_ligaram - 0.35 ? 1 : 0) + (t > c.a_visitaram - 0.3 ? 1 : 0) + (t > c.a_proposta - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="PERGUNTE 3 NÚMEROS" size={62} />,
    },
    {
      id: "10 parabens", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_parabens], punch: [{ at: c.a_parabens, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t10 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={112}>Vendeu?</Tx><Tx y={80} s={112}>Parabéns!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="SE VENDEU" cor="green" size={88} />,
    },
    {
      id: "11 travou", a: t11, b: t12, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_travou], punch: [{ at: c.a_travou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Num n={3} tr={t > c.a_travou - 0.3 ? 1 : -1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ONDE TRAVOU?" cor="red" size={82} />,
    },
    {
      id: "12 pistas", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [t12 + 2.9], punch: [{ at: t12 + 2.9, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trv n={(t > t12 + 0.3 ? 1 : 0) + (t > t12 + 2.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="O NÚMERO DÁ A PISTA" size={60} />,
    },
    {
      id: "13 faria", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_faria], punch: [{ at: c.a_faria, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t13 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={112}>Eu faria</Tx><Tx y={80} s={112}>assim…</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SÓ AGORA VOCÊ FALA" cor="green" size={62} />,
    },
    {
      id: "14 porta", a: t14, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_ajudando, c.d_convencer], punch: [{ at: c.d_ajudando, s: 1.0 }, { at: c.d_convencer, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prt p={prog(t, c.d_ajudando - 0.5, 0.6, ease.out)} n={(t > c.d_ajudando - 0.3 ? 1 : 0) + (t > c.d_convencer - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="CHEGUE AJUDANDO" cor="green" size={72} />,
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
