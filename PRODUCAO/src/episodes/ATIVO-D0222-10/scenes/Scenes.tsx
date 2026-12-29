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
 * ATIVO-D0222-10 — "Quem é?" (grade 22/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Quem é? → três imóveis e a camisa → cinco números sem nome → lembra do apartamento → nome, imóvel e dia → mensagem na saída → ajude a lembrar.
 * Nomes e conversas fictícios.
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
/** Conversa: `a` 0–1 mensagem do corretor, `b` 0–1 resposta. */
export const Cht: React.FC<{ a: number; b: number; r?: string; m?: string; bom?: boolean }> = ({ a, b, r = "Quem é?", m = "Oi! Novidades!", bom = false }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-210} width={690} height={420} rx={34} fill="#3A4A60" />{a > 0.02 ? <g transform={`translate(${40 * (1 - a)} 0)`} opacity={a}><rect x={-100} y={-176} width={410} height={130} rx={32} fill={A.hex} /><Tx x={105} y={-94} s={48} cor={DS.cor.acento.ink}>{m}</Tx></g> : null}{b > 0.02 ? <g transform={`translate(${-40 * (1 - b)} 0)`} opacity={b}><rect x={-310} y={6} width={430} height={164} rx={36} fill="#F4F4F2" /><Tx x={-95} y={114} s={bom ? 66 : 92} cor={INK}>{r}</Tx></g> : null}</g>;
/** Três imóveis visitados: `n` 0–3. */
export const Trs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2].map((i) => { const on = n > i; return <g key={i} transform={`translate(${-230 + i * 230} 0)`}><rect x={-100} y={-190} width={200} height={300} rx={10} fill={on ? "#F4F4F2" : "#59606E"} />{[0, 1].map((l) => <path key={l} d={`M-62 ${-152 + l * 92} h46 v58 h-46 Z M16 ${-152 + l * 92} h46 v58 h-46 Z`} fill={on ? "#3A4A60" : "#8E9096"} strokeWidth={8} />)}<path d="M-28 110 V40 H28 V110" fill={on ? A.hex : "#8E9096"} strokeWidth={9} />{on ? <g transform="translate(0 158)"><circle r={38} fill={A.hex} strokeWidth={9} /><path d="M-16 0 L-4 14 L18 -14" fill="none" stroke={DS.cor.acento.ink} strokeWidth={12} /></g> : null}</g>; })}</g>;
/** Contatos sem nome: `n` 0–5 números, `v` 0–1 o seu. */
export const Num: React.FC<{ n: number; v: number }> = ({ n, v }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-212} width={660} height={424} rx={34} fill="#1B2433" />{Array.from({ length: 6 }, (_, i) => { const eu = i === 5, q = Math.max(0, Math.min(1, eu ? v : n - i)); return q < 0.02 ? null : <g key={i} opacity={q} transform={`translate(${-160 + (i % 2) * 320} ${-136 + Math.floor(i / 2) * 136})`}><rect x={-148} y={-56} width={296} height={112} rx={24} fill={eu ? DS.cor.alerta.hex : "#59606E"} strokeWidth={9} /><circle cx={-96} r={32} fill={eu ? "#F4F4F2" : "#8E9096"} strokeWidth={7} /><Tx x={-96} y={16} s={44} cor={INK}>?</Tx><Tx x={42} y={15} s={46} cor={eu ? INK : "#F4F4F2"}>{eu ? "você" : "9…-…"}</Tx></g>; })}</g>;
/** Memória do cliente: `p` 0–1 apartamento aceso, `q` 0–1 interrogação no corretor. */
export const Mem: React.FC<{ p: number; q: number }> = ({ p, q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-178 0)"><rect x={-164} y={-200} width={328} height={400} rx={28} fill={p > 0.5 ? A.hex : "#59606E"} /><rect x={-104} y={-160} width={208} height={236} fill="#F4F4F2" strokeWidth={10} /><path d="M-76 -128 h60 v60 h-60 Z M16 -128 h60 v60 h-60 Z" fill="#3A4A60" strokeWidth={8} /><path d="M-124 10 H124 M-124 10 V66 H124 V10 M-74 10 V66 M-24 10 V66 M26 10 V66 M76 10 V66" fill="none" strokeWidth={9} /><Tx y={156} s={54} cor={p > 0.5 ? DS.cor.acento.ink : "#F4F4F2"}>lembra</Tx></g><g transform="translate(178 0)"><rect x={-164} y={-200} width={328} height={400} rx={28} fill={q > 0.5 ? DS.cor.alerta.hex : "#59606E"} /><circle cy={-92} r={62} fill="#8E9096" /><path d="M-94 82 Q-88 -20 0 -20 Q88 -20 94 82 Z" fill="#8E9096" /><g opacity={q}><Tx y={-62} s={92} cor={INK}>?</Tx></g><Tx y={156} s={54} cor={q > 0.5 ? INK : "#F4F4F2"}>de quem?</Tx></g></g>;
/** Mensagem pronta: `n` 0–3 linhas acesas. */
export const Prn: React.FC<{ n: number }> = ({ n }) => { const k = (i: number) => Math.max(0, Math.min(1, n - i)); return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-210} width={690} height={420} rx={36} fill="#F4F4F2" />{["Aqui é o Rafael,", "da varanda grande,", "do sábado."].map((x, i) => <g key={x} transform={`translate(0 ${-130 + i * 130})`}><rect x={-315} y={-54} width={630} height={108} rx={24} fill={k(i) > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={9} /><g opacity={0.25 + 0.75 * k(i)}><Tx y={20} s={60} cor={k(i) > 0.5 ? DS.cor.acento.ink : INK}>{x}</Tx></g></g>)}</g>; };
/** Os três dados: `n` 0–3. */
export const Dad: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["nome", "imóvel", "dia"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(${-234 + i * 234} 0)`}><rect x={-108} y={-180} width={216} height={360} rx={28} fill={on ? A.hex : "#59606E"} /><g transform="translate(0 -44)" fill={on ? "#F4F4F2" : "#8E9096"}>{i === 0 ? <><circle cy={-44} r={40} strokeWidth={10} /><path d="M-66 70 Q-62 8 0 8 Q62 8 66 70 Z" strokeWidth={10} /></> : i === 1 ? <path d="M-70 70 V-20 L0 -88 L70 -20 V70 Z M-20 70 V14 H20 V70" strokeWidth={10} /> : <path d="M-68 -66 H68 V72 H-68 Z M-68 -26 H68 M-34 -88 V-50 M34 -88 V-50" strokeWidth={10} />}</g><Tx y={132} s={52} cor={on ? DS.cor.acento.ink : "#F4F4F2"}>{x}</Tx></g>; })}</g>;
/** Primeira linha e assunto: `p` 0–1 assunto entra. */
export const Ass: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-200} width={690} height={400} rx={36} fill="#F4F4F2" /><rect x={-310} y={-160} width={620} height={136} rx={24} fill={A.hex} strokeWidth={10} /><Tx y={-70} s={62} cor={DS.cor.acento.ink}>1. quem é você</Tx><g opacity={0.15 + 0.85 * p}><rect x={-310} y={16} width={620} height={136} rx={24} fill="#C9CDD4" strokeWidth={10} /><Tx y={106} s={62} cor={INK}>2. o assunto</Tx></g></g>;
/** Cliente no carro com a mensagem chegando: `p` 0–1. */
export const Car: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-320 110 V20 L-230 0 L-150 -100 H70 L160 0 L250 24 V110 Z" fill="#3A4A60" /><path d="M-130 -78 H-40 V0 H-196 Z M-14 -78 H60 L128 0 H-14 Z" fill="#C9CDD4" strokeWidth={9} /><circle cx={30} cy={-34} r={27} fill={DS.apoio.pele[1] ?? DS.apoio.pele[0]} strokeWidth={8} /><path d="M-20 4 Q-16 -8 30 -8 Q72 -8 78 4 Z" fill="#8E9096" strokeWidth={7} /><circle cx={-190} cy={114} r={56} fill={INK} /><circle cx={-190} cy={114} r={24} fill="#C9CDD4" strokeWidth={7} /><circle cx={130} cy={114} r={56} fill={INK} /><circle cx={130} cy={114} r={24} fill="#C9CDD4" strokeWidth={7} /><path d="M-345 172 H345" strokeWidth={12} stroke="#8E9096" />{p > 0.02 ? <g transform={`translate(${200} ${-150 + 30 * (1 - p)}) scale(${0.7 + 0.3 * p})`} opacity={p}><rect x={-140} y={-56} width={280} height={112} rx={30} fill={A.hex} /><path d="M-60 52 L-110 96 L-6 54" fill={A.hex} strokeWidth={11} /><Tx y={18} s={50} cor={DS.cor.acento.ink}>é o Rafael</Tx></g> : null}</g>;
/** Topo da conversa com nome salvo: `p` 0–1. */
export const Nas: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-200} width={690} height={400} rx={36} fill="#3A4A60" /><path d="M-345 -60 V-164 Q-345 -200 -309 -200 H309 Q345 -200 345 -164 V-60 Z" fill={p > 0.5 ? A.hex : "#8E9096"} /><circle cx={-262} cy={-130} r={46} fill="#F4F4F2" strokeWidth={9} /><Tx x={-262} y={-108} s={60} cor={INK}>{p > 0.5 ? "R" : "?"}</Tx><Tx x={62} y={-110} s={58} cor={p > 0.5 ? DS.cor.acento.ink : INK}>{p > 0.5 ? "Rafael, corretor" : "sem nome"}</Tx><rect x={-310} y={-20} width={440} height={80} rx={26} fill="#59606E" strokeWidth={9} /><rect x={-60} y={90} width={370} height={76} rx={26} fill="#C9CDD4" strokeWidth={9} /></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_tres - 1.4;
  const t3 = c.t_camisa - 1.0;
  const t4 = c.t_doze - 0.15;
  const t5 = c.p_cinco - 2.2;
  const t6 = c.v_apartamento - 1.1;
  const t7 = c.a_lembra - 1.6;
  const t8 = c.a_marcos - 0.3;
  const t9 = c.a_nome - 0.3;
  const t10 = c.a_assunto - 1.5;
  const t11 = c.a_melhor - 1.5;
  const t12 = c.a_nasce - 0.9;
  const t13 = c.d_dele - 1.1;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a mensagem e a resposta", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_mensagem, c.h_quem], punch: [{ at: c.h_mensagem, s: 1.05 }, { at: c.h_quem, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cht a={prog(t, c.h_mensagem - 0.45, 0.25, ease.out)} b={prog(t, c.h_quem - 0.15, 0.2, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ELE RESPONDEU" size={70} />,
      flash: c.h_quem - 0.05,
    },
    {
      id: "2 três imóveis", a: t2, b: t3, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_tres], punch: [{ at: c.t_tres, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trs n={0.01 + 3 * prog(t, c.t_tres - 0.5, 1.0, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="VOCÊS VISITARAM 3" size={62} />,
    },
    {
      id: "3 a camisa", a: t3, b: t4, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.t_camisa], punch: [{ at: c.t_camisa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Bonita</Tx><Tx y={80} s={96}>a sua camisa!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ELE ATÉ ELOGIOU" size={68} />,
    },
    {
      id: "4 doze dias", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_doze], punch: [{ at: c.t_doze, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><g transform="scale(0.98)"><Cartao k="12 DIAS" on={true} s={124} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="FAZ SÓ" cor="red" size={84} />,
    },
    {
      id: "5 números sem nome", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_cinco, c.p_salvou, c.p_seu], punch: [{ at: c.p_cinco, s: 1.0 }, { at: c.p_salvou, s: 1.0 }, { at: c.p_seu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Num n={5 * prog(t, c.p_cinco - 0.6, 0.8, ease.linear)} v={prog(t, c.p_seu - 0.25, 0.2, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NENHUM NOME SALVO" cor="red" size={62} />,
    },
    {
      id: "6 lembra e não lembra", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_apartamento, c.v_apartamento + 1.0], punch: [{ at: c.v_apartamento, s: 1.05 }, { at: c.v_apartamento + 1.0, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Mem p={prog(t, c.v_apartamento - 0.3, 0.2)} q={prog(t, c.v_apartamento + 0.75, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="O QUE FICOU NA CABEÇA" size={56} />,
    },
    {
      id: "7 comece pela lembrança", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_lembra], punch: [{ at: c.a_lembra, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Mem p={1} q={0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="COMECE POR AQUI" cor="green" size={68} />,
    },
    {
      id: "8 a mensagem pronta", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_marcos + 1.1, c.a_varanda, c.a_sabado], punch: [{ at: c.a_marcos + 1.1, s: 1.0 }, { at: c.a_varanda, s: 1.0 }, { at: c.a_sabado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prn n={(t > c.a_marcos + 0.8 ? 1 : 0) + (t > c.a_varanda - 0.25 ? 1 : 0) + (t > c.a_sabado - 0.25 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="“OI, MARCOS”" cor="green" size={74} />,
    },
    {
      id: "9 nome, imóvel e dia", a: t9, b: t10, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_nome, c.a_nome + 0.45, c.a_dia], punch: [{ at: c.a_nome, s: 1.0 }, { at: c.a_nome + 0.45, s: 1.0 }, { at: c.a_dia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dad n={(t > c.a_nome - 0.15 ? 1 : 0) + (t > c.a_nome + 0.35 ? 1 : 0) + (t > c.a_dia - 0.15 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="NA PRIMEIRA LINHA" cor="green" size={64} />,
    },
    {
      id: "10 depois o assunto", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_assunto], punch: [{ at: c.a_assunto, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Ass p={prog(t, c.a_assunto - 0.4, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NESTA ORDEM" size={74} />,
    },
    {
      id: "11 no carro", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_melhor, c.a_carro], punch: [{ at: c.a_melhor, s: 1.02 }, { at: c.a_carro, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Car p={prog(t, c.a_carro - 1.6, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="AINDA NO CARRO" cor="green" size={70} />,
    },
    {
      id: "12 nasce com nome", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_nasce], punch: [{ at: c.a_nasce, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Nas p={prog(t, c.a_nasce - 0.1, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="SALVO COM NOME" cor="green" size={66} />,
    },
    {
      id: "13 ajude a lembrar", a: t13, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_dele, c.d_ajude], punch: [{ at: c.d_dele, s: 1.02 }, { at: c.d_ajude, s: 1.02 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Cht a={1} b={prog(t, c.d_ajude - 0.1, 0.25, ease.out)} m="É o Rafael!" r="Oi, Rafael!" bom /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="AGORA SIM" cor="green" size={74} />,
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
