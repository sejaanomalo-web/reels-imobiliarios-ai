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
 * ATIVO-D0217-21 — "Anuncie um comprador" (grade 17/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Nada de imóvel → um comprador → o dono passa reto → casal procura → esse é o meu → existir, autorizar e três linhas → quase ninguém.
 * Exercício autoral; comprador, bairro e pedido ilustrativos.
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
/** Anúncio cinza de casa (~200 × 330). */
const Anu: React.FC = () => <g><rect x={-100} y={-165} width={200} height={330} rx={18} fill="#C9CDD4" /><rect x={-80} y={-145} width={160} height={150} rx={10} fill="#59606E" strokeWidth={8} /><path d="M-48 -44 L0 -106 L48 -44 V-14 H-48 Z" fill="#C9CDD4" strokeWidth={8} /><path d="M-70 46 H70 M-70 84 H30 M-70 122 H50" stroke="#8E9096" strokeWidth={14} /></g>;
/** Tira de anúncios: `t` faz andar, `v` 0–1 cartaz verde parado no meio, `x` 0–1 riscado. */
export const Tira: React.FC<{ t: number; v?: number; x?: number }> = ({ t, v = 0, x = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={26} fill="#1B2433" /><clipPath id="tira17"><rect x={-335} y={-205} width={670} height={410} rx={20} /></clipPath><g clipPath="url(#tira17)">{[0, 1, 2, 3, 4].map((i) => { const px = ((i * 228 - t * 190) % 1140 + 1140) % 1140 - 456; return <g key={i} transform={`translate(${v > 0 ? -456 + i * 228 : px} 0)`} opacity={v > 0 ? 0.4 : 1}><Anu /></g>; })}</g>{v > 0.02 ? <g transform={`scale(${0.7 + 0.3 * v})`} opacity={v}><rect x={-150} y={-190} width={300} height={380} rx={20} fill={A.hex} /><Tx y={-96} s={62} cor={DS.cor.acento.ink}>procuro</Tx><path d="M-100 -40 H100 M-100 10 H60 M-100 60 H90" stroke={DS.cor.acento.ink} strokeWidth={16} /><Tx y={156} s={70} cor={DS.cor.acento.ink}>?</Tx></g> : null}{x > 0.02 ? <path d={`M-280 -170 L${-280 + 560 * x} ${-170 + 340 * x}`} stroke={DS.cor.alerta.hex} strokeWidth={34} /> : null}</g>;
/** Cartaz PROCURO (560 × 430): `n` 0–4 linhas acesas. */
export const Proc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-290} y={-215} width={580} height={430} rx={26} fill="#F4F4F2" /><path d="M-290 -112 V-189 Q-290 -215 -264 -215 H264 Q290 -215 290 -189 V-112 Z" fill={A.hex} /><Tx y={-140} s={74} cor={DS.cor.acento.ink}>procuro</Tx>{["casal com bebê", "2 quartos", "com varanda", "perto da escola"].map((x, i) => <g key={x} transform={`translate(0 ${-66 + i * 76})`}>{n > i ? <g><circle cx={-226} r={20} fill={A.hex} strokeWidth={8} /><Tx x={34} y={18} s={56} cor={INK}>{x}</Tx></g> : <path d="M-240 0 H200" stroke="#C9CDD4" strokeWidth={18} />}</g>)}</g>;
/** O que não vai no anúncio: `n` 0–2 riscados. */
export const Veta: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["nome dele", "quanto ele paga"].map((x, i) => <g key={x} transform={`translate(0 ${-105 + i * 210})`}><rect x={-345} y={-80} width={690} height={160} rx={32} fill="#F4F4F2" /><Tx y={26} s={70} cor={n > i ? "#8E9096" : INK}>{x}</Tx>{n > i ? <path d="M-300 26 L300 -26" stroke={DS.cor.alerta.hex} strokeWidth={24} /> : null}</g>)}</g>;
/** Três linhas do anúncio: `n` 0–3. */
export const Lin: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[["bairro", "Centro"], ["tamanho", "2 quartos"], ["não abre mão", "varanda"]].map(([k, x], i) => <g key={k} transform={`translate(0 ${-140 + i * 140})`} opacity={n > i ? 1 : 0.35}><rect x={-345} y={-58} width={338} height={116} rx={24} fill={n > i ? "#C9CDD4" : "#59606E"} /><Tx x={-176} y={16} s={44} cor={INK}>{k}</Tx><rect x={7} y={-58} width={338} height={116} rx={24} fill={n > i ? A.hex : "#59606E"} />{n > i ? <Tx x={176} y={20} s={58} cor={DS.cor.acento.ink}>{x}</Tx> : null}</g>)}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_comprador - 0.65;
  const t3 = c.t_vender - 1.0;
  const t4 = c.t_sala - 1.0;
  const t5 = c.p_leia - 1.3;
  const t6 = c.v_dedo - 1.0;
  const t7 = c.v_meu - 0.8;
  const t8 = c.a_existir - 1.6;
  const t9 = c.a_autorizacao - 0.5;
  const t10 = c.a_nome - 1.0;
  const t11 = c.a_bairro - 0.5;
  const t12 = c.a_pergunta - 0.95;
  const t13 = c.d_anuncia - 1.75;
  const t14 = c.d_ninguem - 0.8;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 nada de imóvel", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_imovel], punch: [{ at: c.h_imovel, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Tira t={t} x={prog(t, c.h_imovel - 0.25, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="HOJE, NENHUM IMÓVEL" size={62} />,
      flash: c.h_imovel - 0.05,
    },
    {
      id: "2 um comprador", a: t2, b: t3, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.h_comprador], punch: [{ at: c.h_comprador, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Proc n={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t2, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="UM COMPRADOR" cor="green" size={72} />,
    },
    {
      id: "3 pensa em vender", a: t3, b: t4, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_vender], punch: [{ at: c.t_vender, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={90}>Acho que vou</Tx><Tx y={80} s={90}>vender o meu…</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O DONO PENSA" size={70} />,
    },
    {
      id: "4 passa reto", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_sala], punch: [{ at: c.t_sala, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Tira t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E PASSA RETO" size={70} />,
    },
    {
      id: "5 leia isto", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_casal, c.p_varanda, c.p_escola], punch: [{ at: c.p_casal, s: 1.0 }, { at: c.p_varanda, s: 1.0 }, { at: c.p_escola, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Proc n={(t > c.p_casal - 0.3 ? 1 : 0) + (t > (c.p_casal + c.p_varanda) / 2 ? 1 : 0) + (t > c.p_varanda - 0.3 ? 1 : 0) + (t > c.p_escola - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ATÉ LER ISTO" cor="green" size={68} />,
    },
    {
      id: "6 para o dedo", a: t6, b: t7, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.v_dedo], punch: [{ at: c.v_dedo, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Tira t={t} v={prog(t, c.v_dedo - 0.45, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ELE PARA O DEDO" cor="green" size={66} />,
    },
    {
      id: "7 é o meu", a: t7, b: t8, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.v_meu], punch: [{ at: c.v_meu, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Ué, esse</Tx><Tx y={80} s={104}>é o meu!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="SE RECONHECE" cor="green" size={70} />,
    },
    {
      id: "8 existir", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_existir], punch: [{ at: c.a_existir, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g transform="scale(0.98)"><Cartao k="DE VERDADE" on={false} s={92} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="TEM QUE EXISTIR" cor="red" size={68} />,
    },
    {
      id: "9 autorização", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_autorizacao], punch: [{ at: c.a_autorizacao, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={88}>Pode publicar,</Tx><Tx y={80} s={88}>eu autorizo.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="PEÇA AUTORIZAÇÃO" cor="green" size={64} />,
    },
    {
      id: "10 não coloque", a: t10, b: t11, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_nome, c.a_pagar], punch: [{ at: c.a_nome, s: 1.02 }, { at: c.a_pagar, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Veta n={(t > c.a_nome - 0.15 ? 1 : 0) + (t > c.a_pagar - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NÃO COLOQUE" cor="red" size={72} />,
    },
    {
      id: "11 três linhas", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_bairro, c.a_tamanho, c.a_mao], punch: [{ at: c.a_bairro, s: 1.02 }, { at: c.a_tamanho, s: 1.02 }, { at: c.a_mao, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lin n={(t > c.a_bairro - 0.3 ? 1 : 0) + (t > c.a_tamanho - 0.2 ? 1 : 0) + (t > c.a_mao - 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ESCREVA 3 COISAS" cor="green" size={66} />,
    },
    {
      id: "12 a pergunta", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_pergunta], punch: [{ at: c.a_pergunta, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>É o seu? Ou o</Tx><Tx y={80} s={84}>do seu vizinho?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="TERMINE COM" cor="green" size={70} />,
    },
    {
      id: "13 todo mundo", a: t13, b: t14, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.d_anuncia], punch: [{ at: c.d_anuncia, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Tira t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="TODO MUNDO ANUNCIA" size={62} />,
    },
    {
      id: "14 quase ninguém", a: t14, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_ninguem], punch: [{ at: c.d_ninguem, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Proc n={4} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="QUASE NINGUÉM" cor="green" size={70} />,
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
