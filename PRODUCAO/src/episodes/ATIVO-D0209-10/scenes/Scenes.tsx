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
 * ATIVO-D0209-10 — "É pequeno, né?" (grade 09/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * É pequeno, né? → aconchegante! → 48 metros → pequeno para alguma coisa → a mesa de seis lugares → fita no chão → meça a mesa.
 * Cena e medidas ilustrativas.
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
/** Mesa de seis lugares vista de cima, centro em 0 (~360 × 250); `cor` do tampo. */
const Mesa: React.FC<{ cor?: string; puxa?: number }> = ({ cor = "#8E9096", puxa = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[-104, 0, 104].flatMap((x) => [-1, 1].map((q) => <rect key={`${x}${q}`} x={x - 36} y={q * 104 - 34 + (q > 0 && x === 0 ? 62 * puxa : 0)} width={72} height={68} rx={18} fill="#C9CDD4" strokeWidth={10} />))}<rect x={-168} y={-84} width={336} height={168} rx={26} fill={cor} /></g>;
/** Sala vista de cima (740 × 430): `f` fita no chão, `m` mesa, `puxa` cadeira, `ok` selo de coube, `q` interrogação. */
export const SalaC: React.FC<{ f?: number; m?: number; puxa?: number; ok?: number; q?: boolean }> = ({ f = 0, m = 0, puxa = 0, ok = 0, q = false }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#59606E" /><path d="M-364 -70 H364 M-364 70 H364 M-120 -209 V-70 M120 -209 V-70 M-240 -70 V70 M0 -70 V70 M240 -70 V70 M-120 70 V209 M120 70 V209" stroke="#4A515E" strokeWidth={7} /><rect x={-346} y={-150} width={104} height={300} rx={26} fill="#3A4A60" />{f > 0.02 ? <path d="M-150 -150 H270 V160 H-150 Z" fill="none" stroke={A.hex} strokeWidth={22} strokeLinecap="butt" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - f} /> : null}{m > 0.02 ? <g transform={`translate(60 0) scale(${m})`}><Mesa puxa={puxa} cor={ok > 0.5 ? A.hex : "#8E9096"} /></g> : null}{q ? <Tx x={60} y={58} s={170} cor="#F4F4F2">?</Tx> : null}{ok > 0.02 ? <g transform={`translate(300 -146) scale(${ok})`}><circle r={54} fill={A.hex} /><path d="M-24 2 L-6 20 L26 -18" fill="none" stroke={DS.cor.acento.ink} strokeWidth={15} /></g> : null}</g>;
/** Metragem com régua (740 × 430). */
export const Metro: React.FC = () => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#F4F4F2" /><Tx y={62} s={190} cor={INK}>48 m²</Tx><path d="M-320 130 H320 V190 H-320 Z" fill="#C9CDD4" strokeWidth={10} />{Array.from({ length: 15 }, (_, i) => <path key={i} d={`M${-280 + i * 40} 130 V${i % 5 ? 154 : 172}`} strokeWidth={7} />)}</g>;
/** Trena se abrindo (740 × 430). */
export const Trena: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#3A4A60" /><rect x={-190} y={58} width={Math.max(20, 500 * p)} height={58} fill="#F4F4F2" strokeWidth={10} />{Array.from({ length: 11 }, (_, i) => i * 46 < 480 * p ? <path key={i} d={`M${-150 + i * 46} 58 V${i % 2 ? 80 : 94}`} strokeWidth={7} /> : null)}<rect x={-316} y={-116} width={238} height={236} rx={62} fill={A.hex} /><circle cx={-197} cy={-2} r={62} fill="#F4F4F2" /><circle cx={-197} cy={-2} r={16} fill={INK} /></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_aconchegante - 1.3;
  const t3 = c.t_pensa - 0.35;
  const t4 = c.p_numero - 1.2;
  const t5 = c.p_continua - 0.35;
  const t6 = c.v_medida - 1.3;
  const t7 = c.v_alguma - 0.75;
  const t8 = c.a_pergunte - 0.45;
  const t9 = c.a_mesa - 1.25;
  const t10 = c.a_medir - 1.0;
  const t11 = c.a_fita - 1.35;
  const t12 = c.a_coube - 0.15;
  const t13 = c.a_mes - 1.75;
  const t14 = c.d_discuta - 0.55;
  const t15 = c.d_meca - 0.2;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 é pequeno, né", a: 0, b: t2, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.h_sala, c.h_pequeno], punch: [{ at: c.h_sala, s: 1.03 }, { at: c.h_pequeno, s: 1.03 }],
      svg: (t) => (<><Pop t={t} at={0} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>É pequeno,</Tx><Tx y={80} s={98}>né?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O CLIENTE OLHA A SALA" size={56} />,
      flash: c.h_sala - 0.05,
    },
    {
      id: "2 aconchegante", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_aconchegante], punch: [{ at: c.t_aconchegante, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><g transform="scale(0.98)"><Cartao k="ACONCHEGANTE!" on={false} s={76} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={gesto(t, t2, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="VOCÊ DEFENDE" size={64} />,
    },
    {
      id: "3 então é mesmo", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_pensa, c.t_mesmo], punch: [{ at: c.t_pensa, s: 1.02 }, { at: c.t_mesmo, s: 1.02 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Então é</Tx><Tx y={80} s={84}>pequeno mesmo.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="E ELE PENSA" cor="red" size={64} />,
    },
    {
      id: "4 48 metros", a: t4, b: t5, clima: "dados", vin: 0.8, push: 0.015, hits: [c.p_numero, c.p_quarenta], punch: [{ at: c.p_numero, s: 1.02 }, { at: c.p_quarenta, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Metro /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="VOCÊ APELA PARA O NÚMERO" size={50} />,
    },
    {
      id: "5 continua pequeno", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_continua], punch: [{ at: c.p_continua, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={108}>Continua</Tx><Tx y={80} s={108}>pequeno.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="triste" olhar={0} fala braco={30} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="E NÃO ADIANTA" cor="red" size={62} />,
    },
    {
      id: "6 não é medida", a: t6, b: t7, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_medida], punch: [{ at: c.v_medida, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NÃO É MEDIDA" on={false} s={80} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="PEQUENO…" size={66} />,
    },
    {
      id: "7 para alguma coisa", a: t7, b: t8, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.v_alguma], punch: [{ at: c.v_alguma, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><SalaC f={1} q /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="PEQUENO PARA…" size={62} />,
    },
    {
      id: "8 pequeno para quê", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_pergunte], punch: [{ at: c.a_pergunte, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Pequeno</Tx><Tx y={80} s={98}>para quê?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PERGUNTE" cor="green" size={66} />,
    },
    {
      id: "9 a mesa", a: t9, b: t10, clima: "evento", vin: 0.8, push: 0.015, hits: [c.a_mesa], punch: [{ at: c.a_mesa, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 648)"><SalaC m={prog(t, c.a_mesa - 0.35, 0.2, ease.out) * 1.15} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="“PARA A MINHA MESA”" size={58} />,
    },
    {
      id: "10 trena", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_medir, c.a_trena], punch: [{ at: c.a_medir, s: 1.02 }, { at: c.a_trena, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Trena p={prog(t, c.a_trena - 0.4, 0.5, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="AGORA DÁ PARA MEDIR" cor="green" size={56} />,
    },
    {
      id: "11 fita no chão", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_fita, c.a_cadeira], punch: [{ at: c.a_fita, s: 1.02 }, { at: c.a_cadeira, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><SalaC f={prog(t, t11, c.a_fita - t11 + 0.1, ease.linear)} m={prog(t, c.a_cadeira - 1.0, 0.25, ease.out)} puxa={prog(t, c.a_cadeira - 0.3, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="FITA NO CHÃO" cor="green" size={64} />,
    },
    {
      id: "12 coube", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_coube, c.a_medo], punch: [{ at: c.a_coube, s: 1.03 }, { at: c.a_medo, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 648)"><SalaC f={1} m={1} puxa={1} ok={prog(t, c.a_coube - 0.1, 0.2, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={160} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="COUBE?" cor="green" size={70} />,
    },
    {
      id: "13 ganhou um mês", a: t13, b: t14, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_mes], punch: [{ at: c.a_mes, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={610}><g transform="scale(0.98)"><Cartao k="GANHOU 1 MÊS" on={true} s={80} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="NÃO COUBE?" size={66} />,
    },
    {
      id: "14 não discuta", a: t14, b: t15, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.d_discuta], punch: [{ at: c.d_discuta, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NÃO DISCUTA" on={false} s={88} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="O TAMANHO" cor="red" size={66} />,
    },
    {
      id: "15 meça a mesa", a: t15, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_meca], punch: [{ at: c.d_meca, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><SalaC f={1} m={1} ok={1} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={160} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="MEÇA A MESA" cor="green" size={66} />,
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
