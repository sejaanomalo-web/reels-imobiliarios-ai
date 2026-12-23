import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0112-21 — "Seu cliente não tirou férias" (grade 12/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Praia e a mensagem do cliente → a colega: que visita? → o cliente recomeça e desiste → a história foi na mala →
 * três linhas por cliente e o aviso → ele descansa, ninguém recomeça. Situação e nome ilustrativos.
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
const CARLA = { ...VIS.comprador, terno: "#3A4A60", sombraTerno: "#2C394C" };
/** Mar com ondas e boia em volta do personagem. */
export const Mar: React.FC<{ t: number; y?: number }> = ({ t, y = 1390 }) => <g>{[0, 1, 2].map((i) => <path key={i} d={`M-200 ${y + i * 74 + 8 * Math.sin(t * 1.6 + i)} ${Array.from({ length: 12 }).map((_, j) => `q60 ${j % 2 ? 26 : -26} 120 0`).join(" ")} V2100 H-200 Z`} fill={["#3A5A74", "#2F4A62", "#243A4E"][i]} stroke={INK} strokeWidth={8} transform={`translate(${14 * Math.sin(t * 1.1 + i * 1.7)} 0)`} />)}</g>;
export const Boia: React.FC<{ x: number; y: number }> = ({ x, y }) => <g transform={`translate(${x} ${y})`} stroke={INK} strokeWidth={10}><path d="M-190 0 a190 62 0 1 0 380 0 a190 62 0 1 0 -380 0 Z M-108 -10 a108 26 0 1 1 216 0 a108 26 0 1 1 -216 0 Z" fill="#F4F4F2" fillRule="evenodd" />{[-1, 1].map((l) => <path key={l} d={`M${l * 112} -8 L${l * 186} -14 Q${l * 196} 22 ${l * 150} 42 L${l * 88} 12 Z`} fill={A.hex} strokeWidth={8} />)}</g>;
const Sol: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => <g transform={`translate(${x} ${y}) rotate(${t * 9})`} stroke={INK} strokeWidth={9}>{Array.from({ length: 10 }).map((_, i) => <path key={i} transform={`rotate(${i * 36})`} d="M-16 -92 L0 -134 L16 -92 Z" fill="#F4F4F2" />)}<circle r={76} fill="#F4F4F2" /></g>;
const Msg: React.FC<{ linhas: string[]; w: number; s?: number; verde?: boolean }> = ({ linhas, w, s = 58, verde = false }) => <g><rect x={-w / 2} y={-44 - linhas.length * 34} width={w} height={64 + linhas.length * 74} rx={34} fill={verde ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={10} />{linhas.map((l, i) => <Tx key={l} y={20 + (i - (linhas.length - 1) / 2) * 74} s={s} cor={verde ? DS.cor.acento.ink : INK}>{l}</Tx>)}</g>;
/** Mala; `abre` levanta a tampa. */
export const Mala: React.FC<{ abre: number }> = ({ abre }) => <g stroke={INK} strokeWidth={11} strokeLinejoin="round"><path d={`M-230 0 L${-230 + 30 * abre} ${-20 - 190 * abre} H${230 - 30 * abre} L230 0 Z`} fill="#8F6B4E" /><rect x={-230} y={0} width={460} height={190} rx={22} fill="#A47C5A" /><path d="M-60 96 h120" strokeWidth={18} strokeLinecap="round" /><rect x={-170} y={0} width={34} height={190} fill="#5D4636" strokeWidth={8} /><rect x={136} y={0} width={34} height={190} fill="#5D4636" strokeWidth={8} /></g>;
const Papel: React.FC<{ k: string; w?: number; r?: number }> = ({ k, w = 250, r = 0 }) => <g transform={`rotate(${r})`}><rect x={-w / 2} y={-48} width={w} height={96} rx={18} fill="#F4F4F2" stroke={INK} strokeWidth={9} /><Tx y={18} s={52}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_mar - 1.05;
  const t3 = c.t_colega - 1.0;
  const t4 = c.p_contar - 0.95;
  const t5 = c.v_telefone - 1.25;
  const t6 = c.a_viajar - 0.85;
  const t7 = c.a_avise - 0.5;
  const t8 = c.d_descansa - 0.55;
  const t9 = c.d_descansa + 0.75;
  const tFim = c.cta_quer - 0.05;
  const Nada: React.FC<{ t: number; x: number; feliz?: boolean }> = ({ t, x, feliz = true }) => <g transform={`translate(0 ${10 * Math.sin(t * 1.8)})`}><Personagem t={t} x={x} y={FLOOR + 40} s={0.94} v={VIS.A} seed={3} humor={feliz ? "feliz" : "neutro"} olhar={0.3 * Math.sin(t)} braco={130 + 10 * Math.sin(t * 2.4)} bracoE={-120} sombra={false} /><Boia x={x} y={1390} /></g>;
  return [
    {
      id: "1 praia", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.012, hits: [c.h_praia, c.h_visita, c.h_pe], punch: [{ at: c.h_visita, s: 1.05 }],
      svg: (t) => (
        <>
          {t < c.h_visita - 0.75 ? <Pop t={t} at={-0.4} x={540} y={600}><Sol x={0} y={0} t={t} /></Pop> : <Pop t={t} at={c.h_visita - 0.75} x={540} y={610}><Msg linhas={["A visita de amanhã", "está de pé?"]} w={700} s={68} /></Pop>}
          <Nada t={t} x={540} /><Mar t={t} y={1430} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto={t < c.h_visita - 0.75 ? "3º DIA DE PRAIA" : "O CLIENTE PERGUNTA"} size={52} />,
    },
    {
      id: "2 no mar", a: t2, b: t3, clima: "memoria", vin: 0.8, push: 0.014, hits: [c.t_mar], punch: [{ at: c.t_mar, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t2 - 0.05} x={540} y={620}><g transform={`rotate(${4 * Math.sin(t * 44)})`} stroke={INK} strokeWidth={10}><rect x={-120} y={-170} width={240} height={340} rx={36} fill="#22252C" /><rect x={-98} y={-140} width={196} height={280} rx={14} fill="#F4F4F2" strokeWidth={6} /><circle r={60} fill={DS.cor.alerta.fundo} strokeWidth={8} /><Tx y={30} s={84} cor="#F4F4F2">1</Tx></g></Pop>
          <Nada t={t} x={700} /><Mar t={t} y={1430} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.t_mar} x={540} y={866} texto="ELE NÃO VIU" cor="red" size={80} rot={-3} />,
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="CELULAR NA AREIA" size={52} />,
    },
    {
      id: "3 que visita", a: t3, b: t4, clima: "conflito", vin: 0.82, push: 0.016, hits: [c.t_colega, c.t_que], punch: [{ at: c.t_que, s: 1.07 }],
      svg: (t) => (
        <>
          {t > c.t_que - 0.15 ? <Pop t={t} at={c.t_que - 0.15} x={540} y={600}><Balao w={620} h={250} t={t} bico={0.4}><Tx y={34} s={104}>Que visita?</Tx></Balao></Pop> : <Pop t={t} at={t3 - 0.05} x={540} y={610}><Msg linhas={["A visita de amanhã", "está de pé?"]} w={640} s={62} /></Pop>}
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={CARLA} seed={5} acentos={ac} humor={t > c.t_que - 0.2 ? "espanto" : "neutro"} olhar={0.3} braco={gesto(t, c.t_que - 0.3, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="A COLEGA RESPONDEU" cor="red" size={52} />,
    },
    {
      id: "4 de novo", a: t4, b: t5, clima: "dilema", vin: 0.82, push: 0.012, hits: [c.p_bairro, c.p_quarto, c.p_preco, c.p_desistiu], punch: [{ at: c.p_desistiu, s: 1.06 }],
      svg: (t) => { const cai = prog(t, c.p_desistiu - 0.15, 0.6); return (
        <>
          {([["O BAIRRO", c.p_bairro, 300, 480, -4], ["MAIS UM QUARTO", c.p_quarto, 640, 600, 3], ["O PREÇO", c.p_preco, 320, 724, -2]] as [string, number, number, number, number][]).map(([k, at, x, y, r]) => t < at - 0.2 ? null : <g key={k} transform={`translate(0 ${900 * cai * cai})`} opacity={1 - prog(t, c.p_desistiu + 0.05, 0.25)}><Pop t={t} at={at - 0.2} x={x} y={y}><Papel k={k} w={k.length > 9 ? 520 : 330} r={r} /></Pop></g>)}
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor={cai > 0.3 ? "bravo" : t > c.p_quarto ? "triste" : "neutro"} olhar={0.3} braco={gesto(t, c.p_contar - 0.2, 10, cai > 0.3 ? 20 : 120)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.p_desistiu} x={540} y={700} texto="DESISTIU" cor="red" size={100} rot={-4} />,
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="TUDO DE NOVO" cor="red" />,
    },
    {
      id: "5 a mala", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.014, hits: [c.v_telefone, c.v_historia, c.v_mala], punch: [{ at: c.v_mala, s: 1.06 }],
      svg: (t) => { const ab = prog(t, c.v_historia - 0.2, 0.4); return (
        <>
          <Pop t={t} at={t5 - 0.05} x={700} y={630}><g transform="scale(0.94)"><g opacity={ab} transform={`translate(0 ${60 * (1 - ab)})`}>{[["BAIRRO", -96, -46, -8], ["PREÇO", 96, -70, 7]].map(([k, x, y, r]) => <g key={k as string} transform={`translate(${x} ${y})`}><Papel k={k as string} w={214} r={r as number} /></g>)}</g><Mala abre={ab * 0.9} /></g></Pop>
          {t > c.v_telefone - 0.45 ? <Pop t={t} at={c.v_telefone - 0.45} x={280} y={650}><g stroke={INK} strokeWidth={10}><rect x={-90} y={-140} width={180} height={280} rx={30} fill="#22252C" /><rect x={-70} y={-112} width={140} height={224} rx={12} fill="#F4F4F2" strokeWidth={6} /><Tx y={34} s={96}>?</Tx></g></Pop> : null}
          <Personagem t={t} x={280} y={FLOOR} s={0.86} v={CARLA} seed={5} acentos={ac} humor="triste" olhar={0.6} braco={gesto(t, c.v_telefone - 0.2, 10, 60)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.88} v={VIS.A} flip seed={3} humor="feliz" olhar={-0.3} braco={gesto(t, c.v_mala - 0.3, 10, 130)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.v_mala - 0.1} x={680} y={872} texto="FOI NA MALA" cor="red" size={70} rot={-3} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="A HISTÓRIA" />,
    },
    {
      id: "6 três linhas", a: t6, b: t7, clima: "explicacao", vin: 0.76, push: 0.01, hits: [c.a_tres, c.a_procura, c.a_prometeu, c.a_proximo], punch: [{ at: c.a_proximo, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t6 - 0.05} x={540} y={630}><g><rect x={-390} y={-220} width={780} height={440} rx={30} fill="#F4F4F2" stroke={INK} strokeWidth={11} />{([["O que procura", c.a_procura], ["O que prometi", c.a_prometeu], ["Próximo passo + data", c.a_proximo]] as [string, number][]).map(([k, at], i) => { const p = prog(t, at - 0.2, 0.2); const y = -132 + i * 134; return <g key={k}><circle cx={-316} cy={y} r={40} fill={p > 0.5 ? A.hex : "#C4C8D0"} stroke={INK} strokeWidth={8} /><Tx x={-316} y={y + 19} s={54} cor={p > 0.5 ? DS.cor.acento.ink : INK}>{String(i + 1)}</Tx>{p > 0.01 ? <text x={-250} y={y + 20} fontFamily={F.sans} fontWeight={800} fontSize={53} fill={INK} opacity={p}>{k}</text> : <path d={`M-246 ${y} H300`} stroke="#C4C8D0" strokeWidth={14} strokeLinecap="round" />}</g>; })}</g></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.9} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.a_tres - 0.2, 10, 145)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="3 LINHAS POR CLIENTE" cor="green" size={52} />,
    },
    {
      id: "7 o aviso", a: t7, b: t8, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_avise, c.a_carla], punch: [{ at: c.a_carla, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t7 - 0.05} x={540} y={610}><Msg linhas={["Até o dia 20, quem", "te atende é a Carla."]} w={740} s={68} verde /></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.88} v={CLI} seed={2} humor="feliz" olhar={0.5} />
          <Personagem t={t} x={790} y={FLOOR} s={0.88} v={CARLA} flip seed={5} acentos={ac} humor="feliz" olhar={0.4} braco={gesto(t, c.a_carla - 0.3, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="AVISE CADA UM" cor="green" />,
    },
    {
      id: "8 descansa", a: t8, b: t9, clima: "evento", vin: 0.78, push: 0.012, hits: [c.d_descansa], punch: [{ at: c.d_descansa, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t8 - 0.05} x={540} y={610}><Sol x={0} y={0} t={t} /></Pop><Nada t={t} x={540} /><Mar t={t} y={1430} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="VOCÊ DESCANSA" cor="green" />,
    },
    {
      id: "9 sem zero", a: t9, b: tFim, clima: "ganho", vin: 0.7, push: 0.012, hits: [c.d_zero], punch: [{ at: c.d_zero, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t9 - 0.05} x={650} y={570}><Balao w={600} h={250} t={t} bico={0.75}><Tx y={-16} s={64}>Sua visita é</Tx><Tx y={62} s={64}>amanhã, às dez.</Tx></Balao></Pop>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={290} y={FLOOR} s={0.9} v={CLI} seed={2} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.d_zero - 0.3, 10, 140)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.9} v={CARLA} flip seed={5} humor="feliz" olhar={0.5} braco={gesto(t, t9 + 0.1, 10, 130)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.d_zero - 0.2} x={540} y={856} texto="SEM RECOMEÇAR" cor="green" size={76} rot={-3} />,
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="E SEU CLIENTE" cor="green" />,
      flash: c.d_zero,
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
