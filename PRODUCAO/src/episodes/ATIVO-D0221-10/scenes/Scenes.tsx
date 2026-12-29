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
 * ATIVO-D0221-10 — "Me manda a planta?" (grade 21/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Não tem planta → dono, síndico e porteiro → dez fotos não explicam → o caminho até a cama → folha, trena, sem escala → o apartamento continua lá.
 * Desenho de imóvel fictício; medidas ilustrativas.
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
/** Gaveta que abre vazia: `p` 0–1. */
export const Gav: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-205} width={660} height={300} rx={24} fill="#59606E" /><path d="M-330 -55 H330" strokeWidth={10} /><rect x={-70} y={-150} width={140} height={36} rx={18} fill="#C9CDD4" strokeWidth={9} /><g transform={`translate(0 ${70 * p})`}><path d={`M-290 ${20 - 80 * p} H290 L330 40 H-330 Z`} fill="#1B2433" /><rect x={-330} y={30} width={660} height={130} rx={18} fill="#8E9096" /><rect x={-70} y={76} width={140} height={36} rx={18} fill="#F4F4F2" strokeWidth={9} /></g><g opacity={p} fill="none" stroke="#C9CDD4" strokeWidth={9}><path d="M-120 -4 L120 30 M-120 -4 L-150 -34 M-120 -4 L-154 6 M120 30 L150 4" /></g></g>;
/** Três pessoas que não sabem: `n` 0–3. */
export const Omb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["dono", "síndico", "porteiro"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-230 + i * 230} 0)`}><rect x={-106} y={-190} width={212} height={380} rx={26} fill={on ? "#F4F4F2" : "#59606E"} /><circle cy={-86} r={52} fill={on ? DS.apoio.pele[0] : "#8E9096"} strokeWidth={10} /><path d="M-76 60 Q-70 -26 0 -26 Q70 -26 76 60 Z" fill={on ? (i === 2 ? "#3A4A60" : "#8E9096") : "#8E9096"} strokeWidth={10} />{i === 2 ? <path d="M-58 -104 Q-54 -154 0 -154 Q54 -154 58 -104 Z" fill="#1B2433" strokeWidth={9} /> : null}<Tx y={124} s={48} cor={on ? INK : "#C9CDD4"}>{x}</Tx>{on ? <g transform="translate(78 -172)"><circle r={46} fill={DS.cor.alerta.hex} strokeWidth={10} /><Tx y={24} s={66} cor={INK}>?</Tx></g> : null}</g>; })}</g>;
/** Conversa: `a` 0–1 resposta curta, `n` 0–10 fotos caindo. */
export const Fts: React.FC<{ a: number; n: number }> = ({ a, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-210} width={690} height={420} rx={34} fill="#3A4A60" /><g opacity={a}><rect x={20} y={-178} width={290} height={100} rx={30} fill={A.hex} /><Tx x={165} y={-108} s={56} cor={DS.cor.acento.ink}>não tem</Tx></g>{Array.from({ length: 10 }, (_, i) => { const q = Math.max(0, Math.min(1, n - i)); return q < 0.02 ? null : <g key={i} transform={`translate(${-256 + (i % 5) * 128} ${-8 + Math.floor(i / 5) * 124 - 40 * (1 - q)})`} opacity={q}><rect x={-54} y={-50} width={108} height={100} rx={12} fill="#F4F4F2" strokeWidth={9} /><path d="M-40 34 L-12 -4 L10 20 L22 6 L42 34 Z" fill="#59606E" strokeWidth={6} /><circle cx={22} cy={-22} r={10} fill="#8E9096" strokeWidth={5} /></g>; })}</g>;
/** Prancha de engenharia: `x` 0–1 dispensada. */
export const Eng: React.FC<{ x: number }> = ({ x }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-205} width={660} height={410} rx={16} fill="#3A4A60" /><g fill="none" stroke="#C9CDD4" strokeWidth={7}><path d="M-290 -160 H290 V160 H-290 Z M-110 -160 V160 M-110 20 H290 M120 20 V160 M-290 -20 H-110" /><path d="M-290 184 H290 M-290 174 V194 M290 174 V194 M-110 174 V194 M120 174 V194" strokeWidth={5} /><path d="M-40 20 A70 70 0 0 0 30 -50 M-200 -20 A60 60 0 0 1 -140 40" strokeWidth={5} /></g><g opacity={x} transform={`rotate(-8) scale(${1.25 - 0.25 * x})`}><rect x={-262} y={-64} width={524} height={128} rx={20} fill={DS.cor.alerta.hex} /><Tx y={26} s={76} cor={INK}>não precisa</Tx></g></g>;
/** Caminho da porta até a cama: `p` 0–1. */
export const Cmh: React.FC<{ p: number; q?: boolean }> = ({ p, q = false }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-205} width={690} height={410} rx={26} fill="#59606E" /><rect x={-300} y={-120} width={130} height={250} rx={8} fill="#F4F4F2" /><circle cx={-196} cy={8} r={11} fill={INK} /><Tx x={-235} y={186} s={46} cor="#F4F4F2">porta</Tx>{q ? <g><circle cx={40} cy={-10} r={112} fill="#1B2433" /><Tx x={40} y={44} s={160} cor={DS.cor.alerta.hex}>?</Tx></g> : <path d="M-150 100 H-40 V-90 H90 V40 H150" fill="none" stroke={A.hex} strokeWidth={24} strokeDasharray="34 26" opacity={Math.min(1, p * 3)} clipPath="url(#cmh21)" />}<clipPath id="cmh21"><rect x={-170} y={-130} width={340 * p} height={260} /></clipPath><g opacity={q ? 0.35 : 0.35 + 0.65 * Math.max(0, p * 2 - 1)}><rect x={170} y={-110} width={150} height={236} rx={18} fill={p > 0.9 ? A.hex : "#8E9096"} /><rect x={192} y={-92} width={106} height={56} rx={12} fill="#F4F4F2" strokeWidth={8} /><path d="M170 -10 H320" strokeWidth={9} /><Tx x={245} y={186} s={46} cor="#F4F4F2">cama</Tx></g></g>;
/** A folha desenhada à mão: `n` 0–5 cômodos, `m` 0–1 larguras, `d` 0–1 portas. */
export const Fol: React.FC<{ n: number; m?: number; d?: number }> = ({ n, m = 0, d = 0 }) => { const k = (i: number) => Math.max(0, Math.min(1, n - i)); const CM: [string, number, number, number, number][] = [["hall", -310, 20, 130, 170], ["sala", -180, 20, 270, 170], ["cozinha", 90, 20, 220, 170], ["banho", -310, -170, 210, 190], ["quarto", -100, -170, 410, 190]]; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-210} width={690} height={424} rx={14} fill="#F4F4F2" />{n < 0.05 ? <g><path d="M150 -120 L240 -30" stroke="#59606E" strokeWidth={34} /><path d="M150 -120 L128 -142" stroke={INK} strokeWidth={16} /><Tx x={-90} y={24} s={64} cor="#8E9096">folha vazia</Tx></g> : null}{CM.map(([x, a, b, w, h], i) => { const q = k(i); return q < 0.02 ? null : <g key={x} opacity={q}><rect x={a} y={b} width={w} height={h} fill={i === 4 ? aa(0.45) : i === 0 ? "#C9CDD4" : "#F4F4F2"} strokeWidth={9} /><Tx x={a + w / 2} y={b + h / 2 + (m > 0.4 && i !== 0 ? -4 : 14)} s={i === 2 ? 44 : 46} cor={INK}>{x}</Tx>{i !== 0 ? <g opacity={m}><Tx x={a + w / 2} y={b + h / 2 + 50} s={38} cor="#59606E">{["", "3,4 m", "2,6 m", "2,1 m", "3,8 m"][i]}</Tx></g> : null}</g>; })}<g opacity={d} fill="none" stroke={A.hex} strokeWidth={14}><path d="M-290 190 A64 64 0 0 1 -226 126 V190" /><path d="M-80 20 A60 60 0 0 1 -20 -40 V20" /></g></g>; };
/** O aviso no topo da folha: `p` 0–1. */
export const Avi: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-200} width={690} height={400} rx={14} fill="#F4F4F2" /><g opacity={p} transform={`translate(0 ${-20 * (1 - p)})`}><rect x={-310} y={-166} width={620} height={136} rx={18} fill={A.hex} /><Tx y={-66} s={88} cor={DS.cor.acento.ink}>SEM ESCALA</Tx></g><g opacity={Math.max(0, p * 2 - 1)}><Tx y={48} s={54} cor={INK}>medidas a confirmar</Tx></g><path d="M-310 100 H-60 V200 M-60 150 H120 V200 M120 100 H310" fill="none" stroke="#8E9096" strokeWidth={10} /></g>;
/** A folha chegando no celular: `p` 0–1. */
export const Cef: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(${-190 + 30 * p} 0) rotate(${-6 + 6 * p}) scale(0.5)`}><Fol n={5} m={1} /></g><path d={`M10 0 H${10 + 70 * p} M${50 + 30 * p} -30 L${84 * p + 4} 0 L${50 + 30 * p} 30`} fill="none" stroke={A.hex} strokeWidth={18} opacity={p} /><g transform="translate(220 0)"><rect x={-116} y={-212} width={232} height={424} rx={34} fill="#1B2433" /><rect x={-94} y={-170} width={188} height={340} rx={12} fill="#F4F4F2" strokeWidth={8} /><g opacity={p}><g transform="translate(0 -60) scale(0.24)"><Fol n={5} /></g><rect x={-76} y={30} width={152} height={76} rx={20} fill={A.hex} strokeWidth={8} /><path d="M-26 68 L-6 88 L32 48" fill="none" stroke={DS.cor.acento.ink} strokeWidth={14} /></g></g></g>;
/** Desfecho: `a` 0–1 gaveta riscada, `b` 0–1 apartamento aceso. */
export const Res: React.FC<{ a: number; b: number }> = ({ a, b }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-178 0)"><rect x={-164} y={-200} width={328} height={400} rx={28} fill="#59606E" /><rect x={-92} y={-150} width={184} height={220} rx={10} fill="#8E9096" strokeWidth={10} strokeDasharray="26 22" /><path d={`M-120 90 L${-120 + 240 * a} ${90 - 260 * a}`} stroke={DS.cor.alerta.hex} strokeWidth={20} /><Tx y={156} s={56} cor="#F4F4F2">planta</Tx></g><g transform="translate(178 0)" opacity={0.4 + 0.6 * b}><rect x={-164} y={-200} width={328} height={400} rx={28} fill={b > 0.5 ? A.hex : "#59606E"} /><rect x={-84} y={-168} width={168} height={250} fill="#F4F4F2" strokeWidth={10} />{[0, 1, 2].map((l) => <path key={l} d={`M-54 ${-136 + l * 74} h40 v42 h-40 Z M14 ${-136 + l * 74} h40 v42 h-40 Z`} fill="#3A4A60" strokeWidth={7} />)}<Tx y={158} s={50} cor={b > 0.5 ? DS.cor.acento.ink : "#F4F4F2"}>continua lá</Tx></g></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_apartamento - 0.55;
  const t3 = c.t_dono - 1.7;
  const t4 = c.t_porteiro + 0.75;
  const t5 = c.p_dez - 2.5;
  const t6 = c.p_quarto - 1.7;
  const t7 = c.v_engenheiro - 1.6;
  const t8 = c.v_caminho - 0.8;
  const t9 = c.a_folha - 0.9;
  const t10 = c.a_largura - 0.6;
  const t11 = c.a_vinte - 0.25;
  const t12 = c.a_escala - 1.9;
  const t13 = c.a_fotografe - 0.35;
  const t14 = c.d_sumiu - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 me manda a planta", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_planta], punch: [{ at: c.h_planta, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={0} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Me manda</Tx><Tx y={80} s={104}>a planta?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="IMÓVEL ANTIGO" size={70} />,
      flash: c.h_planta - 0.05,
    },
    {
      id: "2 a gaveta vazia", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_apartamento], punch: [{ at: c.h_apartamento, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Gav p={prog(t, t2 + 0.05, 0.4, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="NÃO TEM" cor="red" size={80} />,
    },
    {
      id: "3 ninguém guardou", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_dono, c.t_sindico, c.t_porteiro], punch: [{ at: c.t_dono, s: 1.0 }, { at: c.t_sindico, s: 1.0 }, { at: c.t_porteiro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 648)"><Omb n={(t > c.t_dono - 0.2 ? 1 : 0) + (t > c.t_sindico - 0.2 ? 1 : 0) + (t > c.t_porteiro - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="NINGUÉM GUARDOU" size={64} />,
    },
    {
      id: "4 eu vi em 94", a: t4, b: t5, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_noventa], punch: [{ at: c.t_noventa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Eu vi essa</Tx><Tx y={80} s={92}>planta em 94!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="O PORTEIRO JURA" size={66} />,
    },
    {
      id: "5 dez fotos", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_dez], punch: [{ at: c.p_dez, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Fts a={prog(t, t5 + 0.3, 0.25)} n={10 * prog(t, c.p_dez - 0.5, 1.0, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="E MANDA MAIS FOTOS" cor="red" size={62} />,
    },
    {
      id: "6 onde fica o quarto", a: t6, b: t7, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_quarto], punch: [{ at: c.p_quarto, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cmh p={0} q /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="CADÊ O QUARTO?" cor="red" size={68} />,
    },
    {
      id: "7 desenho do engenheiro", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_engenheiro], punch: [{ at: c.v_engenheiro, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Eng x={prog(t, c.v_engenheiro - 0.2, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="O DO ENGENHEIRO?" size={64} />,
    },
    {
      id: "8 o caminho", a: t8, b: t9, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.v_caminho, c.v_cama], punch: [{ at: c.v_caminho, s: 1.02 }, { at: c.v_cama, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cmh p={prog(t, c.v_caminho - 0.3, Math.max(0.8, c.v_cama - c.v_caminho), ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ELE QUER O CAMINHO" cor="green" size={62} />,
    },
    {
      id: "9 folha e entrada", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_folha, c.a_entrada, c.a_comodos], punch: [{ at: c.a_folha, s: 1.0 }, { at: c.a_entrada, s: 1.0 }, { at: c.a_comodos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Fol n={prog(t, c.a_entrada - 0.35, 0.3) + 4 * prog(t, c.a_comodos - 0.4, 1.7, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="COMECE PELA PORTA" cor="green" size={64} />,
    },
    {
      id: "10 largura e portas", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_largura, c.a_porta], punch: [{ at: c.a_largura, s: 1.02 }, { at: c.a_porta, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 668)"><Fol n={5} m={prog(t, c.a_largura - 0.2, 0.3)} d={prog(t, c.a_porta - 0.5, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="LARGURA E PORTAS" cor="green" size={64} />,
    },
    {
      id: "11 vinte minutos", a: t11, b: t12, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_vinte], punch: [{ at: c.a_vinte, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><g transform="scale(0.98)"><Cartao k="20 MINUTOS" on={true} s={104} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="SÓ ISSO" cor="green" size={80} />,
    },
    {
      id: "12 sem escala", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_escala], punch: [{ at: c.a_escala, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Avi p={prog(t, c.a_escala - 0.5, 0.45, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ESCREVA NO TOPO" size={68} />,
    },
    {
      id: "13 fotografe e mande", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_fotografe], punch: [{ at: c.a_fotografe, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Cef p={prog(t, c.a_fotografe - 0.1, 0.5, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="FOTOGRAFE E MANDE" cor="green" size={62} />,
    },
    {
      id: "14 continua lá", a: t14, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_sumiu, c.d_continua], punch: [{ at: c.d_sumiu, s: 1.02 }, { at: c.d_continua, s: 1.02 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Res a={prog(t, c.d_sumiu - 0.3, 0.3, ease.out)} b={prog(t, c.d_continua - 0.5, 0.3, ease.out)} /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="DÁ PARA DESENHAR" cor="green" size={64} />,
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
