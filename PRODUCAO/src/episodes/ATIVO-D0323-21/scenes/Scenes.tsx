import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { ease, prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0323-21 — "O que você já sabe?" (grade 23/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Dez minutos com nove riscados → cabeça que balança e erro escondido → banco paga tudo → proposta que trava → médico pergunta e depois explica → pergunta na fala → silêncio → três caixas → confirma → arruma sem bronca → explica a que falta → dez viram dois → três assuntos → pilha × peça que falta.
 * Conversa inventada para ilustrar. Fontes na Parte A do roteiro.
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
/** Dez blocos de minuto, nove já sabidos: `n` 0–10; `r` 0–9 riscados. */
export const Dez: React.FC<{ n: number; r: number }> = ({ n, r }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{Array.from({ length: 10 }, (_, i) => { const f = r > i, u = i === 9 && r > 8; return <g key={i} transform={`translate(${-264 + (i % 5) * 132} ${-96 + Math.floor(i / 5) * 190})`} opacity={n > i ? 1 : 0.2}><rect x={-56} y={-80} width={112} height={160} rx={18} fill={u ? A.hex : f ? "#8E9096" : "#F4F4F2"} /><Tx y={14} s={62} cor={INK}>{String(i + 1)}</Tx><Tx y={58} s={32} cor={INK}>min</Tx>{f ? <path d="M-40 56 L40 -60" stroke={DS.cor.alerta.hex} strokeWidth={19} /> : null}</g>; })}</g>;
/** Cabeça que concorda e dúvida escondida: `p` 0–1. */
export const Esc: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-196 0)"><path d="M-126 -80 H126 Q148 -80 148 -58 V40 Q148 62 126 62 H20 L-24 112 L-20 62 H-126 Q-148 62 -148 40 V-58 Q-148 -80 -126 -80 Z" fill="#F4F4F2" /><Tx y={18} s={76} cor={INK}>aham</Tx></g><g transform="translate(184 0)" opacity={0.3 + 0.7 * p}><rect x={-154} y={-170} width={308} height={340} rx={26} fill={p > 0.5 ? DS.cor.alerta.hex : "#8E9096"} /><Tx y={-84} s={46} cor={INK}>o que ele</Tx><Tx y={-30} s={46} cor={INK}>não contou</Tx><Tx y={128} s={150} cor={INK}>?</Tx></g></g>;
/** O engano: banco paga tudo, entrada zero: `n` 0–2. */
export const Eng: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["o banco paga", "100%"], ["entrada", "zero"]] as [string, string][]).map(([a, b], i) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.38}><rect x={-164} y={-176} width={328} height={352} rx={26} fill={on ? "#F4F4F2" : "#C9CDD4"} /><Tx y={-92} s={b === "100%" ? 43 : 48} cor={INK}>{a}</Tx><Tx y={66} s={b === "100%" ? 106 : 128} cor={INK}>{b}</Tx></g>; })}</g>;
/** Proposta que trava: `p` 0–1 carimba. */
export const Prp: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-230} y={-196} width={460} height={384} rx={22} fill="#F4F4F2" /><Tx y={-112} s={66} cor={INK}>proposta</Tx><path d="M-170 -60 H170 M-170 -14 H170 M-170 32 H60" stroke="#C9CDD4" strokeWidth={17} /><g transform={`translate(60 104) rotate(-8) scale(${1.5 - 0.5 * p})`} opacity={p}><rect x={-240} y={-58} width={480} height={112} rx={18} fill={DS.cor.alerta.hex} /><Tx y={22} s={62} cor={INK}>e a entrada?</Tx></g></g>;
/** Médico: pergunta primeiro, explica depois: `n` 0–2. */
export const Med: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-216 0)"><rect x={-112} y={-150} width={224} height={300} rx={30} fill="#F4F4F2" /><path d="M0 -78 V34 M-56 -22 H56" stroke={A.hex} strokeWidth={34} /><Tx y={118} s={48} cor={INK}>médico</Tx></g>{["pergunta", "explica"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(134 ${-88 + i * 176})`} opacity={on ? 1 : 0.38}><rect x={-208} y={-68} width={416} height={136} rx={26} fill={on ? (i === 0 ? A.hex : "#F4F4F2") : "#C9CDD4"} /><Tx x={-148} y={22} s={64} cor={INK}>{`${i + 1}º`}</Tx><Tx x={48} y={20} s={56} cor={INK}>{a}</Tx></g>; })}</g>;
/** Boca fechada e relógio: `p` 0–1 anda o ponteiro. */
export const Cal: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-180 0)"><circle r={150} fill="#F4F4F2" /><circle cx={-52} cy={-36} r={15} fill={INK} strokeWidth={0} /><circle cx={52} cy={-36} r={15} fill={INK} strokeWidth={0} /><path d="M-62 56 H62 M-38 38 V74 M0 38 V74 M38 38 V74" strokeWidth={14} /></g><g transform="translate(186 0)"><circle r={140} fill={A.hex} /><path d={`M0 0 L${92 * Math.sin(p * 2.4)} ${-92 * Math.cos(p * 2.4)}`} strokeWidth={20} /><circle r={16} fill={INK} strokeWidth={0} /><path d="M0 -140 V-112 M140 0 H112 M0 140 V112 M-140 0 H-112" strokeWidth={14} /></g></g>;
/** Três caixas (certa, errada, falta): `n` 0–3 acesas; `f` foco. */
export const Tcx: React.FC<{ n: number; f?: number }> = ({ n, f = -1 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["certa", "errada", "falta"].map((a, i) => { const on = n > i, k = [A.hex, DS.cor.alerta.hex, "#F4F4F2"][i]; return <g key={a} transform={`translate(${-230 + i * 230} 0) scale(${f === i ? 1.06 : 1})`} opacity={on ? (f >= 0 && f !== i ? 0.4 : 1) : 0.35}><rect x={-104} y={-170} width={208} height={340} rx={26} fill={on ? k : "#C9CDD4"} />{i === 0 ? <path d="M-46 -30 l34 38 l60 -76" fill="none" strokeWidth={24} /> : i === 1 ? <path d="M-42 -72 L42 12 M42 -72 L-42 12" fill="none" strokeWidth={24} /> : <Tx y={18} s={140} cor={INK}>?</Tx>}<Tx y={124} s={54} cor={INK}>{a}</Tx></g>; })}</g>;
/** Dez minutos que viram dois: `p` 0–1. */
export const Dos: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={1 - 0.5 * p} transform="translate(-196 0)"><circle r={136} fill="#8E9096" /><Tx y={24} s={128} cor={INK}>10</Tx><Tx y={82} s={42} cor={INK}>min</Tx></g><path d="M-34 0 H24 m-24 -24 l24 24 l-24 24" fill="none" stroke="#F4F4F2" strokeWidth={20} /><g transform={`translate(200 0) scale(${0.75 + 0.25 * p})`} opacity={0.25 + 0.75 * p}><circle r={142} fill={A.hex} /><Tx y={36} s={170} cor={INK}>2</Tx><Tx y={92} s={42} cor={INK}>min</Tx></g></g>;
/** Três assuntos: `n` 0–3. */
export const Ass: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["financiamento", "escritura", "condomínio"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-134 + i * 134})`} opacity={on ? 1 : 0.42}><rect x={-300} y={-58} width={600} height={116} rx={24} fill={on ? A.hex : "#C9CDD4"} /><Tx y={22} s={66} cor={INK}>{a}</Tx></g>; })}</g>;
/** Pilha inteira × peça que falta: `n` 0–2. */
export const Pca: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.5 : 1}>{[0, 1, 2, 3, 4].map((i) => <rect key={i} x={-320 + (i % 2 ? 14 : 0)} y={-190 + i * 58} width={270} height={48} rx={12} fill={n > 0 ? "#F4F4F2" : "#C9CDD4"} />)}<Tx x={-178} y={168} s={56} cor="#F4F4F2">tudo</Tx></g><path d="M0 -190 V186" stroke="#8E9096" strokeWidth={11} /><g opacity={n > 1 ? 1 : 0.4}>{[0, 1, 2, 3].map((q) => q === 3 ? null : <rect key={q} x={62 + (q % 2) * 118} y={-176 + Math.floor(q / 2) * 118} width={106} height={106} rx={14} fill="#8E9096" />)}<rect x={180 + (n > 1 ? 0 : 60)} y={-58 + (n > 1 ? 0 : 40)} width={106} height={106} rx={14} fill={n > 1 ? A.hex : "#C9CDD4"} /><Tx x={176} y={168} s={56} cor="#F4F4F2">o que falta</Tx></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_cabeca - 0.75;
  const t3 = c.p_banco - 0.75;
  const t4 = c.p_proposta - 1.75;
  const t5 = c.v_ordem - 1.3;
  const t6 = c.a_conta - 2.35;
  const t7 = c.a_quieto - 0.75;
  const t8 = c.a_tres - 0.75;
  const t9 = c.a_confirma - 1.25;
  const t10 = c.a_bronca - 1.6;
  const t11 = c.a_explica - 0.7;
  const t12 = c.a_dois - 1.45;
  const t13 = c.a_escritura - 1.5;
  const t14 = c.d_tudo - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 dez", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_dez, c.h_nove], punch: [{ at: c.h_dez, s: 1.0 }, { at: c.h_nove, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dez n={Math.floor(10 * prog(t, 0.05, 1.7, ease.linear))} r={Math.floor(9 * prog(t, c.h_nove - 0.75, 0.7, ease.linear))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="SUA EXPLICAÇÃO" size={72} />,
    },
    {
      id: "2 aham", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_cabeca, c.t_errado], punch: [{ at: c.t_cabeca, s: 1.0 }, { at: c.t_errado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Esc p={prog(t, c.t_errado - 1.2, 0.35)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ELE CONCORDA" size={80} />,
    },
    {
      id: "3 engano", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_banco, c.p_entrada], punch: [{ at: c.p_banco, s: 1.0 }, { at: c.p_entrada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Eng n={(t > c.p_banco - 0.3 ? 1 : 0) + (t > c.p_entrada - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ELE ACHAVA QUE" cor="red" size={76} />,
    },
    {
      id: "4 proposta", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_proposta], punch: [{ at: c.p_proposta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prp p={prog(t, c.p_proposta - 0.25, 0.22, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="VOCÊ SÓ DESCOBRE AQUI" cor="red" size={54} />,
    },
    {
      id: "5 medico", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_ordem, c.v_perguntam], punch: [{ at: c.v_ordem, s: 1.0 }, { at: c.v_perguntam, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Med n={(t > c.v_perguntam - 0.35 ? 1 : 0) + (t > c.v_perguntam + 0.65 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t5, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="OUTRA ORDEM" cor="green" size={80} />,
    },
    {
      id: "6 conta", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_conta], punch: [{ at: c.a_conta, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t6 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Me conta o que</Tx><Tx y={80} s={92}>você já sabe?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ANTES DE EXPLICAR" cor="green" size={64} />,
    },
    {
      id: "7 quieto", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_quieto], punch: [{ at: c.a_quieto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cal p={prog(t, t7, 1.2, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="E ESPERE" size={90} />,
    },
    {
      id: "8 tres", a: t8, b: t9, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_tres, c.a_errada], punch: [{ at: c.a_tres, s: 1.0 }, { at: c.a_errada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tcx n={(t > c.a_errada - 1.0 ? 1 : 0) + (t > c.a_errada - 0.3 ? 1 : 0) + (t > c.a_errada + 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="VÃO SAIR 3 COISAS" size={64} />,
    },
    {
      id: "9 confirma", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_confirma], punch: [{ at: c.a_confirma, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t9 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={112}>É isso</Tx><Tx y={80} s={112}>mesmo!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="A CERTA: CONFIRME" cor="green" size={64} />,
    },
    {
      id: "10 bronca", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_bronca], punch: [{ at: c.a_bronca, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t10 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Muita gente</Tx><Tx y={80} s={96}>pensa assim…</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="A ERRADA: SEM BRONCA" cor="green" size={56} />,
    },
    {
      id: "11 falta", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_explica], punch: [{ at: c.a_explica, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tcx n={3} f={2} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="SÓ ESTA VOCÊ EXPLICA" cor="green" size={56} />,
    },
    {
      id: "12 dois", a: t12, b: t13, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_dois], punch: [{ at: c.a_dois, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dos p={prog(t, c.a_dois - 0.35, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="A CONVERSA ENCOLHE" cor="green" size={60} />,
    },
    {
      id: "13 assuntos", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_escritura], punch: [{ at: c.a_escritura, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ass n={(t > c.a_escritura - 1.1 ? 1 : 0) + (t > c.a_escritura - 0.3 ? 1 : 0) + (t > c.a_escritura + 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SERVE PARA" size={84} />,
    },
    {
      id: "14 atender", a: t14, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_tudo, c.d_falta], punch: [{ at: c.d_tudo, s: 1.0 }, { at: c.d_falta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pca n={(t > c.d_tudo - 0.3 ? 1 : 0) + (t > c.d_falta - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="EXPLICAR × ATENDER" cor="green" size={62} />,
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
