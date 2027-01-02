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
 * ATIVO-D0420-10 — "A mãe entrou só pela renda" (grade 20/04/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Duas rendas somadas → foto com a chave → casa à venda → linha vazia → comprou junto → dois nomes no contrato → quatro avisos → os dois assinam → prazo encurta → nome preso → parte dividida → duas simulações → decidir em casa → vem com escritura.
 * Família inventada. Fontes na Parte A do roteiro.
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
/** Pessoa-ícone (base em 0, ~170 × 260). */
const Pes: React.FC<{ x: number; y: number; s?: number; k: string; p: string }> = ({ x, y, s = 1, k, p }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-196} r={52} fill={p} /><path d="M-84 0 Q-84 -126 0 -126 Q84 -126 84 0 Z" fill={k} /></g>;
/** Casa de frente (base em 0, ~420 × 390): `g` gente na janela, `v` vidro. */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string; g?: string; v?: string }> = ({ x, y, s = 1, k, g, v = "#F4F4F2" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-230} width={340} height={230} fill={k} /><path d="M-214 -224 L0 -390 L214 -224 Z" fill="#59606E" /><rect x={-96} y={-190} width={192} height={150} rx={10} fill={v} strokeWidth={12} />{g ? <g>{[[-42, 3, 1], [42, 1, 1], [0, 2, 0.72]].map(([q, p, e]) => <g key={q} transform={`translate(${q} -42) scale(${e})`}><circle cy={-86} r={27} fill={DS.apoio.pele[p]} strokeWidth={9} /><path d="M-42 0 Q-42 -56 0 -56 Q42 -56 42 0 Z" fill={g} strokeWidth={9} /></g>)}</g> : null}</g>;
/** Selo de certo (`c`) ou de errado (centro em 0). */
const Sel: React.FC<{ x: number; y: number; c: boolean; r?: number }> = ({ x, y, c, r = 44 }) => <g transform={`translate(${x} ${y}) scale(${r / 44})`}><circle r={44} fill={c ? A.hex : DS.cor.alerta.hex} strokeWidth={11} /><path d={c ? "M-19 2 l13 14 l25 -31" : "M-16 -16 L16 16 M16 -16 L-16 16"} fill="none" strokeWidth={12} /></g>;
/** Folha escrita (centro em 0, 260 × 340): `n` linhas prontas. */
const Fol: React.FC<{ x: number; y: number; s?: number; k: string; n?: number; children?: React.ReactNode }> = ({ x, y, s = 1, k, n = 4, children }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-130} y={-170} width={260} height={340} rx={16} fill="#F4F4F2" /><rect x={-130} y={-170} width={260} height={56} rx={16} fill={k} />{[0, 1, 2, 3].map((i) => n > i ? <path key={i} d={`M-94 ${-74 + i * 44} H${i % 2 ? 40 : 90}`} stroke="#C9CDD4" strokeWidth={15} /> : null)}{children}</g>;
/** Moeda (centro em 0). */
const Moe: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={62} fill={k} /><circle r={44} fill="none" strokeWidth={8} /><Tx y={20} s={52} cor={INK}>R$</Tx></g>;
/** Mãe e filho somam a renda: `n` 0–2. */
export const Som: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-180} y={192} s={0.98} k="#C98C94" p={DS.apoio.pele[3]} /><Pes x={180} y={192} s={0.98} k="#6E86B0" p={DS.apoio.pele[1]} /><Moe x={-180} y={-130} s={0.92} k={n > 0 ? A.hex : "#C9CDD4"} /><Moe x={180} y={-130} s={0.92} k={n > 0 ? A.hex : "#C9CDD4"} /><path d="M-44 -130 H44 M0 -174 V-86" stroke={n > 1 ? A.hex : "#F4F4F2"} strokeWidth={24} /></g>;
/** Foto na porta: `n` 0–2. */
export const Ftp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="rotate(-4)"><rect x={-270} y={-196} width={540} height={392} rx={14} fill="#F4F4F2" /><rect x={-238} y={-166} width={476} height={290} fill="#6E86B0" strokeWidth={9} /><Lar x={70} y={124} s={0.66} k="#C9CDD4" /><Pes x={-170} y={124} s={0.66} k="#C98C94" p={DS.apoio.pele[3]} /><Pes x={-80} y={124} s={0.72} k="#2C3444" p={DS.apoio.pele[1]} />{n > 0 ? <g transform="translate(-36 -110)"><circle r={30} fill={A.hex} strokeWidth={9} /><path d="M30 0 H112 V30 M84 0 V24" fill="none" strokeWidth={13} /></g> : null}</g>{n > 1 ? <Sel x={244} y={150} c r={46} /> : null}</g>;
/** Cinco anos depois, à venda: `n` 0–1. */
export const Ven: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-110} y={190} s={0.9} k="#8E9096" /><path d="M190 190 V-40" stroke="#A98A6A" strokeWidth={22} /><rect x={92} y={-130} width={200} height={130} rx={14} fill={n > 0 ? A.hex : "#F4F4F2"} /><Tx x={192} y={-76} s={44} cor={INK}>à venda</Tx><Tx x={192} y={-26} s={36} cor={INK}>5 anos</Tx></g>;
/** Papel com duas assinaturas: `n` 0–2; `f` as duas feitas. */
export const Ass: React.FC<{ n: number; f: boolean }> = ({ n, f }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={-196} width={500} height={392} rx={18} fill="#F4F4F2" /><path d="M-200 -140 H200 M-200 -94 H110" stroke="#C9CDD4" strokeWidth={17} /><path d="M-200 30 H-20 M30 30 H210" strokeWidth={9} /><path d="M-184 10 q22 -58 42 -10 t42 -10 t44 0" fill="none" stroke="#2C3444" strokeWidth={11} />{f ? <path d="M48 10 q22 -58 42 -10 t42 -10 t44 0" fill="none" stroke={n > 1 ? A.hex : "#2C3444"} strokeWidth={11} opacity={n > 0 ? 1 : 0} /> : <Tx x={120} y={8} s={92} cor={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"}>?</Tx>}<Tx x={-110} y={92} s={50} cor={INK}>filho</Tx><Tx x={120} y={92} s={50} cor={!f && n > 0 ? DS.cor.alerta.hex : INK}>mãe</Tx>{f && n > 1 ? <Sel x={220} y={160} c r={46} /> : null}</g>;
/** A casa em duas metades: `n` 0–2. */
export const Jun: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M0 -190 L-250 -30 H-200 V190 H0 Z" fill="#6E86B0" /><path d="M0 -190 L250 -30 H200 V190 H0 Z" fill={n > 1 ? A.hex : "#59606E"} /><path d="M0 -190 V190" strokeWidth={17} strokeDasharray="26 20" /><Tx x={-104} y={92} s={62} cor="#F4F4F2">filho</Tx><Tx x={100} y={92} s={62} cor={n > 1 ? INK : "#C9CDD4"}>mãe</Tx></g>;
/** Dois nomes no contrato: `n` 0–2. */
export const Ctr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-240} y={-196} width={480} height={392} rx={18} fill="#F4F4F2" /><rect x={-240} y={-196} width={480} height={84} rx={18} fill="#6E86B0" /><Tx y={-136} s={54} cor="#F4F4F2">contrato</Tx>{["filho", "mãe"].map((a, i) => <g key={a} transform={`translate(0 ${-30 + i * 124})`} opacity={i && n < 1 ? 0.25 : 1}><rect x={-200} y={-48} width={400} height={96} rx={14} fill={i && n > 0 ? A.hex : "#DADDE2"} strokeWidth={9} /><Tx x={-90} y={20} s={58} cor={INK}>{a}</Tx><Tx x={110} y={18} s={50} cor={INK}>{n > 1 ? (i ? "dona" : "dono") : ""}</Tx></g>)}</g>;
/** Prazo encolhe, parcela sobe: `q` e `r` 0–1. */
export const Prz: React.FC<{ q: number; r: number }> = ({ q, r }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Tx x={-200} y={-120} s={52} cor="#F4F4F2">prazo</Tx><rect x={-110} y={-176} width={394} height={84} rx={16} fill="#59606E" /><rect x={-110} y={-176} width={394 - 170 * q} height={84} rx={16} fill={q > 0.5 ? DS.cor.alerta.hex : "#F4F4F2"} /><Tx x={-196} y={110} s={52} cor="#F4F4F2">parcela</Tx>{[0, 1, 2, 3].map((i) => <rect key={i} x={-90 + i * 98} y={170 - 90 - (40 + i * 36) * r} width={74} height={90 + (40 + i * 36) * r} rx={10} fill={r > 0.5 ? DS.cor.alerta.hex : "#C9CDD4"} />)}</g>;
/** O nome dela preso na dívida: `n` 0–2. */
export const Prs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-200} y={190} s={1.05} k="#C98C94" p={DS.apoio.pele[3]} />{[0, 1, 2].map((i) => <ellipse key={i} cx={-88 + i * 56} cy={120} rx={36} ry={20} fill="none" stroke={n > 0 ? DS.cor.alerta.hex : "#8E9096"} strokeWidth={15} />)}<rect x={66} y={30} width={220} height={160} rx={16} fill={n > 0 ? DS.cor.alerta.hex : "#59606E"} /><Tx x={176} y={130} s={56} cor="#F4F4F2">dívida</Tx><g opacity={n > 1 ? 1 : 0.25}><Lar x={176} y={0} s={0.46} k="#8E9096" /><path d="M76 6 L276 -176" stroke={DS.cor.alerta.hex} strokeWidth={24} /></g></g>;
/** A parte dela vai para os irmãos: `n` 0–2. */
export const Par: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-170 0)"><path d="M0 -180 L-116 -70 V180 H0 Z" fill="#6E86B0" /><path d="M0 -180 L116 -70 V180 H0 Z" fill={n > 0 ? DS.cor.alerta.hex : "#C98C94"} />{n > 0 ? <path d="M0 0 H116 M0 90 H116" strokeWidth={11} /> : null}</g>{[0, 1, 2].map((i) => <g key={i} opacity={n > 1 ? 1 : 0.25}><Pes x={80 + i * 88} y={170} s={0.56 - 0.05 * (i % 2)} k={["#6E7480", "#A98A6A", "#8E9096"][i]} p={DS.apoio.pele[(i * 2 + 1) % 6]} /></g>)}<path d="M-20 -60 Q80 -130 160 -50 m-30 -12 l30 12 l6 -34" fill="none" stroke="#F4F4F2" strokeWidth={15} opacity={n > 1 ? 1 : 0.2} /></g>;
/** Duas simulações lado a lado: `n` 0–2. */
export const Sim: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={-155} y={0} s={1.06} k={n > 0 ? A.hex : "#C9CDD4"} n={4}><Tx y={-130} s={36} cor={INK}>com ela</Tx></Fol><Fol x={155} y={0} s={1.06} k={n > 1 ? A.hex : "#C9CDD4"} n={3}><Tx y={-130} s={36} cor={INK}>sem ela</Tx></Fol></g>;
/** A mãe com a escritura: `n` 0–1. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-170} y={190} s={0.62} k={n > 0 ? A.hex : "#8E9096"} /><Pes x={70} y={190} s={1.1} k="#C98C94" p={DS.apoio.pele[3]} /><g transform="translate(206 60) rotate(6)"><rect x={-92} y={-116} width={184} height={232} rx={12} fill="#F4F4F2" /><Tx y={-56} s={33} cor={INK}>escritura</Tx><path d="M-56 -16 H56 M-56 18 H20" stroke="#C9CDD4" strokeWidth={13} />{n > 0 ? <Sel x={40} y={74} c r={34} /> : null}</g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_aprovou - 0.4;
  const t3 = c.p_vender - 1.7;
  const t4 = c.p_cartorio - 0.3;
  const t5 = c.v_ajudou - 0.8;
  const t6 = c.a_contrato - 1.9;
  const t7 = c.a_dono + 0.7;
  const t8 = c.a_assinam - 1.4;
  const t9 = c.a_idade - 0.5;
  const t10 = c.a_divida - 1.7;
  const t11 = c.a_inventario - 3.6;
  const t12 = c.a_simulacoes - 1.5;
  const t13 = c.a_decidir - 1.1;
  const t14 = c.d_jeitos - 1.1;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 renda", a: 0, b: t2, clima: "memoria", vin: 0.74, push: 0.015, hits: [c.h_mae, c.h_renda], punch: [{ at: c.h_mae, s: 1.0 }, { at: c.h_renda, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Som n={(t > c.h_mae + 1.0 ? 1 : 0) + (t > c.h_renda - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.82} v={{ ...VIS.comprador, cabelo: "#B8BDC6", terno: "#7A5C5C", sombraTerno: "#604848" }} seed={5} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="SÓ PARA AJUDAR" size={80} />,
    },
    {
      id: "2 foto", a: t2, b: t3, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_chave, c.t_foto], punch: [{ at: c.t_chave, s: 1.0 }, { at: c.t_foto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ftp n={(t > c.t_chave - 0.3 ? 1 : 0) + (t > c.t_foto - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="APROVADO!" cor="green" size={104} />,
    },
    {
      id: "3 venda", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_vender], punch: [{ at: c.p_vender, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ven n={t > c.p_vender - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="CINCO ANOS DEPOIS" size={70} />,
    },
    {
      id: "4 falta", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_cartorio, c.p_assinatura], punch: [{ at: c.p_cartorio, s: 1.0 }, { at: c.p_assinatura, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ass n={t > c.p_assinatura - 0.5 ? 1 : 0} f={false} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="CADÊ A DA MÃE?" cor="red" size={80} />,
    },
    {
      id: "5 junto", a: t5, b: t6, clima: "evento", vin: 0.8, push: 0.015, hits: [c.v_ajudou, c.v_comprou], punch: [{ at: c.v_ajudou, s: 1.0 }, { at: c.v_comprou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Jun n={(t > c.v_ajudou - 0.2 ? 1 : 0) + (t > c.v_comprou - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.82} v={{ ...VIS.comprador, cabelo: "#B8BDC6", terno: "#7A5C5C", sombraTerno: "#604848" }} seed={5} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="COMPROU JUNTO" cor="green" size={82} />,
    },
    {
      id: "6 contrato", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_contrato, c.a_dono], punch: [{ at: c.a_contrato, s: 1.0 }, { at: c.a_dono, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ctr n={(t > c.a_contrato - 0.3 ? 1 : 0) + (t > c.a_dono - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ENTRA NO CONTRATO" size={70} />,
    },
    {
      id: "7 quatro", a: t7, b: t8, clima: "pergunta", vin: 0.8, push: 0.015, hits: [t7 + 0.3], punch: [{ at: t7 + 0.3, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t7 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={72}>Antes de simular,</Tx><Tx y={80} s={72}>quatro avisos.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t7, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="CONTE ANTES" cor="green" size={94} />,
    },
    {
      id: "8 assinam", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_assinam - 0.7, c.a_assinam], punch: [{ at: c.a_assinam - 0.7, s: 1.0 }, { at: c.a_assinam, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ass n={(t > c.a_assinam - 0.5 ? 1 : 0) + (t > c.a_assinam ? 1 : 0)} f /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="1 · OS DOIS ASSINAM" size={66} />,
    },
    {
      id: "9 prazo", a: t9, b: t10, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_idade, c.a_parcela], punch: [{ at: c.a_idade, s: 1.0 }, { at: c.a_parcela, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prz q={prog(t, c.a_idade + 0.8, 0.8, ease.inOut)} r={prog(t, c.a_parcela - 0.3, 0.7, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="2 · O PRAZO ENCURTA" cor="red" size={64} />,
    },
    {
      id: "10 divida", a: t10, b: t11, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_divida, c.a_divida + 1.4], punch: [{ at: c.a_divida, s: 1.0 }, { at: c.a_divida + 1.4, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prs n={(t > c.a_divida - 0.2 ? 1 : 0) + (t > c.a_divida + 1.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.82} v={{ ...VIS.comprador, cabelo: "#B8BDC6", terno: "#7A5C5C", sombraTerno: "#604848" }} seed={5} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="3 · NOME PRESO" cor="red" size={84} />,
    },
    {
      id: "11 inventario", a: t11, b: t12, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.a_inventario, c.a_irmaos], punch: [{ at: c.a_inventario, s: 1.0 }, { at: c.a_irmaos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Par n={(t > c.a_inventario - 1.6 ? 1 : 0) + (t > c.a_irmaos - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="4 · A PARTE DELA" size={76} />,
    },
    {
      id: "12 simular", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_simulacoes, c.a_simulacoes + 0.9], punch: [{ at: c.a_simulacoes, s: 1.0 }, { at: c.a_simulacoes + 0.9, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sim n={(t > c.a_simulacoes ? 1 : 0) + (t > c.a_simulacoes + 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="PEÇA AS DUAS" cor="green" size={90} />,
    },
    {
      id: "13 decidir", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_decidir], punch: [{ at: c.a_decidir, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t13 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={88}>Vamos decidir</Tx><Tx y={80} s={88}>com calma?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.82} v={{ ...VIS.comprador, cabelo: "#B8BDC6", terno: "#7A5C5C", sombraTerno: "#604848" }} seed={5} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="EM CASA, JUNTOS" size={78} />,
    },
    {
      id: "14 final", a: t14, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_jeitos, c.d_escritura], punch: [{ at: c.d_jeitos, s: 1.0 }, { at: c.d_escritura, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={t > c.d_escritura - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.82} v={{ ...VIS.comprador, cabelo: "#B8BDC6", terno: "#7A5C5C", sombraTerno: "#604848" }} seed={5} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="VEM COM ESCRITURA" cor="green" size={70} />,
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
