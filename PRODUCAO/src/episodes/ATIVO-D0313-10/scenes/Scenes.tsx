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
 * ATIVO-D0313-10 — "O quarto no anúncio" (grade 13/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Dono vê o próprio quarto num site → sublocação → um pedaço ou o imóvel inteiro → só antes e por escrito → nem para o primo → calado não é sim → abra o contrato → responda no papel → trinta dias → três condições → quem vai morar aqui → quem escreve resolve.
 * Site e anúncio ilustrativos. Fontes na Parte A do roteiro.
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
/** Quarto em linha chapada (~w × h, centro em 0): cama, janela e quadro. */
const Qto: React.FC<{ x?: number; y?: number; s?: number }> = ({ x = 0, y = 0, s = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-150} y={-90} width={300} height={180} rx={10} fill="#59606E" strokeWidth={9} /><path d="M-150 50 H150" strokeWidth={8} /><rect x={-122} y={-66} width={84} height={70} fill="#C9CDD4" strokeWidth={8} /><path d="M-80 -66 V4" strokeWidth={7} /><rect x={-20} y={10} width={150} height={48} rx={10} fill={A.hex} strokeWidth={8} /><rect x={96} y={-34} width={36} height={94} rx={8} fill="#8E9096" strokeWidth={8} /><rect x={62} y={-6} width={36} height={24} rx={8} fill="#F4F4F2" strokeWidth={7} /></g>;
/** Página de anúncio com o quarto: `p` 0–1 mostra a foto; `r` 0–1 reconhece. */
export const Anq: React.FC<{ p: number; r?: number }> = ({ p, r = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-205} width={600} height={400} rx={28} fill="#F4F4F2" /><path d="M-300 -140 H300" strokeWidth={11} /><circle cx={-262} cy={-172} r={12} fill="#8E9096" strokeWidth={6} /><circle cx={-226} cy={-172} r={12} fill="#8E9096" strokeWidth={6} /><g opacity={0.15 + 0.85 * p}><Qto x={-105} y={-26} s={1.08} /></g><g opacity={p}><Tx x={180} y={-60} s={52} cor={INK}>quarto</Tx><rect x={84} y={-20} width={192} height={78} rx={20} fill={A.hex} strokeWidth={9} /><Tx x={180} y={36} s={46} cor={INK}>alugar</Tx></g><path d="M-250 124 H60 M-250 160 H-40" stroke="#C9CDD4" strokeWidth={14} />{r > 0.02 ? <g opacity={r}><path d="M-290 -138 H80 V88 H-290 Z" fill="none" stroke={DS.cor.alerta.hex} strokeWidth={20} /><g transform="translate(205 146)"><rect x={-118} y={-50} width={236} height={90} rx={22} fill={DS.cor.alerta.hex} strokeWidth={9} /><Tx y={14} s={56} cor={INK}>é meu!</Tx></g></g> : null}</g>;
/** Dono → inquilino → outra pessoa (`n` 0–3). */
export const Slc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["dono", "inquilino", "outro"].map((a, i) => { const on = n > i, k = i === 2 ? DS.cor.alerta.hex : i ? "#F4F4F2" : A.hex; return <g key={a} transform={`translate(${-235 + i * 235} 0)`} opacity={on ? 1 : 0.35}><circle cy={-70} r={52} fill={on ? k : "#59606E"} /><path d="M-78 90 V50 Q-78 -4 0 -4 Q78 -4 78 50 V90 Z" fill={on ? k : "#59606E"} /><Tx y={156} s={48} cor="#F4F4F2">{a}</Tx></g>; })}{[1, 2].map((i) => n > i ? <path key={i} d={`M${-352 + i * 235 - 22} -110 h44 m-18 -18 l18 18 l-18 18`} stroke="#F4F4F2" strokeWidth={14} fill="none" /> : null)}</g>;
/** Um pedaço ou o imóvel inteiro (`n` 0–2). */
export const Pdc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["um pedaço", "inteiro"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}><rect x={-150} y={-180} width={300} height={260} rx={12} fill="#59606E" />{[0, 1, 2, 3].map((q) => <rect key={q} x={-138 + (q % 2) * 142} y={-168 + Math.floor(q / 2) * 122} width={134} height={114} fill={on && (i || q === 1) ? A.hex : "#C9CDD4"} strokeWidth={8} />)}<Tx y={160} s={58} cor="#F4F4F2">{a}</Tx></g>; })}</g>;
/** Permissão: antes e por escrito (`n` 0–2). */
export const Pms: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["antes", "por escrito"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-100 + i * 200})`} opacity={on ? 1 : 0.35}><rect x={-330} y={-82} width={660} height={164} rx={34} fill={on ? (i ? A.hex : "#F4F4F2") : "#59606E"} /><circle cx={-240} r={48} fill={on ? (i ? "#F4F4F2" : A.hex) : "#8E9096"} strokeWidth={10} />{on ? <path d="M-262 2 L-246 20 L-216 -20" fill="none" strokeWidth={15} /> : null}<Tx x={60} y={28} s={78} cor={on ? INK : "#C9CDD4"}>{a}</Tx></g>; })}</g>;
/** Primo com mala na porta: `p` 0–1 chega; `x` 0–1 barra. */
export const Prm: React.FC<{ p: number; x: number }> = ({ p, x }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-340 190 H340" stroke="#8E9096" strokeWidth={14} /><rect x={90} y={-190} width={210} height={380} rx={10} fill="#C9CDD4" /><circle cx={130} cy={10} r={13} fill={INK} strokeWidth={0} /><g transform={`translate(${-330 + 190 * p} 0)`}><circle cy={-84} r={50} fill={DS.apoio.pele[0]} /><path d="M-60 190 V-10 Q-60 -44 0 -44 Q60 -44 60 -10 V190 Z" fill="#8E9096" /><rect x={-150} y={70} width={92} height={120} rx={14} fill="#59606E" /><path d="M-128 70 V44 H-80 V70" fill="none" strokeWidth={12} /></g>{x > 0.02 ? <g transform="translate(195 -10)" opacity={x}><circle r={84} fill={DS.cor.alerta.hex} /><path d="M-46 0 H46" stroke="#F4F4F2" strokeWidth={26} /></g> : null}<g transform="translate(-140 -190)"><rect x={-116} y={-42} width={232} height={84} rx={22} fill="#F4F4F2" strokeWidth={10} /><Tx y={16} s={50} cor={INK}>o primo</Tx></g></g>;
/** Calado não é sim: `p` 0–1 troca o sinal. */
export const Cld: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-190 0)"><circle r={150} fill={DS.apoio.pele[0]} /><circle cx={-52} cy={-34} r={17} fill={INK} strokeWidth={0} /><circle cx={52} cy={-34} r={17} fill={INK} strokeWidth={0} /><path d="M-60 60 H60" strokeWidth={20} /><path d="M-32 38 V82 M0 38 V82 M32 38 V82" strokeWidth={11} /></g><g opacity={p} stroke="#F4F4F2" strokeWidth={22}><path d="M-10 -26 H54 M-10 26 H54 M46 -62 L-2 62" /></g><g transform="translate(205 0)" opacity={0.3 + 0.7 * p}><rect x={-125} y={-120} width={250} height={240} rx={36} fill={p > 0.5 ? "#F4F4F2" : "#59606E"} /><Tx y={38} s={112} cor={p > 0.5 ? INK : "#C9CDD4"}>sim</Tx></g></g>;
/** Contrato com a cláusula acesa: `p` 0–1. */
export const Cla: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-230} y={-200} width={460} height={395} rx={22} fill="#F4F4F2" /><Tx y={-126} s={64} cor={INK}>contrato</Tx><path d="M-170 -84 H170 M-170 -46 H90 M-170 134 H170 M-170 166 H60" stroke="#C9CDD4" strokeWidth={13} /><rect x={-200} y={-16} width={400} height={116} rx={24} fill={p > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={10} /><Tx y={60} s={56} cor={INK}>{p > 0.5 ? "já autoriza?" : "cláusula"}</Tx></g>;
/** Áudio não, papel sim: `p` 0–1. */
export const Ppl: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-185 0)" opacity={1 - 0.45 * p}><rect x={-155} y={-80} width={310} height={160} rx={80} fill="#59606E" />{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M${-96 + i * 32} ${-18 - (i * 17) % 34} V${18 + (i * 17) % 34}`} stroke="#F4F4F2" strokeWidth={13} />)}{p > 0.3 ? <path d="M-130 -90 L130 90" stroke={DS.cor.alerta.hex} strokeWidth={26} /> : null}</g><g transform="translate(185 0)" opacity={0.35 + 0.65 * p}><rect x={-145} y={-190} width={290} height={380} rx={20} fill={p > 0.5 ? "#F4F4F2" : "#59606E"} /><path d="M-92 -120 H92 M-92 -70 H92 M-92 -20 H20" stroke="#8E9096" strokeWidth={14} /><path d="M-86 96 Q-50 40 -20 90 T46 84 T96 70" stroke={A.hex} strokeWidth={18} fill="none" pathLength={1} strokeDasharray={`${p} 1`} /><path d="M-96 132 H96" strokeWidth={10} /></g></g>;
/** Trinta dias correndo: `p` 0–1. */
export const Trt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-330} y={-190} width={400} height={380} rx={26} fill="#F4F4F2" /><path d="M-330 -120 H70" strokeWidth={12} />{Array.from({ length: 30 }, (_, i) => <rect key={i} x={-306 + (i % 6) * 60} y={-98 + Math.floor(i / 6) * 55} width={48} height={43} rx={8} fill={p * 30 > i ? A.hex : "#C9CDD4"} strokeWidth={6} />)}<g transform="translate(215 -10)"><Tx y={10} s={150} cor={A.hex}>30</Tx><Tx y={82} s={66} cor="#F4F4F2">dias</Tx></g></g>;
/** Condições escritas (`n` 0–3). */
export const Cds: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["quem entra", "até quando", "quem paga"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-138 + i * 138})`} opacity={on ? 1 : 0.35}><rect x={-340} y={-58} width={680} height={116} rx={30} fill={on ? "#F4F4F2" : "#59606E"} /><circle cx={-272} r={38} fill={on ? A.hex : "#C9CDD4"} strokeWidth={9} />{on ? <path d="M-290 2 L-276 16 L-252 -14" fill="none" strokeWidth={12} /> : null}<Tx x={40} y={22} s={64} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Boca fechada e folha escrita (`n` 0–2). */
export const Rsv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["cala", "escreve"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(${-180 + i * 360} 0)`} opacity={on ? 1 : 0.35}><rect x={-158} y={-185} width={316} height={370} rx={34} fill={on ? (i ? A.hex : "#8E9096") : "#59606E"} />{i ? <g transform="translate(0 -46)"><rect x={-70} y={-96} width={140} height={180} rx={14} fill="#F4F4F2" strokeWidth={10} /><path d="M-40 -56 H40 M-40 -20 H40 M-40 16 H6" strokeWidth={11} /></g> : <g transform="translate(0 -46)"><circle r={88} fill={DS.apoio.pele[0]} strokeWidth={10} /><circle cx={-30} cy={-18} r={11} fill={INK} strokeWidth={0} /><circle cx={30} cy={-18} r={11} fill={INK} strokeWidth={0} /><path d="M-36 36 H36" strokeWidth={14} /></g>}<Tx y={138} s={64} cor={on ? INK : "#C9CDD4"}>{a}</Tx></g>; })}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_sublocacao - 1.6;
  const t3 = c.t_inteiro - 1.9;
  const t4 = c.p_escrito - 2.1;
  const t5 = c.p_primo - 1.0;
  const t6 = c.v_pegadinha - 0.75;
  const t7 = c.a_contrato - 3.0;
  const t8 = c.a_contrato - 0.95;
  const t9 = c.a_papel - 1.0;
  const t10 = c.a_trinta - 2.3;
  const t11 = c.a_condicoes - 1.9;
  const t12 = c.a_morar - 2.5;
  const t13 = c.d_cala - 0.45;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o anuncio", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_site, c.h_quarto], punch: [{ at: c.h_site, s: 1.0 }, { at: c.h_quarto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Anq p={prog(t, c.h_site - 0.2, 0.35)} r={prog(t, c.h_quarto + 0.5, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={gesto(t, 8, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O QUARTO É DELE" cor="red" size={74} />,
      flash: c.h_quarto + 0.5,
    },
    {
      id: "2 sublocacao", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_sublocacao], punch: [{ at: c.t_sublocacao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Slc n={(t > t2 + 0.1 ? 1 : 0) + (t > c.t_sublocacao ? 1 : 0) + (t > c.t_sublocacao + 1.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="CHAMA SUBLOCAÇÃO" size={66} />,
    },
    {
      id: "3 pedaco ou inteiro", a: t3, b: t4, clima: "dados", vin: 0.8, push: 0.015, hits: [c.t_inteiro], punch: [{ at: c.t_inteiro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pdc n={(t > t3 + 0.3 ? 1 : 0) + (t > c.t_inteiro - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="TANTO FAZ O TAMANHO" size={58} />,
    },
    {
      id: "4 antes e por escrito", a: t4, b: t5, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.p_escrito], punch: [{ at: c.p_escrito, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pms n={(t > c.p_escrito - 0.75 ? 1 : 0) + (t > c.p_escrito - 0.15 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="PODE? SÓ SE FOR" cor="green" size={68} />,
    },
    {
      id: "5 o primo", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_primo], punch: [{ at: c.p_primo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prm p={prog(t, t5, 0.6, ease.out)} x={prog(t, c.p_primo + 0.3, 0.25)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NEM EMPRESTAR" cor="red" size={74} />,
    },
    {
      id: "6 calado", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_pegadinha, c.v_calado], punch: [{ at: c.v_pegadinha, s: 1.0 }, { at: c.v_calado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cld p={prog(t, c.v_calado + 0.9, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="A PEGADINHA" cor="red" size={80} />,
    },
    {
      id: "7 nao brigue", a: t7, b: t8, clima: "neutra", vin: 0.8, push: 0.015, hits: [t7 + 1.3], punch: [{ at: t7 + 1.3, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ppl p={0.31 * prog(t, t7 + 1.2, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="bravo" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="NÃO BRIGUE POR ÁUDIO" size={56} />,
    },
    {
      id: "8 contrato", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_contrato, c.a_autorizacao], punch: [{ at: c.a_contrato, s: 1.0 }, { at: c.a_autorizacao, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cla p={prog(t, c.a_autorizacao - 0.3, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="1. ABRA O CONTRATO" size={62} />,
    },
    {
      id: "9 no papel", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_papel], punch: [{ at: c.a_papel, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ppl p={prog(t, c.a_papel - 0.4, 0.5)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="2. RESPONDA NO PAPEL" cor="green" size={58} />,
    },
    {
      id: "10 trinta dias", a: t10, b: t11, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_trinta], punch: [{ at: c.a_trinta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trt p={prog(t, c.a_trinta - 0.3, 1.2, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="PRAZO PARA DIZER NÃO" size={56} />,
    },
    {
      id: "11 condicoes", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_condicoes, c.a_quebrar], punch: [{ at: c.a_condicoes, s: 1.0 }, { at: c.a_quebrar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cds n={(t > c.a_condicoes + 0.4 ? 1 : 0) + (t > c.a_condicoes + 1.15 ? 1 : 0) + (t > c.a_quebrar - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t11, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="SE ELE DEIXAR" cor="green" size={74} />,
    },
    {
      id: "12 quem vai morar", a: t12, b: t13, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_morar], punch: [{ at: c.a_morar, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={98}>Quem vai</Tx><Tx y={80} s={98}>morar aqui?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="NO PRÓXIMO ALUGUEL" cor="green" size={60} />,
    },
    {
      id: "13 escreve", a: t13, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_cala, c.d_escreve], punch: [{ at: c.d_cala, s: 1.0 }, { at: c.d_escreve, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={664}><Rsv n={(t > c.d_cala - 0.2 ? 1 : 0) + (t > c.d_escreve - 0.2 ? 1 : 0)} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="CALAR NÃO É ACEITAR" cor="green" size={58} />,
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
