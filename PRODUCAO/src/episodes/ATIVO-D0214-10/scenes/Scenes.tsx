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
 * ATIVO-D0214-10 — "A janela ficou aberta" (grade 14/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Dúvida na chuva → varanda aberta → foto da poça → ele só viu a poça → a volta do fim → a casa como estava.
 * Cena de rotina, ilustrativa.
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
/** Janela à noite com chuva (640 × 430): `ab` 0–1 folhas abertas. */
export const Jan: React.FC<{ ab: number; t: number }> = ({ ab, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-215} width={600} height={400} rx={14} fill="#1B2433" />{Array.from({ length: 22 }, (_, i) => { const x = -270 + ((i * 97) % 540), y = -200 + ((i * 61 + t * 620) % 340); return <path key={i} d={`M${x} ${y} l-10 40`} stroke="#C9CDD4" strokeWidth={6} opacity={0.75} />; })}<path d="M-300 -215 H300 V185 H-300 Z" fill="none" stroke="#F4F4F2" strokeWidth={22} />{[-1, 1].map((d) => <g key={d} transform={`translate(${d * 300} 0) scale(${1 - 0.72 * ab} 1)`}><rect x={d > 0 ? -289 : 0} y={-204} width={289} height={378} fill="#8E9096" opacity={0.35} /><path d={d > 0 ? "M-289 -204 H0 V174 H-289 Z M-289 -16 H0" : "M289 -204 H0 V174 H289 Z M289 -16 H0"} fill="none" stroke="#F4F4F2" strokeWidth={18} /></g>)}<rect x={-340} y={180} width={680} height={32} rx={8} fill="#F4F4F2" /></g>;
/** Foto da sala (640 × 430): `mo` poça no chão. */
export const Sala: React.FC<{ mo: boolean; ok?: boolean }> = ({ mo, ok = true }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-215} width={660} height={430} rx={18} fill="#F4F4F2" /><rect x={-300} y={-185} width={600} height={240} fill="#C9CDD4" /><path d="M-300 55 H300 V185 H-300 Z" fill="#8E9096" /><path d="M-300 100 H300 M-300 145 H300 M-160 55 V100 M60 55 V100 M-60 100 V145 M180 100 V145" stroke="#59606E" strokeWidth={6} /><rect x={-262} y={-20} width={250} height={90} rx={18} fill="#3A4A60" /><rect x={-262} y={-80} width={250} height={80} rx={18} fill="#3A4A60" /><rect x={90} y={-160} width={180} height={215} fill={mo ? "#1B2433" : "#F4F4F2"} /><path d="M180 -160 V55" strokeWidth={9} />{mo ? <g><path d="M40 118 Q60 78 160 86 Q290 84 282 128 Q270 172 150 166 Q30 166 40 118 Z" fill="#DDE6F2" stroke={DS.cor.alerta.hex} strokeWidth={11} /><path d="M110 122 Q160 104 214 122" fill="none" stroke="#8E9096" strokeWidth={8} /></g> : !ok ? null : <path d="M140 100 L180 142 L262 60" fill="none" stroke={A.hex} strokeWidth={26} />}</g>;
/** Porta da varanda com cortina: `ab` aberta. */
export const Vard: React.FC<{ t: number }> = ({ t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-215} width={600} height={420} rx={10} fill="#1B2433" /><path d="M-300 120 H300 M-240 120 V60 M-120 120 V60 M0 120 V60 M120 120 V60 M240 120 V60 M-300 60 H300" stroke="#8E9096" strokeWidth={12} /><rect x={150} y={-215} width={150} height={420} fill="#8E9096" opacity={0.45} /><path d="M-300 -215 H300 V205 H-300 Z M150 -215 V205" fill="none" stroke="#F4F4F2" strokeWidth={20} /><path d={`M-290 -205 H-150 Q${-60 + 40 * Math.sin(t * 3)} 0 ${20 + 60 * Math.sin(t * 3)} 150 Q-120 120 -290 195 Z`} fill="#F4F4F2" /></g>;
/** Volta do fim: quatro caixas. */
export const Volta: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-340} y={-225} width={680} height={450} rx={22} fill="#F4F4F2" />{["janelas", "torneiras", "luzes", "varanda"].map((x, i) => <g key={x} transform={`translate(0 ${-156 + i * 104})`}><rect x={-286} y={-40} width={80} height={80} rx={14} fill={n > i ? A.hex : "#C9CDD4"} />{n > i ? <path d="M-268 0 L-250 20 L-222 -20" fill="none" strokeWidth={14} stroke={DS.cor.acento.ink} /> : null}<Tx x={50} y={26} s={76} cor={INK}>{x}</Tx></g>)}</g>;
/** Porta fechada com maçaneta puxada. */
export const Maca: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-215} width={600} height={430} rx={12} fill="#59606E" /><path d="M-300 -215 H300 V215 H-300 Z M-240 -160 H60 V160 H-240 Z" fill="none" stroke="#8E9096" strokeWidth={14} /><rect x={130} y={-120} width={110} height={250} rx={26} fill="#C9CDD4" /><g transform={`rotate(${22 * Math.sin(q * Math.PI * 3) * (1 - q)} 185 -40)`}><rect x={-40} y={-66} width={250} height={54} rx={27} fill="#F4F4F2" /></g><circle cx={185} cy={66} r={20} fill={INK} />{q > 0.6 ? <path d="M-150 0 L-100 54 L0 -54" fill="none" stroke={A.hex} strokeWidth={28} /> : null}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_janela - 0.9;
  const t3 = c.t_cliente - 0.95;
  const t4 = c.t_varanda - 0.75;
  const t5 = c.p_dono - 0.95;
  const t6 = c.v_boa - 0.95;
  const t7 = c.v_poca - 0.35;
  const t8 = c.a_volta - 0.7;
  const t9 = c.a_porta - 1.35;
  const t10 = c.a_janelas - 0.8;
  const t11 = c.a_macaneta - 1.1;
  const t12 = c.a_foto - 0.85;
  const t13 = c.a_fechado - 0.95;
  const t14 = c.d_acaba - 0.85;
  const t15 = c.d_estava - 1.0;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 chuva", a: 0, b: t2, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_chovendo], punch: [{ at: c.h_chovendo, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 648)"><Jan ab={0} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="DE NOITE" size={68} />,
      flash: c.h_chovendo - 0.05,
    },
    {
      id: "2 fechou a janela", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_janela], punch: [{ at: c.h_janela, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Jan ab={prog(t, c.h_janela - 0.35, 0.35, ease.out)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={gesto(t, t2, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="VOCÊ FECHOU?" cor="red" size={70} />,
    },
    {
      id: "3 visita ótima", a: t3, b: t4, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_cliente], punch: [{ at: c.t_cliente, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={32} s={96}>Adorei tudo!</Tx></Balao></Pop><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={30} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="A VISITA FOI ÓTIMA" cor="green" size={62} />,
    },
    {
      id: "4 varanda aberta", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_varanda], punch: [{ at: c.t_varanda, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Vard t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={1} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E A VARANDA FICOU ABERTA" cor="red" size={54} />,
    },
    {
      id: "5 foto do dono", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_dono, c.p_poca, c.p_piso], punch: [{ at: c.p_dono, s: 1.02 }, { at: c.p_poca, s: 1.02 }, { at: c.p_piso, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Sala mo={t > c.p_poca - 0.5} ok={false} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="DE MANHÃ, O DONO MANDA" cor="red" size={56} />,
    },
    {
      id: "6 não viu a visita", a: t6, b: t7, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_boa], punch: [{ at: c.v_boa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><g transform="scale(0.98)"><Cartao k="VISITA BOA" on={true} s={104} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ELE NÃO VIU A" size={66} />,
    },
    {
      id: "7 viu a poça", a: t7, b: t8, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_poca], punch: [{ at: c.v_poca, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Sala mo /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ELE VIU A POÇA" cor="red" size={68} />,
    },
    {
      id: "8 volta do fim", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_volta], punch: [{ at: c.a_volta, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g transform="scale(0.98)"><Cartao k="VOLTA DO FIM" on={true} s={76} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="CRIE A" cor="green" size={72} />,
    },
    {
      id: "9 até a porta", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_porta], punch: [{ at: c.a_porta, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={33} s={100}>Até amanhã!</Tx></Balao></Pop><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} fala braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ELE SAI, VOCÊ VOLTA" size={62} />,
    },
    {
      id: "10 quatro caixas", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_janelas, c.a_torneiras, c.a_luzes, c.a_varanda], punch: [{ at: c.a_janelas, s: 1.02 }, { at: c.a_torneiras, s: 1.02 }, { at: c.a_luzes, s: 1.02 }, { at: c.a_varanda, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 664)"><Volta n={(t > c.a_janelas - 0.15 ? 1 : 0) + (t > c.a_torneiras - 0.15 ? 1 : 0) + (t > c.a_luzes - 0.15 ? 1 : 0) + (t > c.a_varanda - 0.15 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="DOIS MINUTOS" cor="green" size={68} />,
    },
    {
      id: "11 maçaneta", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_macaneta], punch: [{ at: c.a_macaneta, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Maca q={prog(t, c.a_macaneta - 0.5, 0.9, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="TRANQUE E PUXE" cor="green" size={68} />,
    },
    {
      id: "12 foto da sala", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_foto], punch: [{ at: c.a_foto, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Sala mo={false} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="FOTO PARA O DONO" cor="green" size={66} />,
    },
    {
      id: "13 tudo fechado", a: t13, b: t14, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_fechado], punch: [{ at: c.a_fechado, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Visita feita,</Tx><Tx y={80} s={92}>tudo fechado.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="A MENSAGEM" cor="green" size={68} />,
    },
    {
      id: "14 a visita acaba", a: t14, b: t15, clima: "evento", vin: 0.8, push: 0.015, hits: [c.d_acaba], punch: [{ at: c.d_acaba, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Maca q={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="A VISITA SÓ ACABA" size={66} />,
    },
    {
      id: "15 como estava", a: t15, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_estava], punch: [{ at: c.d_estava, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Sala mo={false} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={5} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="COMO A CASA ESTAVA" cor="green" size={62} />,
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
