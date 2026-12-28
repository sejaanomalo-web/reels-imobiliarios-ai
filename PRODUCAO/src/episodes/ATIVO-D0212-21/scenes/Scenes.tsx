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
 * ATIVO-D0212-21 — "Conte os balões" (grade 12/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Dez balões → oito a dois → três seguidos → cartaz → uma pergunta que só ele responde → esperar → falando sozinho.
 * Exercício autoral; conversa ilustrativa, sem dados reais.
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
/** Conversa ilustrativa (740 × 430): dez balões, verdes do corretor; `n` visíveis; `so` todos do corretor. */
export const Conv: React.FC<{ n: number; so?: boolean; num?: boolean }> = ({ n, so = false, num = false }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={40} fill="#22252C" />{Array.from({ length: 10 }, (_, i) => { const m = so || (i !== 1 && i !== 5), w = [250, 200, 310, 230, 280, 170, 330, 240, 300, 260][i], c = i < 5 ? 0 : 1, x = (c ? 185 : -185) + (m ? 165 - w * 0.5 : -165 + w * 0.5) * 0.5, y = -160 + (i % 5) * 80; return n > i ? <g key={i} transform={`translate(${x} ${y})`}><rect x={-w * 0.42} y={-29} width={w * 0.84} height={58} rx={24} fill={m ? A.hex : "#F4F4F2"} strokeWidth={8} />{num ? <Tx y={17} s={46} cor={m ? DS.cor.acento.ink : INK}>{String(i + 1)}</Tx> : <path d={`M${-w * 0.28} 0 H${w * 0.24}`} stroke={m ? DS.cor.acento.ink : "#8E9096"} strokeWidth={9} />}</g> : null; })}<path d="M0 -190 V190" stroke="#59606E" strokeWidth={5} /></g>;
/** Placar de mensagens. */
export const PlacarB: React.FC<{ a: number; b: number }> = ({ a, b }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#3A4A60" /><Tx x={-190} y={-118} s={64} cor="#F4F4F2">você</Tx><Tx x={186} y={-118} s={64} cor="#F4F4F2">cliente</Tx><rect x={-336} y={-76} width={292} height={256} rx={20} fill={A.hex} /><rect x={44} y={-76} width={292} height={256} rx={20} fill="#F4F4F2" /><Tx x={-190} y={120} s={210} cor={DS.cor.acento.ink}>{String(a)}</Tx><Tx x={190} y={120} s={210} cor={INK}>{String(b)}</Tx></g>;
/** Três balões seguidos. */
export const Seg3: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["viu esse?", "novidade!", "conseguiu ver?"].map((x, i) => n > i ? <g key={x} transform={`translate(0 ${-144 + i * 144})`}><rect x={-300} y={-60} width={600} height={120} rx={36} fill={A.hex} /><Tx y={24} s={70} cor={DS.cor.acento.ink}>{x}</Tx></g> : null)}</g>;
/** Cartaz num poste (740 × 430). */
export const Cartz: React.FC = () => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M0 -240 V240" stroke="#8E9096" strokeWidth={70} strokeLinecap="butt" /><path d="M-35 -240 V240 M35 -240 V240" strokeWidth={10} /><g transform="rotate(-2)"><rect x={-230} y={-175} width={460} height={350} rx={8} fill="#F4F4F2" /><rect x={-230} y={-175} width={460} height={96} rx={8} fill={A.hex} /><Tx y={-104} s={64} cor={DS.cor.acento.ink}>viu esse?</Tx><path d="M-90 50 L0 -40 L90 50 M-64 30 V120 H64 V30" fill="none" strokeWidth={14} /></g></g>;
/** Um balão só, com uma pergunta de duas linhas. */
export const Um: React.FC<{ l1: string; l2: string; s: number }> = ({ l1, l2, s }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={40} fill="#22252C" /><rect x={-336} y={-120} width={672} height={240} rx={44} fill={A.hex} /><path d="M250 110 L300 176 L180 118" fill={A.hex} /><Tx y={-22} s={s} cor={DS.cor.acento.ink}>{l1}</Tx><Tx y={66} s={s} cor={DS.cor.acento.ink}>{l2}</Tx></g>;
/** Espera: um balão enviado e o segundo riscado. */
export const Esp: React.FC<{ x: number }> = ({ x }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-340} y={-180} width={680} height={150} rx={40} fill={A.hex} /><Tx y={-80} s={74} cor={DS.cor.acento.ink}>1 pergunta</Tx>{x > 0.02 ? <g opacity={x}><rect x={-340} y={30} width={680} height={150} rx={40} fill="#59606E" /><Tx y={130} s={74} cor="#C9CDD4">e aí?</Tx><path d="M-250 50 L250 160 M250 50 L-250 160" stroke={DS.cor.alerta.hex} strokeWidth={24} /></g> : null}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_dez - 0.35;
  const t3 = c.t_oito - 0.4;
  const t4 = c.t_pior - 0.55;
  const t5 = c.p_viu - 0.25;
  const t6 = c.p_cartaz - 1.25;
  const t7 = c.v_responde - 0.85;
  const t8 = c.a_outro - 1.25;
  const t9 = c.a_pergunta - 0.65;
  const t10 = c.a_faltou - 0.5;
  const t11 = c.a_mudanca - 0.85;
  const t12 = c.a_espere - 0.3;
  const t13 = c.d_so - 0.45;
  const t14 = c.d_sozinho - 1.0;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 conte os balões", a: 0, b: t2, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.h_esfriou, c.h_baloes], punch: [{ at: c.h_esfriou, s: 1.03 }, { at: c.h_baloes, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 648)"><Conv n={4 + 7 * prog(t, 0, 1.6, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="CONTE OS BALÕES" cor="green" size={66} />,
      flash: c.h_esfriou - 0.05,
    },
    {
      id: "2 dez últimas", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_dez], punch: [{ at: c.t_dez, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Conv n={10} num /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="AS DEZ ÚLTIMAS" size={66} />,
    },
    {
      id: "3 oito a dois", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_oito], punch: [{ at: c.t_oito, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 648)"><PlacarB a={8} b={2} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={gesto(t, t3, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="8 A 2?" cor="red" size={80} />,
    },
    {
      id: "4 está pior", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_pior], punch: [{ at: c.t_pior, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><g transform="scale(0.98)"><Cartao k="ESTÁ PIOR" on={false} s={108} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="DO QUE PARECE" cor="red" size={64} />,
    },
    {
      id: "5 três seguidos", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_viu, c.p_novidade, c.p_conseguiu], punch: [{ at: c.p_viu, s: 1.02 }, { at: c.p_novidade, s: 1.02 }, { at: c.p_conseguiu, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Seg3 n={1 + (t > c.p_novidade - 0.2 ? 1 : 0) + (t > c.p_conseguiu - 0.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="TRÊS SEGUIDOS" cor="red" size={64} />,
    },
    {
      id: "6 é cartaz", a: t6, b: t7, clima: "evento", vin: 0.8, push: 0.015, hits: [c.p_cartaz], punch: [{ at: c.p_cartaz, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cartz /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ISSO É CARTAZ" size={70} />,
    },
    {
      id: "7 ninguém responde", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_responde], punch: [{ at: c.v_responde, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cartz /></g><g transform={`translate(${-420 + 560 * prog(t, t7, t8 - t7, ease.linear)} 0)`}><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={1} braco={30} /></g></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="NINGUÉM RESPONDE" cor="red" size={64} />,
    },
    {
      id: "8 não mande outro", a: t8, b: t9, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_outro], punch: [{ at: c.a_outro, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g transform="scale(0.98)"><Cartao k="OUTRO IMÓVEL, NÃO" on={false} s={60} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="AGORA PARE" size={68} />,
    },
    {
      id: "9 uma pergunta", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_pergunta], punch: [{ at: c.a_pergunta, s: 1.03 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><g transform="scale(0.98)"><Cartao k="UMA PERGUNTA" on={true} s={76} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={160} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="QUE SÓ ELE RESPONDE" cor="green" size={58} />,
    },
    {
      id: "10 o que faltou", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_faltou], punch: [{ at: c.a_faltou, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Um l1="o que faltou no" l2="apto da praça?" s={78} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="EXEMPLO 1" cor="green" size={68} />,
    },
    {
      id: "11 a mudança", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_mudanca], punch: [{ at: c.a_mudanca, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Um l1="a mudança ainda é" l2="antes das aulas?" s={70} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="EXEMPLO 2" cor="green" size={68} />,
    },
    {
      id: "12 espere", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_espere, c.a_segundo], punch: [{ at: c.a_espere, s: 1.02 }, { at: c.a_segundo, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Esp x={prog(t, c.a_segundo - 0.3, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="E ESPERE" cor="green" size={74} />,
    },
    {
      id: "13 só você", a: t13, b: t14, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.d_so], punch: [{ at: c.d_so, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Conv n={10} so /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SÓ VOCÊ MANDA" cor="red" size={66} />,
    },
    {
      id: "14 falando sozinho", a: t14, b: tFim, clima: "neutra", vin: 0.74, push: 0.015, hits: [c.d_sozinho], punch: [{ at: c.d_sozinho, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.6} /><Pop t={t} at={t14} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Alguém</Tx><Tx y={80} s={98}>aí?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="FALANDO SOZINHO" size={64} />,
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
