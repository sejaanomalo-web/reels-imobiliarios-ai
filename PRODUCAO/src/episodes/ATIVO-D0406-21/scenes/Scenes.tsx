import React from "react";
import type { Timeline } from "../../types";
import { A } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0406-21 — "Peça uma palavra depois da visita" (grade 06/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Cartão vazio → gostei e bonito não valem → casa sem nome → escura → educação × escolha → ficha → três visitas → três palavras juntas → janela → casal escreve escondido → recado ao dono → palavra antes do preço → próxima mensagem → nota × palavra.
 * Cliente, casal e respostas inventados. Fontes na Parte A do roteiro.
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
/** Cartão (centro em 0). */
const Cd: React.FC<{ x: number; y?: number; w: number; h: number; k: string }> = ({ x, y = 0, w, h, k }) => <rect x={x - w / 2} y={y - h / 2} width={w} height={h} rx={24} fill={k} />;
/** Cartão com palavra: `n` 0 vazio, 1 com traço. */
export const Crt: React.FC<{ a: string; k?: string; s?: number }> = ({ a, k = "#F4F4F2", s = 120 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-160} width={600} height={320} rx={30} fill={k} /><path d="M-220 96 H220" stroke={a ? INK : "#C9CDD4"} strokeWidth={a ? 9 : 17} />{a ? <Tx y={40} s={s} cor={INK}>{a}</Tx> : <><path d="M-196 -70 V52" stroke={A.hex} strokeWidth={20} /><circle cx={262} cy={-150} r={54} fill={A.hex} /><Tx x={262} y={-129} s={62} cor={INK}>1</Tx></>}</g>;
/** Palavras que não valem: `n` 0–2. */
export const Nva: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["gostei", "bonito"].map((a, i) => <g key={a} transform={`translate(0 ${-96 + i * 196})`}><rect x={-250} y={-80} width={500} height={160} rx={24} fill="#C9CDD4" opacity={n > i ? 0.7 : 1} /><Tx y={32} s={96} cor={INK}>{a}</Tx>{n > i ? <><path d="M-210 0 H210" strokeWidth={34} /><path d="M-210 0 H210" stroke={DS.cor.alerta.hex} strokeWidth={18} /><Sel x={246} y={-64} c={false} r={46} /></> : null}</g>)}</g>;
/** Sala que escurece com a resposta: `n` 0–1. */
export const Esc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-196} width={620} height={390} rx={24} fill={n > 0 ? "#2C3444" : "#C9CDD4"} /><rect x={-262} y={-146} width={120} height={120} rx={8} fill={n > 0 ? "#59606E" : "#F4F4F2"} strokeWidth={11} /><path d="M-262 150 H262" strokeWidth={11} /><rect x={-232} y={56} width={210} height={76} rx={16} fill={n > 0 ? "#3A4254" : "#6E86B0"} strokeWidth={11} />{n > 0 ? <g transform="translate(110 -20)"><rect x={-172} y={-72} width={344} height={144} rx={24} fill={DS.cor.alerta.hex} /><Tx y={28} s={92} cor={INK}>escura</Tx></g> : <g>{[0, 1, 2].map((i) => <circle key={i} cx={50 + i * 66} cy={-20} r={20} fill="#59606E" strokeWidth={9} />)}</g>}</g>;
/** Educação × escolha: `n` 0–2. */
export const Edu: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.5 : n > 0 ? 1 : 0.4}><Cd x={-174} w={322} h={360} k="#C9CDD4" /><Tx x={-174} y={-50} s={66} cor={INK}>gostou?</Tx><path d="M-290 -10 H-58" strokeWidth={9} /><Tx x={-174} y={62} s={56} cor={INK}>educação</Tx></g><g opacity={n > 1 ? 1 : 0.35}><Cd x={174} w={322} h={360} k={n > 1 ? A.hex : "#F4F4F2"} /><Tx x={174} y={-50} s={58} cor={INK}>1 palavra</Tx><path d="M58 -10 H290" strokeWidth={9} /><Tx x={174} y={62} s={66} cor={INK}>escolha</Tx></g></g>;
/** Ficha do cliente: `n` 0–1. */
export const Fch: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-200} width={620} height={396} rx={24} fill="#F4F4F2" /><circle cx={-226} cy={-118} r={48} fill="#C9CDD4" strokeWidth={11} /><path d="M-140 -138 H230 M-140 -96 H100" stroke="#C9CDD4" strokeWidth={20} /><path d="M-272 -40 H272" strokeWidth={9} /><Tx x={-128} y={70} s={42} cor={INK}>casa da rua 7</Tx><rect x={36} y={4} width={244} height={104} rx={18} fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={12} />{n > 0 ? <Tx x={158} y={76} s={58} cor={INK}>escura</Tx> : null}<path d="M-262 150 H60" stroke="#C9CDD4" strokeWidth={18} /></g>;
/** Três visitas, três palavras: `n` 0–3; `j` juntas. */
export const Tvs: React.FC<{ n: number; j?: boolean }> = ({ n, j }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["escura", "apertada", "abafada"].map((a, i) => j ? <g key={a} transform={`translate(0 ${-134 + i * 134})`}><rect x={-260} y={-58} width={520} height={116} rx={20} fill={n > i ? "#F4F4F2" : "#8E9096"} /><Tx y={26} s={78} cor={INK}>{a}</Tx></g> : <g key={a} transform={`translate(${-226 + i * 226} 0)`} opacity={n > i ? 1 : 0.35}><Lar x={0} y={60} s={0.46} k={n > i ? "#C9CDD4" : "#8E9096"} /><rect x={-104} y={84} width={208} height={90} rx={16} fill={n > i ? A.hex : "#C9CDD4"} strokeWidth={11} />{n > i ? <Tx y={144} s={38} cor={INK}>{a}</Tx> : null}<Tx y={-154} s={56} cor="#F4F4F2">{`${i + 1}ª`}</Tx></g>)}</g>;
/** Janela, e não mais um quarto: `n` 0–2. */
export const Jan: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-150 0)" opacity={n > 0 ? 1 : 0.4}><rect x={-158} y={-186} width={316} height={330} rx={12} fill={n > 0 ? "#F4F4F2" : "#8E9096"} />{n > 0 ? <circle cx={62} cy={-92} r={44} fill={A.hex} strokeWidth={10} /> : null}<path d="M0 -186 V144 M-158 -20 H158" strokeWidth={15} /><rect x={-186} y={144} width={372} height={40} rx={8} fill="#C9CDD4" /></g><g transform="translate(200 20)" opacity={n > 1 ? 0.6 : 0.4}><rect x={-114} y={-110} width={26} height={220} rx={8} fill="#59606E" /><rect x={-100} y={-10} width={220} height={86} rx={12} fill="#C9CDD4" /><rect x={-84} y={-50} width={84} height={50} rx={12} fill="#F4F4F2" strokeWidth={11} /><path d="M-94 76 V110 M112 76 V110" strokeWidth={18} />{n > 1 ? <Sel x={96} y={-110} c={false} r={50} /> : null}</g></g>;
/** Casal escreve escondido e vira o papel: `n` 0–2. */
export const Csl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["clara", "longe"].map((a, i) => <g key={a} transform={`translate(${-172 + i * 344} 0)`} opacity={n > 0 ? 1 : 0.4}><Pes x={0} y={190} s={1.02} k={i ? "#6E86B0" : "#6E7480"} p={DS.apoio.pele[i ? 1 : 3]} /><rect x={-134} y={40} width={268} height={156} rx={18} fill={n > 1 ? (i ? DS.cor.alerta.hex : A.hex) : "#F4F4F2"} />{n > 1 ? <Tx y={142} s={76} cor={INK}>{a}</Tx> : <path d="M-76 96 H76 M-76 142 H30" stroke="#C9CDD4" strokeWidth={18} />}</g>)}</g>;
/** Quatro pessoas, a mesma palavra: `n` 0–1. */
export const Qtr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[0, 1, 2, 3].map((i) => <Pes key={i} x={-240 + i * 160} y={36} s={0.8} k={["#6E86B0", "#6E7480", "#F4F4F2", "#59606E"][i]} p={DS.apoio.pele[[1, 3, 4, 2][i]]} />)}<g opacity={n > 0 ? 1 : 0.35}><rect x={-300} y={56} width={600} height={134} rx={24} fill={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} />{n > 0 ? <Tx y={150} s={88} cor={INK}>barulhenta</Tx> : null}</g></g>;
/** Primeiro a palavra, depois o preço: `n` 0–1. */
export const Pri: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["palavra", "preço"].map((a, i) => <g key={a} transform={`translate(${-174 + i * 348} 0)`} opacity={i && n < 1 ? 0.35 : 1}><Cd x={0} w={322} h={300} k={i ? "#C9CDD4" : A.hex} /><Tx y={70} s={76} cor={INK}>{a}</Tx><circle cy={-60} r={54} fill="#F4F4F2" strokeWidth={11} /><Tx y={-38} s={58} cor={INK}>{i ? "2º" : "1º"}</Tx></g>)}</g>;
/** Mensagem que começa com a palavra: `n` 0–1. */
export const Msg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-320} y={-200} width={640} height={396} rx={34} fill="#59606E" /><rect x={-284} y={-160} width={470} height={104} rx={24} fill="#F4F4F2" strokeWidth={12} /><Tx x={-50} y={-86} s={62} cor={INK}>Clara, né?</Tx><g opacity={n > 0 ? 1 : 0.35}><rect x={-186} y={-22} width={470} height={178} rx={24} fill={n > 0 ? A.hex : "#C9CDD4"} strokeWidth={12} /><Tx x={50} y={48} s={54} cor={INK}>Achei outra</Tx><Tx x={50} y={118} s={54} cor={INK}>com sol na sala</Tx></g></g>;
/** Nota × palavra: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.55 : n > 0 ? 1 : 0.4}><Cd x={-174} w={322} h={376} k="#C9CDD4" /><Tx x={-174} y={36} s={200} cor={INK}>8</Tx><Tx x={-174} y={144} s={60} cor={INK}>quanto</Tx></g><g opacity={n > 1 ? 1 : 0.35}><Cd x={174} w={322} h={376} k={n > 1 ? A.hex : "#F4F4F2"} /><Tx x={174} y={10} s={86} cor={INK}>escura</Tx><Tx x={174} y={144} s={60} cor={INK}>por quê</Tx></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_vale - 0.75;
  const t3 = c.t_palavra - 1.7;
  const t4 = c.p_pensa - 0.4;
  const t5 = c.v_gostou - 1.0;
  const t6 = c.a_ficha - 1.1;
  const t7 = c.a_outra - 1.4;
  const t8 = c.a_juntas - 0.75;
  const t9 = c.a_janela - 1.2;
  const t10 = c.a_casal - 0.75;
  const t11 = c.a_dono - 0.9;
  const t12 = c.a_preco - 1.5;
  const t13 = c.a_mensagem - 2.0;
  const t14 = c.d_nota - 0.8;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 cartao", a: 0, b: t2, clima: "explicacao", vin: 0.74, push: 0.015, hits: [c.h_visita, c.h_palavra], punch: [{ at: c.h_visita, s: 1.0 }, { at: c.h_palavra, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Crt a="" /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="UMA PALAVRA SÓ" size={76} />,
    },
    {
      id: "2 nao vale", a: t2, b: t3, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_vale], punch: [{ at: c.t_vale, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nva n={(t > c.t_vale - 0.3 ? 1 : 0) + (t > c.t_vale + 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ESSAS NÃO VALEM" cor="red" size={72} />,
    },
    {
      id: "3 casa", a: t3, b: t4, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.t_palavra], punch: [{ at: c.t_palavra, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t3 + 0.05} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={80}>Se essa casa</Tx><Tx y={80} s={80}>fosse 1 palavra?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="PERGUNTE ASSIM" size={72} />,
    },
    {
      id: "4 escura", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_pensa, c.p_escura], punch: [{ at: c.p_pensa, s: 1.0 }, { at: c.p_escura, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Esc n={t > c.p_escura - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ELE PENSA E DIZ" size={74} />,
    },
    {
      id: "5 escolha", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_gostou, c.v_escolha], punch: [{ at: c.v_gostou, s: 1.0 }, { at: c.v_escolha, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Edu n={(t > c.v_gostou - 0.3 ? 1 : 0) + (t > c.v_escolha - 0.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="QUAL PERGUNTA?" size={76} />,
    },
    {
      id: "6 ficha", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_ficha], punch: [{ at: c.a_ficha, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fch n={prog(t, c.a_ficha - 0.4, 0.2)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t6, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ESCREVA NA FICHA" cor="green" size={70} />,
    },
    {
      id: "7 tres", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_outra, c.a_terceira], punch: [{ at: c.a_outra, s: 1.0 }, { at: c.a_terceira, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tvs n={1 + (t > c.a_outra - 0.3 ? 1 : 0) + (t > c.a_terceira - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="TRÊS VISITAS" size={84} />,
    },
    {
      id: "8 juntas", a: t8, b: t9, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_juntas], punch: [{ at: c.a_juntas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tvs j n={(t > c.a_juntas + 0.2 ? 1 : 0) + (t > c.a_juntas + 0.7 ? 1 : 0) + (t > c.a_juntas + 1.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="LEIA AS TRÊS" size={84} />,
    },
    {
      id: "9 janela", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_janela], punch: [{ at: c.a_janela, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Jan n={(t > c.a_janela - 0.3 ? 1 : 0) + (t > c.a_janela + 0.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ELE QUER JANELA" cor="green" size={74} />,
    },
    {
      id: "10 casal", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_casal, c.a_mostrar], punch: [{ at: c.a_casal, s: 1.0 }, { at: c.a_mostrar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Csl n={(t > c.a_casal - 0.3 ? 1 : 0) + (t > c.a_mostrar + 1.1 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="CADA UM A SUA" size={80} />,
    },
    {
      id: "11 dono", a: t11, b: t12, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_dono, c.a_barulhenta], punch: [{ at: c.a_dono, s: 1.0 }, { at: c.a_barulhenta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Qtr n={t > c.a_barulhenta - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="SERVE PARA O DONO" cor="red" size={66} />,
    },
    {
      id: "12 preco", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_preco], punch: [{ at: c.a_preco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pri n={t > c.a_preco - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="NESSA ORDEM" size={82} />,
    },
    {
      id: "13 mensagem", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_mensagem], punch: [{ at: c.a_mensagem, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Msg n={t > c.a_mensagem - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="COMECE COM ELA" cor="green" size={76} />,
    },
    {
      id: "14 final", a: t14, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_nota, c.d_que], punch: [{ at: c.d_nota, s: 1.0 }, { at: c.d_que, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_nota - 0.3 ? 1 : 0) + (t > c.d_que - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="NOTA OU PALAVRA?" cor="green" size={70} />,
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
