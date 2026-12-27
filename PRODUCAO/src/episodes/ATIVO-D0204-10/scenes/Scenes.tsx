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
 * ATIVO-D0204-10 — "Vinte minutos antes" (grade 04/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * A visita às três e o cliente às duas e quarenta → porteiro, vizinha e banca → ele já sabe de tudo → vontade sem companhia → três linhas na véspera.
 * Cena ilustrativa.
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
const VIZ = { ...VIS.lider, terno: "#8E9096", sombraTerno: "#6E7480" };
const SOG = { ...VIS.comprador, cabelo: "#C9CDD4", terno: "#8E9096", sombraTerno: "#6E7480", camisa: "#8E9096" };
/** Três linhas numeradas; `n` = quantas acesas; `ruim` pinta de vermelho. */
export const Lista: React.FC<{ itens: string[]; n: number; ruim?: boolean }> = ({ itens, n, ruim = false }) => <g stroke={INK} strokeWidth={12} strokeLinejoin="round">{itens.map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-148 + i * 148})`}><rect x={-370} y={-62} width={740} height={124} rx={22} fill={on ? (ruim ? DS.cor.alerta.fundo : A.hex) : "#F4F4F2"} /><circle cx={-306} cy={0} r={38} fill={on ? "#F4F4F2" : "#C9CDD4"} strokeWidth={8} /><Tx x={-306} y={19} s={54} cor={INK}>{String(i + 1)}</Tx><Tx x={45} y={21} s={62} cor={on ? (ruim ? "#F4F4F2" : DS.cor.acento.ink) : INK}>{x}</Tx></g>; })}</g>;
/** Fachada do prédio com a padaria na esquina (740 × 430); `pao` acende a padaria, `pinga` mostra a infiltração. */
export const Rua2: React.FC<{ t: number; pao?: number; pinga?: number }> = ({ t, pao = 0, pinga = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={22} fill="#3A4A60" /><path d="M-364 130 H364 V209 H-364 Z" fill="#8E9096" strokeWidth={0} /><rect x={-310} y={-190} width={300} height={320} fill="#C9CDD4" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-280 + (i % 3) * 86} y={-160 + Math.floor(i / 3) * 90} width={60} height={56} rx={5} fill={pinga > 0.5 && i === 1 ? DS.cor.alerta.fundo : "#59606E"} strokeWidth={8} />)}<rect x={-196} y={36} width={72} height={94} fill="#22252C" strokeWidth={9} />{pinga > 0.02 ? [0, 1, 2].map((i) => { const d = (t * 0.9 + i / 3) % 1; return <path key={i} d={`M${-176 + i * 14} ${-96 + d * 120} q-9 16 0 22 q9 -6 0 -22`} fill="#F4F4F2" strokeWidth={6} opacity={pinga * (1 - d * 0.6)} />; }) : null}
  <rect x={70} y={-40} width={260} height={170} fill={pao > 0.5 ? "#F4F4F2" : "#6E7480"} /><path d="M56 -40 H344 L320 -100 H80 Z" fill={pao > 0.5 ? A.hex : "#8E9096"} /><rect x={104} y={0} width={110} height={74} rx={6} fill="#59606E" strokeWidth={8} /><rect x={240} y={6} width={62} height={124} fill="#22252C" strokeWidth={8} />{pao > 0.5 ? <Tx x={200} y={-124} s={56} cor="#F4F4F2">padaria</Tx> : null}</g>;
/** Trânsito parado (740 × 430). */
export const Trans: React.FC<{ t: number }> = ({ t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-370} y={-215} width={740} height={430} rx={22} fill="#59606E" /><path d="M-340 -60 H340 M-340 90 H340" stroke="#F4F4F2" strokeWidth={9} strokeDasharray="46 34" />{[[-230, -140, "#C9CDD4"], [10, -136, "#8E9096"], [240, -142, "#F4F4F2"], [-260, 16, "#8E9096"], [-10, 12, A.hex], [236, 18, "#C9CDD4"], [-150, 160, "#F4F4F2"], [130, 156, "#8E9096"]].map(([x, y, cor], i) => <g key={i} transform={`translate(${Number(x) + 3 * Math.sin(t * 9 + i * 2)} ${y})`}><rect x={-88} y={-38} width={176} height={76} rx={22} fill={String(cor)} strokeWidth={10} /><rect x={-34} y={-28} width={70} height={56} rx={10} fill="#3A4A60" strokeWidth={7} /><rect x={78} y={-28} width={12} height={16} fill={DS.cor.alerta.fundo} strokeWidth={4} /><rect x={78} y={12} width={12} height={16} fill={DS.cor.alerta.fundo} strokeWidth={4} /></g>)}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_quarenta - 0.75;
  const t3 = c.h_porta - 0.95;
  const t4 = c.t_transito - 0.5;
  const t5 = c.t_calcada - 0.45;
  const t6 = c.t_porteiro - 0.7;
  const t7 = c.t_vizinha - 0.6;
  const t8 = c.t_banca - 1.0;
  const t9 = c.p_correndo - 1.2;
  const t10 = c.p_tudo - 0.75;
  const t11 = c.p_infiltracao - 0.35;
  const t12 = c.p_briga - 0.9;
  const t13 = c.v_antes - 1.0;
  const t14 = c.v_vontade - 0.8;
  const t15 = c.v_companhia - 1.4;
  const t16 = c.a_vespera - 0.6;
  const t17 = c.a_parar - 0.8;
  const t18 = c.a_padaria - 1.8;
  const t19 = c.a_praca - 1.0;
  const t20 = c.a_avise - 0.25;
  const t21 = c.d_pressa - 0.85;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 visita às três", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_tres], punch: [{ at: c.h_tres, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={0.02} x={540} y={610}><g transform="scale(0.98)"><Cartao k="15:00" on={false} s={200} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="A VISITA É ÀS" size={62} />,
    },
    {
      id: "2 duas e quarenta", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.h_quarenta], punch: [{ at: c.h_quarenta, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><g transform="scale(0.98)"><Cartao k="14:40" on={false} s={200} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="AGORA SÃO" size={62} />,
    },
    {
      id: "3 já está na porta", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_porta], punch: [{ at: c.h_porta, s: 1.07 }],
      svg: (t) => (<><g transform="translate(540 630)"><Rua2 t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} humor="feliz" olhar={0} braco={160} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ELE JÁ ESTÁ NA PORTA" cor="red" size={54} />,
      flash: c.h_porta - 0.2,
    },
    {
      id: "4 trânsito", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_transito], punch: [{ at: c.t_transito, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Trans t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="VOCÊ, NO TRÂNSITO" size={58} />,
    },
    {
      id: "5 na calçada", a: t5, b: t6, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_calcada], punch: [{ at: c.t_calcada, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Rua2 t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} humor="neutro" olhar={0.9 * Math.sin(t * 2.6)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="ELE, NA CALÇADA" size={60} />,
    },
    {
      id: "6 porteiro", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_porteiro], punch: [{ at: c.t_porteiro, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={80}>Mora aqui</Tx><Tx y={80} s={80}>há muito tempo?</Tx></Balao></Pop><Personagem t={t} x={330} y={FLOOR} s={0.94} v={CLI} seed={2} humor="feliz" olhar={0.7} fala /><Personagem t={t} x={760} y={FLOOR} s={0.94} v={VIZ} seed={6} humor="feliz" olhar={-0.7} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="COM O PORTEIRO" size={60} />,
    },
    {
      id: "7 vizinha", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_vizinha], punch: [{ at: c.t_vizinha, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={41} s={124}>Ih, moço…</Tx></Balao></Pop><Personagem t={t} x={330} y={FLOOR} s={0.94} v={CLI} seed={2} humor="espanto" olhar={0.7} /><Personagem t={t} x={760} y={FLOOR} s={0.94} v={SOG} seed={5} humor="bravo" olhar={-0.7} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="COM A VIZINHA" size={60} />,
    },
    {
      id: "8 banca", a: t8, b: t9, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_banca], punch: [{ at: c.t_banca, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g transform="scale(0.98)"><Cartao k="ATÉ COM A BANCA" on={false} s={72} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="20 MINUTOS É TEMPO" size={54} />,
    },
    {
      id: "9 correndo", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_correndo], punch: [{ at: c.p_correndo, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={112}>Desculpa!</Tx><Tx y={80} s={112}>Cheguei!</Tx></Balao></Pop><g transform={`translate(${-260 * (1 - prog(t, t9, 0.6, ease.out))} 0)`}><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} fala braco={150} /></g></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="VOCÊ CHEGA CORRENDO" size={54} />,
    },
    {
      id: "10 já sabe", a: t10, b: t11, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_tudo, c.p_obra], punch: [{ at: c.p_tudo, s: 1.02 }, { at: c.p_obra, s: 1.02 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><g transform="scale(0.98)"><Cartao k="JÁ SABE TUDO" on={false} s={96} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="DA OBRA…" cor="red" size={62} />,
    },
    {
      id: "11 infiltração", a: t11, b: t12, clima: "evento", vin: 0.8, push: 0.015, hits: [c.p_infiltracao], punch: [{ at: c.p_infiltracao, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Rua2 t={t} pinga={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} humor="bravo" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="DA INFILTRAÇÃO" cor="red" size={62} />,
    },
    {
      id: "12 briga", a: t12, b: t13, clima: "evento", vin: 0.8, push: 0.015, hits: [c.p_briga], punch: [{ at: c.p_briga, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>E a briga no</Tx><Tx y={80} s={100}>salão, hein?</Tx></Balao></Pop><Personagem t={t} x={340} y={FLOOR} s={0.96} v={CLI} seed={2} humor="feliz" olhar={0.6} fala braco={130} /><Personagem t={t} x={760} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={-0.5} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ATÉ DA BRIGA" cor="red" size={62} />,
    },
    {
      id: "13 não é pressa", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_antes], punch: [{ at: c.v_antes, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NÃO É PRESSA" on={false} s={92} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="CHEGAR ANTES" size={60} />,
    },
    {
      id: "14 vontade", a: t14, b: t15, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.v_vontade], punch: [{ at: c.v_vontade, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={610}><g transform="scale(0.98)"><Cartao k="É VONTADE" on={true} s={116} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.02} v={CLI} seed={2} humor="feliz" olhar={0} braco={160} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="ELE QUER VER" cor="green" size={62} />,
    },
    {
      id: "15 sem companhia", a: t15, b: t16, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_companhia], punch: [{ at: c.v_companhia, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Rua2 t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.9} v={CLI} seed={2} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="20 MINUTOS SOZINHO" size={56} />,
    },
    {
      id: "16 véspera", a: t16, b: t17, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_vespera], punch: [{ at: c.a_vespera, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t16} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NA VÉSPERA" on={true} s={106} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t16, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="MANDE 3 LINHAS" cor="green" size={60} />,
    },
    {
      id: "17 três linhas", a: t17, b: t18, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_parar, c.a_sentar, c.a_olhar], punch: [{ at: c.a_parar, s: 1.02 }, { at: c.a_sentar, s: 1.02 }, { at: c.a_olhar, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 630)"><Lista itens={["onde parar", "onde sentar", "o que olhar"]} n={prog(t, c.a_parar - 0.2, 0.1) + prog(t, c.a_sentar - 0.2, 0.1) + prog(t, c.a_olhar - 0.2, 0.1)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="NA MENSAGEM" cor="green" size={60} />,
    },
    {
      id: "18 padaria", a: t18, b: t19, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_padaria], punch: [{ at: c.a_padaria, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Rua2 t={t} pao={prog(t, c.a_padaria - 0.3, 0.1)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="“CHEGOU ANTES?”" cor="green" size={60} />,
    },
    {
      id: "19 praça", a: t19, b: t20, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_praca], punch: [{ at: c.a_praca, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t19} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Dê uma volta</Tx><Tx y={80} s={104}>na praça.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} fala braco={130} /></>),
      selo: (t) => <Selo t={t} at={t19 + 0.02} texto="O QUE OLHAR" cor="green" size={62} />,
    },
    {
      id: "20 me avise", a: t20, b: t21, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_avise], punch: [{ at: c.a_avise, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t20} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={37} s={112}>E me avise!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t20 + 0.02} texto="PRONTO" cor="green" size={64} />,
    },
    {
      id: "21 interesse", a: t21, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_pressa, c.d_interesse], punch: [{ at: c.d_pressa, s: 1.02 }, { at: c.d_interesse, s: 1.02 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 630)"><Rua2 t={t} pao={1} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={160} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t21 + 0.02} texto="AGORA COM COMPANHIA" cor="green" size={56} />,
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
