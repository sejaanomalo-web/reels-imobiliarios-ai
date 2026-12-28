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
 * ATIVO-D0207-21 — "Deixe o cliente trancar a porta" (grade 07/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Quem tranca hoje é você → só de tocar já parece dele → a chave → pode trancar para mim? → dono tranca a porta.
 * Desenhos ilustrativos. Fonte da pesquisa na Parte A.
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
const AZUL = "#2E4A80", CINZA = "#6E7480";
/** Chave de lado (centro em 0, ~430 de largura). */
const Chav: React.FC<{ cor?: string }> = ({ cor = "#C9CDD4" }) => <g><path d="M-60 -26 H210 V26 H186 V70 H150 V26 H122 V56 H88 V26 H-60 Z" fill={cor} /><circle cx={-120} cy={0} r={88} fill={cor} /><circle cx={-136} cy={0} r={30} fill="#3A4A60" /></g>;
/** Punho que vem da direita, com a manga `cor`. */
const Punho2: React.FC<{ cor: string; pele: string }> = ({ cor, pele }) => <g><path d="M66 -48 L340 -64 V68 L66 50 Z" fill={cor} /><rect x={-72} y={-74} width={150} height={150} rx={50} fill={pele} />{[-34, 6, 44].map((y) => <path key={y} d={`M-68 ${y} H-14`} strokeWidth={9} />)}</g>;
/** Fechadura de perto (740 × 430): `g` 0 a 1 gira a chave e empurra o trinco; `dele` 1 = mão do cliente. */
export const Fecha3: React.FC<{ g: number; dele?: boolean; mao?: boolean }> = ({ g, dele = false, mao = true }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#59606E" /><rect x={-190} y={-208} width={553} height={416} fill="#8E9096" /><rect x={-364} y={-208} width={132} height={416} fill="#3A4A60" /><rect x={-196 - 96 * g} y={-34} width={120} height={68} rx={10} fill={g > 0.9 ? A.hex : "#C9CDD4"} /><rect x={-190} y={-60} width={34} height={120} fill="#59606E" strokeWidth={9} /><circle cx={30} cy={0} r={112} fill="#C9CDD4" /><g transform={`translate(30 0) rotate(${90 * g})`}><rect x={-26} y={-92} width={52} height={184} rx={24} fill={g > 0.9 ? A.hex : "#F4F4F2"} /><circle cy={-54} r={13} fill="#22252C" strokeWidth={6} /></g>{mao ? <svg x={-364} y={-209} width={728} height={418} viewBox="-364 -209 728 418"><g transform={`translate(${168 - 6 * g} ${14 + 22 * Math.sin(g * Math.PI)}) rotate(${-14 + 20 * g})`}><Punho2 cor={dele ? CINZA : AZUL} pele={DS.apoio.pele[dele ? 1 : 0]} /></g></svg> : null}</g>;
/** Interruptor e lâmpada (740 × 430). */
export const Luz2: React.FC<{ on: number }> = ({ on }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill={on > 0.5 ? "#8E9096" : "#22252C"} /><path d="M-150 -209 V-120" strokeWidth={12} stroke={on > 0.5 ? INK : "#59606E"} /><path d="M-240 -10 Q-230 -120 -150 -120 Q-70 -120 -60 -10 Z" fill="#59606E" /><circle cx={-150} cy={24} r={44} fill={on > 0.5 ? "#F4F4F2" : "#3A4A60"} />{on > 0.5 ? <path d="M-240 80 L-276 122 M-150 98 V152 M-60 80 L-24 122" stroke="#F4F4F2" strokeWidth={15} /> : null}<rect x={120} y={-90} width={136} height={190} rx={20} fill="#F4F4F2" /><rect x={156} y={on > 0.5 ? -62 : 6} width={64} height={66} rx={10} fill={on > 0.5 ? A.hex : "#8E9096"} /></g>;
/** Chave entrando no bolso (740 × 430). */
export const Bolso: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill={AZUL} /><svg x={-364} y={-209} width={728} height={410} viewBox="-364 -209 728 410"><g transform={`translate(0 ${-110 + 110 * p}) rotate(90) scale(0.92)`}><Chav /></g></svg><path d="M-190 -10 H190 V150 Q190 209 130 209 H-130 Q-190 209 -190 150 Z" fill="#26406F" /><path d="M-160 22 H160" stroke="#C9CDD4" strokeWidth={9} strokeDasharray="26 20" /></g>;
/** Caneca que acende quando a mão encosta (740 × 430). */
export const Toque: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#3A4A60" /><path d="M-364 140 H364 V209 H-364 Z" fill="#59606E" strokeWidth={0} />{p > 0.9 ? <circle cx={-110} cy={20} r={170} fill={aa(0.25)} strokeWidth={0} /> : null}<path d="M-210 -90 H-20 V110 Q-20 140 -50 140 H-180 Q-210 140 -210 110 Z" fill={p > 0.9 ? A.hex : "#F4F4F2"} /><path d="M-210 -50 H-250 Q-290 -50 -290 0 V20 Q-290 70 -250 70 H-210" fill="none" strokeWidth={26} /><svg x={-364} y={-209} width={728} height={418} viewBox="-364 -209 728 418"><g transform={`translate(${56 + 200 * (1 - p)} 26)`}><Punho2 cor={CINZA} pele={DS.apoio.pele[1]} /></g></svg></g>;
/** Chave grande acesa (740 × 430). */
export const Dona: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#3A4A60" /><circle r={190} fill={aa(0.22 * p)} strokeWidth={0} /><g transform={`translate(-60 0) scale(${1.1 + 0.25 * p})`}><Chav cor={p > 0.5 ? A.hex : "#C9CDD4"} /></g></g>;
/** A chave passa de mão (740 × 430): `p` 0 = com o corretor, 1 = com o cliente. */
export const Passa: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#59606E" /><g transform={`translate(${-120 + 240 * p} ${-30 - 60 * Math.sin(p * Math.PI)}) scale(0.72)`}><Chav cor={A.hex} /></g><svg x={-364} y={-209} width={728} height={418} viewBox="-364 -209 728 418"><g transform="translate(-196 70) scale(-1 1)"><Punho2 cor={AZUL} pele={DS.apoio.pele[0]} /></g><g transform="translate(196 70)"><Punho2 cor={CINZA} pele={DS.apoio.pele[1]} /></g></svg></g>;
/** Maçaneta sendo testada (740 × 430). */
export const Macan: React.FC<{ t: number }> = ({ t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#8E9096" /><rect x={-150} y={-150} width={110} height={300} rx={26} fill="#C9CDD4" /><circle cx={-95} cy={92} r={20} fill="#22252C" strokeWidth={8} /><g transform={`translate(-95 -40) rotate(${7 + 7 * Math.sin(t * 13)})`}><rect x={-30} y={-28} width={330} height={56} rx={28} fill="#F4F4F2" /><svg x={-20} y={-140} width={420} height={280} viewBox="-20 -140 420 280"><g transform="translate(180 4)"><Punho2 cor={CINZA} pele={DS.apoio.pele[1]} /></g></svg></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_voce - 1.2;
  const t3 = c.t_luz - 0.55;
  const t4 = c.t_luz + 0.55;
  const t5 = c.t_bolso - 0.75;
  const t6 = c.t_vazia - 1.2;
  const t7 = c.p_pesquisa - 0.5;
  const t8 = c.p_tocar - 0.65;
  const t9 = c.p_dela - 1.6;
  const t10 = c.v_dono - 1.5;
  const t11 = c.a_entregue - 0.6;
  const t12 = c.a_trancar - 0.55;
  const t13 = c.a_espere - 0.35;
  const t14 = c.a_macaneta - 0.6;
  const t15 = c.a_noite - 2.1;
  const t16 = c.a_historia - 0.8;
  const t17 = c.a_volta - 1.1;
  const t18 = c.d_embora - 0.9;
  const t19 = Math.max(c.d_dono - 0.3, c.d_embora + 0.3);
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 deixe ele trancar", a: 0, b: t2, clima: "evento", vin: 0.8, push: 0.015, hits: [c.h_visita, c.h_trancar], punch: [{ at: c.h_visita, s: 1.03 }, { at: c.h_trancar, s: 1.03 }],
      svg: (t) => (<><g transform="translate(540 630)"><Fecha3 dele g={prog(t, c.h_trancar - 0.3, 0.5, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="DEIXE ELE TRANCAR" cor="green" size={60} />,
      flash: c.h_visita - 0.05,
    },
    {
      id: "2 hoje é você", a: t2, b: t3, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_voce], punch: [{ at: c.t_voce, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 630)"><Fecha3 g={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="HOJE, É VOCÊ" size={62} />,
    },
    {
      id: "3 apaga a luz", a: t3, b: t4, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_luz], punch: [{ at: c.t_luz, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Luz2 on={t < c.t_luz - 0.05 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="APAGA A LUZ" size={62} />,
    },
    {
      id: "4 gira a chave", a: t4, b: t5, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_luz + 0.95], punch: [{ at: c.t_luz + 0.95, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Fecha3 g={prog(t, c.t_luz + 0.75, 0.4, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t4, 12, 140)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="GIRA A CHAVE" size={62} />,
    },
    {
      id: "5 guarda no bolso", a: t5, b: t6, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_bolso], punch: [{ at: c.t_bolso, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Bolso p={prog(t, c.t_bolso - 0.4, 0.4, ease.in)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={120} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="GUARDA NO BOLSO" size={60} />,
    },
    {
      id: "6 de mão vazia", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_vazia], punch: [{ at: c.t_vazia, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><g transform="scale(0.98)"><Cartao k="DE MÃO VAZIA" on={false} s={92} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="E ELE OLHA" cor="red" size={64} />,
    },
    {
      id: "7 a pesquisa", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_pesquisa], punch: [{ at: c.p_pesquisa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={610}><g transform="scale(0.98)"><Cartao k="2009" on={false} s={190} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="UMA PESQUISA" size={62} />,
    },
    {
      id: "8 só de tocar", a: t8, b: t9, clima: "evento", vin: 0.8, push: 0.015, hits: [c.p_tocar], punch: [{ at: c.p_tocar, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Toque p={prog(t, c.p_tocar - 0.3, 0.4, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={110} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="SÓ DE TOCAR" cor="green" size={64} />,
    },
    {
      id: "9 um pouco dela", a: t9, b: t10, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.p_dela], punch: [{ at: c.p_dela, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={108}>Já é um</Tx><Tx y={80} s={108}>pouco meu.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="A PESSOA SENTE" cor="green" size={62} />,
    },
    {
      id: "10 a chave", a: t10, b: t11, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_dono, c.v_chave], punch: [{ at: c.v_dono, s: 1.02 }, { at: c.v_chave, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 630)"><Dona p={prog(t, c.v_chave - 0.3, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="COISA DE DONO" cor="green" size={64} />,
    },
    {
      id: "11 entregue", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_entregue], punch: [{ at: c.a_entregue, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 630)"><Passa p={prog(t, c.a_entregue - 0.25, 0.5, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={110} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ENTREGUE" cor="green" size={66} />,
    },
    {
      id: "12 pode trancar", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_trancar], punch: [{ at: c.a_trancar, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Pode trancar</Tx><Tx y={80} s={96}>para mim?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="E DIGA" cor="green" size={66} />,
    },
    {
      id: "13 espere", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_gira], punch: [{ at: c.a_gira, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Fecha3 dele g={prog(t, c.a_gira - 0.25, 0.45, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={120} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="E ESPERE" cor="green" size={64} />,
    },
    {
      id: "14 testa a maçaneta", a: t14, b: t15, clima: "evento", vin: 0.8, push: 0.015, hits: [c.a_macaneta], punch: [{ at: c.a_macaneta, s: 1.04 }],
      svg: (t) => (<><g transform="translate(540 630)"><Macan t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="ELE TESTA. E OLHA DE NOVO" size={48} />,
    },
    {
      id: "15 quem tranca à noite", a: t15, b: t16, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_noite], punch: [{ at: c.a_noite, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t15} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Quem tranca</Tx><Tx y={80} s={104}>à noite?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="NA SUA CASA…" size={62} />,
    },
    {
      id: "16 a história", a: t16, b: t17, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_historia], punch: [{ at: c.a_historia, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t16} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>É o meu pai.</Tx><Tx y={80} s={96}>Três vezes!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="ESCUTE A HISTÓRIA" cor="green" size={58} />,
    },
    {
      id: "17 chave de volta", a: t17, b: t18, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_volta], punch: [{ at: c.a_volta, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 630)"><Passa p={1 - prog(t, c.a_volta - 0.5, 0.5, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={110} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="E PEGUE DE VOLTA" cor="green" size={60} />,
    },
    {
      id: "18 visitante vai embora", a: t18, b: t19, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.d_embora], punch: [{ at: c.d_embora, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t18} x={540} y={610}><g transform="scale(0.98)"><Cartao k="TCHAU!" on={false} s={160} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="neutro" olhar={0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="VISITANTE VAI EMBORA" size={56} />,
    },
    {
      id: "19 dono tranca", a: t19, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_dono + 0.3], punch: [{ at: c.d_dono + 0.3, s: 1.03 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 630)"><Fecha3 dele g={prog(t, c.d_dono + 0.05, 0.4, ease.inOut)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0.6} braco={160} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t19 + 0.02} texto="DONO TRANCA A PORTA" cor="green" size={56} />,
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
