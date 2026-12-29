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
 * ATIVO-D0224-21 — "Como foi da última vez?" (grade 24/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * O anestesista pergunta → o passado muda o plano → a mochila do cliente → a desconfiança não é com você → a pergunta → um ponto, um cuidado → ouvir antes.
 * Comparação médica só como imagem; personagens fictícios.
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
/** Anestesista com a pergunta: `p` 0–1 balão. */
export const Ane: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-330 210 Q-326 70 -200 70 Q-74 70 -70 210 Z" fill="#8E9096" /><circle cx={-200} cy={-20} r={86} fill={DS.apoio.pele[1]} /><path d="M-292 -34 Q-300 -136 -200 -136 Q-100 -136 -108 -34 Q-200 -70 -292 -34 Z" fill="#C9CDD4" /><path d="M-272 4 Q-200 -16 -128 4 Q-128 66 -200 72 Q-272 66 -272 4 Z" fill="#F4F4F2" /><circle cx={-230} cy={-28} r={8} fill={INK} strokeWidth={0} /><circle cx={-170} cy={-28} r={8} fill={INK} strokeWidth={0} />{p > 0.02 ? <g transform={`translate(-70 -40) scale(${p})`}><path d="M20 -160 H420 V110 H70 L8 150 L20 80 Z" fill="#F4F4F2" /><Tx x={222} y={-46} s={62} cor={INK}>Como foi da</Tx><Tx x={222} y={44} s={62} cor={DS.cor.alerta.fundo}>última vez?</Tx></g> : null}</g>;
/** Prancheta: `n` 0–2 itens. */
export const Prc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-190} width={600} height={400} rx={28} fill="#8E9096" /><rect x={-268} y={-150} width={536} height={330} fill="#F4F4F2" strokeWidth={10} /><rect x={-90} y={-222} width={180} height={64} rx={18} fill="#C9CDD4" />{["passou mal?", "teve alergia?"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-62 + i * 138})`} opacity={on ? 1 : 0.35}><rect x={-236} y={-36} width={72} height={72} rx={14} fill={on ? A.hex : "#C9CDD4"} strokeWidth={10} />{on ? <path d="M-220 0 l16 18 l32 -38" fill="none" strokeWidth={12} /> : null}<Tx x={48} y={20} s={56} cor={INK}>{x}</Tx></g>; })}</g>;
/** Passado → plano: `p` 0–1. */
export const Pap: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-340} y={-100} width={280} height={200} rx={28} fill="#59606E" /><Tx x={-200} y={18} s={56} cor="#F4F4F2">passado</Tx><path d="M-40 0 H34 M6 -30 L38 0 L6 30" fill="none" strokeWidth={18} stroke={A.hex} opacity={p} /><rect x={60} y={-100} width={280} height={200} rx={28} fill={p > 0.5 ? A.hex : "#59606E"} /><Tx x={200} y={18} s={56} cor={p > 0.5 ? DS.cor.acento.ink : "#F4F4F2"}>plano</Tx></g>;
/** Mochila do cliente: `n` 0–3 lembranças para fora; `bom` calma. */
export const Moc: React.FC<{ n: number; bom?: boolean }> = ({ n, bom = false }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[["papel", -250, -40], ["taxa", 0, -160], ["silêncio", 246, -40]].map(([x, px, py], i) => { const q = Math.max(0, Math.min(1, n - i)); return q < 0.02 ? null : <g key={String(x)} transform={`translate(${Number(px) * q} ${60 + (Number(py) - 60) * q}) scale(${0.4 + 0.6 * q})`}><rect x={-108} y={-52} width={216} height={104} rx={20} fill={DS.cor.alerta.hex} strokeWidth={10} /><Tx y={18} s={46} cor={INK}>{String(x)}</Tx></g>; })}<path d="M-46 -34 Q-46 -84 0 -84 Q46 -84 46 -34" fill="none" strokeWidth={14} /><path d="M-116 200 V30 Q-116 -50 -36 -50 H36 Q116 -50 116 30 V200 Q116 210 106 210 H-106 Q-116 210 -116 200 Z" fill={bom ? A.hex : "#3A4A60"} /><rect x={-76} y={90} width={152} height={92} rx={18} fill={bom ? "#F4F4F2" : "#59606E"} strokeWidth={10} /><path d="M-76 122 H76 M-116 30 H116" fill="none" strokeWidth={9} /></g>;
/** Um ponto, um cuidado: `k` 0 taxa, 1 silêncio; `p` 0–1 cuidado aceso. */
export const Cui: React.FC<{ k: number; p: number }> = ({ k, p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-190 0)"><rect x={-150} y={-110} width={300} height={220} rx={28} fill={DS.cor.alerta.hex} /><Tx y={22} s={k ? 60 : 78} cor={INK}>{k ? "silêncio" : "taxa"}</Tx></g><path d="M-22 0 H34 M10 -26 L38 0 L10 26" fill="none" strokeWidth={16} stroke={A.hex} opacity={p} /><g transform="translate(200 0)" opacity={0.35 + 0.65 * p}><rect x={-146} y={-190} width={292} height={380} rx={26} fill={p > 0.5 ? A.hex : "#59606E"} />{k ? <><rect x={-96} y={-130} width={192} height={180} rx={14} fill="#F4F4F2" strokeWidth={10} /><path d="M-96 -80 H96 M-46 -150 V-112 M46 -150 V-112" strokeWidth={11} /><path d="M-36 -16 l26 28 l50 -56" fill="none" strokeWidth={14} /></> : <><rect x={-90} y={-150} width={180} height={210} rx={10} fill="#F4F4F2" strokeWidth={10} />{[-104, -56, -8].map((y) => <path key={y} d={`M-60 ${y} H10 M36 ${y} H62`} strokeWidth={10} />)}<path d="M-60 32 H62" strokeWidth={13} /></>}<Tx y={136} s={k ? 48 : 54} cor={p > 0.5 ? DS.cor.acento.ink : "#F4F4F2"}>{k ? "dia certo" : "custos"}</Tx></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_mal - 1.3;
  const t3 = c.t_passado - 0.4;
  const t4 = c.p_cliente - 0.9;
  const t5 = c.p_papel - 1.7;
  const t6 = c.v_conta - 0.6;
  const t7 = c.a_pergunte - 0.8;
  const t8 = c.a_cabeca - 1.5;
  const t9 = c.a_escute - 0.2;
  const t10 = c.a_ponto - 1.2;
  const t11 = c.a_silencio - 1.0;
  const t12 = c.a_primeira - 0.9;
  const t13 = c.d_historia - 1.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o anestesista", a: 0, b: t2, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.h_anestesista, c.h_ultima], punch: [{ at: c.h_anestesista, s: 1.02 }, { at: c.h_ultima, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 662)"><Ane p={prog(t, c.h_ultima - 1.6, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ANTES DA CIRURGIA" size={66} />,
      flash: c.h_anestesista - 0.05,
    },
    {
      id: "2 a prancheta", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_mal, c.t_alergia], punch: [{ at: c.t_mal, s: 1.0 }, { at: c.t_alergia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 670)"><Prc n={(t > c.t_mal - 0.2 ? 1 : 0) + (t > c.t_alergia - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ELE QUER SABER" size={70} />,
    },
    {
      id: "3 o passado muda o plano", a: t3, b: t4, clima: "dados", vin: 0.8, push: 0.015, hits: [c.t_passado], punch: [{ at: c.t_passado, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Pap p={prog(t, c.t_passado + 0.15, 0.35)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="MUDA O PLANO" cor="green" size={74} />,
    },
    {
      id: "4 a mochila", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_cliente], punch: [{ at: c.p_cliente, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 664)"><Moc n={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="O CLIENTE TAMBÉM" size={68} />,
    },
    {
      id: "5 o que tem dentro", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_papel, c.p_taxa, c.p_resposta], punch: [{ at: c.p_papel, s: 1.0 }, { at: c.p_taxa, s: 1.0 }, { at: c.p_resposta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 690)"><Moc n={prog(t, c.p_papel - 0.3, 0.3) + prog(t, c.p_taxa - 0.3, 0.3) + prog(t, c.p_resposta - 0.9, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="JÁ LEVOU SUSTO" cor="red" size={66} />,
    },
    {
      id: "6 é comigo?", a: t6, b: t7, clima: "conflito", vin: 0.74, push: 0.015, hits: [c.v_conta, c.v_desconfiado], punch: [{ at: c.v_conta, s: 1.0 }, { at: c.v_desconfiado, s: 1.0 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Pop t={t} at={c.v_desconfiado - 0.25} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Será que é</Tx><Tx y={80} s={96}>comigo?</Tx></Balao></Pop><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ELE NÃO CONTA" cor="red" size={70} />,
    },
    {
      id: "7 a pergunta", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_pergunte, c.a_comprou], punch: [{ at: c.a_pergunte, s: 1.05 }, { at: c.a_comprou, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Como foi da</Tx><Tx y={80} s={96}>última vez?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="PERGUNTE LOGO" cor="green" size={72} />,
    },
    {
      id: "8 dor de cabeça", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_cabeca], punch: [{ at: c.a_cabeca, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>O que deu mais</Tx><Tx y={80} s={84}>dor de cabeça?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="E DEPOIS ISTO" size={70} />,
    },
    {
      id: "9 escute", a: t9, b: t10, clima: "neutra", vin: 0.74, push: 0.015, hits: [c.a_escute], punch: [{ at: c.a_escute, s: 1.05 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Pop t={t} at={t9} x={540} y={610}><g transform="scale(0.98)"><Cartao k="SÓ ESCUTE" on={true} s={104} /></g></Pop><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="SEM FALAR MAL" cor="green" size={70} />,
    },
    {
      id: "10 a taxa", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_ponto, c.a_taxa], punch: [{ at: c.a_ponto, s: 1.02 }, { at: c.a_taxa, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cui k={0} p={prog(t, c.a_taxa - 0.15, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ESCOLHA UM PONTO" cor="green" size={66} />,
    },
    {
      id: "11 o silêncio", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_silencio], punch: [{ at: c.a_silencio, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cui k={1} p={prog(t, c.a_silencio - 0.1, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="E CUIDE DELE" cor="green" size={72} />,
    },
    {
      id: "12 primeira vez", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_primeira, c.a_medo], punch: [{ at: c.a_primeira, s: 1.05 }, { at: c.a_medo, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={73}>Primeira vez?</Tx><Tx y={80} s={73}>Do que tem medo?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="SE FOR NOVATO" size={70} />,
    },
    {
      id: "13 a mochila no chão", a: t13, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_historia, c.d_ouca], punch: [{ at: c.d_historia, s: 1.02 }, { at: c.d_ouca, s: 1.02 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 664)"><Moc n={0} bom /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="OUÇA A DELE ANTES" cor="green" size={66} />,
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
