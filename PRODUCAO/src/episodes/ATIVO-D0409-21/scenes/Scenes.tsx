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
 * ATIVO-D0409-21 — "Esconda o preço e pergunte" (grade 09/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Tarja no preço → três pessoas → quinhentos × trezentos → olhar de cliente → por quê → três palavras → lista → foto trocada → palpite sobe → vendidos da rua → palpite alto → dedo que passa.
 * Palpites e valores de faz de conta. Fontes na Parte A do roteiro.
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
/** Foto da casa (centro em 0, 300 × 220): `e` escura, `q` mostra o quintal. */
const Fto: React.FC<{ x: number; y: number; s?: number; e?: boolean; q?: boolean }> = ({ x, y, s = 1, e, q }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-150} y={-110} width={300} height={220} rx={12} fill={e ? "#2C3444" : "#6E86B0"} />{q ? <g><path d="M-144 30 H144 V104 H-144 Z" fill="#8E9096" strokeWidth={8} /><path d="M70 60 V-10" strokeWidth={16} /><circle cx={70} cy={-34} r={44} fill="#C9CDD4" strokeWidth={9} /><path d="M-110 30 V-20 M-70 30 V-20 M-30 30 V-20 M-124 -4 H-16" stroke="#F4F4F2" strokeWidth={11} /></g> : <path d="M-70 100 V0 L0 -66 L70 0 V100 Z" fill={e ? "#59606E" : "#F4F4F2"} strokeWidth={10} />}{e ? null : <circle cx={-104} cy={-66} r={22} fill="#F4F4F2" strokeWidth={8} />}</g>;
/** Balão pequeno com texto (centro em 0). */
const Blo: React.FC<{ x: number; y: number; w: number; k: string; a: string; z: number }> = ({ x, y, w, k, a, z }) => <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-46} width={w} height={92} rx={22} fill={k} /><path d="M-18 44 L0 76 L18 44" fill={k} /><rect x={-18} y={34} width={36} height={14} fill={k} stroke="none" /><Tx y={z * 0.35} s={z} cor={INK}>{a}</Tx></g>;
/** Anúncio com o preço: `n` 0–1 cobre o preço. */
export const Anu: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-220} y={-204} width={440} height={404} rx={26} fill="#F4F4F2" /><Fto x={0} y={-70} s={1.18} /><path d="M-176 88 H60" stroke="#C9CDD4" strokeWidth={16} /><rect x={-186} y={112} width={372} height={70} rx={12} fill={n > 0 ? INK : "#C9CDD4"} />{n > 0 ? <Tx y={168} s={64} cor="#F4F4F2">? ? ?</Tx> : <Tx y={166} s={54} cor={INK}>R$ 500 mil</Tx>}</g>;
/** Três pessoas olhando: `n` 0–1. */
const G3: [number, string, number][] = [[-216, "#6E86B0", 0], [0, "#6E7480", 3], [216, "#C9CDD4", 2]];
export const Tre: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{n > 0 ? G3.map(([x]) => <Blo key={x} x={x} y={-140} w={170} k={A.hex} a="R$ ?" z={58} />) : <Fto x={0} y={-110} s={0.86} />}{G3.map(([x, k, p]) => <Pes key={x} x={x} y={196} s={0.84} k={k} p={DS.apoio.pele[p]} />)}</g>;
/** Você × elas: `n` 0–2. */
export const Plp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(0 -138)" opacity={n > 0 ? 1 : 0.35}><rect x={-268} y={-60} width={536} height={120} rx={22} fill="#F4F4F2" /><Tx y={24} s={68} cor={INK}>você: 500 mil</Tx></g>{G3.map(([x, k, p]) => <g key={x}><Pes x={x} y={210} s={0.56} k={k} p={DS.apoio.pele[p]} /><g opacity={n > 1 ? 1 : 0}><Blo x={x} y={-10} w={176} k={DS.cor.alerta.hex} a="300" z={66} /></g></g>)}</g>;
/** O olhar do cliente: `n` 0–2. */
export const Olh: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-174 0)" opacity={n > 1 ? 0.45 : 1}><Cd x={0} w={322} h={350} k="#C9CDD4" /><rect x={-78} y={-134} width={156} height={180} rx={14} fill="#F4F4F2" /><path d="M-46 -90 H46 M-46 -46 H46 M-46 -2 H10" strokeWidth={13} /><Tx y={116} s={52} cor={INK}>avaliação</Tx>{n > 0 ? <Sel x={120} y={-150} c={false} r={46} /> : null}</g><g transform="translate(174 0)" opacity={n > 1 ? 1 : 0.35}><Cd x={0} w={322} h={350} k={n > 1 ? A.hex : "#C9CDD4"} /><path d="M-112 -44 Q0 -146 112 -44 Q0 58 -112 -44 Z" fill="#F4F4F2" /><circle cy={-44} r={38} fill="#2F3F66" /><Tx y={116} s={56} cor={INK}>o olhar</Tx></g></g>;
/** O que cada pessoa falou: `n` 0–3. */
export const Raz: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["parece escuro", "achei pequeno", "cadê o quintal?"].map((a, i) => <g key={a} transform={`translate(0 ${-136 + i * 136})`} opacity={n > i ? 1 : 0.35}><g transform="translate(-262 58)"><Pes x={0} y={0} s={0.44} k={G3[i][1]} p={DS.apoio.pele[G3[i][2]]} /></g><path d="M-196 -16 L-164 -30 V6 Z" fill={n > i ? "#F4F4F2" : "#C9CDD4"} /><rect x={-170} y={-56} width={480} height={112} rx={22} fill={n > i ? "#F4F4F2" : "#C9CDD4"} /><Tx x={70} y={19} s={54} cor={INK}>{a}</Tx></g>)}</g>;
/** Lista de conserto: `n` 0–1. */
export const Lst: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-250} y={-200} width={500} height={396} rx={22} fill="#F4F4F2" /><rect x={-250} y={-200} width={500} height={90} rx={22} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx y={-136} s={56} cor={INK}>consertar</Tx>{["luz", "tamanho", "quintal"].map((a, i) => <g key={a} transform={`translate(0 ${-46 + i * 86})`}><rect x={-196} y={-30} width={60} height={60} rx={10} fill="#C9CDD4" strokeWidth={10} /><Tx x={40} y={20} s={56} cor={INK}>{a}</Tx></g>)}</g>;
/** Foto escura vira foto boa: `n` 0–2. */
export const Trc: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fto x={-178} y={-20} s={1.02} e={n < 1} /><g opacity={n > 1 ? 1 : 0.35}><Fto x={178} y={-20} s={1.02} q /></g><Tx x={-178} y={166} s={58} cor={n > 0 ? A.hex : "#F4F4F2"}>com luz</Tx><Tx x={178} y={166} s={58} cor={n > 1 ? A.hex : "#8E9096"}>quintal</Tx>{n > 0 ? <Sel x={-44} y={-130} c r={42} /> : null}{n > 1 ? <Sel x={312} y={-130} c r={42} /> : null}</g>;
/** O palpite sobe: `p` 0–1. */
export const Sob: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-290 130 H290" stroke="#F4F4F2" strokeWidth={18} /><rect x={-216} y={-20} width={170} height={140} rx={10} fill="#C9CDD4" /><Tx x={-131} y={-48} s={62} cor="#F4F4F2">300</Tx><rect x={46} y={120 - 140 - 100 * p} width={170} height={140 + 100 * p} rx={10} fill={p > 0.5 ? A.hex : "#C9CDD4"} /><Tx x={131} y={-48 - 100 * p} s={62} cor={p > 0.5 ? A.hex : "#F4F4F2"}>{p > 0.5 ? "450" : "300"}</Tx><Tx x={-131} y={196} s={52} cor="#F4F4F2">antes</Tx><Tx x={131} y={196} s={52} cor="#F4F4F2">depois</Tx></g>;
/** Vendidos da rua: `n` 0–1. */
export const Vnd: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[-216, 0, 216].map((x, i) => <g key={x}><Lar x={x} y={106} s={0.58} k={n > 0 ? A.hex : "#C9CDD4"} /><g transform={`translate(${x} 156)`} opacity={n > 0 ? 1 : 0.35}><rect x={-96} y={-36} width={192} height={76} rx={12} fill="#F4F4F2" /><Tx y={19} s={44} cor={INK}>{["390", "410", "400"][i]}</Tx></g></g>)}<Tx y={-152} s={62} cor={n > 0 ? A.hex : "#F4F4F2"}>vendidos da rua</Tx></g>;
/** Palpite alto: `n` 0–2. */
export const Mai: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Blo x={-150} y={-120} w={270} k={n > 0 ? A.hex : "#C9CDD4"} a="600 mil" z={62} /><Pes x={-150} y={196} s={0.9} k="#6E86B0" p={DS.apoio.pele[3]} /><g opacity={n > 1 ? 1 : 0.35}><Fto x={170} y={-10} s={0.92} />{n > 1 ? <g><circle cx={196} cy={10} r={78} fill="none" stroke={INK} strokeWidth={32} /><circle cx={196} cy={10} r={78} fill="none" stroke="#F4F4F2" strokeWidth={17} /><path d="M254 68 L306 124" stroke={INK} strokeWidth={42} /><path d="M254 68 L306 124" stroke="#F4F4F2" strokeWidth={24} /></g> : null}</g><Tx x={170} y={186} s={54} cor={n > 1 ? "#F4F4F2" : "#8E9096"}>é real?</Tx></g>;
/** O dedo que passa: `p` 0–1. */
export const Pss: React.FC<{ n: number; p: number }> = ({ n, p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-150} y={-216} width={300} height={416} rx={36} fill="#2C3444" /><clipPath id="tela21"><rect x={-128} y={-194} width={256} height={372} rx={18} /></clipPath><g clipPath="url(#tela21)"><rect x={-128} y={-194} width={256} height={372} fill="#F4F4F2" stroke="none" />{[0, 1, 2].map((i) => <g key={i} transform={`translate(0 ${-96 + i * 214 - 214 * p})`}><Fto x={0} y={0} s={0.74} e={i === 0} /><rect x={-104} y={92} width={130} height={24} rx={8} fill={i === 0 && n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={6} /></g>)}</g>{n > 1 ? <path d="M216 90 V-90 m-44 44 l44 -44 l44 44" fill="none" stroke={DS.cor.alerta.hex} strokeWidth={26} /> : null}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_fotos - 0.75;
  const t3 = c.p_quinhentos - 0.8;
  const t4 = c.v_avaliadoras - 1.3;
  const t5 = c.a_que - 1.8;
  const t6 = c.a_escuro - 1.2;
  const t7 = c.a_lista - 1.9;
  const t8 = c.a_troque - 0.3;
  const t9 = c.a_subiu - 2.6;
  const t10 = c.a_vendidos - 1.7;
  const t11 = c.a_demais - 5.2;
  const t12 = c.d_explica - 1.0;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 tarja", a: 0, b: t2, clima: "explicacao", vin: 0.74, push: 0.015, hits: [c.h_publicar, c.h_preco], punch: [{ at: c.h_publicar, s: 1.0 }, { at: c.h_preco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Anu n={t > c.h_preco - 0.7 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="ESCONDA O PREÇO" size={72} />,
    },
    {
      id: "2 tres", a: t2, b: t3, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.t_fotos, c.t_custa], punch: [{ at: c.t_fotos, s: 1.0 }, { at: c.t_custa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tre n={t > c.t_custa - 1.4 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="QUANTO CUSTA?" size={80} />,
    },
    {
      id: "3 palpite", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_quinhentos, c.p_trezentos], punch: [{ at: c.p_quinhentos, s: 1.0 }, { at: c.p_trezentos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Plp n={(t > c.p_quinhentos - 0.4 ? 1 : 0) + (t > c.p_trezentos - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="DOEU" cor="red" size={112} />,
    },
    {
      id: "4 olhar", a: t4, b: t5, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_avaliadoras, c.v_cliente], punch: [{ at: c.v_avaliadoras, s: 1.0 }, { at: c.v_cliente, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Olh n={(t > c.v_avaliadoras - 0.3 ? 1 : 0) + (t > c.v_cliente - 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="ELAS VEEM" size={96} />,
    },
    {
      id: "5 porque", a: t5, b: t6, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_que], punch: [{ at: c.a_que, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t5 + 0.5} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Por que</Tx><Tx y={80} s={100}>esse valor?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t5, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="A PERGUNTA DE OURO" size={62} />,
    },
    {
      id: "6 razoes", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_escuro, c.a_pequeno, c.a_quintal], punch: [{ at: c.a_escuro, s: 1.0 }, { at: c.a_pequeno, s: 1.0 }, { at: c.a_quintal, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Raz n={(t > c.a_escuro - 0.5 ? 1 : 0) + (t > c.a_pequeno - 0.5 ? 1 : 0) + (t > c.a_quintal - 1.0 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="ANOTE TUDO" size={92} />,
    },
    {
      id: "7 lista", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_lista], punch: [{ at: c.a_lista, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lst n={t > c.a_lista - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="SUA LISTA" size={96} />,
    },
    {
      id: "8 troca", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_troque], punch: [{ at: c.a_troque, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trc n={(t > c.a_troque + 0.2 ? 1 : 0) + (t > c.a_troque + 1.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="TROQUE A FOTO" cor="green" size={78} />,
    },
    {
      id: "9 subiu", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_subiu], punch: [{ at: c.a_subiu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sob p={prog(t, c.a_subiu - 0.4, 0.5)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={5} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="OUTRAS TRÊS" cor="green" size={88} />,
    },
    {
      id: "10 vendidos", a: t10, b: t11, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_vendidos], punch: [{ at: c.a_vendidos, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Vnd n={t > c.a_vendidos - 0.3 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="CONTINUOU BAIXO?" size={68} />,
    },
    {
      id: "11 alto", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_demais], punch: [{ at: c.a_demais, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Mai n={(t > t11 + 0.5 ? 1 : 0) + (t > c.a_demais - 1.8 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="VEIO MAIS ALTO?" size={72} />,
    },
    {
      id: "12 final", a: t12, b: tFim, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.d_explica, c.d_passar], punch: [{ at: c.d_explica, s: 1.0 }, { at: c.d_passar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pss n={(t > c.d_explica - 0.3 ? 1 : 0) + (t > c.d_passar - 0.5 ? 1 : 0)} p={prog(t, c.d_passar - 0.3, 0.4)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="SEM PERGUNTA" cor="red" size={84} />,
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
