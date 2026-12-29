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
 * ATIVO-D0301-10 — "Alugo agora, compro depois" (grade 01/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Amou o apartamento → alugar e comprar → todos dizem sim, papel em branco → preço subiu → aluguel não conta? → duas lembranças → quatro linhas → advogado e cartório → depois a gente vê.
 * Cena e personagens fictícios; nenhuma empresa citada.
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
/** Porta aberta do apartamento com a chave: `p` 0–1 abre. */
export const Pta: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={-215} width={500} height={430} rx={26} fill="#59606E" /><rect x={-112} y={-160} width={224} height={375} fill={A.hex} /><path d={`M-112 -160 L${-112 + 224 - 150 * p} ${-160 + 34 * p} V${215 - 0 * p} H-112 Z`} fill="#F4F4F2" /><circle cx={78 - 150 * p} cy={40} r={11} fill={INK} stroke="none" />{[-184, 184].map((x) => <g key={x}><rect x={x - 42} y={-110} width={84} height={104} rx={12} fill="#C9CDD4" strokeWidth={10} /><path d={`M${x} -110 V-6`} strokeWidth={8} /></g>)}<path d="M-280 215 H280" strokeWidth={16} /></g>;
/** Alugar agora, comprar depois: `n` 0–2. */
export const Alc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-56 0 H56 M32 -30 L62 0 L32 30" fill="none" strokeWidth={18} stroke={A.hex} />{["alugar", "comprar"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-210 + i * 420} 0)`} opacity={on ? 1 : 0.4}><circle r={128} fill={on ? (i ? A.hex : "#F4F4F2") : "#59606E"} />{i ? <path d="M-66 0 L0 -66 L66 0 V64 H-66 Z M-18 64 V16 H18 V64" fill="none" strokeWidth={15} /> : <g transform="rotate(-38)"><circle cx={-40} r={34} fill="none" strokeWidth={17} /><path d="M-6 0 H72 M40 0 V28 M66 0 V24" fill="none" strokeWidth={17} /></g>}<Tx y={200} s={62} cor="#F4F4F2">{x}</Tx></g>; })}</g>;
/** Contrato em branco: `p` 0–1 interrogação. */
export const Vaz: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-130 -170 H80 L130 -120 V180 H-130 Z" fill="#F4F4F2" /><path d="M80 -170 V-120 H130" fill="none" strokeWidth={10} /><path d="M-86 -70 H86 M-86 -20 H86 M-86 30 H86" strokeWidth={9} stroke="#C9CDD4" strokeDasharray="4 22" />{p > 0.02 ? <g transform={`translate(0 80) scale(${p})`}><circle r={66} fill={DS.cor.alerta.hex} /><Tx y={32} s={92} cor={INK}>?</Tx></g> : null}</g>;
/** Preço subindo em um ano: `p` 0–1. */
export const Sub: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-330 40 L-190 -90 L-50 40 V200 H-330 Z" fill="#F4F4F2" /><rect x={-222} y={96} width={64} height={104} fill={A.hex} /><g transform={`translate(150 ${110 - 170 * p})`}><path d="M-160 0 L-104 -70 H170 V70 H-104 Z" fill={p > 0.5 ? DS.cor.alerta.hex : "#C9CDD4"} /><circle cx={-106} r={13} fill={INK} stroke="none" /><Tx x={42} y={22} s={60} cor={INK}>{`${Math.round(300 + 40 * p)} mil`}</Tx></g><path d={`M150 200 V${200 - 40 * p}`} strokeWidth={0} stroke="none" />{p > 0.6 ? <path d="M110 190 V92 M72 128 L110 88 L148 128" fill="none" strokeWidth={20} stroke={DS.cor.alerta.hex} /> : null}</g>;
/** Duas lembranças: `n` 0–2. */
export const Dlb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["desconta", "tudo"], ["não", "desconta"]] as [string, string][]).map(([x, y], i) => { const on = n > i; return <g key={i} transform={`translate(${-185 + i * 370} 0)`} opacity={on ? 1 : 0.4}><path d={`M-150 -160 H150 Q172 -160 172 -138 V70 Q172 92 150 92 H${i ? 60 : -10} L${i ? 40 : -40} 150 L${i ? 0 : -70} 92 H-150 Q-172 92 -172 70 V-138 Q-172 -160 -150 -160 Z`} fill={on ? (i ? DS.cor.alerta.hex : "#F4F4F2") : "#59606E"} /><Tx y={-44} s={62} cor={on ? INK : "#C9CDD4"}>{x}</Tx><Tx y={36} s={62} cor={on ? INK : "#C9CDD4"}>{y}</Tx></g>; })}</g>;
/** Preço e prazo: `n` 0–2. */
export const Pdi: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["o preço", "até que dia"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-182 + i * 364} 0)`} opacity={on ? 1 : 0.4}><rect x={-164} y={-190} width={328} height={380} rx={32} fill={on ? "#F4F4F2" : "#59606E"} />{i === 0 ? <g transform="translate(0 -40)"><path d="M-110 0 L-64 -66 H112 V66 H-64 Z" fill={A.hex} /><circle cx={-66} r={11} fill={INK} stroke="none" /><Tx x={30} y={26} s={74} cor={INK}>R$</Tx></g> : <g transform="translate(0 -44)"><rect x={-92} y={-84} width={184} height={172} rx={20} fill="#C9CDD4" /><path d="M-92 -36 H92 M-46 -108 V-62 M46 -108 V-62" strokeWidth={13} /><path d="M-38 24 L-8 54 L44 -4" fill="none" stroke={A.hex} strokeWidth={20} /></g>}<Tx y={140} s={i ? 48 : 58} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** O que desconta e o que acontece se der errado: `n` 0–2. */
export const Dde: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["quanto desconta?", "e se não der certo?"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-102 + i * 204})`} opacity={on ? 1 : 0.4}><rect x={-345} y={-88} width={690} height={176} rx={34} fill={on ? "#F4F4F2" : "#59606E"} />{i === 0 ? <g transform="translate(-262 0)"><path d="M0 -50 A50 50 0 1 0 50 0 L0 0 Z" fill="#C9CDD4" strokeWidth={10} /><path d="M10 -10 V-56 A48 48 0 0 1 58 -10 Z" fill={A.hex} strokeWidth={10} /></g> : <g transform="translate(-262 0)"><circle r={52} fill={DS.cor.alerta.hex} strokeWidth={11} /><path d="M-20 -20 L20 20 M20 -20 L-20 20" strokeWidth={14} /></g>}<Tx x={62} y={20} s={52} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Contrato com quatro linhas certas e o selo do cartório: `p` 0–1. */
export const Qlt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-250 -215 H190 L250 -155 V215 H-250 Z" fill="#F4F4F2" /><path d="M190 -215 V-155 H250" fill="none" strokeWidth={10} />{["preço", "prazo", "desconto", "saída"].map((x, i) => <g key={x} transform={`translate(-60 ${-130 + i * 92})`}><path d="M-146 -8 L-124 14 L-88 -28" fill="none" stroke={INK} strokeWidth={26} /><path d="M-146 -8 L-124 14 L-88 -28" fill="none" stroke={A.hex} strokeWidth={13} /><Tx x={70} y={18} s={50} cor={INK}>{x}</Tx></g>)}{p > 0.02 ? <g transform={`translate(236 176) rotate(-10) scale(${p})`}><circle r={92} fill={A.hex} /><Tx y={-4} s={34} cor={INK}>registro</Tx><Tx y={38} s={34} cor={INK}>cartório</Tx></g> : null}</g>;
/** A frase riscada: `p` 0–1. */
export const Dgv: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-300 -160 H300 Q330 -160 330 -130 V80 Q330 110 300 110 H60 L10 176 L-10 110 H-300 Q-330 110 -330 80 V-130 Q-330 -160 -300 -160 Z" fill="#F4F4F2" /><Tx y={-48} s={78} cor={INK}>depois</Tx><Tx y={50} s={78} cor={INK}>a gente vê</Tx><path d="M-280 60 L280 -110" stroke={INK} strokeWidth={36} strokeDasharray={`${590 * p} 700`} opacity={p > 0.02 ? 1 : 0} /><path d="M-280 60 L280 -110" stroke={DS.cor.alerta.hex} strokeWidth={20} strokeDasharray={`${590 * p} 700`} opacity={p > 0.02 ? 1 : 0} /></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_alugar - 0.75;
  const t3 = c.t_claro - 0.8;
  const t4 = c.p_ano - 0.5;
  const t5 = c.p_aluguel - 0.7;
  const t6 = c.v_conversa - 1.9;
  const t7 = c.a_quatro - 2.3;
  const t8 = c.a_preco - 0.7;
  const t9 = c.a_desconta - 1.4;
  const t10 = c.a_advogado - 1.0;
  const t11 = c.d_depois - 0.45;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 amou o apartamento", a: 0, b: t2, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.h_apartamento], punch: [{ at: c.h_apartamento, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Pta p={prog(t, 0.25, 0.7, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ELE AMOU" cor="green" size={84} />,
      flash: c.h_apartamento - 0.05,
    },
    {
      id: "2 alugar e comprar", a: t2, b: t3, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.h_alugar, c.h_comprar], punch: [{ at: c.h_alugar, s: 1.0 }, { at: c.h_comprar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 632)"><Alc n={(t > c.h_alugar - 0.2 ? 1 : 0) + (t > c.h_comprar - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="E FEZ UM PEDIDO" size={66} />,
    },
    {
      id: "3 papel em branco", a: t3, b: t4, clima: "tensao", vin: 0.74, push: 0.015, hits: [c.t_claro, c.t_escreveu], punch: [{ at: c.t_claro, s: 1.0 }, { at: c.t_escreveu, s: 1.0 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 660)"><Vaz p={prog(t, c.t_escreveu - 0.4, 0.3, ease.out)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NADA NO PAPEL" cor="red" size={72} />,
    },
    {
      id: "4 o preco subiu", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_ano, c.p_subiu], punch: [{ at: c.p_ano, s: 1.0 }, { at: c.p_subiu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sub p={prog(t, c.p_subiu - 0.45, 0.5, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="UM ANO DEPOIS" size={72} />,
    },
    {
      id: "5 e o aluguel", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_aluguel], punch: [{ at: c.p_aluguel, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={86}>E o aluguel</Tx><Tx y={80} s={86}>que eu paguei?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NÃO CONTA?" cor="red" size={82} />,
    },
    {
      id: "6 duas lembrancas", a: t6, b: t7, clima: "conflito", vin: 0.74, push: 0.015, hits: [c.v_conversa], punch: [{ at: c.v_conversa, s: 1.0 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 640)"><Dlb n={(t > c.v_conversa - 1.5 ? 1 : 0) + (t > c.v_conversa - 0.7 ? 1 : 0)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="DUAS LEMBRANÇAS" cor="red" size={64} />,
    },
    {
      id: "7 quatro linhas", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_quatro], punch: [{ at: c.a_quatro, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={590}><g transform="scale(0.98)"><Cartao k="4 LINHAS" on={false} s={112} /></g></Pop><Pop t={t} at={c.a_quatro + 0.6} x={540} y={775}><g transform="scale(0.94)"><Cartao k="ANTES DA CHAVE" on={true} s={68} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="DÁ PARA FAZER" cor="green" size={72} />,
    },
    {
      id: "8 preco e prazo", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_preco, c.a_dia], punch: [{ at: c.a_preco, s: 1.0 }, { at: c.a_dia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pdi n={(t > c.a_preco - 0.3 ? 1 : 0) + (t > c.a_dia - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="LINHAS 1 E 2" size={76} />,
    },
    {
      id: "9 desconto e saida", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_desconta, c.a_desistir], punch: [{ at: c.a_desconta, s: 1.0 }, { at: c.a_desistir, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 660)"><Dde n={(t > c.a_desconta - 0.6 ? 1 : 0) + (t > c.a_desistir - 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="LINHAS 3 E 4" size={76} />,
    },
    {
      id: "10 advogado e cartorio", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_advogado, c.a_cartorio], punch: [{ at: c.a_advogado, s: 1.0 }, { at: c.a_cartorio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 666)"><Qlt p={prog(t, c.a_cartorio - 0.3, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="PEÇA PARA LER" cor="green" size={72} />,
    },
    {
      id: "11 depois a gente ve", a: t11, b: tFim, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.d_depois, c.d_briga], punch: [{ at: c.d_depois, s: 1.0 }, { at: c.d_briga, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 650)"><Dgv p={prog(t, c.d_briga - 0.45, 0.4, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="A BRIGA COMEÇA AQUI" cor="red" size={56} />,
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
