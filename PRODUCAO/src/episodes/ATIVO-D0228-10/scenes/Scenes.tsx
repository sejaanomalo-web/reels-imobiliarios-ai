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
 * ATIVO-D0228-10 — "Fui demitido" (grade 28/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Assinatura marcada → demitido → três pensamentos → assina e não conta → trinta anos sem esconder → banco com três perguntas → contrato → recado ao dono → venda que espera volta.
 * Cena e personagens fictícios; nenhum banco citado.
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
/** Calendário com a assinatura marcada: `p` 0–1 círculo. */
export const Cld: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-170} width={580} height={380} rx={34} fill="#F4F4F2" /><path d="M-290 -96 V-136 Q-290 -170 -256 -170 H256 Q290 -170 290 -136 V-96 Z" fill="#59606E" /><path d="M-150 -204 V-140 M150 -204 V-140" strokeWidth={18} /><Tx y={-6} s={56} cor={INK}>assinatura</Tx>{["qua", "qui", "sex"].map((x, i) => <g key={x} transform={`translate(${-170 + i * 170} 104)`}><rect x={-68} y={-58} width={136} height={116} rx={18} fill={i === 2 ? A.hex : "#C9CDD4"} strokeWidth={10} /><Tx y={18} s={52} cor={INK}>{x}</Tx></g>)}<ellipse cx={170} cy={104} rx={98} ry={82} fill="none" stroke={DS.cor.alerta.hex} strokeWidth={14} strokeDasharray={`${570 * p} 600`} /></g>;
/** Três pensamentos: `n` 0–3. */
export const Tpn: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["comissão", "mudança", "vergonha"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-236 + i * 236} 0)`} opacity={on ? 1 : 0.38}><rect x={-110} y={-170} width={220} height={320} rx={28} fill={on ? "#F4F4F2" : "#59606E"} />{i === 0 ? <><circle cy={-50} r={62} fill={on ? A.hex : "#8E9096"} /><Tx y={-30} s={54} cor={INK}>R$</Tx></> : i === 1 ? <><path d="M-68 -96 H68 V20 H-68 Z" fill="#C9CDD4" /><path d="M-68 -60 H68 M0 -96 V-60" strokeWidth={11} /></> : <><circle cy={-44} r={64} fill={DS.apoio.pele[0]} /><path d="M-40 -52 Q-26 -40 -12 -52 M12 -52 Q26 -40 40 -52 M-20 -6 Q0 -20 20 -6" fill="none" strokeWidth={10} /></>}<Tx y={104} s={42} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Contrato com a caneta e a ideia ruim: `p` 0–1 etiqueta. */
export const Cnt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-200 -200 H140 L200 -140 V210 H-200 Z" fill="#F4F4F2" /><path d="M140 -200 V-140 H200" fill="none" strokeWidth={10} /><Tx y={-92} s={66} cor={INK}>contrato</Tx><path d="M-130 -40 H130 M-130 6 H60" strokeWidth={11} stroke="#C9CDD4" /><path d="M-130 160 H60" strokeWidth={11} /><g transform="translate(76 140) rotate(38)"><path d="M-20 -30 L0 10 L20 -30 V-190 H-20 Z" fill="#59606E" /><path d="M-20 -30 H20" strokeWidth={9} /></g>{p > 0.02 ? <g transform={`translate(0 70) rotate(-6) scale(${p})`}><rect x={-240} y={-64} width={480} height={128} rx={24} fill={DS.cor.alerta.hex} /><Tx y={24} s={76} cor={INK}>não conta</Tx></g> : null}</g>;
/** Celular na ligação (~150 × 270): `t` ondas. */
const Lig: React.FC<{ t: number }> = ({ t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-84} y={-150} width={168} height={300} rx={28} fill="#59606E" /><rect x={-62} y={-122} width={124} height={232} rx={12} fill={A.hex} strokeWidth={9} /><path d="M-28 -36 Q-30 40 34 44 L40 14 L16 4 L4 18 Q-8 8 -12 -8 L2 -18 L-6 -42 Z" fill={INK} strokeWidth={6} />{[0, 1].map((k) => <g key={k} opacity={0.35 + 0.65 * Math.abs(Math.sin(t * 3 + k))} fill="none" strokeWidth={13} stroke={A.hex}><path d={`M${108 + k * 30} ${-60 - k * 16} Q${136 + k * 34} 0 ${108 + k * 30} ${60 + k * 16}`} /><path d={`M${-108 - k * 30} ${-60 - k * 16} Q${-136 - k * 34} 0 ${-108 - k * 30} ${60 + k * 16}`} /></g>)}</g>;
/** Três perguntas ao banco: `n` 0–3 acesas. */
export const Tqb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{(["a aprovação vale?", "dá para somar renda?", "dá para esperar?"]).map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-150 + i * 150})`}><rect x={-345} y={-64} width={690} height={128} rx={30} fill={on ? "#F4F4F2" : "#59606E"} /><Tx y={20} s={60} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Contrato da compra com a linha do crédito acesa: `p` 0–1. */
export const Ctr: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M0 -150 Q-150 -210 -320 -170 V190 Q-150 150 0 206 Q150 150 320 190 V-170 Q150 -210 0 -150 Z" fill="#F4F4F2" /><path d="M0 -150 V206" strokeWidth={11} /><path d="M-260 -90 H-70 M-260 -40 H-70 M-260 10 H-110 M-260 60 H-70 M70 -90 H260" strokeWidth={11} stroke="#C9CDD4" /><rect x={40} y={-50} width={256} height={170} rx={20} fill={p > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={10} /><Tx x={168} y={20} s={37} cor={INK}>se o crédito</Tx><Tx x={168} y={80} s={52} cor={INK}>cair...</Tx></g>;
/** Recado ao dono em duas linhas: `n` 0–2. */
export const Rcd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-300 -160 H300 Q330 -160 330 -130 V80 Q330 110 300 110 H60 L10 168 L-10 110 H-300 Q-330 110 -330 80 V-130 Q-330 -160 -300 -160 Z" fill="#F4F4F2" /><Tx y={-54} s={64} cor={INK}>aconteceu isto</Tx><rect x={-292} y={-22} width={584} height={104} rx={20} fill={n > 1 ? A.hex : "#C9CDD4"} strokeWidth={10} /><Tx y={50} s={60} cor={INK}>{n > 1 ? "resposta na sexta" : "resposta...?"}</Tx></g>;
/** Dois fins: `n` 0–2. */
export const Dfm: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[["venda que espera", "volta"], ["cliente enrolado", "não volta"]].map(([x, y], i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-106 + i * 214})`} opacity={on ? 1 : 0.4}><rect x={-345} y={-92} width={690} height={184} rx={34} fill={on ? (i ? DS.cor.alerta.hex : A.hex) : "#59606E"} /><Tx y={-14} s={56} cor={on ? INK : "#C9CDD4"}>{x!}</Tx><Tx y={60} s={76} cor={on ? INK : "#C9CDD4"}>{y!}</Tx></g>; })}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_demitido - 1.1;
  const t3 = c.t_comissao - 1.0;
  const t4 = c.p_assina - 1.5;
  const t5 = c.v_trinta - 1.4;
  const t6 = c.a_banco - 0.9;
  const t7 = c.a_vale - 1.5;
  const t8 = c.a_contrato - 1.1;
  const t9 = c.a_dono - 0.9;
  const t10 = c.d_espera - 0.5;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 assinatura marcada", a: 0, b: t2, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.h_assinar], punch: [{ at: c.h_assinar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Cld p={prog(t, c.h_assinar - 0.3, 0.5, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="FALTA UMA SEMANA" cor="green" size={62} />,
    },
    {
      id: "2 fui demitido", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_demitido], punch: [{ at: c.h_demitido, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Fui</Tx><Tx y={80} s={104}>demitido.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="E AGORA?" cor="red" size={84} />,
      flash: c.h_demitido - 0.05,
    },
    {
      id: "3 tres pensamentos", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_comissao, c.t_mudanca, c.t_vergonha], punch: [{ at: c.t_comissao, s: 1.0 }, { at: c.t_mudanca, s: 1.0 }, { at: c.t_vergonha, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 672)"><Tpn n={(t > c.t_comissao - 0.2 ? 1 : 0) + (t > c.t_mudanca - 0.2 ? 1 : 0) + (t > c.t_vergonha - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="CADA UM PENSA" size={70} />,
    },
    {
      id: "4 ideia ruim", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_assina, c.p_conta], punch: [{ at: c.p_assina, s: 1.0 }, { at: c.p_conta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Cnt p={prog(t, c.p_conta - 0.35, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="A IDEIA RUIM" cor="red" size={74} />,
    },
    {
      id: "5 nada escondido", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_trinta, c.v_escondida], punch: [{ at: c.v_trinta, s: 1.0 }, { at: c.v_escondida, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={590}><g transform="scale(0.98)"><Cartao k="30 ANOS" on={false} s={120} /></g></Pop><Pop t={t} at={c.v_escondida - 0.8} x={540} y={775}><g transform="scale(0.94)"><Cartao k="NADA ESCONDIDO" on={true} s={66} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NÃO FAÇA ISSO" cor="red" size={70} />,
    },
    {
      id: "6 ligue junto", a: t6, b: t7, clima: "solucao", vin: 0.74, push: 0.015, hits: [c.a_banco], punch: [{ at: c.a_banco, s: 1.0 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 650)"><Lig t={t} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="LIGUE JUNTO COM ELE" cor="green" size={56} />,
    },
    {
      id: "7 tres perguntas", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_vale, c.a_renda, c.a_esperar], punch: [{ at: c.a_vale, s: 1.0 }, { at: c.a_renda, s: 1.0 }, { at: c.a_esperar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tqb n={(t > c.a_vale - 0.6 ? 1 : 0) + (t > c.a_renda - 0.5 ? 1 : 0) + (t > c.a_esperar - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="PERGUNTE AO BANCO" size={60} />,
    },
    {
      id: "8 abra o contrato", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_contrato], punch: [{ at: c.a_contrato, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ctr p={prog(t, c.a_contrato + 1.6, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="O QUE ESTÁ ESCRITO?" size={58} />,
    },
    {
      id: "9 fale com o dono", a: t9, b: t10, clima: "solucao", vin: 0.74, push: 0.015, hits: [c.a_dono, c.a_sexta], punch: [{ at: c.a_dono, s: 1.0 }, { at: c.a_sexta, s: 1.0 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 640)"><Rcd n={t > c.a_sexta - 0.5 ? 2 : 1} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="NO MESMO DIA" cor="green" size={70} />,
    },
    {
      id: "10 volta", a: t10, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_espera, c.d_enrolado], punch: [{ at: c.d_espera, s: 1.0 }, { at: c.d_enrolado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dfm n={(t > c.d_espera - 0.2 ? 1 : 0) + (t > c.d_enrolado - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="SEM PRESSA" cor="green" size={74} />,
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
