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
 * ATIVO-D0315-21 — "Com quem está a bola?" (grade 15/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Nove dias parada → um aponta para o outro → fila de espera até a gaveta → ninguém perguntou → uma bola só → três linhas → exemplo → troca de nome → três dias → pergunta certa → três linhas ao comprador → para na mão de alguém.
 * Exemplo com prazos e papéis inventados. Fontes na Parte A do roteiro.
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
/** Bola chapada (raio `r`, centro em 0). */
const Bla: React.FC<{ x?: number; y?: number; r?: number; g?: number }> = ({ x = 0, y = 0, r = 60, g = 0 }) => <g transform={`translate(${x} ${y}) rotate(${g}) scale(${r / 60})`}><circle r={60} fill={A.hex} /><path d="M0 -24 L23 -7 L14 20 H-14 L-23 -7 Z" fill={INK} strokeWidth={6} /><path d="M0 -24 V-58 M23 -7 L54 -18 M14 20 L34 48 M-14 20 L-34 48 M-23 -7 L-54 -18" strokeWidth={8} /></g>;
/** Pessoa chapada (~160 × 290, base em 0). */
const Pes: React.FC<{ x: number; y: number; s?: number; cor: string; o?: number }> = ({ x, y, s = 1, cor, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><circle cy={-226} r={54} fill={DS.apoio.pele[0]} /><path d="M-78 0 V-90 Q-78 -160 0 -160 Q78 -160 78 -90 V0 Z" fill={cor} /></g>;
/** Nove dias riscados (`n` 0–9). */
export const Nve: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-190} width={400} height={380} rx={26} fill="#F4F4F2" /><rect x={-330} y={-190} width={400} height={62} rx={24} fill={DS.cor.alerta.hex} />{Array.from({ length: 9 }, (_, i) => { const x = -252 + (i % 3) * 122, y = -76 + Math.floor(i / 3) * 96; return <g key={i}><rect x={x - 50} y={y - 38} width={100} height={78} rx={14} fill="#C9CDD4" strokeWidth={8} />{n > i ? <path d={`M${x - 26} ${y - 22} L${x + 26} ${y + 24} M${x + 26} ${y - 22} L${x - 26} ${y + 24}`} stroke={DS.cor.alerta.hex} strokeWidth={15} /> : null}</g>; })}<g transform="translate(215 0)"><Tx y={14} s={190} cor={DS.cor.alerta.hex}>9</Tx><Tx y={92} s={70} cor="#F4F4F2">dias</Tx></g></g>;
/** Um aponta para o outro (`n` 0–2). */
export const Apn: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["você", "o banco"].map((a, i) => { const l = i ? 1 : -1, on = n > i; return <g key={a} transform={`translate(${l * 225} 0)`}><Pes x={0} y={130} s={0.98} cor={i ? "#8E9096" : "#2F3E6E"} /><Tx y={188} s={52} cor="#F4F4F2">{a}</Tx>{on ? <path d={`M${-l * 66} ${i ? 72 : 12} H${-l * 186} m${l * 24} -24 l${-l * 24} 24 l${l * 24} 24`} fill="none" stroke={DS.cor.alerta.hex} strokeWidth={24} /> : null}</g>; })}<Tx y={-110} s={120} cor={DS.cor.alerta.hex}>?</Tx></g>;
/** Fila de espera (`n` 0–3): cliente, banco, gaveta. */
export const Esr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["cliente", "banco", "gaveta"].map((a, i) => { const on = n > i, k = i === 2 ? DS.cor.alerta.hex : "#F4F4F2"; return <g key={a} transform={`translate(${-235 + i * 235} 0)`} opacity={on ? 1 : 0.32}>{i === 0 ? <><circle cy={-78} r={46} fill={DS.apoio.pele[0]} /><path d="M-70 80 V20 Q-70 -20 0 -20 Q70 -20 70 20 V80 Z" fill="#6E7480" /></> : i === 1 ? <><path d="M-86 -50 L0 -124 L86 -50 Z" fill="#F4F4F2" />{[-54, 0, 54].map((x) => <path key={x} d={`M${x} -40 V54`} stroke="#F4F4F2" strokeWidth={22} />)}<path d="M-86 72 H86" stroke="#F4F4F2" strokeWidth={22} /></> : <><rect x={-86} y={-100} width={172} height={180} rx={12} fill="#8E9096" /><rect x={-74} y={-34} width={148} height={64} rx={8} fill={k} strokeWidth={9} /><rect x={-46} y={-84} width={92} height={60} rx={6} fill="#F4F4F2" strokeWidth={8} /><path d="M-18 0 H18" strokeWidth={12} /></>}<Tx y={150} s={50} cor="#F4F4F2">{a}</Tx>{i && on ? <path d="M-142 -20 h40 m-17 -17 l17 17 l-17 17" stroke="#F4F4F2" strokeWidth={14} fill="none" /> : null}</g>; })}</g>;
/** Uma bola passando de mão em mão: `p` 0–2. */
export const Pas: React.FC<{ p: number }> = ({ p }) => { const k = Math.min(1.999, Math.max(0, p)), i = Math.floor(k), f = k - i; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-340 190 H340" stroke="#8E9096" strokeWidth={14} />{["#2F3E6E", "#8E9096", "#6E7480"].map((q, j) => <Pes key={q} x={-235 + j * 235} y={190} s={0.92} cor={q} o={Math.abs(k - j) < 0.5 ? 1 : 0.6} />)}<Bla x={-235 + 235 * (i + f)} y={110 - 150 * Math.sin(f * Math.PI)} r={56} g={(i + f) * 200} /></g>; };
/** Três linhas do negócio (`n` 0–3): vazias ou com o exemplo (`e`). */
export const Tln: React.FC<{ n: number; e?: boolean; nome?: string; q?: number }> = ({ n, e = false, nome = "o dono", q = 1 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-335} y={-205} width={670} height={400} rx={28} fill="#F4F4F2" />{(e ? [["com quem", nome], ["falta", "certidão"], ["desde", "segunda"]] : [["1", "com quem está"], ["2", "o que falta"], ["3", "desde quando"]]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-136 + i * 131})`} opacity={on ? 1 : 0.3}>{e ? <><Tx x={-190} y={18} s={48} cor={INK}>{a}</Tx><g transform={`translate(136 0) scale(${i ? 1 : 0.7 + 0.3 * q})`}><rect x={-172} y={-50} width={344} height={100} rx={24} fill={on ? A.hex : "#C9CDD4"} strokeWidth={10} /><Tx y={20} s={58} cor={INK}>{b}</Tx></g></> : <><circle cx={-262} r={40} fill={on ? A.hex : "#C9CDD4"} strokeWidth={10} /><Tx x={-262} y={18} s={50} cor={INK}>{a}</Tx><Tx x={62} y={22} s={64} cor={INK}>{b}</Tx></>}</g>; })}</g>;
/** Três dias e o telefone: `p` 0–1. */
export const Tds: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((i) => { const on = p * 3 > i; return <g key={i} transform={`translate(${-262 + i * 130} 0)`}><rect x={-54} y={-76} width={108} height={152} rx={18} fill={on ? (i === 2 ? DS.cor.alerta.hex : "#F4F4F2") : "#59606E"} /><Tx y={26} s={74} cor={on ? INK : "#C9CDD4"}>{String(i + 1)}</Tx></g>; })}<g transform="translate(215 0)" opacity={p > 0.95 ? 1 : 0.35}><rect x={-92} y={-170} width={184} height={340} rx={32} fill={INK} stroke="#F4F4F2" strokeWidth={12} /><rect x={-68} y={-128} width={136} height={244} rx={12} fill={p > 0.95 ? A.hex : "#59606E"} strokeWidth={8} /><path d="M-30 -36 Q-44 -8 -14 26 Q18 58 40 42 L26 14 L10 20 Q-8 4 -12 -12 L0 -24 L-16 -50 Z" fill="#F4F4F2" strokeWidth={9} /></g></g>;
/** Bola parada na mão de alguém: `p` 0–1 chega. */
export const Bmo: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-340 190 H340" stroke="#8E9096" strokeWidth={14} />{[-1, 0, 1].map((l) => <Pes key={l} x={l * 225} y={190} s={l ? 0.92 : 1.12} cor={l ? "#6E7480" : "#8E9096"} o={l ? 0.5 : 1} />)}<Bla x={-330 + 330 * p} y={100 - 170 * Math.sin(p * Math.PI)} r={70} g={360 * p} /></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_banco - 1.55;
  const t3 = c.t_papel - 2.9;
  const t4 = c.p_errou - 0.55;
  const t5 = c.v_bola - 1.15;
  const t6 = c.a_quem - 2.3;
  const t7 = c.a_casamento - 1.6;
  const t8 = c.a_nome - 1.5;
  const t9 = c.a_dias - 1.0;
  const t10 = c.a_devolver - 2.5;
  const t11 = c.a_novidade - 1.3;
  const t12 = c.d_sozinha - 0.95;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 nove dias", a: 0, b: t2, clima: "tensao", vin: 0.74, push: 0.015, hits: [c.h_parada], punch: [{ at: c.h_parada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nve n={3 + Math.round(6 * prog(t, 0.05, 1.0, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="VENDA PARADA" cor="red" size={80} />,
    },
    {
      id: "2 um aponta", a: t2, b: t3, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.h_banco], punch: [{ at: c.h_banco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Apn n={(t > c.h_banco - 0.3 ? 1 : 0) + (t > c.h_banco + 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="UM ESPERA O OUTRO" cor="red" size={64} />,
    },
    {
      id: "3 gaveta", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_papel, c.t_gaveta], punch: [{ at: c.t_papel, s: 1.0 }, { at: c.t_gaveta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Esr n={(t > t3 + 0.1 ? 1 : 0) + (t > t3 + 0.9 ? 1 : 0) + (t > c.t_gaveta - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ELE NEM SABE" size={78} />,
    },
    {
      id: "4 ninguem perguntou", a: t4, b: t5, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.p_errou, c.p_bola], punch: [{ at: c.p_errou, s: 1.0 }, { at: c.p_bola, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t4 + 0.05} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={90}>Com quem está</Tx><Tx y={80} s={90}>a bola?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NINGUÉM PERGUNTOU" size={62} />,
    },
    {
      id: "5 uma bola", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_bola, c.v_mao], punch: [{ at: c.v_bola, s: 1.0 }, { at: c.v_mao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pas p={prog(t, c.v_bola + 0.2, 0.8, ease.inOut) + prog(t, c.v_mao - 0.6, 0.8, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="UMA MÃO POR VEZ" cor="green" size={70} />,
    },
    {
      id: "6 tres linhas", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_quem, c.a_falta, c.a_desde], punch: [{ at: c.a_quem, s: 1.0 }, { at: c.a_falta, s: 1.0 }, { at: c.a_desde, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tln n={(t > c.a_quem - 0.2 ? 1 : 0) + (t > c.a_falta - 0.4 ? 1 : 0) + (t > c.a_desde - 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t6, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="TRÊS LINHAS" cor="green" size={76} />,
    },
    {
      id: "7 exemplo", a: t7, b: t8, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_casamento], punch: [{ at: c.a_casamento, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tln e n={(t > t7 + 0.1 ? 1 : 0) + (t > c.a_casamento - 0.5 ? 1 : 0) + (t > c.a_casamento + 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="FICA ASSIM" size={76} />,
    },
    {
      id: "8 troque o nome", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_nome], punch: [{ at: c.a_nome, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tln e n={3} nome={t > c.a_nome - 0.2 ? "o banco" : "o dono"} q={t > c.a_nome - 0.2 ? prog(t, c.a_nome - 0.2, 0.25) : 1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PASSOU? TROQUE" cor="green" size={76} />,
    },
    {
      id: "9 tres dias", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_dias], punch: [{ at: c.a_dias, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tds p={prog(t, t9 + 0.1, 1.5, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="TRÊS DIAS? LIGUE" cor="red" size={72} />,
    },
    {
      id: "10 a pergunta", a: t10, b: t11, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_devolver], punch: [{ at: c.a_devolver, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={74}>O que falta para</Tx><Tx y={80} s={74}>você me devolver?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="PERGUNTE ASSIM" cor="green" size={72} />,
    },
    {
      id: "11 comprador", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_novidade, c.a_adivinhar], punch: [{ at: c.a_novidade, s: 1.0 }, { at: c.a_adivinhar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tln e n={3} nome="o banco" /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="MANDE AS TRÊS LINHAS" cor="green" size={60} />,
    },
    {
      id: "12 na mao", a: t12, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_sozinha, c.d_alguem], punch: [{ at: c.d_sozinha, s: 1.0 }, { at: c.d_alguem, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Bmo p={prog(t, c.d_alguem - 1.1, 0.9, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="PARA NA MÃO DE ALGUÉM" cor="green" size={54} />,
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
