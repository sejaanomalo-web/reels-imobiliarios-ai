import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0129-10 — "Tem uma câmera na sala" (grade 29/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O cliente aponta para o teto → o proprietário assistindo do sofá → o que ele já ouviu → o corretor também não sabia → três perguntas ao
 * pegar a chave, o aviso na porta e o preço lá fora. Situação ilustrativa.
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
const DONO = { ...VIS.lider, terno: "#3A4A60", sombraTerno: "#2C3A4C" };
const RED = DS.cor.alerta.fundo;
/** Porta do apartamento (base no chão, centro em 0); `ab` abre a folha. */
const Porta: React.FC<{ ab: number; s?: number }> = ({ ab, s = 1 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-235} y={-1010} width={470} height={1010} rx={10} fill="#8E9096" /><rect x={-190} y={-965} width={380} height={965} fill="#22252C" /><g transform={`translate(-190 0) skewY(${-7 * ab}) scale(${1 - 0.78 * ab} 1)`}><rect x={0} y={-965} width={380} height={965} fill="#59606E" /><rect x={56} y={-890} width={268} height={330} rx={10} fill="none" strokeWidth={9} /><circle cx={330} cy={-470} r={22} fill={A.hex} /></g><rect x={-70} y={-1000} width={140} height={2} opacity={0} /></g>;
/** Câmera de teto (base em 0, cúpula para baixo); `on` acende o olho. */
export const Cam: React.FC<{ on: number; s?: number; dir?: number }> = ({ on, s = 1, dir = 0 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-150} y={-70} width={300} height={62} rx={20} fill="#C9CDD4" /><path d="M-122 -8 H122 A122 122 0 0 1 -122 -8 Z" fill="#F4F4F2" /><circle cx={dir * 30} cy={46} r={50} fill="#22252C" /><circle cx={dir * 40} cy={48} r={22} fill={on > 0.5 ? RED : "#59606E"} strokeWidth={8} /><circle cx={dir * 40 - 8} cy={40} r={6} fill="#F4F4F2" stroke="none" /></g>;
/** Celular do proprietário mostrando a visita (560 × 330). */
const Vivo: React.FC<{ t: number }> = ({ t }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-390} y={-215} width={780} height={430} rx={54} fill="#22252C" /><rect x={-350} y={-176} width={700} height={352} rx={26} fill="#3A4A60" strokeWidth={8} /><path d="M-350 90 H350" strokeWidth={8} /><rect x={-300} y={-70} width={210} height={160} rx={12} fill="#8E9096" strokeWidth={9} />{[60, 210].map((x, i) => <g key={x} transform={`translate(${x + 8 * Math.sin(t * 2 + i * 2)} 0)`}><circle cx={0} cy={-32} r={40} fill={DS.apoio.pele[0]} strokeWidth={9} /><path d="M-52 128 V60 Q-52 18 0 18 Q52 18 52 60 V128 Z" fill={i ? "#59606E" : "#2C3A4C"} strokeWidth={9} /></g>)}<circle cx={-300} cy={-128} r={18} fill={RED} strokeWidth={6} opacity={Math.sin(t * 6) > 0 ? 1 : 0.25} /><text x={-268} y={-110} fontFamily={F.sans} fontWeight={800} fontSize={52} fill="#F4F4F2" stroke="none">ao vivo</text></g>;
/** Sofá de frente (base em 0). */
const Sofa: React.FC = () => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-330} y={-330} width={660} height={250} rx={50} fill="#59606E" /><rect x={-400} y={-240} width={130} height={240} rx={44} fill="#6E7480" /><rect x={270} y={-240} width={130} height={240} rx={44} fill="#6E7480" /></g>;
/** Molho de chaves. */
const Chaves: React.FC = () => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><circle cx={0} cy={-90} r={80} fill="none" stroke={INK} strokeWidth={40} /><circle cx={0} cy={-90} r={80} fill="none" stroke="#C9CDD4" strokeWidth={16} /><g transform="rotate(16)"><path d="M-26 -20 H26 V150 L0 180 L-26 150 Z" fill="#F4F4F2" /><path d="M26 60 H56 V90 H26 M26 110 H48 V138 H26" fill="#F4F4F2" /></g><g transform="rotate(-24)"><path d="M-26 -20 H26 V130 L0 160 L-26 130 Z" fill={A.hex} /><path d="M-26 50 H-56 V80 H-26" fill={A.hex} /></g></g>;
/** Três perguntas da chave; cada `k` marca uma. */
const Tres: React.FC<{ it: [string, number][] }> = ({ it }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-385} y={-215} width={770} height={430} rx={26} fill="#F4F4F2" />{it.map(([k, p], i) => <g key={k} transform={`translate(0 ${-138 + i * 138})`}><rect x={-345} y={-42} width={84} height={84} rx={14} fill={p > 0.5 ? A.hex : "#F4F4F2"} strokeWidth={9} />{p > 0.5 ? <path d="M-326 0 l20 22 l40 -44" fill="none" stroke={DS.cor.acento.ink} strokeWidth={15} strokeLinecap="round" /> : null}<text x={-230} y={25} fontFamily={F.sans} fontWeight={800} fontSize={74} fill={p > 0.5 ? INK : "#8E9096"} stroke="none">{k}</text></g>)}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_camera - 0.75;
  const t3 = c.t_sofa - 0.95;
  const t4 = c.t_proprietario + 0.65;
  const t5 = c.p_cozinha - 1.5;
  const t6 = c.p_quinhentos - 1.1;
  const t7 = c.p_som - 0.85;
  const t8 = c.p_som + 0.55;
  const t9 = c.v_sabia - 1.75;
  const t10 = c.v_sabia - 0.55;
  const t11 = c.a_chave - 1.0;
  const t12 = c.a_camera - 0.45;
  const t13 = c.a_desligar + 1.35;
  const t14 = c.a_porta - 0.95;
  const t15 = c.a_porta + 0.55;
  const t16 = c.a_preco - 0.4;
  const t17 = c.d_casa - 1.0;
  const t18 = c.d_cliente - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 aponta para o teto", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_teto], punch: [{ at: c.h_teto, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 510)"><Cam on={prog(t, c.h_teto + 0.2, 0.15)} s={1.15} dir={0} /></g><Personagem t={t} x={330} y={FLOOR} s={0.96} v={CLI} seed={2} humor="neutro" olhar={0.4} braco={gesto(t, c.h_teto - 0.45, 12, 172)} /><Personagem t={t} x={800} y={FLOOR} s={0.9} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.5} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="NO MEIO DA VISITA" size={58} />,
    },
    {
      id: "2 uma câmera", a: t2, b: t3, clima: "evento", vin: 0.8, push: 0.015, hits: [c.h_camera], punch: [{ at: c.h_camera, s: 1.08 }],
      svg: (t) => (<><g transform="translate(540 560)"><Cam on={1} s={1.75} dir={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ISSO É UMA CÂMERA?" cor="red" size={56} />,
      flash: c.h_camera,
    },
    {
      id: "3 o sofá", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_sofa], punch: [{ at: c.t_sofa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={630}><Vivo t={t} /></Pop><g transform={`translate(540 ${FLOOR})`}><Sofa /></g><Personagem t={t} x={540} y={FLOOR} s={0.86} v={DONO} seed={5} humor="feliz" olhar={0} braco={110} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="DO OUTRO LADO" size={58} />,
    },
    {
      id: "4 assistindo", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [t4 + 0.4], punch: [{ at: t4 + 0.4, s: 1.06 }],
      svg: (t) => (<><g transform="translate(540 630)"><Vivo t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={1.04} v={DONO} seed={5} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ELE VÊ TUDO" cor="red" size={62} />,
    },
    {
      id: "5 a cozinha", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_cozinha], punch: [{ at: c.p_cozinha, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Que cozinha</Tx><Tx y={80} s={100}>feia!</Tx></Balao></Pop><Personagem t={t} x={300} y={FLOOR} s={0.96} v={CLI} seed={2} humor="feliz" olhar={0.5} fala braco={110} /><Personagem t={t} x={800} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="O CLIENTE JÁ DISSE" size={54} />,
    },
    {
      id: "6 quinhentos", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_quinhentos], punch: [{ at: c.p_quinhentos, s: 1.07 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Pago até</Tx><Tx y={80} s={92}>500 mil.</Tx></Balao></Pop><Personagem t={t} x={300} y={FLOOR} s={0.96} v={CLI} seed={2} humor="feliz" olhar={0.5} fala braco={150} /><Personagem t={t} x={800} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="E DISSE MAIS" cor="red" size={60} />,
      flash: c.p_quinhentos,
    },
    {
      id: "7 grava som", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_som], punch: [{ at: c.p_som, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 560)"><Cam on={1} s={1.6} dir={0} /></g><g fill="none" stroke={RED} strokeWidth={16} strokeLinecap="round">{[1, 2, 3].map((i) => <g key={i} opacity={prog(t, c.p_som - 0.2 + i * 0.12, 0.15)}><path d={`M${300 - i * 46} ${520 - i * 14} Q${262 - i * 52} 590 ${300 - i * 46} ${660 + i * 14}`} /><path d={`M${780 + i * 46} ${520 - i * 14} Q${818 + i * 52} 590 ${780 + i * 46} ${660 + i * 14}`} /></g>)}</g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="SE GRAVA SOM…" cor="red" size={60} />,
    },
    {
      id: "8 ouviu os dois", a: t8, b: t9, clima: "conflito", vin: 0.8, push: 0.015, hits: [t8 + 0.4], punch: [{ at: t8 + 0.4, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={t8} x={310} y={600}><g transform="scale(0.62)"><Cartao k="FEIA" on={false} s={120} /></g></Pop><Pop t={t} at={t8 + 0.25} x={770} y={600}><g transform="scale(0.62)"><Cartao k="500" on={false} s={120} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.04} v={DONO} seed={5} humor="bravo" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="O DONO OUVIU OS DOIS" cor="red" size={50} />,
    },
    {
      id: "9 o pior", a: t9, b: t10, clima: "tensao", vin: 0.8, push: 0.015, hits: [t9 + 0.3], punch: [{ at: t9 + 0.3, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 500)"><Cam on={1} s={1.1} dir={0} /></g><Personagem t={t} x={290} y={FLOOR} s={0.96} v={CLI} seed={2} humor="bravo" olhar={0.6} /><Personagem t={t} x={790} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={Math.sin(t * 6)} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="E O PIOR" size={64} />,
    },
    {
      id: "10 você não sabia", a: t10, b: t11, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_sabia], punch: [{ at: c.v_sabia, s: 1.08 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NEM VOCÊ SABIA" on={false} s={78} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.08} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="ADIVINHA?" cor="red" size={62} />,
      flash: c.v_sabia,
    },
    {
      id: "11 a chave", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_chave], punch: [{ at: c.a_chave, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={600}><g transform="scale(1.15)"><Chaves /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t11, 10, 150)} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="AO PEGAR A CHAVE" cor="green" size={56} />,
    },
    {
      id: "12 três perguntas", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_camera, c.a_som, c.a_desligar], punch: [{ at: c.a_camera, s: 1.02 }, { at: c.a_som, s: 1.02 }, { at: c.a_desligar, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 640)"><Tres it={[["Tem câmera?", prog(t, c.a_camera - 0.1, 0.15)], ["Grava som?", prog(t, c.a_som - 0.1, 0.15)], ["Dá pra desligar?", prog(t, c.a_desligar - 0.1, 0.15)]]} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="3 PERGUNTAS" cor="green" size={62} />,
    },
    {
      id: "13 ficou ligada", a: t13, b: t14, clima: "dilema", vin: 0.8, push: 0.015, hits: [t13 + 0.4], punch: [{ at: t13 + 0.4, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 560)"><Cam on={1} s={1.5} dir={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="FICOU LIGADA?" size={60} />,
    },
    {
      id: "14 na porta", a: t14, b: t15, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_porta], punch: [{ at: c.a_porta, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(800 ${FLOOR})`}><Porta ab={0} s={0.92} /></g><Personagem t={t} x={480} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} fala braco={110} /><Personagem t={t} x={200} y={FLOOR} s={0.86} v={CLI} seed={2} humor="espanto" olhar={0.6} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="AVISE NA PORTA" cor="green" size={60} />,
    },
    {
      id: "15 a gente olha", a: t15, b: t16, clima: "explicacao", vin: 0.8, push: 0.015, hits: [t15 + 0.6], punch: [{ at: t15 + 0.6, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t15} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={88}>Aqui dentro,</Tx><Tx y={80} s={88}>a gente olha.</Tx></Balao></Pop><Personagem t={t} x={290} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} fala braco={110} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={CLI} seed={2} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="E COMBINE" cor="green" size={62} />,
    },
    {
      id: "16 preço lá fora", a: t16, b: t17, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_preco], punch: [{ at: c.a_preco, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={t16} x={540} y={610}><g transform="scale(0.98)"><Cartao k="PREÇO: LÁ FORA" on={true} s={78} /></g></Pop><Personagem t={t} x={290} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={CLI} seed={2} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="A REGRA" cor="green" size={64} />,
      flash: c.a_preco,
    },
    {
      id: "17 a câmera cuida da casa", a: t17, b: t18, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.d_casa], punch: [{ at: c.d_casa, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 560)"><Cam on={1} s={1.6} dir={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={DONO} seed={5} humor="feliz" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="CUIDA DA CASA" size={60} />,
    },
    {
      id: "18 você cuida do cliente", a: t18, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_cliente], punch: [{ at: c.d_cliente, s: 1.05 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Pop t={t} at={t18} x={540} y={610}><g transform="scale(1.0)"><Cartao k="O CLIENTE" on={true} s={120} /></g></Pop><Personagem t={t} x={290} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={150} /><Personagem t={t} x={800} y={FLOOR} s={0.94} v={CLI} seed={2} humor="feliz" olhar={-0.5} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="VOCÊ CUIDA DELE" cor="green" size={58} />,
      flash: c.d_cliente,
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
