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
 * ATIVO-D0128-10 — "O vizinho abriu a porta no meio da visita" (grade 28/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * A porta do lado abre e o vizinho pergunta o preço → "tudo isso?" na frente do cliente → disfarçar piora → ele quer saber quanto vale o dele →
 * uma frase, uma pergunta e a porta no fim da visita. Situação e valor ilustrativos.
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
const RED = DS.cor.alerta.fundo;
const X: React.FC<{ p: number; w?: number; h?: number }> = ({ p, w = 150, h = 130 }) => p < 0.02 ? null : <g fill="none" strokeLinecap="round">{[[INK, 46], [RED, 28]].map(([cor, e]) => <path key={String(cor)} d={`M${-w} ${-h} L${-w + 2 * w * p} ${-h + 2 * h * p} M${w} ${-h} L${w - 2 * w * p} ${-h + 2 * h * p}`} stroke={String(cor)} strokeWidth={Number(e)} />)}</g>;
/** Etiqueta de preço; `nova` = verde; `rasga` separa as duas metades. */
const Etq: React.FC<{ k: string; nova?: boolean; s?: number; rasga?: number }> = ({ k, nova = false, s = 1, rasga = 0 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={14} strokeLinejoin="round">{rasga < 0.02 ? <><path d="M-300 0 L-200 -120 H290 A20 20 0 0 1 310 -100 V100 A20 20 0 0 1 290 120 H-200 Z" fill={nova ? A.hex : "#F4F4F2"} /><circle cx={-200} r={26} fill={INK} /><Tx x={62} y={40} s={112} cor={nova ? DS.cor.acento.ink : INK}>{k}</Tx></> : <><g transform={`translate(${-90 * rasga} ${40 * rasga}) rotate(${-14 * rasga})`}><path d="M-300 0 L-200 -120 H40 L10 -60 L50 -10 L6 50 L36 120 H-200 Z" fill="#C9CDD4" /><circle cx={-200} r={26} fill={INK} /></g><g transform={`translate(${90 * rasga} ${40 * rasga}) rotate(${14 * rasga})`}><path d="M40 -120 H290 A20 20 0 0 1 310 -100 V100 A20 20 0 0 1 290 120 H36 L6 50 L50 -10 L10 -60 Z" fill="#C9CDD4" /></g></>}</g>;
/** Porta do apartamento (base no chão, centro em 0); `ab` abre a folha. */
export const Porta: React.FC<{ ab: number; s?: number }> = ({ ab, s = 1 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-235} y={-1010} width={470} height={1010} rx={10} fill="#8E9096" /><rect x={-190} y={-965} width={380} height={965} fill="#22252C" /><g transform={`translate(-190 0) skewY(${-7 * ab}) scale(${1 - 0.78 * ab} 1)`}><rect x={0} y={-965} width={380} height={965} fill="#59606E" /><rect x={56} y={-890} width={268} height={330} rx={10} fill="none" strokeWidth={9} /><circle cx={330} cy={-470} r={22} fill={A.hex} /></g><rect x={-70} y={-1000} width={140} height={2} opacity={0} /></g>;
/** Cartão do anúncio (760 × 380): foto do prédio + valor. */
const Anuncio: React.FC<{ s?: number; on?: number }> = ({ s = 1, on = 0 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-380} y={-190} width={760} height={380} rx={32} fill="#F4F4F2" stroke={on > 0.5 ? A.hex : INK} /><rect x={-348} y={-158} width={300} height={316} rx={20} fill="#3A4A60" strokeWidth={9} /><path d="M-290 158 V-70 L-198 -130 L-106 -70 V158 Z" fill="#8E9096" strokeWidth={9} />{[-250, -186].map((x) => [-40, 40].map((y) => <rect key={`${x}${y}`} x={x} y={y} width={40} height={46} fill="#F4F4F2" strokeWidth={7} />))}<text x={-16} y={-20} fontFamily={F.sans} fontWeight={800} fontSize={96} fill={INK} stroke="none">480 mil</text><path d="M-10 50 H300 M-10 104 H210" stroke="#C9CDD4" strokeWidth={20} strokeLinecap="round" /></g>;
/** Varanda: guarda-corpo, sol e prédios ao longe. */
const Varanda: React.FC = () => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-400} y={-190} width={800} height={400} rx={30} fill="#3A4A60" /><circle cx={230} cy={-90} r={52} fill="#F4F4F2" /><path d="M-330 210 V20 H-230 V210 M-200 210 V-50 H-90 V210 M-50 210 V60 H60 V210" fill="#59606E" strokeWidth={10} /><path d="M-400 90 H400" strokeWidth={26} stroke="#C9CDD4" />{[-340, -240, -140, -40, 60, 160, 260, 340].map((x) => <path key={x} d={`M${x} 90 V204`} strokeWidth={14} stroke="#C9CDD4" />)}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_vizinho - 0.45;
  const t3 = c.h_quanto - 0.3;
  const t4 = c.t_valor - 0.7;
  const t5 = c.t_nossa - 0.35;
  const t6 = c.t_escuta - 0.9;
  const t7 = c.p_disfarca - 0.45;
  const t8 = c.p_disfarca + 1.2;
  const t9 = c.v_estragar - 1.4;
  const t10 = c.v_dele - 1.7;
  const t11 = c.a_frase - 1.1;
  const t12 = c.a_anuncio - 0.55;
  const t13 = c.a_anuncio + 0.65;
  const t14 = c.a_volte - 0.3;
  const t15 = c.a_varanda - 0.75;
  const t16 = c.a_bata - 1.0;
  const t17 = c.a_bata + 1.1;
  const t18 = c.a_vender - 1.35;
  const t19 = c.d_apartamento - 1.0;
  const t20 = c.d_proximo - 1.3;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a porta do lado", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_porta], punch: [{ at: c.h_porta, s: 1.04 }],
      svg: (t) => (<><g transform={`translate(780 ${FLOOR})`}><Porta ab={prog(t, c.h_porta - 0.15, 0.45, ease.out)} s={0.92} /></g><Personagem t={t} x={400} y={FLOOR} s={0.78} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={t > c.h_porta ? 0.8 : -0.4} braco={100} /><Personagem t={t} x={190} y={FLOOR} s={0.78} v={CLI} seed={2} humor="feliz" olhar={t > c.h_porta ? 0.8 : 0.4} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NO MEIO DA VISITA" size={58} />,
    },
    {
      id: "2 o vizinho", a: t2, b: t3, clima: "evento", vin: 0.8, push: 0.015, hits: [c.h_vizinho], punch: [{ at: c.h_vizinho, s: 1.07 }],
      svg: (t) => (<><g transform={`translate(700 ${FLOOR})`}><Porta ab={1} s={0.92} /></g><Personagem t={t} x={760} y={FLOOR} s={0.96} v={VIZ} seed={5} humor="feliz" olhar={-0.6} braco={gesto(t, t2, 10, 120)} /><Personagem t={t} x={250} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.7} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O VIZINHO" size={64} />,
    },
    {
      id: "3 quanto é", a: t3, b: t4, clima: "evento", vin: 0.8, push: 0.015, hits: [c.h_quanto], punch: [{ at: c.h_quanto, s: 1.07 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={44} s={130}>Quanto é?</Tx></Balao></Pop><Personagem t={t} x={760} y={FLOOR} s={1.0} v={VIZ} seed={5} humor="feliz" olhar={-0.6} fala braco={120} /><Personagem t={t} x={250} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.7} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NA FRENTE DO CLIENTE" cor="red" size={52} />,
      flash: c.h_quanto,
    },
    {
      id: "4 o valor", a: t4, b: t5, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_valor], punch: [{ at: c.t_valor, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><Etq k="480 mil" /></Pop><Personagem t={t} x={290} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.6} fala braco={110} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={VIZ} seed={5} humor="neutro" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="VOCÊ RESPONDE" size={58} />,
    },
    {
      id: "5 tudo isso", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_nossa], punch: [{ at: c.t_nossa, s: 1.09 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Nossa!</Tx><Tx y={80} s={104}>Tudo isso?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.06} v={VIZ} seed={5} humor="espanto" olhar={0} fala braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="E ELE…" cor="red" size={62} />,
      flash: c.t_nossa,
    },
    {
      id: "6 o cliente escuta", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_escuta], punch: [{ at: c.t_escuta, s: 1.06 }],
      svg: (t) => (<><Personagem t={t} x={540} y={FLOOR} s={1.12} v={CLI} seed={2} humor="espanto" olhar={0} /><Pop t={t} at={t6} x={540} y={600}><g transform="scale(0.95)"><Cartao k="TUDO ISSO?" on={false} s={104} /></g></Pop></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="O CLIENTE ESCUTA" cor="red" size={58} />,
    },
    {
      id: "7 disfarça", a: t7, b: t8, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_disfarca], punch: [{ at: c.p_disfarca, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 610)"><Balao w={560} h={260} t={t} pontos bico={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={Math.sin(t * 7)} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="VOCÊ DISFARÇA" size={60} />,
    },
    {
      id: "8 coisa errada", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_errada], punch: [{ at: c.p_errada, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g transform="scale(0.98)"><Cartao k="TEM COISA ERRADA" on={false} s={68} /></g></Pop><Personagem t={t} x={290} y={FLOOR} s={0.96} v={CLI} seed={2} humor="bravo" olhar={0.5} /><Personagem t={t} x={790} y={FLOOR} s={0.96} v={VIZ} seed={5} humor="bravo" olhar={-0.5} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="OS DOIS PENSAM" cor="red" size={60} />,
    },
    {
      id: "9 não veio estragar", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_estragar], punch: [{ at: c.v_estragar, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 610)"><g transform="scale(0.98)"><Cartao k="ESTRAGAR?" on={false} s={112} /></g><X p={prog(t, c.v_estragar + 0.1, 0.25)} w={330} h={110} /></g><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIZ} seed={5} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ELE NÃO VEIO" size={60} />,
      flash: c.v_estragar + 0.1,
    },
    {
      id: "10 o dele", a: t10, b: t11, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.v_dele], punch: [{ at: c.v_dele, s: 1.07 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><g stroke={INK} strokeWidth={13}><path d="M-330 -150 Q0 -230 330 -150 Q420 0 330 140 Q0 220 -330 140 Q-420 0 -330 -150 Z" fill="#F4F4F2" /><circle cx={90} cy={232} r={28} fill="#F4F4F2" /><circle cx={126} cy={288} r={17} fill="#F4F4F2" /></g><Tx y={-20} s={92} cor={INK}>E o meu?</Tx><Tx y={86} s={92} cor={INK}>R$ ?</Tx></Pop><Personagem t={t} x={720} y={FLOOR} s={1.0} v={VIZ} seed={5} humor="feliz" olhar={-0.3} /><Personagem t={t} x={250} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.6} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="O QUE ELE QUER SABER" cor="green" size={52} />,
      flash: c.v_dele,
    },
    {
      id: "11 uma frase", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_frase], punch: [{ at: c.a_frase, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><g transform="scale(0.98)"><Cartao k="1 FRASE" on={true} s={136} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t11, 10, 150)} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="RESPONDA EM" cor="green" size={62} />,
    },
    {
      id: "12 o anúncio", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_anuncio], punch: [{ at: c.a_anuncio, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={620}><Anuncio on={1} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ESTÁ NO ANÚNCIO" cor="green" size={58} />,
    },
    {
      id: "13 passo aqui", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [t13 + 0.3], punch: [{ at: t13 + 0.3, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Passo aqui</Tx><Tx y={80} s={84}>quando terminar.</Tx></Balao></Pop><Personagem t={t} x={290} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} fala braco={110} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={VIZ} seed={5} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="E COMBINE" cor="green" size={60} />,
    },
    {
      id: "14 volte", a: t14, b: t15, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_volte], punch: [{ at: c.a_volte, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={610}><g transform="scale(0.98)"><Cartao k="O CLIENTE" on={true} s={120} /></g></Pop><Personagem t={t} x={290} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={110} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={CLI} seed={2} humor="neutro" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="VOLTE PARA" cor="green" size={62} />,
    },
    {
      id: "15 varanda", a: t15, b: t16, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_varanda], punch: [{ at: c.a_varanda, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={t15} x={540} y={625}><Varanda /></Pop><Personagem t={t} x={290} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} fala braco={140} /><Personagem t={t} x={800} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.2} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="VAMOS VER A VARANDA?" cor="green" size={50} />,
    },
    {
      id: "16 bata na porta", a: t16, b: t17, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_bata], punch: [{ at: c.a_bata, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(700 ${FLOOR})`}><Porta ab={0} s={0.92} /></g><Personagem t={t} x={300} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.7} braco={88 + 10 * Math.max(0, Math.sin((t - c.a_bata) * 16)) * (t > c.a_bata - 0.2 && t < c.a_bata + 0.8 ? 1 : 0)} />{t > c.a_bata - 0.1 && t < c.a_bata + 0.9 ? <g transform="translate(330 640)"><Tx y={0} s={76} cor="#F4F4F2">toc, toc</Tx></g> : null}</>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="DEPOIS DA VISITA" cor="green" size={56} />,
    },
    {
      id: "17 mostre", a: t17, b: t18, clima: "explicacao", vin: 0.8, push: 0.015, hits: [t17 + 0.3], punch: [{ at: t17 + 0.3, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t17} x={540} y={620}><Anuncio /></Pop><Personagem t={t} x={280} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={130} /><Personagem t={t} x={800} y={FLOOR} s={0.92} v={VIZ} seed={5} humor="feliz" olhar={-0.4} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="MOSTRE O ANÚNCIO" cor="green" size={56} />,
    },
    {
      id: "18 já pensou em vender", a: t18, b: t19, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_vender], punch: [{ at: c.a_vender, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={t18} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Já pensou</Tx><Tx y={80} s={104}>em vender?</Tx></Balao></Pop><Personagem t={t} x={280} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} fala braco={110} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={VIZ} seed={5} humor="espanto" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="E PERGUNTE" cor="green" size={62} />,
      flash: c.a_vender,
    },
    {
      id: "19 veio ver um", a: t19, b: t20, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.d_apartamento], punch: [{ at: c.d_apartamento, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(540 ${FLOOR})`}><Porta ab={1} s={0.9} /></g><Personagem t={t} x={270} y={FLOOR} s={0.9} v={CLI} seed={2} humor="feliz" olhar={0.7} /></>),
      selo: (t) => <Selo t={t} at={t19 + 0.02} texto="ELE VEIO VER UM" size={58} />,
    },
    {
      id: "20 o próximo", a: t20, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_proximo], punch: [{ at: c.d_proximo, s: 1.05 }],
      svg: (t) => (<><Holofote x={760} chao={FLOOR} w={640} cor={aa(1)} p={0.8 * prog(t, c.d_proximo - 0.3, 0.3)} /><g transform={`translate(280 ${FLOOR})`}><Porta ab={1} s={0.86} /></g><g transform={`translate(770 ${FLOOR})`}><Porta ab={prog(t, c.d_proximo - 0.3, 0.35, ease.out)} s={0.86} /></g><Personagem t={t} x={790} y={FLOOR} s={0.86} v={VIZ} seed={5} humor="feliz" olhar={-0.4} braco={140} /><Personagem t={t} x={480} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} /></>),
      selo: (t) => <Selo t={t} at={t20 + 0.02} texto="E ACHOU O PRÓXIMO?" cor="green" size={54} />,
      flash: c.d_proximo,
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
