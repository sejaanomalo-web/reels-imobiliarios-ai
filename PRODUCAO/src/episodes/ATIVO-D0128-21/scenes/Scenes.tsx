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
 * ATIVO-D0128-21 — "A conversa com o cliente está sumindo" (grade 28/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * A proposta de três meses ainda está lá? → apaga sozinha em 1, 7 ou 90 dias → o cliente também liga → o que some → conferir, combinar,
 * resumo por e-mail e pasta. Interface ilustrativa, sem logotipo; valores e nomes fictícios.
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
/** Conversa (800 × 460): três balões; `f` de cada um (0 inteiro → 1 poeira). */
export const Chat: React.FC<{ it: [string, number][]; nome?: string; s?: number; on?: number }> = ({ it, nome = "Paulo", s = 1, on = 0 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-400} y={-230} width={800} height={460} rx={44} fill="#3A4A60" stroke={on > 0.5 ? A.hex : INK} /><circle cx={-330} cy={-172} r={30} fill="#C9CDD4" strokeWidth={8} /><text x={-280} y={-152} fontFamily={F.sans} fontWeight={800} fontSize={58} fill="#F4F4F2" stroke="none">{nome}</text>{it.map(([k, f], i) => { const dir = i % 2 === 1; const x = dir ? -110 : -360, y = -112 + i * 110, w = 470; return <g key={k}><path d={`M${x + 20} ${y + 46} H${x + w - 20}`} stroke="#59606E" strokeWidth={8} strokeDasharray="4 22" strokeLinecap="round" opacity={f} /><g opacity={Math.max(0, 1 - 1.6 * f)}><rect x={x} y={y} width={w} height={92} rx={26} fill={dir ? A.hex : "#F4F4F2"} strokeWidth={9} /><text x={x + w / 2} y={y + 64} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={56} fill={dir ? DS.cor.acento.ink : INK} stroke="none">{k}</text></g>{f > 0.02 && f < 0.98 ? Array.from({ length: 16 }, (_, n) => <circle key={n} cx={x + 20 + n * 28 + 70 * f * Math.sin(n * 2.3)} cy={y + 46 - 120 * f * (0.4 + 0.6 * Math.abs(Math.sin(n * 1.7)))} r={9 - 4 * f} fill={dir ? A.hex : "#F4F4F2"} stroke="none" opacity={1 - f} />) : null}</g>; })}</g>;
/** Três prazos; o que está sendo dito acende. */
const Prazos: React.FC<{ k: number }> = ({ k }) => <g stroke={INK} strokeWidth={13}>{[["1", "dia"], ["7", "dias"], ["90", "dias"]].map(([n, u], i) => { const on = k >= i; return <g key={n} transform={`translate(${-285 + i * 285} 0)`} opacity={on ? 1 : 0.35}><rect x={-128} y={-165} width={256} height={330} rx={34} fill={k === i ? A.hex : "#F4F4F2"} /><Tx y={46} s={150} cor={k === i ? DS.cor.acento.ink : INK}>{n}</Tx><Tx y={124} s={64} cor={k === i ? DS.cor.acento.ink : INK}>{u}</Tx></g>; })}</g>;
/** Chave liga/desliga das mensagens temporárias. */
const Chave: React.FC<{ on: number; s?: number }> = ({ on, s = 1 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={13}><rect x={-400} y={-170} width={800} height={340} rx={40} fill="#F4F4F2" /><Tx y={-54} s={68} cor={INK}>Mensagens temporárias</Tx><rect x={-125} y={10} width={250} height={116} rx={58} fill={on > 0.5 ? DS.cor.alerta.fundo : A.hex} /><circle cx={on > 0.5 ? 62 : -62} cy={68} r={42} fill="#F4F4F2" strokeWidth={10} /><text x={160} y={90} fontFamily={F.sans} fontWeight={800} fontSize={60} fill={INK} stroke="none">{on > 0.5 ? "ligada" : "não"}</text></g>;
/** Pasta do cliente com o documento entrando. */
const Pasta: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><path d="M-300 -130 H-90 L-50 -80 H300 V190 H-300 Z" fill="#8E9096" /><g transform={`translate(0 ${-230 * (1 - p)})`}><rect x={-150} y={-150} width={300} height={270} rx={14} fill="#F4F4F2" /><path d="M-100 -90 H100 M-100 -40 H60" strokeWidth={15} stroke="#C9CDD4" strokeLinecap="round" /></g><path d="M-300 -20 H300 V190 H-300 Z" fill={A.hex} /><Tx y={108} s={84} cor={DS.cor.acento.ink}>PAULO</Tx></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_proposta - 0.75;
  const t3 = c.h_proposta + 0.95;
  const t4 = c.t_sozinha - 1.0;
  const t5 = c.t_dia - 0.45;
  const t6 = c.p_cliente - 2.0;
  const t7 = c.p_cliente - 0.4;
  const t8 = c.p_aviso - 0.4;
  const t9 = c.v_proposta - 0.6;
  const t10 = c.a_confira - 0.5;
  const t11 = c.a_confira + 0.75;
  const t12 = c.a_temporarias - 1.2;
  const t13 = c.a_desligar - 1.6;
  const t14 = c.a_resumo - 1.55;
  const t15 = c.a_resumo - 0.4;
  const t16 = c.a_pasta - 1.9;
  const t17 = c.a_pasta + 0.85;
  const t18 = c.d_some - 0.75;
  const t19 = c.d_ele - 1.35;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 abra", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_abra], punch: [{ at: c.h_abra, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 640) scale(0.96)"><Chat it={[["Proposta: 480", 0], ["Quinta, 15h", 0], ["Ele aceitou!", 0]]} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ABRA A CONVERSA" size={60} />,
    },
    {
      id: "2 a proposta", a: t2, b: t3, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.h_proposta], punch: [{ at: c.h_proposta, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><g transform="scale(0.98)"><Cartao k="A PROPOSTA" on={false} s={102} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="DE 3 MESES ATRÁS" size={60} />,
    },
    {
      id: "3 ainda está lá", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [t3 + 0.3], punch: [{ at: t3 + 0.3, s: 1.06 }],
      svg: (t) => (<><g transform="translate(540 640) scale(0.96)"><Chat it={[["Proposta: 480", prog(t, t3 + 0.1, 0.8)], ["Quinta, 15h", 0], ["Ele aceitou!", 0]]} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="AINDA ESTÁ LÁ?" cor="red" size={60} />,
    },
    {
      id: "4 apaga sozinha", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_sozinha], punch: [{ at: c.t_sozinha, s: 1.08 }],
      svg: (t) => (<><g transform="translate(540 640) scale(0.96)"><Chat it={[["Proposta: 480", 1], ["Quinta, 15h", prog(t, c.t_sozinha - 0.5, 0.7)], ["Ele aceitou!", prog(t, c.t_sozinha - 0.1, 0.7)]]} /></g><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="APAGA SOZINHA" cor="red" size={62} />,
      flash: c.t_sozinha,
    },
    {
      id: "5 prazos", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_dia, c.t_noventa], punch: [{ at: c.t_dia, s: 1.05 }, { at: c.t_noventa, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 625)"><Prazos k={t < c.t_dia - 0.1 ? -1 : t < c.t_sete - 0.1 ? 0 : t < c.t_noventa - 0.1 ? 1 : 2} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="EM QUANTO TEMPO?" size={58} />,
    },
    {
      id: "6 não foi você", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.015, hits: [t6 + 0.4], punch: [{ at: t6 + 0.4, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={610}><g transform="scale(0.98)"><Cartao k="EU? NÃO!" on={false} s={124} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} bracoE={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NEM SEMPRE É VOCÊ" size={54} />,
    },
    {
      id: "7 o cliente liga", a: t7, b: t8, clima: "evento", vin: 0.8, push: 0.015, hits: [c.p_cliente], punch: [{ at: c.p_cliente, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 610)"><Chave on={prog(t, c.p_cliente + 0.6, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} humor="feliz" olhar={0} braco={gesto(t, c.p_cliente + 0.3, 14, 150)} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="O CLIENTE LIGOU" cor="red" size={60} />,
      flash: c.p_cliente + 0.6,
    },
    {
      id: "8 o aviso", a: t8, b: t9, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_aviso], punch: [{ at: c.p_aviso, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g stroke={INK} strokeWidth={12}><rect x={-380} y={-95} width={760} height={190} rx={44} fill="#C9CDD4" /></g><Tx y={-14} s={54} cor={INK}>As mensagens vão</Tx><Tx y={54} s={54} cor={INK}>sumir em 90 dias</Tx></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.9} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="NINGUÉM LÊ O AVISO" size={54} />,
    },
    {
      id: "9 o que some", a: t9, b: t10, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_proposta, c.v_endereco, c.v_aceitou], punch: [{ at: c.v_proposta, s: 1.08 }, { at: c.v_endereco, s: 1.08 }, { at: c.v_aceitou, s: 1.08 }],
      svg: (t) => (<><g transform="translate(540 640) scale(0.96)"><Chat it={[["Proposta: 480", prog(t, c.v_proposta - 0.1, 0.8)], ["Quinta, 15h", prog(t, c.v_endereco - 0.1, 0.8)], ["Ele aceitou!", prog(t, c.v_aceitou - 0.1, 0.8)]]} /></g><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor={t > c.v_aceitou ? "espanto" : "triste"} olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="SOME TUDO" cor="red" size={64} />,
      flash: c.v_aceitou,
    },
    {
      id: "10 confira", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_confira], punch: [{ at: c.a_confira, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><g transform="scale(0.98)"><Cartao k="CONFIRA AGORA" on={true} s={80} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t10, 10, 150)} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="PEGUE O CELULAR" cor="green" size={58} />,
    },
    {
      id: "11 toque no nome", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [t11 + 0.4], punch: [{ at: t11 + 0.4, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 610)" stroke={INK} strokeWidth={13}><rect x={-400} y={-105} width={800} height={210} rx={44} fill="#3A4A60" /><circle cx={-300} r={62} fill="#C9CDD4" strokeWidth={10} /><text x={-205} y={28} fontFamily={F.sans} fontWeight={800} fontSize={92} fill={"#F4F4F2"} stroke="none">Paulo</text><rect x={-388} y={-93} width={776} height={186} rx={36} fill="none" stroke={A.hex} strokeWidth={16} opacity={prog(t, t11 + 0.35, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t11 + 0.2, 10, 150)} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="TOQUE NO NOME" cor="green" size={60} />,
    },
    {
      id: "12 temporárias", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_temporarias], punch: [{ at: c.a_temporarias, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 610)"><Chave on={1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="PROCURE ISTO" cor="green" size={62} />,
      flash: c.a_temporarias,
    },
    {
      id: "13 desligar", a: t13, b: t14, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_desligar], punch: [{ at: c.a_desligar, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 610)"><Chave on={1 - prog(t, c.a_desligar - 0.05, 0.2)} /></g><Personagem t={t} x={290} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} fala braco={110} /><Personagem t={t} x={800} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="COMBINE COM ELE" cor="green" size={58} />,
      flash: c.a_desligar,
    },
    {
      id: "14 fechou", a: t14, b: t15, clima: "neutra", vin: 0.8, push: 0.015, hits: [t14 + 0.3], punch: [{ at: t14 + 0.3, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={610}><g transform="scale(0.98)"><Cartao k="480 MIL" on={false} s={136} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="FECHOU UM VALOR?" size={56} />,
    },
    {
      id: "15 resumo", a: t15, b: t16, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_resumo], punch: [{ at: c.a_resumo, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(${540 + 900 * prog(t, t16 - 0.45, 0.45, ease.in)} 620)`}><g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-330} y={-190} width={660} height={380} rx={26} fill="#F4F4F2" /><path d="M-318 -176 L0 60 L318 -176" fill="none" /></g><Tx y={140} s={72} cor={INK}>resumo</Tx></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={130} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="E-MAIL, NO MESMO DIA" cor="green" size={50} />,
    },
    {
      id: "16 pasta", a: t16, b: t17, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_pasta], punch: [{ at: c.a_pasta, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 640)"><Pasta p={prog(t, c.a_pasta - 0.5, 0.45, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={110} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="O DOCUMENTO DELE" cor="green" size={56} />,
    },
    {
      id: "17 nunca só", a: t17, b: t18, clima: "tensao", vin: 0.8, push: 0.015, hits: [t17 + 0.3], punch: [{ at: t17 + 0.3, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 610)"><g transform="scale(0.98)"><Cartao k="SÓ NA CONVERSA" on={false} s={74} /></g><X p={prog(t, t17 + 0.35, 0.25)} w={330} h={110} /></g><Personagem t={t} x={540} y={FLOOR} s={0.98} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="NUNCA" cor="red" size={66} />,
    },
    {
      id: "18 some", a: t18, b: t19, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.d_some], punch: [{ at: c.d_some, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 640) scale(0.96)"><Chat it={[["Proposta: 480", prog(t, c.d_some - 0.1, 0.7)], ["Quinta, 15h", prog(t, c.d_some + 0.05, 0.7)], ["Ele aceitou!", prog(t, c.d_some + 0.2, 0.7)]]} /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t18 + 0.02} texto="COMBINADO QUE SOME" size={54} />,
    },
    {
      id: "19 nem você nem ele", a: t19, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_ele], punch: [{ at: c.d_ele, s: 1.05 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 635) scale(0.94)"><Chat it={[["Proposta: 480", 0], ["Quinta, 15h", 0], ["Ele aceitou!", 0]]} on={1} /></g><Personagem t={t} x={280} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, t19, 10, 150)} /><Personagem t={t} x={810} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.5} /></>),
      selo: (t) => <Selo t={t} at={t19 + 0.02} texto="GUARDADO, PROTEGE" cor="green" size={56} />,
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
