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
 * ATIVO-D0209-21 — "Anote a primeira frase" (grade 09/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * A frase na porta → do jeito que saiu → cinco frases → três falam da luz → troque a primeira linha → o melhor redator.
 * Frases e anúncio ilustrativos.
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
const CLI2 = { ...VIS.comprador, cabeloTipo: "coque" as const, terno: "#8FA3BF", sombraTerno: "#6E7F99", camisa: "#8FA3BF" };
/** Porta de entrada (740 × 430); `p` abre e mostra a sala clara. */
export const Entra: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#59606E" /><rect x={-150} y={-185} width={300} height={394} fill="#F4F4F2" /><path d="M-150 120 H150" strokeWidth={9} /><rect x={-64} y={-130} width={160} height={150} rx={8} fill="#8FA3BF" strokeWidth={10} /><path d="M16 -130 V20" strokeWidth={8} /><path d={`M-150 -185 L${150 - 236 * p} ${-185 + 34 * p} V${209 - 20 * p} L-150 209 Z`} fill="#3A4A60" /><circle cx={116 - 214 * p} cy={26} r={13} fill={A.hex} strokeWidth={8} /></g>;
const FR: [string, boolean][] = [["Nossa, que claro!", true], ["Olha essa cozinha.", false], ["Quanta luz!", true], ["Cadê a varanda?", false], ["Que sol gostoso.", true]];
/** Bloco com as cinco frases (740 × 430): `n` escritas, `m` marca as três da luz. */
export const Cinco: React.FC<{ n: number; m?: number }> = ({ n, m = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#F4F4F2" />{FR.map(([x, l], i) => { const y = -164 + i * 82, on = l && m > 0.5; return <g key={x}>{on ? <rect x={-346} y={y - 36} width={692} height={72} rx={16} fill={A.hex} strokeWidth={8} /> : <path d={`M-340 ${y + 40} H340`} stroke="#C9CDD4" strokeWidth={6} />}{n > i ? <Tx x={0} y={y + 19} s={56} cor={on ? DS.cor.acento.ink : m > 0.5 ? "#8E9096" : INK}>{x}</Tx> : null}</g>; })}</g>;
/** Anúncio (740 × 430): `u` 0 = linha antiga, 1 = linha apagada, 2 = linha nova. */
export const AnuT: React.FC<{ u: number; t?: number }> = ({ u, t = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#F4F4F2" /><rect x={-340} y={-187} width={680} height={190} rx={14} fill="#3A4A60" strokeWidth={9} /><path d="M-60 -20 V-110 L20 -164 L100 -110 V-20 Z M0 -20 V-76 H42 V-20" fill="#C9CDD4" strokeWidth={9} /><rect x={-346} y={24} width={692} height={u > 1.5 ? 164 : 96} rx={16} fill={u > 1.5 ? A.hex : u > 0.5 ? "#F4F4F2" : DS.cor.alerta.fundo} strokeWidth={9} strokeDasharray={u > 0.5 && u < 1.5 ? "20 16" : undefined} />{u < 0.5 ? <Tx y={92} s={56} cor="#F4F4F2">2 dorm. · 1 vaga</Tx> : null}{u > 0.5 && u < 1.5 && Math.sin(t * 9) > 0 ? <path d="M-316 46 V98" strokeWidth={12} /> : null}{u > 1.5 ? <g><Tx y={90} s={60} cor={DS.cor.acento.ink}>Claro o dia inteiro,</Tx><Tx y={164} s={60} cor={DS.cor.acento.ink}>até na cozinha</Tx></g> : <path d="M-330 162 H200" stroke="#C9CDD4" strokeWidth={16} />}</g>;
/** Crachá de redator (740 × 430). */
export const Cracha: React.FC = () => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-60 -215 L-20 -120 M60 -215 L20 -120" stroke={A.hex} strokeWidth={26} /><rect x={-300} y={-130} width={600} height={340} rx={30} fill="#F4F4F2" /><rect x={-60} y={-112} width={120} height={26} rx={13} fill="#3A4A60" strokeWidth={8} /><circle cx={-180} cy={26} r={62} fill={DS.apoio.pele[1]} /><path d="M-238 10 Q-226 -48 -180 -44 Q-134 -48 -122 10 Q-180 -12 -238 10 Z" fill="#22252C" /><circle cx={-200} cy={30} r={6} fill={INK} strokeWidth={2} /><circle cx={-160} cy={30} r={6} fill={INK} strokeWidth={2} /><path d="M-200 58 Q-180 74 -160 58" fill="none" strokeWidth={8} /><Tx x={90} y={30} s={76} cor={INK}>redator</Tx><path d="M-60 84 H240" stroke="#C9CDD4" strokeWidth={14} /><rect x={-270} y={134} width={540} height={46} rx={14} fill={A.hex} strokeWidth={9} /></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_dele - 0.85;
  const t3 = c.t_claro - 0.75;
  const t4 = c.t_cozinha - 0.55;
  const t5 = c.t_varanda - 0.8;
  const t6 = c.p_cinco - 0.9;
  const t7 = c.v_luz - 0.85;
  const t8 = c.v_anuncio - 0.35;
  const t9 = c.a_troque - 0.3;
  const t10 = c.a_escreva - 0.2;
  const t11 = c.a_reclamacao - 1.9;
  const t12 = c.a_avise - 0.2;
  const t13 = c.d_redator - 0.95;
  const t14 = c.d_cinco - 0.2;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 anote a primeira frase", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.015, hits: [c.h_primeira, c.h_entra], punch: [{ at: c.h_primeira, s: 1.03 }, { at: c.h_entra, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 648)"><Entra p={0.25 + 0.75 * prog(t, c.h_primeira - 0.2, 0.5, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="A PRIMEIRA FRASE" cor="green" size={60} />,
      flash: c.h_primeira - 0.05,
    },
    {
      id: "2 do jeito que saiu", a: t2, b: t3, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_dele], punch: [{ at: c.t_dele, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><g transform="scale(0.98)"><Cartao k="DO JEITO QUE SAIU" on={false} s={60} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="A FRASE DELE" size={64} />,
    },
    {
      id: "3 que claro", a: t3, b: t4, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_claro], punch: [{ at: c.t_claro, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={108}>Nossa,</Tx><Tx y={80} s={108}>que claro!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={160} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="VISITA 1" size={64} />,
    },
    {
      id: "4 olha essa cozinha", a: t4, b: t5, clima: "evento", vin: 0.8, push: 0.015, hits: [c.t_cozinha], punch: [{ at: c.t_cozinha, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={108}>Olha essa</Tx><Tx y={80} s={108}>cozinha.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI2} seed={5} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="VISITA 2" size={64} />,
    },
    {
      id: "5 cadê a varanda", a: t5, b: t6, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_varanda], punch: [{ at: c.t_varanda, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Ué, cadê</Tx><Tx y={80} s={100}>a varanda?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="espanto" olhar={0} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="VISITA 3" size={64} />,
    },
    {
      id: "6 cinco visitas", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_cinco, c.p_embaixo], punch: [{ at: c.p_cinco, s: 1.02 }, { at: c.p_embaixo, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cinco n={1 + Math.floor(4.5 * prog(t, t6 + 0.2, 1.6, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t6, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="CINCO VISITAS" size={64} />,
    },
    {
      id: "7 três da luz", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_luz], punch: [{ at: c.v_luz, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cinco n={5} m={prog(t, c.v_luz - 0.3, 0.15)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="TRÊS FALARAM DA LUZ" cor="green" size={56} />,
    },
    {
      id: "8 o seu anúncio", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_anuncio, c.v_vaga], punch: [{ at: c.v_anuncio, s: 1.02 }, { at: c.v_vaga, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><AnuT u={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="E O SEU ANÚNCIO…" cor="red" size={60} />,
    },
    {
      id: "9 troque", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_troque], punch: [{ at: c.a_troque, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><AnuT u={1} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="TROQUE A 1ª LINHA" cor="green" size={60} />,
    },
    {
      id: "10 claro o dia inteiro", a: t10, b: t11, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_escreva, c.a_inteiro], punch: [{ at: c.a_escreva, s: 1.02 }, { at: c.a_inteiro, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><AnuT u={t > c.a_inteiro - 1.3 ? 2 : 1} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="COM AS PALAVRAS DELES" cor="green" size={54} />,
    },
    {
      id: "11 reclamação", a: t11, b: t12, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_reclamacao], punch: [{ at: c.a_reclamacao, s: 1.03 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={102}>Cadê a</Tx><Tx y={80} s={102}>varanda?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="triste" olhar={0} fala braco={30} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="E SE FOR RECLAMAÇÃO?" cor="red" size={54} />,
    },
    {
      id: "12 avise antes", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_avise], punch: [{ at: c.a_avise, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><g transform="scale(0.98)"><Cartao k="AVISE ANTES" on={true} s={88} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="DA PRÓXIMA VISITA" cor="green" size={60} />,
    },
    {
      id: "13 o melhor redator", a: t13, b: t14, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_redator], punch: [{ at: c.d_redator, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cracha /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={160} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SEU MELHOR REDATOR" cor="green" size={58} />,
    },
    {
      id: "14 cinco vezes", a: t14, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_cinco], punch: [{ at: c.d_cinco, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Cinco n={5} m={1} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={160} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="CINCO VEZES" cor="green" size={66} />,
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
