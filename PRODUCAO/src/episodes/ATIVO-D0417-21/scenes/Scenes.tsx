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
 * ATIVO-D0417-21 — "É só uma pintura. Quanto?" (grade 17/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Parede manchada → valor cresce na cabeça → trinta × nove → medo arredonda → pintor → parede e teto → fora da tinta → água primeiro → preço, dias, validade → folha na visita → mostre → torneira, piso, armário → desconto do tamanho da obra → quem mostra decide.
 * Valores de exemplo, marcados na tela. Fontes na Parte A do roteiro.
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
/** Folha escrita (centro em 0, 260 × 340): `n` linhas prontas. */
const Fol: React.FC<{ x: number; y: number; s?: number; k: string; n?: number; children?: React.ReactNode }> = ({ x, y, s = 1, k, n = 4, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-130} y={-170} width={260} height={340} rx={16} fill="#F4F4F2" /><rect x={-130} y={-170} width={260} height={56} rx={16} fill={k} />{[0, 1, 2, 3].map((i) => n > i ? <path key={i} d={`M-94 ${-74 + i * 44} H${i % 2 ? 40 : 90}`} stroke="#C9CDD4" strokeWidth={15} /> : null)}{children}</g>;
/** Parede manchada: `n` 0–1. */
export const Par: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-190} width={580} height={340} fill="#C9CDD4" /><rect x={-300} y={150} width={600} height={40} fill="#A98A6A" /><path d="M-190 -60 q30 -60 90 -30 q60 -20 60 40 q20 60 -50 60 q-70 30 -96 -20 q-20 -24 -4 -50 Z" fill="#8E9096" strokeWidth={9} /><path d="M-20 110 L10 60 L-10 30 L24 -10" fill="none" strokeWidth={9} /><g transform="translate(160 -30)"><circle r={92} fill={n > 0 ? A.hex : "#F4F4F2"} /><Tx y={n > 0 ? 25 : 36} s={n > 0 ? 70 : 110} cor={INK}>{n > 0 ? "R$?" : "?"}</Tx></g></g>;
/** O valor cresce na cabeça: `q` 0–1. */
export const Crs: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-190} y={190} s={1.1} k="#6E7480" p={DS.apoio.pele[1]} /><circle cx={-104} cy={-60} r={15} fill="#F4F4F2" strokeWidth={9} /><circle cx={-66} cy={-92} r={22} fill="#F4F4F2" strokeWidth={10} /><g transform={`translate(${120} -20) scale(${0.52 + 0.5 * q})`}><path d="M-160 96 Q-226 76 -206 8 Q-196 -52 -130 -52 Q-120 -144 -20 -150 Q76 -154 104 -76 Q196 -86 206 8 Q212 90 132 98 Z" fill={q > 0.6 ? DS.cor.alerta.hex : "#F4F4F2"} /><Tx y={36} s={124} cor={q > 0.6 ? "#F4F4F2" : INK}>R$</Tx></g></g>;
/** Trinta pedidos × nove de custo: `n` 0–2. */
export const Tnv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([[-150, 300, "30 mil", "ele pede", 0], [150, 90, "9 mil", "o pintor", 1]] as [number, number, string, string, number][]).map(([x, h, a, l, i]) => <g key={a} opacity={n > i ? 1 : 0.3}><rect x={x - 112} y={130 - h} width={224} height={h} fill={i ? A.hex : DS.cor.alerta.hex} /><Tx x={x} y={i ? 20 : -20} s={i ? 64 : 62} cor={i ? "#F4F4F2" : "#F4F4F2"}>{a}</Tx><Tx x={x} y={188} s={46} cor="#F4F4F2">{l}</Tx></g>)}<Tx x={176} y={-142} s={38} cor="#C9CDD4">exemplo</Tx></g>;
/** O medo arredonda para cima: `q` 0–1. */
export const Mdo: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d={`M-250 150 L-90 ${120 - 30 * q} L60 ${110 - 130 * q} L210 ${100 - 250 * q}`} fill="none" stroke={DS.cor.alerta.hex} strokeWidth={28} /><path d={`M130 ${110 - 240 * q} L214 ${96 - 250 * q} L196 ${184 - 250 * q}`} fill="none" stroke={DS.cor.alerta.hex} strokeWidth={28} /><g transform="translate(-130 -80)"><circle r={86} fill="#F4F4F2" /><circle cx={-28} cy={-14} r={12} fill={INK} /><circle cx={28} cy={-14} r={12} fill={INK} /><ellipse cy={36} rx={22} ry={12 + 16 * q} fill={INK} /></g></g>;
/** Pintor com rolo andando pela casa: `q` 0–1. */
export const Pnt: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-190} width={580} height={360} fill="#C9CDD4" /><rect x={-290} y={-190} width={Math.max(1, 360 * q)} height={360} fill={A.hex} strokeWidth={0} /><rect x={-290} y={-190} width={580} height={360} fill="none" /><g transform={`translate(${-250 + 360 * q} 0)`}><path d="M70 40 L30 -60 V-100" fill="none" strokeWidth={17} /><rect x={-50} y={-150} width={140} height={54} rx={16} fill="#F4F4F2" /><Pes x={120} y={170} s={0.96} k="#F4F4F2" p={DS.apoio.pele[4]} /></g></g>;
/** Cômodo: chão × parede e teto: `n` 0–2. */
export const Cmd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-290 -190 H290 L170 -90 H-170 Z" fill={n > 1 ? A.hex : "#C9CDD4"} /><path d="M-290 -190 L-170 -90 V80 L-290 190 Z M290 -190 L170 -90 V80 L290 190 Z" fill={n > 1 ? A.hex : "#C9CDD4"} /><rect x={-170} y={-90} width={340} height={170} fill={n > 1 ? A.hex : "#F4F4F2"} /><path d="M-290 190 L-170 80 H170 L290 190 Z" fill="#8E9096" />{n > 0 ? <path d="M-40 110 L40 166 M40 110 L-40 166" stroke={DS.cor.alerta.hex} strokeWidth={20} /> : null}{n > 1 ? <Tx y={14} s={54} cor={INK}>mede aqui</Tx> : null}</g>;
/** O que fica fora da tinta: `n` 0–3. */
export const For: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["buraco", "mofo", "água"].map((a, i) => <g key={a} transform={`translate(${-206 + i * 206} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-94} y={-170} width={188} height={340} rx={18} fill="#F4F4F2" />{i === 0 ? <path d="M-50 -60 L-20 -116 L30 -104 L56 -50 L20 0 L-36 -8 Z" fill={INK} /> : i === 1 ? <g>{[[-36, -90, 20], [20, -106, 14], [40, -50, 24], [-20, -30, 16], [-52, -40, 11]].map(([x, y, r], k) => <circle key={k} cx={x} cy={y} r={r} fill="#59606E" strokeWidth={6} />)}</g> : <path d="M0 -130 Q-62 -50 -50 -20 Q-40 16 0 16 Q40 16 50 -20 Q62 -50 0 -130 Z" fill="#6E86B0" />}<Tx y={112} s={46} cor={INK}>{a}</Tx></g>)}</g>;
/** Mancha que volta por cima da tinta: `q` 0–1, `n` resolvido. */
export const Mch: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-280} y={-180} width={560} height={360} fill="#F4F4F2" /><path d="M-280 -130 H280" stroke="#59606E" strokeWidth={34} /><path d="M30 -130 V-96" stroke={DS.cor.alerta.hex} strokeWidth={20} /><path d="M-70 -60 q40 -40 100 -24 q80 -10 90 56 q30 70 -50 90 q-90 36 -140 -10 q-50 -50 0 -112 Z" fill="#6E86B0" strokeWidth={10} opacity={q} />{[0, 1, 2].map((i) => <circle key={i} cx={30} cy={-70 + i * 60} r={12} fill="#6E86B0" strokeWidth={6} />)}</g>;
/** Três dados do orçamento: `n` 0–3. */
export const Trs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-196} width={580} height={392} rx={22} fill="#F4F4F2" />{["preço", "quantos dias", "até quando"].map((a, i) => <g key={a} transform={`translate(0 ${-124 + i * 124})`} opacity={n > i ? 1 : 0.3}><rect x={-256} y={-50} width={512} height={100} rx={16} fill={n > i ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={20} s={58} cor={INK}>{a}</Tx></g>)}</g>;
/** Folha de orçamento na visita: `n` 0–2. */
export const Orc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={-196} width={500} height={392} rx={18} fill="#F4F4F2" /><rect x={-250} y={-196} width={500} height={92} rx={18} fill={A.hex} /><Tx y={-130} s={56} cor={INK}>pintura</Tx><g opacity={n > 0 ? 1 : 0.3}><Tx y={10} s={100} cor={INK}>R$ 9 mil</Tx></g><g opacity={n > 1 ? 1 : 0.3}><Tx y={106} s={76} cor={INK}>6 dias</Tx></g><Tx y={168} s={36} cor="#59606E">exemplo</Tx></g>;
/** Torneira, piso e armário: `n` 0–3. */
export const Out: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((i) => <g key={i} transform={`translate(${-206 + i * 206} 0)`} opacity={n > i ? 1 : 0.35}><rect x={-94} y={-170} width={188} height={340} rx={18} fill="#F4F4F2" />{i === 0 ? <path d="M-64 -70 H16 Q56 -70 56 -30 V0 H14 V-20 Q14 -32 0 -32 H-64 Z M-20 -70 V-112 M-56 -112 H16" fill="#C9CDD4" /> : i === 1 ? <path d="M-60 -120 H60 V0 H-60 Z M0 -120 V0 M-60 -60 H60" fill="#A98A6A" /> : <path d="M-60 -130 H60 V10 H-60 Z M0 -130 V10 M-16 -66 V-46 M16 -66 V-46" fill="#A98A6A" />}<rect x={-70} y={56} width={140} height={74} rx={12} fill={n > i ? A.hex : "#C9CDD4"} strokeWidth={9} /><Tx y={112} s={54} cor={INK}>R$</Tx></g>)}</g>;
/** O desconto encolhe até a obra: `q` 0–1. */
export const Dsc: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={60} y={40} width={190} height={130} fill={A.hex} /><Tx x={155} y={128} s={62} cor={INK}>obra</Tx><g transform={`translate(-150 170) scale(${1 - 0.02 * q} 1)`}><rect x={-120} y={-330 + 200 * q} width={240} height={330 - 200 * q} fill={q > 0.9 ? A.hex : DS.cor.alerta.hex} /><Tx y={-48} s={43} cor={q > 0.9 ? INK : "#F4F4F2"}>desconto</Tx></g>{q > 0.9 ? <path d="M-290 40 H280" stroke="#F4F4F2" strokeWidth={13} strokeDasharray="26 22" /> : null}</g>;
/** Folha com preço manda no desconto: `n` 0–2. */
export const Mnd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={-150} y={0} s={1.14} k={A.hex} n={2}><Tx y={-131} s={38} cor={INK}>preço</Tx><Tx y={104} s={92} cor={INK}>R$</Tx></Fol><g opacity={n > 0 ? 1 : 0.35}><path d="M30 0 H96 m-28 -28 l28 28 l-28 28" fill="none" stroke="#F4F4F2" strokeWidth={18} /></g><g transform="translate(212 0)" opacity={n > 1 ? 1 : 0.35}><path d="M-84 -60 L0 -130 L84 -60 V130 H-84 Z" fill={n > 1 ? A.hex : "#C9CDD4"} /><circle cy={-66} r={16} fill={INK} /><Tx y={66} s={90} cor={INK}>%</Tx></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_sabe - 0.9;
  const t3 = c.p_trinta - 1.1;
  const t4 = c.v_numero - 0.5;
  const t5 = c.a_pintor - 1.4;
  const t6 = c.a_chao - 1.0;
  const t7 = c.a_fora - 1.0;
  const t8 = c.a_mancha - 0.2;
  const t9 = c.a_preco - 1.5;
  const t10 = c.a_folha - 0.6;
  const t11 = c.a_mostre - 0.4;
  const t12 = c.a_torneira - 1.1;
  const t13 = c.a_desconto - 1.4;
  const t14 = c.d_preco - 0.9;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 parede", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_pintura, c.h_custa], punch: [{ at: c.h_pintura, s: 1.0 }, { at: c.h_custa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Par n={t > c.h_custa - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="SÓ UMA PINTURA?" size={76} />,
    },
    {
      id: "2 cresce", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_sabe, c.t_cresce], punch: [{ at: c.t_sabe, s: 1.0 }, { at: c.t_cresce, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Crs q={prog(t, c.t_sabe + 0.4, c.t_cresce - c.t_sabe)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O VALOR CRESCE" cor="red" size={80} />,
    },
    {
      id: "3 trinta", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_trinta, c.p_nove], punch: [{ at: c.p_trinta, s: 1.0 }, { at: c.p_nove, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tnv n={(t > c.p_trinta - 0.2 ? 1 : 0) + (t > c.p_nove - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="30 OU 9 MIL?" size={84} />,
    },
    {
      id: "4 medo", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_numero, c.v_medo + 0.8], punch: [{ at: c.v_numero, s: 1.0 }, { at: c.v_medo + 0.8, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mdo q={prog(t, c.v_medo + 0.3, 1.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="MEDO ARREDONDA" cor="red" size={78} />,
    },
    {
      id: "5 pintor", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_pintor], punch: [{ at: c.a_pintor, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pnt q={prog(t, c.a_pintor - 0.1, 1.9, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="1 · O PINTOR VAI" cor="green" size={74} />,
    },
    {
      id: "6 parede", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_chao, c.a_parede], punch: [{ at: c.a_chao, s: 1.0 }, { at: c.a_parede, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cmd n={(t > c.a_chao - 0.2 ? 1 : 0) + (t > c.a_parede + 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t6, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="PAREDE E TETO" size={82} />,
    },
    {
      id: "7 fora", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_fora, c.a_mofo], punch: [{ at: c.a_fora, s: 1.0 }, { at: c.a_mofo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><For n={(t > c.a_mofo - 1.0 ? 1 : 0) + (t > c.a_mofo - 0.2 ? 1 : 0) + (t > c.a_mancha - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="2 · O QUE FICA FORA" size={64} />,
    },
    {
      id: "8 agua", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_mancha + 0.3, c.a_mancha + 1.8], punch: [{ at: c.a_mancha + 0.3, s: 1.0 }, { at: c.a_mancha + 1.8, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mch q={prog(t, c.a_mancha + 1.0, 1.0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ÁGUA VOLTA" cor="red" size={96} />,
    },
    {
      id: "9 dados", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_preco], punch: [{ at: c.a_preco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trs n={Math.floor(3.99 * prog(t, c.a_preco - 0.3, 2.0, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="3 · ANOTE TRÊS" size={80} />,
    },
    {
      id: "10 leve", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_folha, c.a_folha + 1.6], punch: [{ at: c.a_folha, s: 1.0 }, { at: c.a_folha + 1.6, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t10 + 0.02} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>É só uma</Tx><Tx y={80} s={98}>pintura?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="4 · LEVE A FOLHA" cor="green" size={74} />,
    },
    {
      id: "11 mostre", a: t11, b: t12, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_mostre + 0.3, c.a_mostre + 1.2], punch: [{ at: c.a_mostre + 0.3, s: 1.0 }, { at: c.a_mostre + 1.2, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Orc n={(t > c.a_mostre + 0.2 ? 1 : 0) + (t > c.a_mostre + 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="MOSTRE" cor="green" size={112} />,
    },
    {
      id: "12 outros", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_torneira, c.a_torneira + 1.0], punch: [{ at: c.a_torneira, s: 1.0 }, { at: c.a_torneira + 1.0, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Out n={Math.floor(3.99 * prog(t, c.a_torneira - 0.3, 1.7, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="5 · FAÇA COM TUDO" size={68} />,
    },
    {
      id: "13 desconto", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_desconto, c.a_obra], punch: [{ at: c.a_desconto, s: 1.0 }, { at: c.a_obra, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dsc q={prog(t, c.a_obra - 1.2, 1.1, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="DO TAMANHO DA OBRA" cor="green" size={64} />,
    },
    {
      id: "14 final", a: t14, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_preco, c.d_desconto], punch: [{ at: c.d_preco, s: 1.0 }, { at: c.d_desconto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mnd n={(t > c.d_preco ? 1 : 0) + (t > c.d_desconto - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="QUEM MOSTRA DECIDE" cor="green" size={64} />,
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
