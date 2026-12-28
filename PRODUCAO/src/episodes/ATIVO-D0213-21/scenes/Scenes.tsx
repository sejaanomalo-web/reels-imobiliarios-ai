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
 * ATIVO-D0213-21 — "A pergunta que você evita" (grade 13/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * O volume debaixo do tapete → três perguntas difíceis → contornar → licença, uma pergunta e o motivo → melhor hoje.
 * Exercício autoral; situação ilustrativa.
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
/** Tapete com um volume embaixo (740 × 430): `v` 0–1 volume. */
export const Tapete: React.FC<{ v: number; t: number }> = ({ v, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d={`M-360 150 H${-150} Q-110 150 -90 ${150 - 190 * v} Q0 ${150 - 300 * v} 90 ${150 - 190 * v} Q110 150 150 150 H360 V205 H-360 Z`} fill="#3A4A60" /><path d={`M-330 178 H330`} stroke="#C9CDD4" strokeWidth={9} strokeDasharray="26 22" />{[-360, 360].map((x) => <path key={x} d={`M${x} 156 h${x < 0 ? -22 : 22} M${x} 178 h${x < 0 ? -22 : 22} M${x} 200 h${x < 0 ? -22 : 22}`} stroke="#C9CDD4" strokeWidth={8} />)}{v > 0.2 ? <g transform={`translate(0 ${118 - 120 * v}) rotate(${4 * Math.sin(t * 5)})`}><Tx y={70} s={150} cor="#F4F4F2">?</Tx></g> : null}</g>;
/** Três perguntas difíceis. */
export const Dific: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["outro corretor?", "e a entrada?", "quem decide?"].map((x, i) => <g key={x} transform={`translate(0 ${-144 + i * 144})`} opacity={n > i ? 1 : 0.3}><rect x={-330} y={-60} width={660} height={120} rx={34} fill={n > i ? "#F4F4F2" : "#59606E"} />{n > i ? <Tx y={24} s={72} cor={INK}>{x}</Tx> : null}</g>)}</g>;
/** Mais um imóvel no lugar da pergunta. */
export const MaisUm: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((i) => n > i ? <g key={i} transform={`translate(${-240 + i * 240} ${i % 2 ? 24 : 0})`}><rect x={-108} y={-170} width={216} height={330} rx={18} fill="#F4F4F2" /><path d="M-64 20 V-50 L0 -112 L64 -50 V20 Z" fill={["#C9CDD4", "#8E9096", "#3A4A60"][i]} /><path d="M-60 76 H60 M-60 118 H20" stroke="#8E9096" strokeWidth={13} /></g> : null)}</g>;
/** Caminho com placas em branco. */
export const Escuro: React.FC<{ t: number }> = ({ t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-360 170 Q-120 60 0 130 T360 60" fill="none" stroke="#C9CDD4" strokeWidth={26} strokeDasharray="44 30" />{[-250, 0, 250].map((x, i) => <g key={x} transform={`translate(${x} ${[60, 40, -10][i]}) rotate(${3 * Math.sin(t * 4 + i)})`}><path d="M0 0 V70" strokeWidth={22} stroke="#8E9096" /><rect x={-90} y={-170} width={180} height={170} rx={16} fill="#F4F4F2" /><Tx y={-40} s={140} cor={DS.cor.alerta.fundo}>?</Tx></g>)}</g>;
/** Duas datas: hoje e o dia da assinatura. */
export const Datas: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["hoje", "assinatura"].map((x, i) => n > i ? <g key={x} transform={`translate(${-188 + i * 376} 0)`}><rect x={-168} y={-190} width={336} height={380} rx={24} fill="#F4F4F2" /><path d="M-168 -100 V-166 Q-168 -190 -144 -190 H144 Q168 -190 168 -166 V-100 Z" fill={i ? DS.cor.alerta.fundo : A.hex} /><path d={i ? "M-56 -26 L56 86 M56 -26 L-56 86" : "M-70 32 L-20 84 L74 -24"} fill="none" stroke={i ? DS.cor.alerta.fundo : DS.cor.acento.deep} strokeWidth={30} /><Tx y={164} s={i ? 58 : 80} cor={INK}>{x}</Tx></g> : null)}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_evitando - 0.35;
  const t3 = c.t_outro - 0.5;
  const t4 = c.p_semanas - 0.75;
  const t5 = c.p_contorna - 0.35;
  const t6 = c.p_imovel - 1.3;
  const t7 = c.v_resposta - 0.6;
  const t8 = c.v_chute - 0.55;
  const t9 = c.a_licenca - 0.65;
  const t10 = c.a_direta - 1.2;
  const t11 = c.a_sim - 0.5;
  const t12 = c.a_so - 0.5;
  const t13 = c.a_motivo - 0.45;
  const t14 = c.a_ruim - 1.0;
  const t15 = c.d_frio - 1.1;
  const t16 = c.d_importante - 0.85;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 qual pergunta", a: 0, b: t2, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.h_pergunta], punch: [{ at: c.h_pergunta, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 648)"><Tapete v={1} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="QUAL PERGUNTA?" size={68} />,
      flash: c.h_pergunta - 0.05,
    },
    {
      id: "2 evitando", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_evitando], punch: [{ at: c.h_evitando, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Tapete v={1 + 0.08 * Math.sin(t * 8)} t={t} /></g><g transform={`translate(${200 * prog(t, t2, 1.2, ease.inOut)} 0)`}><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={1} braco={gesto(t, t2, 12, 150)} /></g></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="VOCÊ ESTÁ EVITANDO" cor="red" size={62} />,
    },
    {
      id: "3 três perguntas", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_outro, c.t_entrada, c.t_decide], punch: [{ at: c.t_outro, s: 1.02 }, { at: c.t_entrada, s: 1.02 }, { at: c.t_decide, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Dific n={(t > c.t_outro - 0.4 ? 1 : 0) + (t > c.t_entrada - 0.35 ? 1 : 0) + (t > c.t_decide - 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="É UMA DESSAS?" size={66} />,
    },
    {
      id: "4 três semanas", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_semanas], punch: [{ at: c.p_semanas, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><g transform="scale(0.98)"><Cartao k="3 SEMANAS" on={false} s={108} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="FAZ" size={72} />,
    },
    {
      id: "5 contorna", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_contorna], punch: [{ at: c.p_contorna, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Tapete v={1} t={t} /></g><g transform={`translate(${-330 + 660 * prog(t, t5, 1.1, ease.inOut)} 0)`}><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={1} braco={30} /></g></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="VOCÊ CONTORNA" cor="red" size={68} />,
    },
    {
      id: "6 mais um imóvel", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_imovel], punch: [{ at: c.p_imovel, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><MaisUm n={1 + Math.floor(2.6 * prog(t, t6, 1.0, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="E MOSTRA MAIS UM" cor="red" size={62} />,
    },
    {
      id: "7 sem resposta", a: t7, b: t8, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_resposta], punch: [{ at: c.v_resposta, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Escuro t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="SEM ESSA RESPOSTA" size={62} />,
    },
    {
      id: "8 é chute", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_chute], punch: [{ at: c.v_chute, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g transform="scale(0.98)"><Cartao k="É CHUTE" on={false} s={124} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="O RESTO" cor="red" size={72} />,
    },
    {
      id: "9 licença", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_licenca], punch: [{ at: c.a_licenca, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><g transform="scale(0.98)"><Cartao k="PEÇA LICENÇA" on={true} s={78} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="PRIMEIRO" cor="green" size={70} />,
    },
    {
      id: "10 pergunta direta", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_direta], punch: [{ at: c.a_direta, s: 1.02 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={80}>Posso fazer uma</Tx><Tx y={80} s={80}>pergunta direta?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="A FRASE" cor="green" size={68} />,
    },
    {
      id: "11 espere o sim", a: t11, b: t12, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_sim], punch: [{ at: c.a_sim, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={30} s={92}>Pode, claro!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ESPERE O SIM" cor="green" size={68} />,
    },
    {
      id: "12 uma só", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_so], punch: [{ at: c.a_so, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><g transform="scale(0.98)"><Cartao k="UMA SÓ" on={true} s={128} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="FAÇA" size={72} />,
    },
    {
      id: "13 o motivo", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_motivo], punch: [{ at: c.a_motivo, s: 1.02 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={82}>É para não te</Tx><Tx y={80} s={82}>mostrar errado.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="CONTE O MOTIVO" cor="green" size={66} />,
    },
    {
      id: "14 hoje ou na assinatura", a: t14, b: t15, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_ruim, c.a_hoje, c.a_assinatura], punch: [{ at: c.a_ruim, s: 1.02 }, { at: c.a_hoje, s: 1.02 }, { at: c.a_assinatura, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Datas n={1 + (t > c.a_assinatura - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="SE FOR RUIM" size={66} />,
    },
    {
      id: "15 frio na barriga", a: t15, b: t16, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.d_frio], punch: [{ at: c.d_frio, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Tapete v={1} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="FRIO NA BARRIGA?" size={64} />,
    },
    {
      id: "16 a mais importante", a: t16, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_importante], punch: [{ at: c.d_importante, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Tapete v={1 - prog(t, t16 + 0.1, 0.4, ease.out)} t={t} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} fala braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="É A MAIS IMPORTANTE" cor="green" size={60} />,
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
