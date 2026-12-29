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
 * ATIVO-D0302-10 — "A idade muda a parcela" (grade 02/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Escolheram → parcela maior → conta de 35 anos → ele tem 62 → soma até 80 anos e 6 meses → sobe mais de R$ 600 → vergonha → data de nascimento → vale o mais velho → três perguntas → surpresa é o problema.
 * Exemplo: R$ 300 mil, 11% ao ano, amortização constante, sem seguro. Personagens fictícios.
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
const CLI = { ...VIS.lider, terno: "#6E7480", sombraTerno: "#59606E" };
/** Prédio com o apartamento escolhido: `p` 0–1 acende a janela. */
export const Esk: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-190} y={-215} width={380} height={430} rx={22} fill="#59606E" />{[0, 1, 2].map((l) => [0, 1, 2].map((k) => { const on = l === 1 && k === 1 && p > 0.5; return <rect key={`${l}${k}`} x={-150 + k * 108} y={-174 + l * 108} width={84} height={76} rx={10} fill={on ? A.hex : "#C9CDD4"} strokeWidth={on ? 14 : 10} />; }))}<rect x={-40} y={146} width={80} height={69} fill="#262C38" /><path d="M-250 215 H250" strokeWidth={16} />{p > 0.02 ? <g transform={`translate(150 -20) scale(${p})`}><circle r={78} fill={A.hex} /><path d="M0 36 C-60 -4 -36 -52 0 -20 C36 -52 60 -4 0 36 Z" fill="#F4F4F2" strokeWidth={11} /></g> : null}</g>;
/** Parcela falada e parcela que veio: `p` 0–1. */
export const Pcl: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["você falou", "3.330", 150], ["veio", "3.970", 150 + 100 * p]] as [string, string, number][]).map(([x, v, h], i) => <g key={x} transform={`translate(${-180 + i * 360} 0)`} opacity={i ? Math.max(0.35, p) : 1}><rect x={-130} y={200 - h} width={260} height={h} rx={20} fill={i ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx y={172} s={74} cor={INK}>{v}</Tx><Tx y={160 - h} s={54} cor="#F4F4F2">{x}</Tx></g>)}<path d="M-340 212 H340" strokeWidth={16} /></g>;
/** Calendário de trinta e cinco anos: `p` 0–1. */
export const Tcn: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-230} y={-180} width={460} height={390} rx={36} fill="#F4F4F2" /><path d="M-230 -84 V-144 Q-230 -180 -194 -180 H194 Q230 -180 230 -144 V-84 Z" fill={A.hex} /><path d="M-120 -216 V-140 M120 -216 V-140" strokeWidth={24} /><Tx y={92} s={190} cor={INK}>{String(Math.round(35 * p))}</Tx><Tx y={172} s={64} cor={INK}>anos</Tx></g>;
/** Régua: idade, prazo que sobra e o limite. `n` 1 idade · 2 limite · 3 sobra. */
export const Rgu: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-340} y={-30} width={680} height={110} rx={20} fill="#59606E" />{n > 0 ? <><rect x={-340} y={-30} width={526} height={110} rx={20} fill="#C9CDD4" /><Tx x={-80} y={46} s={66} cor={INK}>62 anos</Tx></> : null}{n > 2 ? <><rect x={186} y={-30} width={154} height={110} rx={20} fill={A.hex} /><Tx x={263} y={48} s={74} cor={INK}>18</Tx><Tx x={262} y={150} s={52} cor="#F4F4F2">de prazo</Tx></> : null}<g opacity={n > 1 ? 1 : 0.35}><path d="M340 -76 V112" strokeWidth={26} /><path d="M340 -76 V112" strokeWidth={11} stroke={DS.cor.alerta.hex} /><rect x={-120} y={-190} width={460} height={106} rx={24} fill="#F4F4F2" /><Tx x={110} y={-118} s={52} cor={INK}>80 anos e meio</Tx></g></g>;
/** Ficha com a data de nascimento: `p` 0–1 preenche. */
export const Nas: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-335} y={-180} width={670} height={360} rx={34} fill="#F4F4F2" /><Tx y={-84} s={62} cor={INK}>data de nascimento</Tx>{["dia", "mês", "ano"].map((x, i) => { const on = p * 3 > i + 0.4; return <g key={x} transform={`translate(${-200 + i * 200} 50)`}><rect x={-86} y={-76} width={172} height={150} rx={22} fill={on ? A.hex : "#C9CDD4"} strokeWidth={11} /><Tx y={22} s={62} cor={INK}>{x}</Tx></g>; })}</g>;
/** Duas idades, vale a maior: `p` 0–1. */
export const Mvl: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["54", 0], ["62", 1]] as [string, number][]).map(([x, k]) => { const on = k === 1 && p > 0.5; return <g key={x} transform={`translate(${-175 + k * 350} 0) scale(${on ? 1.06 : 0.94})`} opacity={k === 0 && p > 0.5 ? 0.5 : 1}><rect x={-145} y={-180} width={290} height={350} rx={34} fill={on ? A.hex : "#F4F4F2"} /><Tx y={40} s={150} cor={INK}>{x}</Tx><Tx y={118} s={56} cor={INK}>anos</Tx></g>; })}</g>;
/** Três perguntas ao banco: `n` 0–3. */
export const Tpb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["qual o prazo máximo?", "quanto é o seguro?", "só no mais novo?"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-148 + i * 148})`}><rect x={-345} y={-62} width={690} height={124} rx={30} fill={on ? (i === 2 ? A.hex : "#F4F4F2") : "#59606E"} /><Tx y={20} s={56} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Bolo com certo e caixa-surpresa com alerta: `n` 0–2. */
export const Bls: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-180 0)" opacity={n > 0 ? 1 : 0.4}><path d="M0 -190 V-120" strokeWidth={30} /><path d="M0 -190 V-120" strokeWidth={12} stroke="#F4F4F2" /><path d="M0 -236 Q22 -208 0 -194 Q-22 -208 0 -236 Z" fill={A.hex} strokeWidth={9} /><path d="M-130 -116 H130 V60 H-130 Z" fill="#F4F4F2" /><path d="M-130 -116 H130 V-60 Q98 -20 65 -60 Q32 -20 0 -60 Q-32 -20 -65 -60 Q-98 -20 -130 -60 Z" fill="#C9CDD4" /><path d="M-160 66 H160" strokeWidth={18} /><Tx y={156} s={64} cor="#F4F4F2">idade</Tx><path d="M-40 10 L-10 36 L44 -20" fill="none" strokeWidth={34} /><path d="M-40 10 L-10 36 L44 -20" fill="none" strokeWidth={17} stroke={A.hex} /></g><g transform="translate(180 0)" opacity={n > 1 ? 1 : 0.4}><rect x={-120} y={-60} width={240} height={122} fill={DS.cor.alerta.hex} /><g transform={`translate(0 ${n > 1 ? -60 : 0}) rotate(${n > 1 ? -9 : 0})`}><rect x={-140} y={-112} width={280} height={56} rx={12} fill="#F4F4F2" /></g><Tx y={34} s={96} cor={INK}>!</Tx><Tx y={156} s={64} cor="#F4F4F2">surpresa</Tx></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_apartamento + 0.35;
  const t3 = c.t_trinta - 1.7;
  const t4 = c.t_sessenta - 0.9;
  const t5 = c.p_idade - 0.8;
  const t6 = c.p_primeira - 1.5;
  const t7 = c.v_idade - 1.2;
  const t8 = c.a_pergunte - 0.3;
  const t9 = c.a_velho - 2.3;
  const t10 = c.a_prazo - 1.9;
  const t11 = c.d_idade - 0.25;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 escolheram", a: 0, b: t2, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.h_apartamento], punch: [{ at: c.h_apartamento, s: 1.0 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 664)"><Esk p={prog(t, c.h_apartamento - 0.35, 0.3, ease.out)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ESCOLHERAM" cor="green" size={80} />,
      flash: c.h_apartamento - 0.05,
    },
    {
      id: "2 a parcela veio maior", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_parcela, c.h_parcela + 1.1], punch: [{ at: c.h_parcela, s: 1.0 }, { at: c.h_parcela + 1.1, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 652)"><Pcl p={prog(t, c.h_parcela + 0.5, 0.5, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={gesto(t, t2, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="VEIO BEM MAIOR" cor="red" size={68} />,
    },
    {
      id: "3 trinta e cinco anos", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_trinta], punch: [{ at: c.t_trinta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tcn p={prog(t, c.t_trinta - 0.7, 0.7, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="A SUA CONTA" size={76} />,
    },
    {
      id: "4 ele tem 62", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_sessenta], punch: [{ at: c.t_sessenta, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4 + 0.1} x={540} y={600}><g transform="scale(0.98)"><Cartao k="62 ANOS" on={false} s={124} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="SÓ QUE ELE TEM" size={68} />,
    },
    {
      id: "5 idade mais prazo", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_idade, c.p_oitenta, c.p_sobram], punch: [{ at: c.p_idade, s: 1.0 }, { at: c.p_oitenta, s: 1.0 }, { at: c.p_sobram, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Rgu n={(t > c.p_idade - 0.4 ? 1 : 0) + (t > c.p_oitenta - 0.3 ? 1 : 0) + (t > c.p_sobram - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="IDADE + PRAZO" size={72} />,
    },
    {
      id: "6 seiscentos a mais", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_primeira, c.p_seiscentos], punch: [{ at: c.p_primeira, s: 1.0 }, { at: c.p_seiscentos, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={590}><g transform="scale(0.98)"><Cartao k="1ª PARCELA" on={false} s={96} /></g></Pop><Pop t={t} at={c.p_seiscentos - 0.6} x={540} y={775}><g transform="scale(0.96)"><Cartao k="+ R$ 600" on={true} s={92} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="EM 300 MIL REAIS" cor="red" size={60} />,
    },
    {
      id: "7 vergonha", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_idade, c.v_vergonha], punch: [{ at: c.v_idade, s: 1.05 }, { at: c.v_vergonha, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={80}>e a idade dele?</Tx><Tx y={80} s={80}>ninguém falou</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="DEU VERGONHA" cor="red" size={72} />,
    },
    {
      id: "8 pergunte cedo", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_pergunte, c.a_nascimento], punch: [{ at: c.a_pergunte, s: 1.0 }, { at: c.a_nascimento, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 656)"><Nas p={prog(t, c.a_nascimento - 0.5, 1.0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PERGUNTE CEDO" cor="green" size={72} />,
    },
    {
      id: "9 vale o mais velho", a: t9, b: t10, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_velho], punch: [{ at: c.a_velho, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 656)"><Mvl p={prog(t, c.a_velho - 0.35, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="VALE O MAIS VELHO" size={60} />,
    },
    {
      id: "10 tres perguntas", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_prazo, c.a_seguro, c.a_novo], punch: [{ at: c.a_prazo, s: 1.0 }, { at: c.a_seguro, s: 1.0 }, { at: c.a_novo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tpb n={(t > c.a_prazo - 0.5 ? 1 : 0) + (t > c.a_seguro - 0.5 ? 1 : 0) + (t > c.a_novo - 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="AO BANCO" cor="green" size={84} />,
    },
    {
      id: "11 surpresa", a: t11, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_idade, c.d_surpresa], punch: [{ at: c.d_idade, s: 1.0 }, { at: c.d_surpresa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 690)"><Bls n={(t > c.d_idade - 0.15 ? 1 : 0) + (t > c.d_surpresa - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="O PROBLEMA É OUTRO" cor="green" size={56} />,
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
