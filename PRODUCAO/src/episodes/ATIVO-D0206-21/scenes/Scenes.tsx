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
 * ATIVO-D0206-21 — "A cadeira no quarto vazio" (grade 06/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * A cadeira → é desse tamanho? → quarto ou closet → o olho mede o resto → dobrável, de lado, lente normal, medida escrita → ele mede.
 * Quarto e medidas ilustrativos. Fontes na Parte A.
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
/** Cadeira comum vista de frente e de lado (pé em 0,0; ~200 de altura); `contorno` desenha só a linha. */
const Cad: React.FC<{ contorno?: boolean; cor?: string }> = ({ contorno = false, cor = A.hex }) => <g fill={contorno ? "none" : cor} stroke={contorno ? A.hex : INK} strokeWidth={contorno ? 13 : 12} strokeLinejoin="round" strokeLinecap="round" ><path d="M-54 -96 V-206 H-30 V-96 Z M54 -96 V-206 H30 V-96 Z" /><rect x={-54} y={-206} width={108} height={44} rx={8} /><path d="M-64 -104 H64 V-76 H-64 Z" /><path d="M-56 -76 H-34 V0 H-56 Z M56 -76 H34 V0 H56 Z" /></g>;
/** Quarto vazio em perspectiva (740 × 430); `cad` traz a cadeira, `med` mede a parede em cadeiras, `foto` põe a moldura branca, `d` = dúvida. */
export const Vazio: React.FC<{ cad?: number; med?: number; foto?: boolean; d?: number; cota?: number; estica?: number; queda?: number }> = ({ cad = 0, med = 0, foto = false, d = 0, cota = 0, estica = 0, queda = 0 }) => { const w = 250 - 110 * estica, h = 120 - 50 * estica; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill={foto ? "#F4F4F2" : "#6E7480"} /><svg x={-346} y={-191} width={692} height={foto && cota > 0.02 ? 300 : 382} viewBox="-346 -191 692 382" preserveAspectRatio="xMidYMid slice"><rect x={-346} y={-191} width={692} height={382} fill="#8E9096" strokeWidth={0} /><path d={`M${-w} ${h} H${w} L420 230 H-420 Z`} fill="#59606E" /><path d={`M${-w} ${-h - 20} H${w} V${h} H${-w} Z`} fill="#C9CDD4" /><path d={`M${-w} ${-h - 20} L-420 -260 M${w} ${-h - 20} L420 -260`} /><rect x={-w * 0.62} y={-h * 0.72} width={w * 0.62} height={h * 0.95} fill="#3A4A60" strokeWidth={10} /><path d={`M${-w * 0.31} ${-h * 0.72} V${h * 0.23}`} strokeWidth={8} />{med > 0.02 ? [-186, -62, 62, 186].map((x, i) => <g key={x} opacity={med > i / 4 ? 1 : 0} transform={`translate(${x} 122) scale(0.76)`}><Cad contorno /></g>) : null}{cad > 0.02 ? <g transform={`translate(158 ${148 - queda}) scale(1.02)`}><Cad /></g> : null}</svg>{foto && cota > 0.02 ? <Tx y={182} s={66} cor={INK}>{"3,00 x 2,80 m"}</Tx> : null}{d > 0.02 ? <g transform={`translate(0 6) scale(${d})`}><circle r={104} fill="#F4F4F2" /><Tx y={56} s={160} cor={DS.cor.alerta.fundo}>?</Tx></g> : null}</g>; };
/** Porta-malas aberto (740 × 430) com a cadeira dobrada entrando. */
export const Mala2: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#3A4A60" /><path d="M-364 172 H364 V209 H-364 Z" fill="#59606E" strokeWidth={0} /><path d="M-230 -180 H230 L250 -120 H-250 Z" fill="#C9CDD4" /><path d="M-270 -20 H270 V150 Q270 166 250 166 H-250 Q-270 166 -270 150 Z" fill="#C9CDD4" /><rect x={-220} y={-20} width={440} height={104} fill="#22252C" /><path d="M-240 -120 L-250 -20 M240 -120 L250 -20" /><circle cx={-216} cy={122} r={24} fill={DS.cor.alerta.fundo} strokeWidth={9} /><circle cx={216} cy={122} r={24} fill={DS.cor.alerta.fundo} strokeWidth={9} /><g transform={`translate(0 ${-250 * (1 - p)}) rotate(-90 0 20)`}><g fill={A.hex} strokeWidth={11}><rect x={-34} y={-170} width={26} height={340} rx={10} /><rect x={4} y={-170} width={26} height={340} rx={10} /><rect x={-40} y={-160} width={78} height={80} rx={10} /></g></g></g>;
/** Celular na altura do peito (740 × 430) com a linha verde. */
export const Peito: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#3A4A60" /><path d="M-364 170 H364 V209 H-364 Z" fill="#59606E" strokeWidth={0} /><g transform="translate(-190 0)"><path d="M-62 170 V-40 Q-62 -84 0 -84 Q62 -84 62 -40 V170 Z" fill="#2E4A80" /><circle cx={0} cy={-136} r={56} fill={DS.apoio.pele[1]} /><path d="M20 -26 L128 -26" strokeWidth={42} /><path d="M20 -26 L128 -26" strokeWidth={20} stroke="#2E4A80" /><rect x={122} y={-82} width={40} height={112} rx={10} fill="#22252C" /></g><path d={`M-20 -26 H${-20 + 230 * p}`} stroke={A.hex} strokeWidth={13} strokeDasharray="28 20" /><g transform="translate(262 170) scale(1.0)"><Cad /></g></g>;
/** Escolha da lente (740 × 430). */
export const Lente2: React.FC<{ boa: number; ruim: number }> = ({ boa, ruim }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-370} y={-215} width={740} height={430} rx={52} fill="#22252C" />{([["1x", -170, boa, A.hex, DS.cor.acento.ink], ["0,5x", 170, ruim, DS.cor.alerta.fundo, "#F4F4F2"]] as [string, number, number, string, string][]).map(([x, a, on, cor, tx]) => <g key={x}><circle cx={a} cy={0} r={140} fill={on > 0.5 ? cor : "#59606E"} /><Tx x={a} y={34} s={100} cor={on > 0.5 ? tx : "#F4F4F2"}>{x}</Tx></g>)}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_foto - 0.6;
  const t3 = c.t_fotografou - 0.4;
  const t4 = c.t_janela - 0.6;
  const t5 = c.t_pintado - 0.9;
  const t6 = c.t_tamanho - 1.5;
  const t7 = c.p_chato - 0.75;
  const t8 = c.p_comparar - 1.5;
  const t9 = c.p_quarto - 0.5;
  const t10 = c.p_closet - 0.6;
  const t11 = c.v_tamanho - 1.1;
  const t12 = c.v_olho - 1.5;
  const t13 = c.a_dobravel - 0.8;
  const t14 = c.a_lado - 0.9;
  const t15 = c.a_janela - 0.8;
  const t16 = c.a_peito - 1.3;
  const t17 = c.a_normal - 0.6;
  const t18 = c.a_aberta - 0.6;
  const t19 = c.a_medida - 0.8;
  const t20 = c.d_adivinha - 1.5;
  const t21 = c.d_mede - 0.95;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a cadeira cai", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.015, hits: [c.h_cadeira], punch: [{ at: c.h_cadeira, s: 1.06 }],
      svg: (t) => (<><g transform="translate(540 630)"><Vazio cad={1} queda={260 * (1 - prog(t, c.h_cadeira - 0.4, 0.35, ease.in))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="UMA CADEIRA" cor="green" size={66} />,
      flash: c.h_cadeira - 0.05,
    },
    {
      id: "2 antes da foto", a: t2, b: t3, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.h_foto], punch: [{ at: c.h_foto, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 630)"><Vazio cad={1} foto /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={140} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ANTES DA FOTO" cor="green" size={62} />,
    },
    {
      id: "3 fotografou o piso", a: t3, b: t4, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_fotografou], punch: [{ at: c.t_fotografou, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Vazio foto /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="VOCÊ FOTOGRAFOU" size={60} />,
    },
    {
      id: "4 a janela", a: t4, b: t5, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_janela], punch: [{ at: c.t_janela, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Vazio foto /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.4} braco={gesto(t, t4, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="PISO, PAREDE, JANELA" size={54} />,
    },
    {
      id: "5 tudo pintado", a: t5, b: t6, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_pintado], punch: [{ at: c.t_pintado, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={610}><g transform="scale(0.98)"><Cartao k="TUDO LIMPO" on={true} s={104} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="E PINTADO" cor="green" size={64} />,
    },
    {
      id: "6 é desse tamanho", a: t6, b: t7, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.t_tamanho], punch: [{ at: c.t_tamanho, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Mas é desse</Tx><Tx y={80} s={96}>tamanho?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="E ELE PERGUNTA" size={62} />,
    },
    {
      id: "7 não é chato", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_chato], punch: [{ at: c.p_chato, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><g transform="scale(0.98)"><Cartao k="ELE NÃO É CHATO" on={false} s={74} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="CALMA" size={66} />,
    },
    {
      id: "8 nada para comparar", a: t8, b: t9, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_comparar], punch: [{ at: c.p_comparar, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Vazio foto d={prog(t, c.p_comparar - 0.3, 0.15, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="COMPARAR COM O QUÊ?" size={54} />,
    },
    {
      id: "9 pode ser um quarto", a: t9, b: t10, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.p_quarto], punch: [{ at: c.p_quarto, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><g transform="scale(0.98)"><Cartao k="UM QUARTO?" on={false} s={98} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={-0.6} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="PODE SER" size={64} />,
    },
    {
      id: "10 pode ser um closet", a: t10, b: t11, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_closet], punch: [{ at: c.p_closet, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><g transform="scale(0.98)"><Cartao k="UM CLOSET?" on={false} s={104} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="espanto" olhar={0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="OU PODE SER" cor="red" size={64} />,
    },
    {
      id: "11 todo mundo sabe", a: t11, b: t12, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_tamanho], punch: [{ at: c.v_tamanho, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 630)"><Vazio cad={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ISTO TODO MUNDO CONHECE" cor="green" size={48} />,
    },
    {
      id: "12 o olho mede", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.v_olho], punch: [{ at: c.v_olho, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Vazio med={prog(t, c.v_olho - 0.6, 0.9, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="O OLHO MEDE" cor="green" size={66} />,
    },
    {
      id: "13 dobrável", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_dobravel], punch: [{ at: c.a_dobravel, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Mala2 p={prog(t, c.a_dobravel - 0.3, 0.6, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="NO PORTA-MALAS" cor="green" size={62} />,
    },
    {
      id: "14 de lado", a: t14, b: t15, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_lado], punch: [{ at: c.a_lado, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Vazio cad={1} foto /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={140} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="DE LADO" cor="green" size={68} />,
    },
    {
      id: "15 janela livre", a: t15, b: t16, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_janela], punch: [{ at: c.a_janela, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t15} x={540} y={610}><g transform="scale(0.98)"><Cartao k="JANELA LIVRE" on={true} s={90} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="SEM TAMPAR" cor="green" size={64} />,
    },
    {
      id: "16 altura do peito", a: t16, b: t17, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_peito], punch: [{ at: c.a_peito, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Peito p={prog(t, c.a_peito - 0.5, 0.5, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={90} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="NA ALTURA DO PEITO" cor="green" size={54} />,
    },
    {
      id: "17 lente normal", a: t17, b: t18, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_normal], punch: [{ at: c.a_normal, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Lente2 boa={prog(t, c.a_normal - 0.2, 0.05)} ruim={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="LENTE NORMAL" cor="green" size={62} />,
    },
    {
      id: "18 a aberta estica", a: t18, b: t19, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_aberta], punch: [{ at: c.a_aberta, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 630)"><Vazio cad={1} foto estica={prog(t, c.a_aberta - 0.2, 0.5, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="A ABERTA ESTICA TUDO" cor="red" size={54} />,
    },
    {
      id: "19 a medida", a: t19, b: t20, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_medida], punch: [{ at: c.a_medida, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Vazio cad={1} foto cota={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t19 + 0.02} texto="E ESCREVA A MEDIDA" cor="green" size={56} />,
    },
    {
      id: "20 sem cadeira", a: t20, b: t21, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.d_adivinha], punch: [{ at: c.d_adivinha, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Vazio foto d={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t20 + 0.02} texto="SEM CADEIRA" size={62} />,
    },
    {
      id: "21 com cadeira", a: t21, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_mede], punch: [{ at: c.d_mede, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 630)"><Vazio cad={1} foto cota={1} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={160} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t21 + 0.02} texto="COM CADEIRA, ELE MEDE" cor="green" size={54} />,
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
