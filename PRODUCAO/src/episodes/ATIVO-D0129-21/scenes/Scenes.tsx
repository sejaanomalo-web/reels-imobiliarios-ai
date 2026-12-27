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
 * ATIVO-D0129-21 — "O ok do cliente não é um sim" (grade 29/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * OK gigante e confete → três significados → o que o corretor já fez por causa dele → sozinho no sábado → perguntas que não cabem num ok.
 * Interface ilustrativa, sem logotipo.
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
const RED = DS.cor.alerta.fundo;
const X: React.FC<{ p: number; w?: number; h?: number }> = ({ p, w = 150, h = 130 }) => p < 0.02 ? null : <g fill="none" strokeLinecap="round">{[[INK, 46], [RED, 28]].map(([cor, e]) => <path key={String(cor)} d={`M${-w} ${-h} L${-w + 2 * w * p} ${-h + 2 * h * p} M${w} ${-h} L${w - 2 * w * p} ${-h + 2 * h * p}`} stroke={String(cor)} strokeWidth={Number(e)} />)}</g>;
/** Balão de resposta gigante com OK; `m` murcha. */
export const Okk: React.FC<{ s?: number; m?: number; verde?: boolean; k?: string }> = ({ s = 1, m = 0, verde = true, k = "ok" }) => <g transform={`scale(${s} ${s * (1 - 0.25 * m)}) rotate(${-6 * m})`} stroke={INK} strokeWidth={15} strokeLinejoin="round"><path d="M-250 -160 H250 Q300 -160 300 -110 V90 Q300 140 250 140 H-130 L-220 220 L-210 140 H-250 Q-300 140 -300 90 V-110 Q-300 -160 -250 -160 Z" fill={verde ? A.hex : "#8E9096"} /><Tx y={66} s={220} cor={verde ? DS.cor.acento.ink : INK}>{k}</Tx></g>;
/** Confete determinístico; `p` 0 → 1 cai, `stop` congela. */
const Conf: React.FC<{ t: number; p: number }> = ({ t, p }) => <g>{Array.from({ length: 34 }, (_, i) => { const x = 90 + ((i * 197) % 900), y = 380 + ((i * 131) % 420) + 220 * p, r = i * 40 + 200 * p + 6 * Math.sin(t); return <rect key={i} x={-13} y={-8} width={26} height={16} rx={4} transform={`translate(${x} ${y}) rotate(${r})`} fill={i % 3 === 0 ? A.hex : i % 3 === 1 ? "#F4F4F2" : "#8E9096"} opacity={1 - 0.8 * Math.max(0, p - 0.7)} />; })}</g>;
/** Pilha das três providências. */
const Feito: React.FC<{ it: [string, number][] }> = ({ it }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-385} y={-215} width={770} height={430} rx={26} fill="#F4F4F2" />{it.map(([k, p], i) => <g key={k} transform={`translate(0 ${-138 + i * 138})`}><rect x={-345} y={-42} width={84} height={84} rx={14} fill={p > 0.5 ? "#8E9096" : "#F4F4F2"} strokeWidth={9} />{p > 0.5 ? <path d="M-326 0 l20 22 l40 -44" fill="none" stroke={INK} strokeWidth={15} strokeLinecap="round" /> : null}<text x={-230} y={25} fontFamily={F.sans} fontWeight={800} fontSize={70} fill={p > 0.5 ? INK : "#C9CDD4"} stroke="none">{k}</text></g>)}</g>;
/** Fachada do prédio ao fundo (base em 0). */
const Pred: React.FC = () => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-240} y={-1060} width={480} height={1060} rx={10} fill="#343B48" />{[0, 1, 2, 3].map((l) => [-120, 60].map((x) => <rect key={`${l}${x}`} x={x} y={-990 + l * 190} width={96} height={120} rx={8} fill="#22252C" strokeWidth={9} />))}<rect x={-70} y={-200} width={140} height={200} fill="#3A4A60" /></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_comemorou - 0.5;
  const t3 = c.h_sim - 1.75;
  const t4 = c.h_sim - 0.75;
  const t5 = c.t_li - 0.55;
  const t6 = c.t_depois - 0.45;
  const t7 = c.t_mensagem - 1.75;
  const t8 = c.p_proprietario - 0.9;
  const t9 = c.v_sabado - 0.35;
  const t10 = c.v_sozinho - 0.7;
  const t11 = c.v_ir - 1.15;
  const t12 = c.a_pergunta - 0.75;
  const t13 = c.a_pode - 0.95;
  const t14 = c.a_pode + 0.75;
  const t15 = c.a_carro - 2.0;
  const t16 = c.a_carro - 0.9;
  const t17 = c.a_mais - 0.75;
  const t18 = c.a_nome - 1.9;
  const t19 = c.d_responde - 0.95;
  const t20 = c.d_detalhe + 0.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 respondeu ok", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_respondeu], punch: [{ at: c.h_respondeu, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={0.1} x={540} y={600}><Okk /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O CLIENTE RESPONDEU" size={54} />,
    },
    {
      id: "2 comemorou", a: t2, b: t3, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.h_comemorou], punch: [{ at: c.h_comemorou, s: 1.06 }],
      svg: (t) => (<><Conf t={t} p={prog(t, t2, 1.4, ease.linear)} /><g transform="translate(540 600)"><Okk /></g><Personagem t={t} x={540} y={FLOOR} s={1.02} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={165} bracoE={165} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="VOCÊ COMEMOROU" size={58} />,
    },
    {
      id: "3 calma", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [t3 + 0.25], punch: [{ at: t3 + 0.25, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><g transform="scale(0.98)"><Cartao k="CALMA" on={false} s={150} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.02} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={165} bracoE={165} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="PERA AÍ" cor="red" size={64} />,
    },
    {
      id: "4 ok não é sim", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_sim], punch: [{ at: c.h_sim, s: 1.08 }],
      svg: (t) => (<><g transform="translate(540 610)"><g transform="scale(0.98)"><Cartao k="OK = SIM" on={false} s={124} /></g><X p={prog(t, c.h_sim - 0.3, 0.25)} w={330} h={110} /></g><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NÃO É" cor="red" size={68} />,
      flash: c.h_sim,
    },
    {
      id: "5 eu li", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_li], punch: [{ at: c.t_li, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={610}><g transform="scale(0.98)"><Cartao k="“EU LI”" on={false} s={140} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="PODE SER" size={62} />,
    },
    {
      id: "6 depois", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_depois], punch: [{ at: c.t_depois, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><g transform="scale(0.98)"><Cartao k="“DEPOIS EU VEJO”" on={false} s={72} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0.8} braco={110} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="PODE SER" size={62} />,
    },
    {
      id: "7 para de mandar", a: t7, b: t8, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_mensagem], punch: [{ at: c.t_mensagem, s: 1.07 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={90}>Para de me</Tx><Tx y={80} s={90}>mandar isso!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.08} v={CLI} seed={2} humor="bravo" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="E PODE SER" cor="red" size={62} />,
      flash: c.t_mensagem,
    },
    {
      id: "8 já fez", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_proprietario, c.p_agenda, c.p_chave], punch: [{ at: c.p_proprietario, s: 1.02 }, { at: c.p_agenda, s: 1.02 }, { at: c.p_chave, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 640)"><Feito it={[["Avisei o dono", prog(t, c.p_proprietario - 0.15, 0.15)], ["Fechei a agenda", prog(t, c.p_agenda - 0.15, 0.15)], ["Peguei a chave", prog(t, c.p_chave - 0.15, 0.15)]]} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="POR CAUSA DE UM OK" size={54} />,
    },
    {
      id: "9 sábado", a: t9, b: t10, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_sabado], punch: [{ at: c.v_sabado, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><g transform="scale(0.98)"><Cartao k="SÁBADO, 10H" on={false} s={102} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="CHEGOU O DIA" size={60} />,
    },
    {
      id: "10 sozinho", a: t10, b: t11, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_sozinho], punch: [{ at: c.v_sozinho, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(740 ${FLOOR})`}><Pred /></g><Personagem t={t} x={300} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={Math.sin(t * 3)} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="SOZINHO" cor="red" size={66} />,
    },
    {
      id: "11 era para eu ir", a: t11, b: t12, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_ir], punch: [{ at: c.v_ir, s: 1.08 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Ué, era para</Tx><Tx y={80} s={100}>eu ir?</Tx></Balao></Pop><Personagem t={t} x={300} y={FLOOR} s={0.98} v={CLI} seed={2} humor="espanto" olhar={0.5} fala braco={150} /><Personagem t={t} x={800} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="E ELE RESPONDE" cor="red" size={58} />,
      flash: c.v_ir,
    },
    {
      id: "12 a pergunta", a: t12, b: t13, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_pergunta], punch: [{ at: c.a_pergunta, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><g transform="scale(0.98)"><Cartao k="A PERGUNTA" on={false} s={102} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="O PROBLEMA FOI" size={58} />,
    },
    {
      id: "13 pode ser", a: t13, b: t14, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_pode], punch: [{ at: c.a_pode, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Sábado às dez,</Tx><Tx y={80} s={92}>pode ser?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={110} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="VOCÊ PERGUNTOU" size={58} />,
    },
    {
      id: "14 cabe um ok", a: t14, b: t15, clima: "tensao", vin: 0.8, push: 0.015, hits: [t14 + 0.3], punch: [{ at: t14 + 0.3, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 600)"><Okk m={prog(t, t14 + 0.5, 0.4)} verde={t < t14 + 0.6} /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="NISSO CABE UM OK" cor="red" size={56} />,
    },
    {
      id: "15 o que não cabe", a: t15, b: t16, clima: "explicacao", vin: 0.8, push: 0.015, hits: [t15 + 0.4], punch: [{ at: t15 + 0.4, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t15} x={540} y={610}><g transform="scale(0.98)"><Cartao k="O QUE NÃO CABE" on={true} s={76} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t15, 10, 150)} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="PERGUNTE" cor="green" size={64} />,
    },
    {
      id: "16 carro ou portaria", a: t16, b: t17, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_carro], punch: [{ at: c.a_carro, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t16} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={72}>Vem de carro ou te</Tx><Tx y={80} s={72}>acho na portaria?</Tx></Balao></Pop><Personagem t={t} x={290} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} fala braco={110} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={CLI} seed={2} humor="neutro" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="1. COMO VEM" cor="green" size={60} />,
    },
    {
      id: "17 quem vem", a: t17, b: t18, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_mais], punch: [{ at: c.a_mais, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t17} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Quem mais vem</Tx><Tx y={80} s={84}>com você?</Tx></Balao></Pop><Personagem t={t} x={290} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} fala braco={150} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={CLI} seed={2} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="2. COM QUEM" cor="green" size={60} />,
    },
    {
      id: "18 no nome de quem", a: t18, b: t19, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_nome], punch: [{ at: c.a_nome, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t18} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={82}>Eu faço no nome</Tx><Tx y={80} s={82}>de quem?</Tx></Balao></Pop><Personagem t={t} x={290} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} fala braco={110} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={CLI} seed={2} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="3. NA PROPOSTA" cor="green" size={58} />,
    },
    {
      id: "19 detalhe", a: t19, b: t20, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_detalhe], punch: [{ at: c.d_detalhe, s: 1.05 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Pop t={t} at={t19} x={540} y={610}><g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-390} y={-150} width={780} height={300} rx={50} fill={A.hex} /></g><Tx y={-22} s={74} cor={DS.cor.acento.ink}>De carro. Eu e a</Tx><Tx y={70} s={74} cor={DS.cor.acento.ink}>minha irmã.</Tx></Pop><Personagem t={t} x={790} y={FLOOR} s={0.96} v={CLI} seed={2} humor="feliz" olhar={-0.4} braco={150} /><Personagem t={t} x={290} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} /></>),
      selo: (t) => <Selo t={t} at={t19 + 0.02} texto="QUEM VAI MESMO" cor="green" size={58} />,
    },
    {
      id: "20 só ok", a: t20, b: tFim, clima: "tensao", vin: 0.78, push: 0.015, hits: [c.d_detalhe + 1.7], punch: [{ at: c.d_detalhe + 1.7, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={t20} x={540} y={600}><Okk verde={false} m={0.3 * prog(t, t20 + 0.8, 0.4)} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t20 + 0.02} texto="QUEM NÃO VAI" size={60} />,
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
