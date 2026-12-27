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
 * ATIVO-D0204-21 — "Estou à disposição" (grade 04/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * A frase que fecha a porta → "tá bom" → achar, escrever e mandar → o trabalho passou para ele → a pergunta com duas portas → conversa.
 * Conversa ilustrativa.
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
/** Três linhas numeradas; `n` = quantas acesas; `ruim` pinta de vermelho. */
export const Lista: React.FC<{ itens: string[]; n: number; ruim?: boolean }> = ({ itens, n, ruim = false }) => <g stroke={INK} strokeWidth={12} strokeLinejoin="round">{itens.map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-148 + i * 148})`}><rect x={-370} y={-62} width={740} height={124} rx={22} fill={on ? (ruim ? DS.cor.alerta.fundo : A.hex) : "#F4F4F2"} /><circle cx={-306} cy={0} r={38} fill={on ? "#F4F4F2" : "#C9CDD4"} strokeWidth={8} /><Tx x={-306} y={19} s={54} cor={INK}>{String(i + 1)}</Tx><Tx x={45} y={21} s={62} cor={on ? (ruim ? "#F4F4F2" : DS.cor.acento.ink) : INK}>{x}</Tx></g>; })}</g>;
/** Conversa com a frase (740 × 430); `f` fecha a porta em cima dela. */
export const Conv: React.FC<{ f?: number }> = ({ f = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-370} y={-215} width={740} height={430} rx={26} fill="#3A4A60" />{["fotos", "preço", "planta"].map((x, i) => <g key={x} transform={`translate(${-215 + i * 215} -136)`}><rect x={-96} y={-48} width={192} height={96} rx={18} fill="#C9CDD4" strokeWidth={8} /><Tx y={18} s={54} cor={INK}>{x}</Tx></g>)}<path d="M-330 -44 H300 Q330 -44 330 -14 V150 Q330 180 300 180 H-330 Q-350 180 -350 150 V-14 Q-350 -44 -330 -44 Z" fill="#F4F4F2" /><Tx x={-10} y={50} s={64} cor={INK}>Qualquer dúvida,</Tx><Tx x={-10} y={130} s={64} cor={INK}>estou à disposição.</Tx>
  {f > 0.02 ? <g><rect x={-370} y={-215} width={370 * f} height={430} fill="#59606E" /><rect x={370 - 370 * f} y={-215} width={370 * f} height={430} fill="#59606E" />{f > 0.9 ? <g><circle cx={-44} cy={10} r={20} fill="#C9CDD4" strokeWidth={8} /><circle cx={44} cy={10} r={20} fill="#C9CDD4" strokeWidth={8} /></g> : null}</g> : null}</g>;
/** Duas portas com etiqueta; `rot` mostra as etiquetas, `ab` abre a segunda. */
export const Portas: React.FC<{ r1?: number; r2?: number; ab?: number }> = ({ r1 = 0, r2 = 0, ab = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round">{[[-190, r1, "condomínio", 0], [190, r2, "obra ao lado", ab]].map(([x, r, n, a], i) => <g key={i} transform={`translate(${x} 0)`}><rect x={-140} y={-120} width={280} height={335} fill={Number(a) > 0.3 ? A.hex : "#22252C"} /><path d={`M-140 -120 L${140 - 190 * Number(a)} ${-120 + 34 * Number(a)} V${215 + 10 * Number(a)} L-140 215 Z`} fill="#8E9096" /><circle cx={100 - 172 * Number(a)} cy={60} r={15} fill="#F4F4F2" strokeWidth={7} /><g opacity={Number(r)}><rect x={-172} y={-214} width={344} height={84} rx={18} fill={Number(r) > 0.5 ? A.hex : "#F4F4F2"} strokeWidth={9} /><Tx y={-154} s={54} cor={DS.cor.acento.ink}>{String(n)}</Tx></g></g>)}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_encerra - 0.65;
  const t3 = c.t_fotos - 1.2;
  const t4 = c.t_fechou - 0.45;
  const t5 = c.t_leu - 0.45;
  const t6 = c.t_guardou - 0.35;
  const t7 = c.p_duas - 1.5;
  const t8 = c.p_duas - 0.35;
  const t9 = c.p_achar - 0.9;
  const t10 = c.v_educada - 0.8;
  const t11 = c.v_trabalho - 1.0;
  const t12 = c.a_pergunta - 0.9;
  const t13 = c.a_comuns - 1.4;
  const t14 = c.a_condominio - 1.9;
  const t15 = c.a_condominio - 0.45;
  const t16 = c.a_primeiro - 1.3;
  const t17 = c.a_palavra - 1.2;
  const t18 = c.d_espera - 1.4;
  const t19 = c.d_conversa - 0.8;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 à disposição", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_disposicao], punch: [{ at: c.h_disposicao, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Conv /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="VOCÊ ESCREVEU HOJE" size={56} />,
    },
    {
      id: "2 encerra", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_encerra], punch: [{ at: c.h_encerra, s: 1.07 }],
      svg: (t) => (<><g transform="translate(540 630)"><Conv f={prog(t, c.h_encerra - 0.35, 0.3, ease.in)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="FIM DE CONVERSA" cor="red" size={60} />,
      flash: c.h_encerra - 0.05,
    },
    {
      id: "3 mandou tudo", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_fotos], punch: [{ at: c.t_fotos, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><g transform="scale(0.98)"><Cartao k="MANDOU TUDO" on={true} s={88} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="FOTOS, PREÇO, PLANTA" size={54} />,
    },
    {
      id: "4 fechou com ela", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_fechou], punch: [{ at: c.t_fechou, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Conv /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E FECHOU COM ELA" size={58} />,
    },
    {
      id: "5 tá bom", a: t5, b: t6, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_leu], punch: [{ at: c.t_leu, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={45} s={136}>Tá bom…</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0.3} braco={120} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="O CLIENTE LEU" size={60} />,
    },
    {
      id: "6 guardou", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_guardou], punch: [{ at: c.t_guardou, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><g transform="scale(0.98)"><Cartao k="GUARDOU" on={false} s={128} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0.9} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="E O CELULAR…" size={62} />,
    },
    {
      id: "7 tinha dúvida", a: t7, b: t8, clima: "pergunta", vin: 0.8, push: 0.015, hits: [t7 + 0.4], punch: [{ at: t7 + 0.4, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={63} s={190}>?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="TINHA DÚVIDA?" size={62} />,
    },
    {
      id: "8 duas", a: t8, b: t9, clima: "evento", vin: 0.8, push: 0.015, hits: [c.p_duas], punch: [{ at: c.p_duas, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g transform="scale(0.98)"><Cartao k="TINHA DUAS" on={false} s={108} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="E NÃO FALOU" cor="red" size={62} />,
    },
    {
      id: "9 tarefas", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_achar, c.p_escrever, c.p_mandar], punch: [{ at: c.p_achar, s: 1.02 }, { at: c.p_escrever, s: 1.02 }, { at: c.p_mandar, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 630)"><Lista itens={["achar a dúvida", "escrever a dúvida", "mandar a dúvida"]} ruim n={prog(t, c.p_achar - 0.2, 0.1) + prog(t, c.p_escrever - 0.2, 0.1) + prog(t, c.p_mandar - 0.2, 0.1)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="VOCÊ PEDIU PARA ELE" cor="red" size={56} />,
    },
    {
      id: "10 educada", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_educada], punch: [{ at: c.v_educada, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><g transform="scale(0.98)"><Cartao k="É EDUCADA" on={true} s={116} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="A FRASE" size={64} />,
    },
    {
      id: "11 passa o trabalho", a: t11, b: t12, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_trabalho], punch: [{ at: c.v_trabalho, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(${-150 + 330 * prog(t, c.v_trabalho - 0.8, 0.8, ease.inOut)} 0)`}><g transform="translate(540 630)"><g transform="scale(0.72)"><rect x={-200} y={-80} width={400} height={240} rx={26} fill="#59606E" stroke={INK} strokeWidth={16} /><path d="M-70 -80 V-130 H70 V-80" fill="none" stroke={INK} strokeWidth={26} strokeLinejoin="round" /><Tx y={64} s={84} cor="#F4F4F2">trabalho</Tx></g></g></g><Personagem t={t} x={320} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.7} braco={130} /><Personagem t={t} x={770} y={FLOOR} s={0.94} v={CLI} seed={2} humor="triste" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="SOBROU PARA ELE" cor="red" size={60} />,
    },
    {
      id: "12 duas portas", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_pergunta], punch: [{ at: c.a_pergunta, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Portas /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t12, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="PERGUNTE COM 2 PORTAS" cor="green" size={50} />,
    },
    {
      id: "13 mais comuns", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_comuns], punch: [{ at: c.a_comuns, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={610}><g transform="scale(0.98)"><Cartao k="AS 2 MAIS COMUNS" on={true} s={70} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={120} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="DAQUELE IMÓVEL" cor="green" size={60} />,
    },
    {
      id: "14 o pessoal pergunta", a: t14, b: t15, clima: "neutra", vin: 0.8, push: 0.015, hits: [t14 + 0.6], punch: [{ at: t14 + 0.6, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={108}>O pessoal me</Tx><Tx y={80} s={108}>pergunta…</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="POR EXEMPLO" size={62} />,
    },
    {
      id: "15 condomínio ou obra", a: t15, b: t16, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_condominio, c.a_obra], punch: [{ at: c.a_condominio, s: 1.02 }, { at: c.a_obra, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 630)"><Portas r1={prog(t, c.a_condominio - 0.2, 0.1)} r2={prog(t, c.a_obra - 0.2, 0.1)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="ISTO OU AQUILO" cor="green" size={60} />,
    },
    {
      id: "16 qual primeiro", a: t16, b: t17, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_primeiro], punch: [{ at: c.a_primeiro, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t16} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Qual eu explico</Tx><Tx y={80} s={92}>primeiro?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="E VOCÊ PERGUNTA" cor="green" size={60} />,
    },
    {
      id: "17 uma palavra", a: t17, b: t18, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_palavra], punch: [{ at: c.a_palavra, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Portas r1={0.3} r2={1} ab={prog(t, c.a_palavra - 0.5, 0.4, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} humor="feliz" olhar={0.4} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="“OBRA.”" cor="green" size={70} />,
    },
    {
      id: "18 espera", a: t18, b: t19, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.d_espera], punch: [{ at: c.d_espera, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Conv f={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="À DISPOSIÇÃO: ESPERA" size={54} />,
    },
    {
      id: "19 conversa", a: t19, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_conversa], punch: [{ at: c.d_conversa, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 630)"><Portas r1={1} r2={1} ab={1} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} fala braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t19 + 0.02} texto="QUEM PERGUNTA CONVERSA" cor="green" size={50} />,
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
