import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0127-10 — "A proposta foi para a pessoa errada" (grade 27/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * A proposta da Ana na janela do Bruno → apagar tarde demais → duas conversas coladas → a mensagem começa pelo nome → ligar para a Ana.
 * Nomes e valores fictícios; interface ilustrativa.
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
const ANA = { ...VIS.comprador, cabeloTipo: "coque" as const, terno: "#8E9096", sombraTerno: "#6E7480" };
/** Janela de conversa (760 × 400): nome no topo, mensagem e estado. */
export const Conv: React.FC<{ nome: string; msg: string[]; tom?: "verde" | "erro" | "neutro"; fs?: number; s?: number; topo?: number }> = ({ nome, msg, tom = "neutro", fs = 72, s = 1, topo = 0 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-400} y={-210} width={800} height={420} rx={42} fill="#3A4A60" /><rect x={-376} y={-190} width={752} height={104} rx={26} fill={topo > 0.05 ? A.hex : "#59606E"} strokeWidth={topo > 0.05 ? 13 : 0} /><circle cx={-316} cy={-138} r={32} fill="#C9CDD4" strokeWidth={8} /><text x={-262} y={-116} fontFamily={F.sans} fontWeight={800} fontSize={64} fill={topo > 0.05 ? DS.cor.acento.ink : "#F4F4F2"} stroke="none">{nome}</text><rect x={-340} y={-62} width={680} height={236} rx={34} fill={tom === "verde" ? A.hex : "#F4F4F2"} stroke={tom === "erro" ? DS.cor.alerta.fundo : INK} />{msg.map((m, i) => <Tx key={m} y={(msg.length > 1 ? 34 : 80) + i * (fs + 14)} s={fs} cor={tom === "verde" ? DS.cor.acento.ink : INK}>{m}</Tx>)}</g>;
/** Predinho disputado. */
const Pred: React.FC = () => <g stroke={INK} strokeWidth={13}><rect x={-120} y={-190} width={240} height={380} rx={10} fill="#8E9096" />{[-140, -50, 40].map((y, i) => [-80, 20].map((x, j) => <rect key={`${x}-${y}`} x={x} y={y} width={60} height={58} fill={i === 1 && j === 0 ? A.hex : "#F4F4F2"} strokeWidth={9} />))}<rect x={-32} y={122} width={64} height={68} fill="#22252C" strokeWidth={9} /></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_bruno - 0.6;
  const t3 = c.t_mesmo - 0.9;
  const t4 = c.t_ofereceu - 1.9;
  const t5 = c.p_apaga - 0.25;
  const t6 = c.p_lido - 0.75;
  const t7 = c.v_conversas - 0.35;
  const t8 = c.v_pressa - 0.4;
  const t9 = c.a_nome - 1.35;
  const t10 = c.a_proposta - 0.85;
  const t11 = c.a_janela - 0.5;
  const t12 = c.a_trava - 0.6;
  const t13 = c.a_valor - 0.7;
  const t14 = c.a_ligue - 0.75;
  const t15 = c.a_saber - 0.8;
  const t16 = c.d_apagar - 0.75;
  const t17 = c.d_leu - 0.55;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a proposta", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_ana], punch: [{ at: c.h_ana, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={-0.3} x={540} y={650}><Conv nome="Proposta" msg={["Ana ofereceu", "480 mil"]} tom="verde" /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, -0.2, 10, 130)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="MENSAGEM ENVIADA" size={54} />,
    },
    {
      id: "2 bruno", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_bruno], punch: [{ at: c.h_bruno, s: 1.08 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={650}><Conv nome="Bruno" msg={["Ana ofereceu", "480 mil"]} tom="erro" topo={0} /></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="PARA O BRUNO" cor="red" size={62} />,
      flash: c.h_bruno,
    },
    {
      id: "3 o mesmo apartamento", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_mesmo], punch: [{ at: c.t_mesmo, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 650)"><Pred /></g><Personagem t={t} x={230} y={FLOOR} s={0.92} v={ANA} seed={4} humor="feliz" olhar={0.5} braco={120} /><Personagem t={t} x={850} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.5} braco={20} bracoE={120} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="OS DOIS QUEREM ESTE" size={54} />,
    },
    {
      id: "4 bruno sabe", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_ofereceu], punch: [{ at: c.t_ofereceu, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={620}><g transform="scale(0.98)"><Cartao k="480 MIL" on={false} s={130} /></g></Pop><Personagem t={t} x={780} y={FLOOR} s={0.98} v={CLI} seed={2} humor="feliz" olhar={-0.4} braco={150} /><Personagem t={t} x={260} y={FLOOR} s={0.92} v={ANA} seed={4} humor="triste" olhar={0.5} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="O BRUNO JÁ SABE" cor="red" size={56} />,
    },
    {
      id: "5 apaga", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_apaga], punch: [{ at: c.p_apaga, s: 1.06 }],
      svg: (t) => (<><g transform="translate(540 650)" opacity={1 - 0.75 * prog(t, c.p_apaga + 0.1, 0.4)}><Conv nome="Bruno" msg={["Ana ofereceu", "480 mil"]} tom="erro" /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={130 + 20 * Math.sin(t * 22)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="APAGA, APAGA!" size={58} />,
    },
    {
      id: "6 já leu", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_lido], punch: [{ at: c.p_lido, s: 1.07 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={620}><g transform="scale(0.98)"><Cartao k="ELE JÁ LEU" on={false} s={112} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="TARDE DEMAIS" cor="red" size={62} />,
      flash: c.p_lido,
    },
    {
      id: "7 coladas", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_conversas], punch: [{ at: c.v_conversas, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 640)" stroke={INK} strokeWidth={13}>{["Ana", "Bruno"].map((k, i) => <g key={k} transform={`translate(0 ${-105 + i * 200})`}><rect x={-390} y={-90} width={780} height={180} rx={34} fill="#F4F4F2" /><circle cx={-290} cy={0} r={52} fill="#8E9096" strokeWidth={9} /><text x={-200} y={-4} fontFamily={F.sans} fontWeight={800} fontSize={74} fill={INK} stroke="none">{k}</text><path d={`M-200 44 H${120 + i * 40}`} stroke="#C9CDD4" strokeWidth={18} strokeLinecap="round" /></g>)}</g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="UMA EM CIMA DA OUTRA" size={50} />,
    },
    {
      id: "8 pressa", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_parecido], punch: [{ at: c.v_parecido, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(${540 + 10 * Math.sin(t * 34)} 620)`}><g transform="scale(0.98)"><Cartao k="ANA? BRUNO?" on={false} s={88} /></g></g><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={Math.sin(t * 9)} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="NA PRESSA, TUDO IGUAL" cor="red" size={50} />,
    },
    {
      id: "9 pelo nome", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_nome], punch: [{ at: c.a_nome, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={620}><g transform="scale(0.98)"><Cartao k="1º O NOME" on={true} s={112} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t9, 10, 150)} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="COMECE ASSIM" cor="green" size={60} />,
    },
    {
      id: "10 ana sobre", a: t10, b: t11, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_proposta], punch: [{ at: c.a_proposta, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={650}><Conv nome="Ana" msg={["Ana, sobre a", "sua proposta"]} tom="verde" /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NA PRIMEIRA LINHA" cor="green" size={54} />,
    },
    {
      id: "11 janela do bruno", a: t11, b: t12, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_janela], punch: [{ at: c.a_janela, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 650)"><Conv nome="Bruno" msg={["Ana, sobre a", "sua proposta"]} tom="erro" /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ABERTA: A DO BRUNO" cor="red" size={52} />,
    },
    {
      id: "12 trava", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_trava], punch: [{ at: c.a_trava, s: 1.07 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={620}><g transform="scale(0.98)"><Cartao k="OPA! BRUNO?" on={false} s={88} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.02} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="O OLHO TRAVA" cor="green" size={62} />,
      flash: c.a_trava,
    },
    {
      id: "13 lá em cima", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_valor, c.a_cima], punch: [{ at: c.a_valor, s: 1.05 }, { at: c.a_cima, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 650)"><Conv nome="Ana" msg={["480 mil"]} fs={120} topo={prog(t, c.a_cima - 0.3, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, c.a_cima - 0.4, 20, 155)} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="VAI MANDAR VALOR?" size={56} />,
      flash: c.a_cima - 0.3,
    },
    {
      id: "14 ligue", a: t14, b: t15, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_ligue], punch: [{ at: c.a_ligue, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={650}><Conv nome="Ana" msg={["Ligando…"]} fs={104} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="SE JÁ FOI, LIGUE" cor="green" size={56} />,
    },
    {
      id: "15 por você", a: t15, b: t16, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.a_saber], punch: [{ at: c.a_saber, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t15} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Errei. Quero</Tx><Tx y={80} s={92}>te contar.</Tx></Balao></Pop><Personagem t={t} x={290} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.6} fala braco={60} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={ANA} seed={4} humor="neutro" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="ELA SABE POR VOCÊ" cor="green" size={54} />,
    },
    {
      id: "16 apagar", a: t16, b: t17, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.d_apagar], punch: [{ at: c.d_apagar, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 650)" opacity={1 - 0.85 * prog(t, c.d_apagar - 0.1, 0.35)}><Conv nome="Bruno" msg={["480 mil"]} fs={120} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="A MENSAGEM SOME" size={58} />,
    },
    {
      id: "17 leu", a: t17, b: tFim, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.d_leu], punch: [{ at: c.d_leu, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t17} x={540} y={600}><g stroke={INK} strokeWidth={13}><path d="M-300 -140 Q0 -230 300 -140 Q400 0 300 130 Q0 220 -300 130 Q-400 0 -300 -140 Z" fill="#F4F4F2" /><circle cx={90} cy={226} r={30} fill="#F4F4F2" /><circle cx={130} cy={284} r={18} fill="#F4F4F2" /></g><Tx y={36} s={118} cor={INK}>480 mil…</Tx></Pop><Personagem t={t} x={700} y={FLOOR} s={0.96} v={CLI} seed={2} humor="feliz" olhar={-0.3} /><Personagem t={t} x={260} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0.4} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="O QUE ELE LEU, NÃO" cor="red" size={54} />,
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
