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
 * ATIVO-D0208-21 — "Peça para ele desenhar o apartamento" (grade 08/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Guardanapo e caneta → ele desenha → a varanda enorme → o quarto que sumiu → duas perguntas → o desenho tem a vontade.
 * Desenho e planta ilustrativos.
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
/** Guardanapo (740 × 430) com a planta torta; `n` = traços feitos (1 sala, 2 varanda, 3 cozinha, 4 quarto), `v` acende a varanda, `q` acende o buraco, `m` mostra a caneta. */
export const Guard: React.FC<{ n: number; v?: number; q?: number; m?: boolean; t?: number }> = ({ n, v = 0, q = 0, m = false, t = 0 }) => { const TR = ["M-300 -120 Q-180 -136 -40 -124 L-46 30 Q-180 40 -306 28 Z", "M-36 -132 Q150 -150 316 -128 L310 150 Q140 164 -42 148 Z", "M-304 34 Q-250 30 -196 36 L-200 146 Q-250 152 -300 144 Z", "M-190 -118 Q-196 -60 -188 28"], k = Math.min(3, Math.floor(n)), pt = [[-306, 28], [-42, 148], [-300, 144], [-188, 28]][k]; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-364 -206 Q-180 -220 0 -208 T364 -210 Q372 0 362 206 Q180 218 0 208 T-362 210 Q-372 0 -364 -206 Z" fill="#F4F4F2" /><path d="M-338 -180 H338 V182 H-338 Z" fill="none" stroke="#C9CDD4" strokeWidth={7} strokeDasharray="12 16" />{v > 0.02 ? <path d={TR[1]} fill={A.hex} stroke="none" opacity={v} /> : null}{TR.map((d, i) => { const p = Math.max(0, Math.min(1, n - i)); return p < 0.01 ? null : <path key={i} d={d} fill="none" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} strokeWidth={11} />; })}{n > 0.9 ? <Tx x={-116} y={-30} s={42} cor={INK}>sala</Tx> : null}{n > 1.9 ? <Tx x={136} y={30} s={74} cor={INK}>varanda</Tx> : null}{n > 2.9 ? <Tx x={-250} y={108} s={36} cor={INK}>coz.</Tx> : null}{q > 0.02 ? <g opacity={q}><rect x={-184} y={46} width={132} height={108} rx={10} fill={DS.cor.alerta.fundo} strokeWidth={9} strokeDasharray="22 16" /><Tx x={-118} y={132} s={90} cor="#F4F4F2">?</Tx></g> : null}{m ? <g transform={`translate(${pt[0] + 60 * Math.sin(t * 9)} ${pt[1] - 60 + 26 * Math.sin(t * 13)}) rotate(28)`}><path d="M0 0 L-14 -32 V-170 H14 V-32 Z" fill="#2E4A80" strokeWidth={9} /><path d="M0 0 L-9 -22 H9 Z" fill="#22252C" strokeWidth={5} /></g> : null}</g>; };
/** Guardanapo em branco com caneta ao lado (740 × 430). */
export const Kit: React.FC = () => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#59606E" /><g transform="translate(-90 0) rotate(-4)"><rect x={-220} y={-160} width={440} height={320} rx={14} fill="#F4F4F2" /><rect x={-196} y={-136} width={392} height={272} rx={8} fill="none" stroke="#C9CDD4" strokeWidth={7} strokeDasharray="12 16" /></g><g transform="translate(262 20) rotate(14)"><path d="M0 170 L-20 124 V-150 Q-20 -170 0 -170 Q20 -170 20 -150 V124 Z" fill={A.hex} /><path d="M-20 -90 H20 M-20 124 H20" strokeWidth={8} /></g></g>;
/** Régua riscada (740 × 430). */
export const Regua: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#3A4A60" /><g transform="rotate(-6)"><rect x={-300} y={-62} width={600} height={124} rx={12} fill="#C9CDD4" />{Array.from({ length: 13 }, (_, i) => <path key={i} d={`M${-264 + i * 44} -62 V${i % 3 ? -28 : -4}`} strokeWidth={8} />)}</g><path d="M-210 -140 L210 140" stroke={DS.cor.alerta.hex} strokeWidth={34} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} opacity={p > 0.02 ? 1 : 0} /></g>;
/** Planta com medidas ao lado do guardanapo (740 × 430); `a` acende o guardanapo. */
export const Dois2: React.FC<{ a: number }> = ({ a }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-196 0)"><rect x={-174} y={-200} width={348} height={400} rx={18} fill="#F4F4F2" /><path d="M-130 -140 H130 V90 H-130 Z M-130 -20 H20 M20 -140 V90 M20 30 H130" fill="none" strokeWidth={10} /><Tx x={-54} y={-62} s={42} cor={INK}>12 m²</Tx><Tx x={-54} y={54} s={42} cor={INK}>9 m²</Tx><Tx y={168} s={52} cor={INK}>medidas</Tx></g><g transform="translate(196 0)"><rect x={-174} y={-200} width={348} height={400} rx={18} fill={a > 0.5 ? A.hex : "#C9CDD4"} /><g transform="translate(0 -30) scale(0.46)"><path d="M-300 -120 Q-180 -136 -40 -124 L-46 30 Q-180 40 -306 28 Z M-36 -132 Q150 -150 316 -128 L310 150 Q140 164 -42 148 Z" fill="#F4F4F2" strokeWidth={24} /></g><Tx y={168} s={52} cor={a > 0.5 ? DS.cor.acento.ink : INK}>vontade</Tx></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_guardanapo - 0.75;
  const t3 = c.t_regua - 0.45;
  const t4 = c.t_rir - 0.45;
  const t5 = c.t_desenhar - 0.4;
  const t6 = c.p_primeiro - 1.4;
  const t7 = c.p_grande - 0.75;
  const t8 = c.v_esqueceu - 1.4;
  const t9 = c.a_comecar - 1.3;
  const t10 = c.a_grande - 0.95;
  const t11 = c.a_faria - 0.6;
  const t12 = c.a_sumiu - 0.85;
  const t13 = c.a_serviu - 0.7;
  const t14 = c.a_deixe - 0.25;
  const t15 = c.d_medidas - 1.0;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 peça para ele desenhar", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.015, hits: [c.h_visita, c.h_desenhar], punch: [{ at: c.h_visita, s: 1.03 }, { at: c.h_desenhar, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 630)"><Guard n={0.4 + 1.8 * prog(t, 0.2, 2.6, ease.linear)} m t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="PEÇA PARA ELE DESENHAR" cor="green" size={52} />,
      flash: c.h_visita - 0.05,
    },
    {
      id: "2 guardanapo e caneta", a: t2, b: t3, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_guardanapo], punch: [{ at: c.t_guardanapo, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 630)"><Kit /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="SÓ PRECISA DISSO" size={62} />,
    },
    {
      id: "3 sem régua", a: t3, b: t4, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_regua], punch: [{ at: c.t_regua, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Regua p={prog(t, c.t_regua - 0.15, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t3, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="SEM RÉGUA" size={64} />,
    },
    {
      id: "4 ele ri", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_rir], punch: [{ at: c.t_rir, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Haha! Eu não</Tx><Tx y={80} s={92}>sei desenhar.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ELE VAI RIR" size={64} />,
    },
    {
      id: "5 e desenha", a: t5, b: t6, clima: "evento", vin: 0.8, push: 0.015, hits: [c.t_desenhar], punch: [{ at: c.t_desenhar, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 630)"><Guard n={0.2 + 1.2 * prog(t, t5, 1.6, ease.linear)} m t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="E VAI DESENHAR" cor="green" size={62} />,
    },
    {
      id: "6 o que faz primeiro", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_primeiro], punch: [{ at: c.p_primeiro, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 630)"><Guard n={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="O QUE VEM PRIMEIRO" size={58} />,
    },
    {
      id: "7 grande demais", a: t7, b: t8, clima: "evento", vin: 0.8, push: 0.015, hits: [c.p_grande, c.p_varanda], punch: [{ at: c.p_grande, s: 1.02 }, { at: c.p_varanda, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 630)"><Guard n={1 + 2 * prog(t, c.p_grande - 0.5, 1.6, ease.linear)} v={prog(t, c.p_varanda - 0.25, 0.25)} m={t < c.p_varanda - 0.3} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="O QUE SAI GRANDE" cor="green" size={60} />,
    },
    {
      id: "8 o quarto sumiu", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_esqueceu, c.v_sumiu], punch: [{ at: c.v_esqueceu, s: 1.03 }, { at: c.v_sumiu, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 630)"><Guard n={3} q={prog(t, c.v_sumiu - 0.35, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="O QUE ELE ESQUECEU" cor="red" size={58} />,
    },
    {
      id: "9 por onde começar", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_comecar], punch: [{ at: c.a_comecar, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><g transform="scale(0.98)"><Cartao k="COMECE AQUI" on={true} s={96} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="VOCÊ JÁ SABE" cor="green" size={64} />,
    },
    {
      id: "10 o que ficou grande", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_grande], punch: [{ at: c.a_grande, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 630)"><Guard n={3} v={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="O QUE FICOU GRANDE" cor="green" size={58} />,
    },
    {
      id: "11 o que você faria", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_faria], punch: [{ at: c.a_faria, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>O que você</Tx><Tx y={80} s={104}>faria aqui?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="PERGUNTE" cor="green" size={66} />,
    },
    {
      id: "12 o que sumiu", a: t12, b: t13, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_sumiu], punch: [{ at: c.a_sumiu, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 630)"><Guard n={3} q={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="DEPOIS, O QUE SUMIU" size={58} />,
    },
    {
      id: "13 serviu", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_serviu], punch: [{ at: c.a_serviu, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={108}>E o quarto,</Tx><Tx y={80} s={108}>serviu?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="PERGUNTE" cor="green" size={66} />,
    },
    {
      id: "14 deixe com ele", a: t14, b: t15, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_deixe + 0.7], punch: [{ at: c.a_deixe + 0.7, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 630)"><Guard n={4} v={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={160} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="DEIXE COM ELE" cor="green" size={64} />,
    },
    {
      id: "15 medidas e vontade", a: t15, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_medidas, c.d_vontade], punch: [{ at: c.d_medidas, s: 1.02 }, { at: c.d_vontade, s: 1.02 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 630)"><Dois2 a={prog(t, c.d_vontade - 0.3, 0.2)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={160} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="ANÚNCIO E DESENHO" cor="green" size={58} />,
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
