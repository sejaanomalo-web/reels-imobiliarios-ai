import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { ease, prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0113-21 — "A indicação sem frase" (grade 13/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * O cliente manda só o número → a irmã não sabe quem é → ele tenta escrever e desiste → faltou a frase →
 * duas linhas prontas depois das chaves → ele encaminha → "Oi, Rafael!". Situação e nome ilustrativos; número fictício.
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
const IRMA = { ...VIS.comprador, terno: "#3A4A60", sombraTerno: "#2C394C" };
/** Conversa num celular largo; `children` entra na área de mensagens. */
export const Conversa: React.FC<{ children?: React.ReactNode; h?: number }> = ({ children, h = 420 }) => <g stroke={INK} strokeWidth={11}><rect x={-330} y={-h / 2} width={660} height={h} rx={48} fill="#22252C" /><rect x={-298} y={-h / 2 + 32} width={596} height={h - 64} rx={24} fill="#F4F4F2" strokeWidth={7} />{children}</g>;
export const Contato: React.FC = () => <g><rect x={-250} y={-66} width={500} height={132} rx={26} fill="#C4C8D0" stroke={INK} strokeWidth={9} /><circle cx={-178} r={44} fill="#8C939F" stroke={INK} strokeWidth={8} /><circle cx={-178} cy={-12} r={14} fill="#F4F4F2" stroke="none" /><path d="M-204 26 q26 -28 52 0" fill="#F4F4F2" stroke="none" /><Tx x={58} y={15} s={41}>(00) 0000-0000</Tx></g>;
const Papel: React.FC<{ k: string; w?: number; r?: number; cor?: string; s?: number }> = ({ k, w = 250, r = 0, cor = "#F4F4F2", s = 52 }) => <g transform={`rotate(${r})`}><rect x={-w / 2} y={-48} width={w} height={96} rx={20} fill={cor} stroke={INK} strokeWidth={9} /><Tx y={s * 0.35} s={s} cor={cor === "#F4F4F2" ? INK : cor === A.hex ? DS.cor.acento.ink : "#F4F4F2"}>{k}</Tx></g>;
const Chaves: React.FC = () => <g fill="none" stroke={INK} strokeLinecap="round" strokeLinejoin="round"><g strokeWidth={50}><circle cx={-110} r={64} /><path d="M-46 0 H170 M110 0 V60 M168 0 V70" /></g><g stroke={A.hex} strokeWidth={28}><circle cx={-110} r={64} /><path d="M-46 0 H170 M110 0 V60 M168 0 V70" /></g></g>;
const LIN = ["O Rafael me ajudou a achar", "um apartamento perto", "da escola. Se estiver", "procurando, chama ele aqui."];
const Texto: React.FC<{ n: number }> = ({ n }) => <g><rect x={-390} y={-172} width={780} height={344} rx={34} fill={A.hex} stroke={INK} strokeWidth={11} />{LIN.map((l, i) => <g key={l} opacity={n > i ? 1 : 0.28}><Tx y={-82 + i * 76} s={50} cor={DS.cor.acento.ink}>{l}</Tx></g>)}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_olhou - 0.45;
  const t3 = c.t_depois - 0.4;
  const t4 = c.p_ajudar - 0.6;
  const t5 = c.p_teclado - 1.0;
  const t6 = c.v_vontade - 0.3;
  const t7 = c.a_chaves - 1.1;
  const t8 = c.a_rafael - 0.45;
  const t9 = c.a_encaminha - 1.75;
  const t10 = c.d_dificil - 1.35;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 só o número", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.014, hits: [c.h_indicar, c.h_numero, c.h_nada], punch: [{ at: c.h_nada, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={-0.4} x={540} y={634}><Conversa h={400}><Tx y={-100} s={50}>IRMÃ</Tx><path d="M-298 -72 H298" strokeWidth={6} />{t > c.h_numero - 0.4 ? <g transform={`translate(0 ${34 + 60 * (1 - prog(t, c.h_numero - 0.4, 0.2))})`} opacity={prog(t, c.h_numero - 0.4, 0.2)}><Contato /></g> : <g>{[0, 1, 2].map((i) => <circle key={i} cx={-56 + i * 56} cy={40 + 12 * Math.sin(t * 8 - i)} r={16} fill="#8C939F" strokeWidth={6} />)}</g>}</Conversa></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.h_numero - 0.5, 10, 140)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.h_nada - 0.1} x={540} y={866} texto="E MAIS NADA" cor="red" size={80} rot={-3} />,
      selo: (t) => <Selo t={t} at={0.02} texto="ELE FOI TE INDICAR" size={52} />,
    },
    {
      id: "2 a irmã", a: t2, b: t3, clima: "dilema", vin: 0.82, push: 0.014, hits: [c.t_olhou, c.t_motivo], punch: [{ at: c.t_motivo, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t2 - 0.05} x={540} y={510}><g transform="scale(1.15)"><Contato /></g></Pop>
          {([["SEM NOME", c.t_olhou + 0.55, 300, 680, -4], ["SEM FOTO", c.t_olhou + 1.1, 780, 690, 4], ["SEM MOTIVO", c.t_motivo - 0.15, 540, 812, -2]] as [string, number, number, number, number][]).map(([k, at, x, y, r]) => t < at ? null : <Pop key={k} t={t} at={at} x={x} y={y}><Papel k={k} w={k.length > 8 ? 470 : 370} r={r} cor={DS.cor.alerta.fundo} s={62} /></Pop>)}
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={IRMA} seed={5} acentos={ac} humor="espanto" olhar={0.3} braco={gesto(t, c.t_olhou, 10, 80)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="A IRMÃ OLHOU" cor="red" />,
    },
    {
      id: "3 depois", a: t3, b: t4, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.t_depois, c.t_viu], punch: [{ at: c.t_viu, s: 1.06 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t3 - 0.05} x={540} y={570}><Balao w={760} h={250} t={t} bico={0.5}><Tx y={32} s={92}>Depois eu vejo</Tx></Balao></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={IRMA} seed={5} acentos={ac} humor="neutro" olhar={-0.5} braco={gesto(t, c.t_depois, 80, 10)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.t_viu - 0.15} x={540} y={856} texto="NUNCA MAIS VIU" cor="red" size={80} rot={-3} />,
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ELA PENSOU" />,
    },
    {
      id: "4 dá trabalho", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.012, hits: [c.p_ajudar, c.p_explicar], punch: [{ at: c.p_explicar + 0.8, s: 1.05 }],
      svg: (t) => (
        <>
          {t < c.p_explicar - 0.35 ? <Pop t={t} at={t4 - 0.05} x={540} y={620}><Papel k="QUERO AJUDAR" w={740} s={80} cor={A.hex} /></Pop> : ([["AS VISITAS", 300, 470, -5], ["O BAIRRO", 770, 490, 4], ["OS PAPÉIS", 310, 620, 3], ["O BANCO", 770, 640, -4], ["A NEGOCIAÇÃO", 540, 770, 2]] as [string, number, number, number][]).map(([k, x, y, r], i) => { const at = c.p_explicar - 0.35 + i * 0.24; return t < at ? null : <Pop key={k} t={t} at={at} x={x} y={y}><Papel k={k} w={k.length > 10 ? 470 : 380} r={r} s={56} /></Pop>; })}
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor={t > c.p_explicar + 0.5 ? "espanto" : "feliz"} olhar={0.4 * Math.sin(t * 4)} braco={gesto(t, c.p_ajudar - 0.2, 10, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto={t < c.p_explicar - 0.35 ? "ELE QUERIA" : "EXPLICAR TUDO ISSO?"} size={52} />,
    },
    {
      id: "5 teclado", a: t5, b: t6, clima: "conflito", vin: 0.82, push: 0.014, hits: [c.p_teclado, c.p_desistiu], punch: [{ at: c.p_desistiu, s: 1.06 }],
      svg: (t) => { const txt = "Ele é muito"; const n = t < c.p_teclado + 0.3 ? Math.max(0, Math.floor((t - c.p_teclado + 0.5) * 14)) : Math.max(0, txt.length - Math.floor((t - c.p_teclado - 0.75) * 14)); return (
        <>
          <Pop t={t} at={t5 - 0.05} x={540} y={634}><Conversa h={384}><rect x={-262} y={-138} width={524} height={96} rx={24} fill="#FFFFFF" strokeWidth={8} /><text x={-232} y={-72} stroke="none" fontFamily={F.sans} fontWeight={800} fontSize={54} fill={INK}>{txt.slice(0, Math.min(n, txt.length))}{Math.sin(t * 9) > 0 ? "|" : ""}</text>{[0, 1, 2].map((r) => Array.from({ length: 8 - r }).map((_, i) => <rect key={`${r}${i}`} x={-256 + r * 32 + i * 65} y={-14 + r * 58} width={52} height={44} rx={10} fill={(Math.floor(t * 9) + r * 3) % 8 === i ? "#8C939F" : "#C4C8D0"} strokeWidth={5} />))}</Conversa></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} acentos={ac} humor="triste" olhar={0.2} braco={gesto(t, c.p_desistiu - 0.2, 90, 10)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.p_desistiu - 0.1} x={540} y={866} texto="DEIXA PRA LÁ" cor="red" size={80} rot={-3} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="E AÍ, O QUE ESCREVER?" cor="red" size={50} />,
    },
    {
      id: "6 faltou a frase", a: t6, b: t7, clima: "tensao", vin: 0.82, push: 0.014, hits: [c.v_vontade, c.v_frase], punch: [{ at: c.v_frase, s: 1.07 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.v_vontade - 0.25} x={540} y={510}><Papel k="VONTADE: TINHA" w={780} s={76} /></Pop>
          {t > c.v_frase - 0.35 ? <Pop t={t} at={c.v_frase - 0.35} x={540} y={700}><g transform="scale(1.35)"><Papel k="FRASE: FALTOU" w={560} s={64} cor={DS.cor.alerta.fundo} /></g></Pop> : null}
          <Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} acentos={ac} humor="neutro" olhar={0.2} braco={gesto(t, c.v_frase - 0.3, 10, 120)} />
        </>
      ),
    },
    {
      id: "7 chaves", a: t7, b: t8, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_chaves, c.a_duas], punch: [{ at: c.a_duas, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t7 - 0.05} x={520} y={590}><g transform={`rotate(${5 * Math.sin(t * 4)}) scale(1.15)`}><Chaves /></g></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.9} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, t7 + 0.1, 10, 130)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.9} v={CLI} flip seed={2} humor="feliz" olhar={0.6} braco={gesto(t, c.a_chaves, 10, 120)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.a_duas - 0.1} x={540} y={826} texto="2 LINHAS PRONTAS" cor="green" size={74} rot={-3} />,
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="DEPOIS DAS CHAVES" cor="green" size={52} />,
    },
    {
      id: "8 a mensagem", a: t8, b: t9, clima: "explicacao", vin: 0.76, push: 0.01, hits: [c.a_escola, c.a_chama], punch: [{ at: c.a_chama, s: 1.04 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t8 - 0.05} x={540} y={610}><Texto n={t < c.a_rafael + 0.9 ? 1 : t < c.a_escola - 0.15 ? 2 : t < c.a_chama - 0.5 ? 3 : 4} /></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.a_rafael, 10, 150)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="PRONTA PARA ENVIAR" cor="green" size={52} />,
    },
    {
      id: "9 encaminha", a: t9, b: t10, clima: "evento", vin: 0.76, push: 0.012, hits: [c.a_encaminha], punch: [{ at: c.a_encaminha, s: 1.05 }],
      svg: (t) => { const p = prog(t, c.a_encaminha - 0.35, 0.6, ease.inOut); return (
        <>
          <g transform={`translate(${290 + 500 * p} ${660 - 130 * Math.sin(Math.PI * p)}) rotate(${-6 + 12 * p})`}><rect x={-190} y={-120} width={380} height={240} rx={30} fill={A.hex} stroke={INK} strokeWidth={11} />{[0, 1, 2].map((i) => <path key={i} d={`M-140 ${-58 + i * 58} H${[140, 100, 40][i]}`} stroke={DS.cor.acento.ink} strokeWidth={20} strokeLinecap="round" />)}</g>
          <Personagem t={t} x={290} y={FLOOR} s={0.9} v={CLI} seed={2} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.a_encaminha - 0.4, 60, 140)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.9} v={IRMA} flip seed={5} humor={p > 0.7 ? "feliz" : "neutro"} olhar={0.6} braco={gesto(t, c.a_encaminha + 0.1, 10, 120)} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ELE AJUSTA E ENCAMINHA" cor="green" size={50} />,
    },
    {
      id: "10 oi rafael", a: t10, b: tFim, clima: "ganho", vin: 0.7, push: 0.012, hits: [c.d_dificil, c.d_facil], punch: [{ at: c.d_facil, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={c.d_dificil - 0.1} x={660} y={560}><Balao w={560} h={230} t={t} bico={0.7}><Tx y={32} s={92}>Oi, Rafael!</Tx></Balao></Pop>
          <Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.9} />
          <Personagem t={t} x={290} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.d_facil - 0.3, 10, 160)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.92} v={IRMA} flip seed={5} humor="feliz" olhar={0.5} braco={gesto(t, c.d_dificil, 10, 130)} />
        </>
      ),
      html: (t) => <Carimbo t={t} at={c.d_facil - 0.15} x={540} y={826} texto="ESCREVA A FRASE" cor="green" size={76} rot={-3} />,
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="FAÇA A PARTE FÁCIL" cor="green" size={52} />,
      flash: c.d_facil,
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
