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
 * ATIVO-D0225-21 — "O cheiro que puseram no gás" (grade 25/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * O gás sem cheiro → enxofre que avisa → o cano que não avisa → conta e mancha → relógio da água → duas fotos em uma hora → defeito que avisa cedo.
 * Teste indicativo, sem demonstração com gás. Fontes na Parte A do roteiro.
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
/** Botijão: `c` 0–1 cheiro; `g` 0–1 gota de enxofre caindo. */
export const Btj: React.FC<{ c: number; g?: number; t: number }> = ({ c, g = 0, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-60 -112 V-160 H60 V-112" fill="none" strokeWidth={17} /><rect x={-22} y={-140} width={44} height={36} fill="#C9CDD4" strokeWidth={9} /><path d="M-150 -30 Q-150 -108 -70 -108 H70 Q150 -108 150 -30 V120 Q150 196 70 196 H-70 Q-150 196 -150 120 Z" fill="#59606E" /><path d="M-150 44 H150" strokeWidth={10} /><rect x={-104} y={196} width={208} height={20} fill="#8E9096" strokeWidth={9} /><Tx y={10} s={74} cor="#F4F4F2">GÁS</Tx>{[-1, 1].map((d) => [0, 1].map((i) => <path key={`${d}${i}`} d={`M${d * (190 + i * 70)} ${110 - i * 40} q${26 + 10 * Math.sin(t * 3 + i)} -44 0 -84 q${-26 - 10 * Math.sin(t * 3 + i)} -40 0 -84`} fill="none" strokeWidth={17} stroke={A.hex} opacity={c} />))}{g > 0.02 && g < 0.98 ? <path transform={`translate(0 ${-250 + 120 * g})`} d="M0 -34 Q30 6 0 26 Q-30 6 0 -34 Z" fill={A.hex} strokeWidth={9} /> : null}</g>;
/** Parede com o cano furado: `f` 0–1 água escorrendo. */
export const Par: React.FC<{ f: number; t: number }> = ({ f, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-205} width={690} height={410} rx={24} fill="#8E9096" />{[-100, 4, 108].map((y, i) => <path key={y} d={`M-345 ${y} H345 M${i % 2 ? -200 : -90} ${y} V${y - 104} M${i % 2 ? 40 : 150} ${y} V${y - 104}`} strokeWidth={7} stroke="#59606E" />)}<path d="M-345 -30 H60 V205" fill="none" strokeWidth={74} /><path d="M-345 -30 H60 V205" fill="none" strokeWidth={48} stroke="#C9CDD4" /><g opacity={f}><path d="M-120 -8 l-16 26 l24 8 l-14 24" fill="none" strokeWidth={12} />{[0, 1, 2, 3].map((i) => { const k = (t * 0.7 + i / 4) % 1; return <path key={i} transform={`translate(${-128 + (i % 2) * 34} ${40 + 140 * k})`} opacity={Math.sin(k * Math.PI)} d="M0 -26 Q22 4 0 20 Q-22 4 0 -26 Z" fill="#F4F4F2" strokeWidth={8} />; })}</g></g>;
/** Conta alta e mancha: `n` 0–2. */
export const Cta: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-182 0)" opacity={n > 0 ? 1 : 0.4}><rect x={-155} y={-195} width={310} height={390} rx={22} fill="#F4F4F2" /><Tx y={-110} s={48} cor={INK}>conta</Tx><Tx y={-56} s={48} cor={INK}>de água</Tx><path d="M-96 140 L-30 90 L20 112 L96 0 M46 4 L98 -4 L104 48" fill="none" strokeWidth={18} stroke={DS.cor.alerta.fundo} /></g><g transform="translate(182 0)" opacity={n > 1 ? 1 : 0.4}><rect x={-155} y={-195} width={310} height={390} rx={22} fill="#C9CDD4" /><path d="M-90 -60 Q-110 -140 -10 -130 Q90 -150 96 -60 Q130 20 40 60 Q-20 90 -70 50 Q-120 10 -90 -60 Z" fill="#8E9096" strokeWidth={9} /><Tx y={150} s={56} cor={INK}>mancha</Tx></g></g>;
/** Relógio da água: `on` 0–1 aceso, `n` número, `s` 0–1 sino. */
export const Hid: React.FC<{ on: number; n?: string; s?: number; t?: number }> = ({ on, n = "00352", s = 0, t = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-345 40 H-170 M170 40 H345" strokeWidth={76} /><path d="M-345 40 H-170 M170 40 H345" strokeWidth={50} stroke="#8E9096" /><circle r={190} fill={on > 0.5 ? A.hex : "#59606E"} /><circle r={150} fill="#F4F4F2" strokeWidth={10} /><rect x={-116} y={-62} width={232} height={84} rx={12} fill={INK} /><Tx y={2} s={66} cor="#F4F4F2">{n}</Tx><g transform={`translate(0 82) rotate(${t * 50})`}><path d="M0 -34 V34 M-34 0 H34 M-24 -24 L24 24 M24 -24 L-24 24" strokeWidth={9} stroke={DS.cor.alerta.fundo} /></g>{s > 0.02 ? <g transform={`translate(226 -150) scale(${s}) rotate(${12 * Math.sin(t * 12)})`}><path d="M-70 50 Q-46 26 -44 -20 Q-40 -76 0 -76 Q40 -76 44 -20 Q46 26 70 50 Z" fill={DS.cor.alerta.hex} strokeWidth={11} /><circle cy={70} r={15} fill={INK} strokeWidth={0} /></g> : null}</g>;
/** Tudo fechado: `n` 0–2 (torneira, banheiro). */
export const Tor: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["torneira", "banheiro"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-178 + i * 356} 0)`}><rect x={-160} y={-195} width={320} height={390} rx={28} fill="#F4F4F2" />{i ? <><path d="M-70 -140 H70 V-60 H-70 Z" fill="#C9CDD4" /><path d="M-80 -40 H80 Q80 50 20 60 V90 H-20 V60 Q-80 50 -80 -40 Z" fill="#C9CDD4" /></> : <><path d="M-110 -50 H30 Q84 -50 84 10 V36 H34 V14 Q34 4 24 4 H-110 Z" fill="#C9CDD4" /><path d="M-30 -56 V-100 M-76 -112 H16" strokeWidth={20} /></>}<Tx y={160} s={52} cor={INK}>{x}</Tx>{on ? <path d="M-120 -160 L120 90" strokeWidth={26} stroke={DS.cor.alerta.hex} /> : null}</g>; })}</g>;
/** Duas fotos do relógio: `a`/`b` 0–1 fotos, `h` 0–1 uma hora, `dif` números diferentes, `ig` iguais. */
export const Ftd: React.FC<{ a: number; b: number; h: number; dif?: boolean; ig?: boolean }> = ({ a, b, h, dif = false, ig = false }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[a, b].map((q, i) => <g key={i} transform={`translate(${-196 + i * 392} 0) scale(${0.85 + 0.15 * q})`} opacity={0.25 + 0.75 * q}><rect x={-146} y={-180} width={292} height={360} rx={16} fill={ig ? A.hex : dif && i ? DS.cor.alerta.hex : "#F4F4F2"} /><rect x={-116} y={-150} width={232} height={220} fill="#59606E" strokeWidth={9} /><circle cy={-40} r={84} fill="#F4F4F2" strokeWidth={9} /><Tx y={-20} s={60} cor={INK}>{dif && i ? "354" : "352"}</Tx><Tx y={142} s={50} cor={INK}>{i ? "foto 2" : "foto 1"}</Tx></g>)}{h > 0.02 ? <g transform={`scale(${h})`}><circle r={74} fill="#F4F4F2" strokeWidth={11} /><Tx y={18} s={52} cor={INK}>{dif ? "≠" : ig ? "=" : "1h"}</Tx></g> : null}</g>;
/** Encanador: maleta com a chave inglesa. */
export const Enc: React.FC = () => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(40 -96) rotate(38)"><path d="M-24 190 V-34 Q-80 -58 -76 -120 L-34 -92 L6 -118 L4 -166 Q60 -146 60 -90 Q58 -50 24 -34 V190 Z" fill="#C9CDD4" /></g><path d="M-70 40 V0 H70 V40" fill="none" strokeWidth={18} /><rect x={-230} y={40} width={460} height={170} rx={22} fill={DS.cor.alerta.hex} /><path d="M-230 104 H230" strokeWidth={11} /><rect x={-40} y={84} width={80} height={46} rx={10} fill="#F4F4F2" strokeWidth={10} /></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_enxofre - 1.4;
  const t3 = c.p_agua - 1.2;
  const t4 = c.p_barulho - 1.6;
  const t5 = c.p_conta - 1.1;
  const t6 = c.v_aviso - 1.0;
  const t7 = c.a_teste - 1.4;
  const t8 = c.a_torneiras - 0.9;
  const t9 = c.a_foto - 0.9;
  const t10 = c.a_andou - 0.6;
  const t11 = c.a_encanador - 0.8;
  const t12 = c.a_parado - 0.6;
  const t13 = c.d_defeito - 0.7;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o botijao", a: 0, b: t2, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.h_gas, c.h_proposito], punch: [{ at: c.h_gas, s: 1.0 }, { at: c.h_proposito, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Btj c={prog(t, c.h_proposito - 1.9, 0.4)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NÃO TEM CHEIRO" size={66} />,
      flash: c.h_proposito - 0.05,
    },
    {
      id: "2 o enxofre", a: t2, b: t3, clima: "explica", vin: 0.8, push: 0.015, hits: [c.t_enxofre, c.t_nariz], punch: [{ at: c.t_enxofre, s: 1.0 }, { at: c.t_nariz, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 686)"><Btj c={prog(t, c.t_nariz - 0.9, 0.4)} g={prog(t, c.t_enxofre - 0.5, 0.9, ease.in)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="FEITO PARA AVISAR" cor="green" size={60} />,
    },
    {
      id: "3 o cano", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_agua, c.p_cano], punch: [{ at: c.p_agua, s: 1.0 }, { at: c.p_cano, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Par f={prog(t, c.p_cano + 0.1, 0.3)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="DENTRO DA PAREDE" cor="red" size={64} />,
    },
    {
      id: "4 ninguem avisa", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_barulho], punch: [{ at: c.p_barulho, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={590}><g transform="scale(0.98)"><Cartao k="SEM CHEIRO" on={false} s={98} /></g></Pop><Pop t={t} at={c.p_barulho - 0.5} x={540} y={770}><g transform="scale(0.8)"><Cartao k="SEM BARULHO" on={true} s={78} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E NINGUÉM AVISA" cor="red" size={66} />,
    },
    {
      id: "5 conta e mancha", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_conta, c.p_mancha], punch: [{ at: c.p_conta, s: 1.0 }, { at: c.p_mancha, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cta n={(t > c.p_conta - 0.2 ? 1 : 0) + (t > c.p_mancha - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="VOCÊ DESCOBRE TARDE" cor="red" size={56} />,
    },
    {
      id: "6 o relogio da agua", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_aviso, c.v_relogio], punch: [{ at: c.v_aviso, s: 1.0 }, { at: c.v_relogio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Hid on={t > c.v_relogio - 0.2 ? 1 : 0} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="AVISO ESCONDIDO" cor="green" size={66} />,
    },
    {
      id: "7 o teste", a: t7, b: t8, clima: "solucao", vin: 0.74, push: 0.015, hits: [c.a_teste], punch: [{ at: c.a_teste, s: 1.0 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Pop t={t} at={t7} x={540} y={610}><g transform="scale(0.98)"><Cartao k="TESTE DE 1 HORA" on={false} s={66} /></g></Pop><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="VOCÊ E O DONO" cor="green" size={70} />,
    },
    {
      id: "8 tudo fechado", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_torneiras], punch: [{ at: c.a_torneiras, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tor n={(t > c.a_torneiras - 0.1 ? 1 : 0) + (t > c.a_torneiras + 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="FECHE TUDO" size={76} />,
    },
    {
      id: "9 duas fotos", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_foto, c.a_hora], punch: [{ at: c.a_foto, s: 1.0 }, { at: c.a_hora, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ftd a={prog(t, c.a_foto - 0.2, 0.25)} h={prog(t, c.a_hora - 0.2, 0.25)} b={prog(t, c.a_hora + 0.5, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="FOTO, ESPERA, FOTO" size={60} />,
    },
    {
      id: "10 andou", a: t10, b: t11, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_andou], punch: [{ at: c.a_andou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ftd a={1} b={1} h={1} dif /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="O NÚMERO ANDOU?" cor="red" size={64} />,
    },
    {
      id: "11 o encanador", a: t11, b: t12, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_encanador], punch: [{ at: c.a_encanador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 672)"><Enc /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="CHAME O ENCANADOR" size={60} />,
    },
    {
      id: "12 parado", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_parado, c.a_visita], punch: [{ at: c.a_parado, s: 1.02 }, { at: c.a_visita, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ftd a={1} b={1} h={1} ig /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="MOSTRE NA VISITA" cor="green" size={64} />,
    },
    {
      id: "13 avisa cedo", a: t13, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_defeito, c.d_cedo], punch: [{ at: c.d_defeito, s: 1.0 }, { at: c.d_cedo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 676)"><Hid on={1} t={t} s={prog(t, c.d_defeito - 0.5, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="QUE AVISE CEDO" cor="green" size={68} />,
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
