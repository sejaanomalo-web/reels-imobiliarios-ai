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
 * ATIVO-D0211-10 — "O documento saiu tremido" (grade 11/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Tremido → cortado → dedo → quarta vez → some → desistiu da foto → foto de exemplo e três regras → o arquivo → mostre uma.
 * Papéis e telas ilustrativos, sem nenhum dado.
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
/** Folha ilustrativa (200 × 270, centro em 0) só com linhas, sem texto. */
const Fol: React.FC = () => <g><rect x={-100} y={-135} width={200} height={270} rx={8} fill="#F4F4F2" strokeWidth={9} /><rect x={-72} y={-108} width={64} height={30} rx={6} fill="#3A4A60" strokeWidth={0} /><path d="M-72 -50 H72 M-72 -18 H72 M-72 14 H40 M-72 46 H72" stroke="#8E9096" strokeWidth={10} /><circle cx={44} cy={92} r={22} fill="none" stroke="#8E9096" strokeWidth={8} /></g>;
/** Tela do celular deitado (740 × 430) com a foto do papel: 0 tremida, 1 cortada, 2 com dedo, 3 boa; `r` 0–3 regras cumpridas. */
export const Foto: React.FC<{ k: number; t?: number; r?: number }> = ({ k, t = 0, r = 3 }) => { const mesa = k < 3 ? "#59606E" : "#3A4A60"; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={44} fill="#22252C" /><clipPath id="ftv"><rect x={-330} y={-185} width={660} height={370} rx={16} /></clipPath><g clipPath="url(#ftv)"><rect x={-330} y={-185} width={660} height={370} fill={mesa} strokeWidth={0} />{k === 0 ? [-26, 0, 26].map((d, i) => <g key={d} transform={`translate(${d + 7 * Math.sin(t * 30)} ${d * 0.4}) rotate(${9 + i * 3}) scale(1.06)`} opacity={0.42}><Fol /></g>) : k === 1 ? <g transform="translate(250 120) rotate(-14) scale(1.5)"><Fol /></g> : k === 2 ? <g><g transform="rotate(6) scale(1.12)"><Fol /></g><path d="M-340 200 V40 Q-300 -70 -190 -40 Q-80 0 -60 200 Z" fill={DS.apoio.pele[0]} /></g> : <g>{r > 1.5 ? <path d="M-330 -185 H-120 L330 185 H40 Z" fill="#F4F4F2" opacity={0.28} strokeWidth={0} /> : null}<g transform="scale(1.18)"><Fol /></g>{r > 2.5 ? [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => <path key={`${a}${b}`} d={`M${a * 144} ${b * 116} V${b * 172} H${a * 90}`} stroke={A.hex} strokeWidth={17} fill="none" />) : null}</g>}</g><rect x={-330} y={-185} width={660} height={370} rx={16} fill="none" strokeWidth={10} />{k < 3 ? <g transform="translate(270 -130)"><circle r={50} fill={DS.cor.alerta.fundo} /><path d="M-19 -19 L19 19 M19 -19 L-19 19" stroke="#F4F4F2" strokeWidth={15} /></g> : null}</g>; };
/** Quatro pedidos iguais empilhados (740 × 430); `n` visíveis. */
export const Pedidos: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2, 3].map((i) => n > i ? <g key={i} transform={`translate(${-54 + i * 36} ${-162 + i * 108})`}><rect x={-290} y={-46} width={580} height={92} rx={26} fill={i === 3 ? DS.cor.alerta.fundo : "#F4F4F2"} /><Tx y={22} s={62} cor={i === 3 ? "#F4F4F2" : INK}>pode mandar de novo?</Tx></g> : null)}</g>;
/** Poeira onde estava o cliente. */
const Poe: React.FC<{ x: number; y: number; p: number }> = ({ x, y, p }) => <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={11} opacity={1 - 0.5 * p}>{[[-90, 0, 54], [0, -34, 72], [96, 0, 50], [-30, 26, 44], [52, 24, 46]].map(([a, b, r]) => <circle key={`${a}`} cx={a * (1 + 0.4 * p)} cy={b - 60 * p} r={r * (1 - 0.3 * p)} fill="#C9CDD4" />)}</g>;
/** Arquivo que desce direto (740 × 430); `p` 0–1. */
export const Arqv: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={44} fill="#22252C" /><rect x={-300} y={-170} width={240} height={330} rx={16} fill="#F4F4F2" /><path d="M-120 -170 V-110 H-60" fill="none" /><rect x={-268} y={-44} width={176} height={92} rx={14} fill={DS.cor.alerta.fundo} strokeWidth={9} /><Tx x={-180} y={24} s={66} cor="#F4F4F2">PDF</Tx><path d={`M150 -140 V${-140 + 170 * p} M80 ${-40 + 70 * p} L150 ${30 * p + 0} L220 ${-40 + 70 * p}`} stroke={A.hex} strokeWidth={26} fill="none" /><path d="M30 60 V140 H270 V60" stroke="#F4F4F2" strokeWidth={20} fill="none" /></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_pede - 0.25;
  const t3 = c.t_dedo - 1.0;
  const t4 = c.p_quarta - 0.45;
  const t5 = c.p_desistiu - 1.5;
  const t6 = c.v_foto - 0.95;
  const t7 = c.a_repetir - 0.7;
  const t8 = c.a_mostre - 0.35;
  const t9 = c.a_exemplo - 0.55;
  const t10 = c.a_regras - 0.35;
  const t11 = c.a_mesa - 0.2;
  const t12 = c.a_pdf - 1.5;
  const t13 = c.d_talvez - 0.2;
  const t14 = c.d_mostre - 0.35;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 tremido", a: 0, b: t2, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.h_manda, c.h_tremido], punch: [{ at: c.h_manda, s: 1.03 }, { at: c.h_tremido, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 648)"><Foto k={0} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={160} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="SAIU TREMIDO" size={68} />,
      flash: c.h_manda - 0.05,
    },
    {
      id: "2 cortado", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_pede, c.t_cortado], punch: [{ at: c.t_pede, s: 1.02 }, { at: c.t_cortado, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Foto k={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="AGORA VEIO CORTADO" cor="red" size={58} />,
    },
    {
      id: "3 com o dedo", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_dedo], punch: [{ at: c.t_dedo, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Foto k={2} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="E COM O DEDO NA FRENTE" cor="red" size={52} />,
    },
    {
      id: "4 quarta vez", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_quarta], punch: [{ at: c.p_quarta, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Pedidos n={1 + Math.floor(3.4 * prog(t, t4, 0.7, ease.linear))} /></g><Poe x={540} y={1330} p={prog(t, t4 + 0.3, 1.2)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NA QUARTA, ELE SOME" cor="red" size={60} />,
    },
    {
      id: "5 desistiu da compra", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_desistiu], punch: [{ at: c.p_desistiu, s: 1.03 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Desistiu</Tx><Tx y={80} s={100}>da compra...</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="VOCÊ ACHA QUE" size={66} />,
    },
    {
      id: "6 desistiu da foto", a: t6, b: t7, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_foto], punch: [{ at: c.v_foto, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><g transform="scale(0.98)"><Cartao k="DA FOTO" on={false} s={150} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ELE DESISTIU" cor="red" size={72} />,
    },
    {
      id: "7 não repita", a: t7, b: t8, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_repetir], punch: [{ at: c.a_repetir, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Pedidos n={4} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="EM VEZ DE REPETIR" size={60} />,
    },
    {
      id: "8 mostre", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_mostre], punch: [{ at: c.a_mostre, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g transform="scale(0.98)"><Cartao k="MOSTRE COMO É" on={true} s={76} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t8, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="UMA VEZ SÓ" cor="green" size={68} />,
    },
    {
      id: "9 exemplo", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_exemplo], punch: [{ at: c.a_exemplo, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 648)"><Foto k={3} r={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="UM PAPEL SEU, SEM DADOS" cor="green" size={50} />,
    },
    {
      id: "10 três regras", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_regras], punch: [{ at: c.a_regras, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><g transform="scale(0.98)"><Cartao k="3 REGRAS" on={true} s={132} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={160} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="COPIE" size={72} />,
    },
    {
      id: "11 mesa luz cantos", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_mesa, c.a_janela, c.a_cantos], punch: [{ at: c.a_mesa, s: 1.02 }, { at: c.a_janela, s: 1.02 }, { at: c.a_cantos, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Foto k={3} r={1 + (t > c.a_janela - 0.25 ? 1 : 0) + (t > c.a_cantos - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="MESA, LUZ E 4 CANTOS" cor="green" size={56} />,
    },
    {
      id: "12 arquivo", a: t12, b: t13, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_pdf, c.a_arquivo], punch: [{ at: c.a_pdf, s: 1.02 }, { at: c.a_arquivo, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Arqv p={prog(t, c.a_pdf - 0.2, 0.5, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="TEM EM PDF? MELHOR" cor="green" size={60} />,
    },
    {
      id: "13 talvez não saiba", a: t13, b: t14, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.d_talvez], punch: [{ at: c.d_talvez, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Boa como,</Tx><Tx y={80} s={98}>exatamente?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="TALVEZ ELE NÃO SAIBA" size={56} />,
    },
    {
      id: "14 mostre uma", a: t14, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_mostre], punch: [{ at: c.d_mostre, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Foto k={3} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={160} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="MOSTRE UMA" cor="green" size={74} />,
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
