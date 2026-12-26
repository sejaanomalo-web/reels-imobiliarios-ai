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
 * ATIVO-D0121-10 — "Já pode anunciar" (grade 21/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * As nove fotos das onze da noite → clarão, dedo e teto → a resposta atravessada → cinco da varanda e nenhuma do banheiro →
 * duas perguntas e um dia claro. Situação ilustrativa.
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
const DONO = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
const RED = DS.cor.alerta.fundo;
const X: React.FC<{ p: number; w?: number; h?: number }> = ({ p, w = 150, h = 130 }) => p < 0.02 ? null : <g fill="none" strokeLinecap="round">{[[INK, 46], [RED, 28]].map(([cor, e]) => <path key={String(cor)} d={`M${-w} ${-h} L${-w + 2 * w * p} ${-h + 2 * h * p} M${w} ${-h} L${w - 2 * w * p} ${-h + 2 * h * p}`} stroke={String(cor)} strokeWidth={Number(e)} />)}</g>;
/** Celular de frente com a conversa; `pts` = pontinhos (0–1), `msg` = linhas do balão. */
const Cel: React.FC<{ t: number; pts?: number; msg?: string[]; fs?: number; verde?: boolean; st?: string }> = ({ t, pts = 0, msg, fs = 60, verde = false, st = "" }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-400} y={-225} width={800} height={450} rx={60} fill="#22252C" /><rect x={-366} y={-192} width={732} height={384} rx={34} fill="#3A4A60" strokeWidth={8} /><path d="M-366 -110 H366" strokeWidth={6} /><circle cx={-310} cy={-150} r={24} fill="#C9CDD4" strokeWidth={6} /><text x={-268} y={-136} fontFamily={F.sans} fontWeight={700} fontSize={42} fill="#F4F4F2" strokeWidth={0}>Dono</text>{st ? <text x={340} y={-136} textAnchor="end" fontFamily={F.sans} fontWeight={700} fontSize={38} fill={pts > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={0}>{st}</text> : null}
  {pts > 0.02 ? <g opacity={pts} transform="translate(0 45)"><rect x={-200} y={-80} width={400} height={160} rx={70} fill="#F4F4F2" strokeWidth={10} />{[0, 1, 2].map((i) => <circle key={i} cx={-96 + i * 96} cy={-26 * Math.max(0, Math.sin(t * 7 - i * 0.9))} r={28} fill="#22252C" strokeWidth={0} />)}</g> : null}
  {msg ? <g transform="translate(0 45)"><rect x={-345} y={-122} width={690} height={244} rx={34} fill={verde ? A.hex : "#F4F4F2"} strokeWidth={10} />{msg.map((m, i) => <Tx key={i} y={(i - (msg.length - 1) / 2) * fs * 1.22 + fs * 0.35} s={fs} cor={verde ? DS.cor.acento.ink : INK}>{m}</Tx>)}</g> : null}
</g>;
const Lua: React.FC = () => <path d="M60 -150 A160 160 0 1 0 150 60 A130 130 0 0 1 60 -150 Z" fill="#F4F4F2" stroke={INK} strokeWidth={14} strokeLinejoin="round" />;
type Tipo = "varanda" | "clarao" | "dedo" | "teto" | "sala";
/** Foto impressa (origem no centro, 420 × 330). */
export const Foto: React.FC<{ k: Tipo; s?: number; r?: number }> = ({ k, s = 1, r = 0 }) => <g transform={`rotate(${r}) scale(${s})`} stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-225} y={-180} width={450} height={360} rx={18} fill="#F4F4F2" /><g strokeWidth={9}><rect x={-195} y={-150} width={390} height={270} rx={8} fill={k === "teto" ? "#C9CDD4" : "#3A4A60"} />
  {k === "varanda" ? <><circle cx={95} cy={-85} r={36} fill="#F4F4F2" /><path d="M-190 20 L-90 -50 L10 20 L90 -20 L190 30 V60 H-190 Z" fill="#59606E" strokeWidth={7} /><path d="M-190 20 H190 M-150 20 V116 M-90 20 V116 M-30 20 V116 M30 20 V116 M90 20 V116 M150 20 V116" stroke="#C9CDD4" strokeWidth={14} /></> : null}
  {k === "clarao" ? <><rect x={-100} y={-135} width={200} height={240} rx={12} fill="#8E9096" /><g fill="#F4F4F2" strokeWidth={0}>{[0, 30, 60, 90, 120, 150].map((g) => <rect key={g} x={-165} y={-11} width={330} height={22} rx={11} transform={`rotate(${g})`} />)}<circle r={74} /></g></> : null}
  {k === "dedo" ? <><path d="M-110 116 V-40 L0 -115 L110 -40 V116" fill="#6E7480" /><path d="M-190 116 V-60 C-150 -120 -20 -90 0 0 C14 60 -20 110 -40 116 Z" fill={DS.apoio.pele[0]} /><path d="M-60 -70 C-20 -60 -6 -30 -4 0" fill="none" strokeWidth={6} /></> : null}
  {k === "teto" ? <><path d="M0 -146 V-30" strokeWidth={10} /><path d="M-70 -30 H70 L44 30 H-44 Z" fill="#8E9096" /><circle cy={48} r={24} fill="#F4F4F2" /></> : null}
  {k === "sala" ? <><rect x={-140} y={0} width={280} height={90} rx={20} fill="#6E7480" /><rect x={-150} y={-60} width={300} height={80} rx={20} fill="#8E9096" /></> : null}
</g></g>;
const Sol: React.FC<{ t: number }> = ({ t }) => <g stroke={INK} strokeWidth={13}><g transform={`rotate(${t * 20})`}>{[0, 45, 90, 135, 180, 225, 270, 315].map((g) => <rect key={g} x={-16} y={-200} width={32} height={62} rx={12} fill="#F4F4F2" transform={`rotate(${g})`} />)}</g><circle r={112} fill="#F4F4F2" /></g>;
const Cam: React.FC = () => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><path d="M-70 -120 L-46 -165 H46 L70 -120" fill="#3A4A60" /><rect x={-170} y={-122} width={340} height={230} rx={30} fill="#3A4A60" /><circle r={82} fill="#C9CDD4" /><circle r={44} fill={INK} /><circle cx={124} cy={-80} r={16} fill={A.hex} strokeWidth={7} /></g>;
const Pasta: React.FC = () => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><path d="M-260 -130 H-70 L-34 -84 H260 V170 H-260 Z" fill={A.hex} /><Tx y={66} s={92} cor={DS.cor.acento.ink}>O IMÓVEL</Tx></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;
const v5 = (c: Record<string, number>) => c.v_cinco - 0.5;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_nove - 0.45;
  const t3 = c.h_anunciar - 1.05;
  const t4 = c.t_clarao - 0.7;
  const t5 = c.t_dedo - 0.7;
  const t6 = c.t_teto - 1.15;
  const t7 = c.p_digitar - 1.1;
  const t8 = c.v_calma - 0.25;
  const t9 = c.v_cinco - 0.55;
  const t10 = c.v_nenhuma - 0.4;
  const t11 = c.v_gosta - 1.0;
  const t12 = c.a_agradeca - 0.5;
  const t13 = c.a_varanda - 1.75;
  const t14 = c.a_banheiro - 0.6;
  const t15 = c.a_claro - 2.5;
  const t16 = c.d_servem - 1.7;
  const t17 = c.d_conhecer - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 onze da noite", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_noite], punch: [{ at: c.h_noite, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={-0.3} x={400} y={600}><Lua /></Pop><Pop t={t} at={-0.1} x={760} y={640}><g><Tx y={40} s={150} cor="#F4F4F2">23h</Tx></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="CELULAR TOCANDO" size={56} />,
    },
    {
      id: "2 nove fotos", a: t2, b: t3, clima: "evento", vin: 0.8, push: 0.015, hits: [c.h_nove], punch: [{ at: c.h_nove, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={t2 + 0.05} x={235} y={500}><Foto k="clarao" s={0.52} r={-7} /></Pop><Pop t={t} at={t2 + 0.14} x={540} y={500}><Foto k="varanda" s={0.52} r={5} /></Pop><Pop t={t} at={t2 + 0.23} x={845} y={500}><Foto k="dedo" s={0.52} r={-4} /></Pop><Pop t={t} at={t2 + 0.32} x={235} y={665}><Foto k="varanda" s={0.52} r={6} /></Pop><Pop t={t} at={t2 + 0.41} x={540} y={665}><Foto k="teto" s={0.52} r={-5} /></Pop><Pop t={t} at={t2 + 0.50} x={845} y={665}><Foto k="varanda" s={0.52} r={7} /></Pop><Pop t={t} at={t2 + 0.59} x={235} y={830}><Foto k="varanda" s={0.52} r={-6} /></Pop><Pop t={t} at={t2 + 0.68} x={540} y={830}><Foto k="teto" s={0.52} r={4} /></Pop><Pop t={t} at={t2 + 0.77} x={845} y={830}><Foto k="varanda" s={0.52} r={-7} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.9} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.4 * Math.sin(t * 6)} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NOVE FOTOS" cor="green" size={60} />,
    },
    {
      id: "3 já pode anunciar", a: t3, b: t4, clima: "evento", vin: 0.8, push: 0.015, hits: [c.h_anunciar], punch: [{ at: c.h_anunciar, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={620}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={80}>Já pode</Tx><Tx y={80} s={80}>anunciar!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={DONO} seed={2} humor="feliz" olhar={0.2} braco={gesto(t, t3, 10, 150)} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="O DONO AVISA" size={56} />,
    },
    {
      id: "4 clarão", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_clarao], punch: [{ at: c.t_clarao, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={620}><Foto k="clarao" s={1.15} r={-5} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="CLARÃO NO ESPELHO" cor="red" size={56} />,
    },
    {
      id: "5 dedo", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_dedo], punch: [{ at: c.t_dedo, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={620}><Foto k="dedo" s={1.15} r={6} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="DEDO NA LENTE" cor="red" size={56} />,
    },
    {
      id: "6 teto", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_teto], punch: [{ at: c.t_teto, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={620}><Foto k="teto" s={1.15} r={-8} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="O TETO?" cor="red" size={60} />,
    },
    {
      id: "7 assim não dá", a: t7, b: t8, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_digitar, c.p_da], punch: [{ at: c.p_digitar, s: 1.05 }, { at: c.p_da, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 650)"><Cel t={t} msg={["Assim não dá.".slice(0, Math.round(13 * prog(t, t7 + 0.2, Math.max(0.6, c.p_da - t7 - 0.2))))]} fs={92} verde /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0.2} braco={105 + 8 * Math.sin(t * 11)} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="VOCÊ, DIGITANDO" size={56} />,
    },
    {
      id: "8 calma", a: t8, b: t9, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_calma], punch: [{ at: c.v_calma, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={c.v_calma - 0.2} x={540} y={620}><Cartao k="CALMA" on s={130} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.2} braco={gesto(t, t8, 10, 90)} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="NÃO MANDE AINDA" size={56} />,
      flash: c.v_calma - 0.05,
    },
    {
      id: "9 cinco da varanda", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_cinco], punch: [{ at: c.v_cinco, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={v5(c) + 0.00} x={250} y={610}><Foto k="varanda" s={0.72} r={-8} /></Pop><Pop t={t} at={v5(c) + 0.13} x={395} y={660}><Foto k="varanda" s={0.72} r={5} /></Pop><Pop t={t} at={v5(c) + 0.26} x={540} y={610}><Foto k="varanda" s={0.72} r={-3} /></Pop><Pop t={t} at={v5(c) + 0.39} x={685} y={660}><Foto k="varanda" s={0.72} r={7} /></Pop><Pop t={t} at={v5(c) + 0.52} x={830} y={610}><Foto k="varanda" s={0.72} r={-6} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="5 DA VARANDA" cor="green" size={64} />,
    },
    {
      id: "10 nenhuma do banheiro", a: t10, b: t11, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_nenhuma], punch: [{ at: c.v_nenhuma, s: 1.06 }],
      svg: (t) => (<><g transform="translate(540 620)"><rect x={-260} y={-200} width={520} height={400} rx={24} fill="none" stroke="#F4F4F2" strokeWidth={13} strokeDasharray="40 30" /><Tx y={92} s={260} cor="#F4F4F2">0</Tx></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="DO BANHEIRO" cor="red" size={64} />,
    },
    {
      id: "11 gosta e esconde", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_gosta, c.v_esconder], punch: [{ at: c.v_gosta, s: 1.05 }, { at: c.v_esconder, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={c.v_gosta - 0.25} x={540} y={550}><Cartao k="O QUE ELE AMA" on s={64} /></Pop><Pop t={t} at={c.v_esconder - 0.3} x={540} y={770}><Cartao k="O QUE ESCONDEU" on={false} s={64} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="AS FOTOS CONTARAM" size={56} />,
    },
    {
      id: "12 agradeça", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_agradeca], punch: [{ at: c.a_agradeca, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={650}><Cel t={t} msg={["Obrigado pelas", "fotos!"]} fs={76} verde /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, t12, 10, 120)} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="AGRADEÇA" cor="green" size={60} />,
    },
    {
      id: "13 pergunta da varanda", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_varanda], punch: [{ at: c.a_varanda, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={650}><Cel t={t} msg={["O que tem de bom", "nessa varanda?"]} fs={72} verde /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, t13, 10, 150)} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="PERGUNTA 1" cor="green" size={60} />,
    },
    {
      id: "14 pergunta do banheiro", a: t14, b: t15, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_banheiro], punch: [{ at: c.a_banheiro, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={650}><Cel t={t} msg={["E o banheiro,", "precisa de quê?"]} fs={76} verde /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.2} braco={gesto(t, t14, 10, 120)} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="PERGUNTA 2" cor="green" size={60} />,
    },
    {
      id: "15 um dia claro", a: t15, b: t16, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_claro], punch: [{ at: c.a_claro, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t15} x={330} y={620}><Cam /></Pop><Pop t={t} at={c.a_claro - 0.3} x={750} y={620}><Sol t={t} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="FOTOS DE VERDADE" cor="green" size={56} />,
    },
    {
      id: "16 não servem para o anúncio", a: t16, b: t17, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.d_servem], punch: [{ at: c.d_servem, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t16} x={540} y={630}><g><Foto k="dedo" s={1.0} r={5} /><X p={prog(t, c.d_servem - 0.15, 0.3)} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="PARA O ANÚNCIO, NÃO" cor="red" size={56} />,
    },
    {
      id: "17 servem para conhecer", a: t17, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_conhecer], punch: [{ at: c.d_conhecer, s: 1.06 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={900} cor={aa(1)} p={0.75} /><Pop t={t} at={t17} x={300} y={560}><Foto k="varanda" s={0.62} r={-10} /></Pop><Pop t={t} at={t17 + 0.1} x={790} y={560}><Foto k="varanda" s={0.62} r={9} /></Pop><Pop t={t} at={c.d_conhecer - 0.25} x={540} y={690}><Pasta /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, c.d_conhecer - 0.1, 10, 160)} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="PARA CONHECER, SIM" cor="green" size={56} />,
      flash: c.d_conhecer - 0.05,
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
