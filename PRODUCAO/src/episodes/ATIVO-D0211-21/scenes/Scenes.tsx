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
 * ATIVO-D0211-21 — "Trinta segundos no relógio" (grade 11/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Relógio correndo → conversa, galeria, caderno → acabou → chave e autorização → não sabe onde está → um lugar, a mesma ordem.
 * Exercício autoral; telas, valores e datas ilustrativos.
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
/** Relógio de contagem (raio 200, centro em 0): `s` segundos restantes; `ok` parado com visto. */
export const Rel: React.FC<{ s: number; ok?: boolean }> = ({ s, ok = false }) => { const z = s <= 0.5, a = (s / 30) * 2 * Math.PI, cor = ok ? A.hex : z ? DS.cor.alerta.hex : s < 10 ? DS.cor.alerta.hex : A.hex; const R = 158; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-26} y={-246} width={52} height={44} rx={10} fill="#C9CDD4" /><path d="M136 -170 L166 -200" strokeWidth={30} stroke="#C9CDD4" /><circle r={200} fill="#22252C" /><circle r={R} fill="#F4F4F2" />{z ? null : <path d={`M0 0 V${-R} A${R} ${R} 0 ${a > Math.PI ? 1 : 0} 1 ${R * Math.sin(Math.min(a, 6.27))} ${-R * Math.cos(Math.min(a, 6.27))} Z`} fill={cor} strokeWidth={0} opacity={0.9} />}<circle r={R} fill="none" strokeWidth={9} /><circle r={98} fill="#F4F4F2" strokeWidth={9} /><Tx y={44} s={124} cor={z ? DS.cor.alerta.fundo : INK}>{String(Math.max(0, Math.round(s)))}</Tx>{ok ? <g transform="translate(150 130)"><circle r={62} fill={A.hex} /><path d="M-28 2 L-8 24 L30 -20" fill="none" stroke={DS.cor.acento.ink} strokeWidth={17} /></g> : null}</g>; };
/** Pergunta e relógio pequeno lado a lado (740 × 430). */
export const Perg: React.FC<{ s: number; l1: string; l2?: string; tam: number }> = ({ s, l1, l2, tam }) => <g><g transform="translate(-226 14) scale(0.72)"><Rel s={s} /></g><g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-60} y={-150} width={430} height={300} rx={34} fill="#F4F4F2" /><path d="M-60 -20 L-96 0 L-60 24" fill="#F4F4F2" /><Tx x={155} y={l2 ? -14 : 26} s={tam} cor={INK}>{l1}</Tx>{l2 ? <Tx x={155} y={84} s={tam} cor={INK}>{l2}</Tx> : null}</g></g>;
/** Três lugares onde ele procura (740 × 430): 0 conversa, 1 galeria, 2 caderno; `n` procurados. */
export const Procura: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((k) => n > k ? <g key={k} transform={`translate(${-250 + 250 * k} 0)`}><rect x={-114} y={-190} width={228} height={330} rx={k === 2 ? 14 : 30} fill={k === 2 ? "#F4F4F2" : "#22252C"} />{k === 0 ? <g>{[0, 1, 2, 3].map((i) => <rect key={i} x={i % 2 ? -30 : -88} y={-160 + i * 70} width={118} height={48} rx={16} fill={i % 2 ? "#F4F4F2" : "#59606E"} strokeWidth={7} />)}</g> : k === 1 ? <g>{Array.from({ length: 12 }, (_, i) => <rect key={i} x={-90 + (i % 3) * 62} y={-164 + Math.floor(i / 3) * 70} width={54} height={60} rx={8} fill={["#8FA3BF", "#C9CDD4", "#59606E"][(i * 5) % 3]} strokeWidth={6} />)}</g> : <g><path d="M-70 -190 V140" stroke={DS.cor.alerta.fundo} strokeWidth={9} /><path d="M-46 -130 H84 M-46 -84 H60 M-46 -38 H84 M-46 8 H40 M-46 54 H84" stroke="#8E9096" strokeWidth={10} /></g>}<Tx y={200} s={58} cor="#F4F4F2">{["conversa", "galeria", "caderno"][k]}</Tx></g> : null)}</g>;
/** Cabeça cheia e o mapa vazio (740 × 430); `m` 0–1 mostra o mapa. */
export const Sabe: React.FC<{ m: number }> = ({ m }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(${-190 * m} 0)`}><path d="M-60 200 V120 Q-190 90 -180 -50 Q-170 -205 0 -205 Q170 -205 178 -50 Q184 90 70 124 V200 Z" fill="#F4F4F2" />{["valor", "chave", "prazo"].map((x, i) => <Tx key={x} y={-90 + i * 72} s={62} cor={INK}>{x}</Tx>)}</g>{m > 0.05 ? <g opacity={m} transform="translate(190 0)"><path d="M-170 -160 L-58 -190 L58 -160 L170 -190 V160 L58 190 L-58 160 L-170 190 Z" fill="#59606E" /><path d="M-58 -190 V160 M58 -160 V190" strokeWidth={8} /><Tx y={62} s={190} cor={DS.cor.alerta.hex}>?</Tx></g> : null}</g>;
/** Três casas com três perguntas (740 × 430); `n` casas acesas. */
export const Tres9: React.FC<{ n: number; q: number }> = ({ n, q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((k) => n > k ? <g key={k} transform={`translate(${-250 + 250 * k} 0)`}><path d="M-104 -60 L0 -180 L104 -60 V130 H-104 Z" fill="#F4F4F2" /><rect x={-34} y={30} width={68} height={100} fill="#3A4A60" strokeWidth={9} />{[0, 1, 2].map((i) => <circle key={i} cx={-60 + i * 60} cy={178} r={22} fill={q > i ? A.hex : "#59606E"} strokeWidth={8} />)}<Tx y={6} s={64} cor={INK}>{String(k + 1)}</Tx></g> : null)}</g>;
/** Folha única com as quatro linhas (740 × 430); `n` preenchidas. */
export const Lugar: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={26} fill="#F4F4F2" />{[["valor", "480 mil"], ["condomínio", "620"], ["chave", "portaria"], ["prazo", "30/04"]].map(([a, b], i) => <g key={a} transform={`translate(0 ${-150 + i * 100})`}><Tx x={-170} y={20} s={58} cor={n > i ? INK : "#C9CDD4"}>{a}</Tx><rect x={20} y={-38} width={310} height={76} rx={14} fill={n > i ? A.hex : "#C9CDD4"} strokeWidth={8} />{n > i ? <Tx x={175} y={20} s={56} cor={DS.cor.acento.ink}>{b}</Tx> : null}</g>)}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_condominio - 0.75;
  const t3 = c.t_valendo - 0.2;
  const t4 = c.t_acabou - 0.15;
  const t5 = c.p_chave - 0.95;
  const t6 = c.p_autorizacao - 1.0;
  const t7 = c.v_tudo - 0.75;
  const t8 = c.a_teste - 0.55;
  const t9 = c.a_apareceu - 0.75;
  const t10 = c.a_lugar - 0.75;
  const t11 = c.a_repita - 0.3;
  const t12 = c.d_acha - 0.75;
  const t13 = c.d_tivesse - 1.15;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 trinta segundos", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.015, hits: [c.h_trinta], punch: [{ at: c.h_trinta, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 620)"><Rel s={30 - 4 * prog(t, 0, 2.2, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="30 SEGUNDOS" cor="green" size={72} />,
      flash: c.h_trinta - 0.05,
    },
    {
      id: "2 qual condomínio", a: t2, b: t3, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.h_condominio], punch: [{ at: c.h_condominio, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Perg s={26 - 8 * prog(t, t2, 3, ease.linear)} l1="condomínio?" tam={62} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="DO ÚLTIMO IMÓVEL" size={60} />,
    },
    {
      id: "3 procura", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_conversa, c.t_galeria, c.t_caderno], punch: [{ at: c.t_conversa, s: 1.02 }, { at: c.t_galeria, s: 1.02 }, { at: c.t_caderno, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Procura n={(t > c.t_conversa - 0.3 ? 1 : 0) + (t > c.t_galeria - 0.25 ? 1 : 0) + (t > c.t_caderno - 0.25 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={gesto(t, t3, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="VALENDO!" size={76} />,
    },
    {
      id: "4 acabou", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_acabou], punch: [{ at: c.t_acabou, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 620)"><Rel s={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ACABOU O TEMPO" cor="red" size={66} />,
    },
    {
      id: "5 chave", a: t5, b: t6, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.p_chave], punch: [{ at: c.p_chave, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Perg s={30 - 10 * prog(t, t5, 1.6, ease.linear)} l1="onde está" l2="a chave?" tam={74} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="MAIS DUAS" size={70} />,
    },
    {
      id: "6 autorização", a: t6, b: t7, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.p_autorizacao], punch: [{ at: c.p_autorizacao, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Perg s={20 - 14 * prog(t, t6, 1.6, ease.linear)} l1="autorização" l2="até quando?" tam={62} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="E O PRAZO?" cor="red" size={70} />,
    },
    {
      id: "7 sabe e não sabe onde", a: t7, b: t8, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_tudo, c.v_onde], punch: [{ at: c.v_tudo, s: 1.03 }, { at: c.v_onde, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 648)"><Sabe m={prog(t, c.v_onde - 0.6, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="SÓ NÃO SABE ONDE" size={62} />,
    },
    {
      id: "8 três imóveis", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_teste, c.a_perguntas], punch: [{ at: c.a_teste, s: 1.02 }, { at: c.a_perguntas, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Tres9 n={1 + Math.floor(2.4 * prog(t, t8, 0.9, ease.linear))} q={3.2 * prog(t, c.a_perguntas - 0.3, 0.6, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="SEUS 3 ÚLTIMOS" cor="green" size={66} />,
    },
    {
      id: "9 não apareceu", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_apareceu], punch: [{ at: c.a_apareceu, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NÃO APARECEU?" on={false} s={76} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ESCREVA" size={72} />,
    },
    {
      id: "10 um lugar só", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_lugar, c.a_valor, c.a_chave], punch: [{ at: c.a_lugar, s: 1.02 }, { at: c.a_valor, s: 1.02 }, { at: c.a_chave, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Lugar n={(t > c.a_valor - 0.2 ? 1 : 0) + (t > c.a_condominio - 0.2 ? 1 : 0) + (t > c.a_chave - 0.2 ? 1 : 0) + (t > c.a_prazo - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="UM LUGAR, MESMA ORDEM" cor="green" size={54} />,
    },
    {
      id: "11 repita", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_repita], punch: [{ at: c.a_repita, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><g transform="scale(0.98)"><Cartao k="DAQUI A 7 DIAS" on={false} s={72} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="REPITA O TESTE" cor="green" size={66} />,
    },
    {
      id: "12 não acha", a: t12, b: t13, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.d_acha], punch: [{ at: c.d_acha, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 620)"><Rel s={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="SE VOCÊ NÃO ACHA" cor="red" size={62} />,
    },
    {
      id: "13 como se não tivesse", a: t13, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_tivesse], punch: [{ at: c.d_tivesse, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 620)"><Rel s={23} ok /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={160} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="ACHOU EM 7 SEGUNDOS" cor="green" size={58} />,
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
