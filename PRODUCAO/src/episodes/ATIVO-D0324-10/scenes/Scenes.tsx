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
 * ATIVO-D0324-10 — "Meu irmão mora lá de favor" (grade 24/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Placa de vende-se e irmão no sofá → quatro anos sem aluguel nem papel → café e silêncio → de graça também é acordo → quem dorme aqui → conversa antes do anúncio → três linhas → assinatura dos dois → aviso com prazo → advogado, não corretor → comprador com a data → favor sem data.
 * Família inventada, documentos ilustrativos. Fontes na Parte A do roteiro.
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
/** Casinha (~230 × 200, base em 0). */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-88 0 V-108 H88 V0 Z" fill={k} /><path d="M-116 -104 L0 -198 L116 -104 Z" fill="#59606E" /><rect x={-24} y={-66} width={48} height={66} fill={INK} strokeWidth={0} /></g>;
/** Folha com título (w × h, centro em 0). */
const Fol: React.FC<{ x: number; y: number; w?: number; h?: number; ti: string; sz?: number; k?: string; children?: React.ReactNode }> = ({ x, y, w = 300, h = 380, ti, sz = 50, k = "#F4F4F2", children }) => <g transform={`translate(${x} ${y})`}><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill={k} /><Tx y={-h / 2 + 66} s={sz} cor={INK}>{ti}</Tx>{children}</g>;
/** Calendário de parede (260 × 260, centro em 0): `d` dia marcado. */
const Cld: React.FC<{ x: number; y: number; s?: number; d?: string; k?: string }> = ({ x, y, s = 1, d = "", k = "#C9CDD4" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-140} y={-140} width={280} height={290} rx={24} fill="#F4F4F2" /><path d="M-140 -116 Q-140 -140 -116 -140 H116 Q140 -140 140 -116 V-70 H-140 Z" fill="#8E9096" /><path d="M-70 -164 V-112 M70 -164 V-112" strokeWidth={18} /><rect x={-96} y={-42} width={192} height={160} rx={18} fill={k} /><Tx y={76} s={112} cor={INK}>{d}</Tx></g>;
/** Irmão deitado no sofá e placa na porta: `n` 0–2; `t` respira. */
export const Sfi: React.FC<{ n: number; t: number }> = ({ n, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-222 0)" opacity={n > 0 ? 1 : 0.4}><path d="M0 0 V186" strokeWidth={26} stroke="#8E9096" /><rect x={-122} y={-172} width={244} height={176} rx={18} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx y={-96} s={62} cor={INK}>vende</Tx><Tx y={-32} s={62} cor={INK}>-se</Tx></g><g transform="translate(120 40)" opacity={n > 1 ? 1 : 0.5}><rect x={-196} y={-96} width={392} height={150} rx={40} fill="#59606E" /><rect x={-226} y={-36} width={74} height={156} rx={30} fill="#59606E" /><rect x={152} y={-36} width={74} height={156} rx={30} fill="#59606E" /><rect x={-160} y={30} width={320} height={84} rx={22} fill="#8E9096" /><path d="M-176 122 V146 M176 122 V146" strokeWidth={20} /><g transform={`translate(0 ${3 * Math.sin(t * 2.2)})`}><path d="M-64 34 Q-60 -22 -4 -22 H60 Q92 -20 96 14 L132 30 V56 H-60 Z" fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><circle cx={-104} cy={0} r={50} fill={DS.apoio.pele[0]} /><path d="M-154 -6 Q-150 -58 -98 -54 Q-62 -48 -58 -20 Q-96 -34 -154 -6 Z" fill={INK} strokeWidth={0} /><path d="M-124 10 h20 M-92 10 h18" strokeWidth={8} /></g></g>{n > 1 ? <g transform="translate(120 -128)"><Tx y={0} s={72} cor="#F4F4F2">zzz</Tx></g> : null}</g>;
/** Quatro anos sem nada: `n` 0–3. */
export const Fvr: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4} transform="translate(-216 0)"><circle r={122} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx y={22} s={130} cor={INK}>4</Tx><Tx y={76} s={48} cor={INK}>anos</Tx></g>{[["aluguel", "zero"], ["papel", "nenhum"]].map(([a, b], i) => { const on = n > i + 1; return <g key={a} transform={`translate(134 ${-90 + i * 180})`} opacity={on ? 1 : 0.38}><rect x={-206} y={-74} width={412} height={148} rx={24} fill={on ? "#F4F4F2" : "#C9CDD4"} /><Tx y={-14} s={46} cor="#59606E">{a}</Tx><Tx y={48} s={68} cor={INK}>{b}</Tx></g>; })}</g>;
/** Xícara do irmão e a pergunta do comprador: `n` 0–2; `t` balança o vapor. */
export const Caf: React.FC<{ n: number; t: number }> = ({ n, t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-206 40)"><path d="M-104 -50 H84 V40 Q84 116 -10 116 Q-104 116 -104 40 Z" fill="#F4F4F2" /><path d="M84 -26 Q142 -26 142 18 Q142 62 82 58" fill="none" strokeWidth={20} stroke="#F4F4F2" /><path d="M-136 138 H116" strokeWidth={22} stroke="#8E9096" />{[-56, -8, 40].map((q, i) => <path key={q} d={`M${q} -80 q ${15 * Math.sin(t * 3 + i)} -28 0 -54 q ${-15 * Math.sin(t * 3 + i)} -24 0 -46`} fill="none" stroke="#C9CDD4" strokeWidth={13} opacity={n > 0 ? 0.9 : 0.2} />)}</g><g transform="translate(146 0)" opacity={n > 1 ? 1 : 0.38}><path d="M-176 -150 H176 Q198 -150 198 -128 V58 Q198 80 176 80 H20 L-30 142 L-24 80 H-176 Q-198 80 -198 58 V-128 Q-198 -150 -176 -150 Z" fill={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx y={-58} s={58} cor={INK}>fica vazia</Tx><Tx y={24} s={72} cor={INK}>quando?</Tx></g></g>;
/** De graça + sem papel = acordo: `n` 0–2. */
export const Aco: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["de graça", "sem papel"].map((a, i) => <g key={a} transform={`translate(${-172 + i * 344} -112)`}><rect x={-160} y={-64} width={320} height={128} rx={24} fill="#F4F4F2" /><Tx y={20} s={56} cor={INK}>{a}</Tx></g>)}<path d="M-172 -36 V10 H172 V-36 M0 10 V52 m-22 -20 l22 22 l22 -22" fill="none" stroke="#C9CDD4" strokeWidth={14} /><g transform="translate(0 134)" opacity={n > 0 ? 1 : 0.4}><rect x={-316} y={-62} width={632} height={126} rx={26} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx y={24} s={66} cor={INK}>{n > 1 ? "acordo com fim" : "é um acordo"}</Tx></g></g>;
/** Dono fala com o irmão antes do anúncio: `n` 0–2. */
export const Cnv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["conversar", "anunciar"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(${i ? 40 : -40} ${-94 + i * 190})`} opacity={on ? 1 : 0.4}><rect x={-296} y={-74} width={592} height={148} rx={28} fill={on ? (i ? "#F4F4F2" : A.hex) : "#C9CDD4"} /><circle cx={-216} r={50} fill="#F4F4F2" strokeWidth={12} /><Tx x={-216} y={24} s={66} cor={INK}>{String(i + 1)}</Tx><Tx x={48} y={24} s={70} cor={INK}>{a}</Tx></g>; })}</g>;
/** Três linhas do papel: `n` 0–3; `as` 0–1 assinaturas dos dois. */
export const Tln: React.FC<{ n: number; as?: number }> = ({ n, as = 0 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-336} y={-200} width={672} height={400} rx={22} fill="#F4F4F2" />{["quem mora", "até que dia", "quem entrega a chave"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-134 + i * 92})`} opacity={on ? 1 : 0.35}><circle cx={-276} r={30} fill={on ? A.hex : "#C9CDD4"} strokeWidth={9} /><text x={-222} y={18} fontFamily="Manrope" fontWeight={800} fontSize={46} fill={INK} stroke="none">{a}</text></g>; })}<path d="M-276 158 H-40 M40 158 H276" stroke="#8E9096" strokeWidth={8} />{[-158, 158].map((q, i) => <path key={q} d={`M${q - 88} 142 q 22 -52 44 -6 t 44 -8 t 48 -8 t 40 0`} fill="none" stroke={A.hex} strokeWidth={14} strokeDasharray={420} strokeDashoffset={420 * (1 - Math.min(1, Math.max(0, as * 2 - i)))} opacity={as > 0 ? 1 : 0} />)}</g>;
/** Aviso escrito e prazo: `n` 0–2. */
export const Avs: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Fol x={-184} y={0} ti="aviso" sz={66} k={n > 0 ? "#F4F4F2" : "#C9CDD4"}><path d="M-104 -62 H104 M-104 -14 H104 M-104 34 H40" stroke="#C9CDD4" strokeWidth={17} /><path d="M-84 128 Q-54 76 -30 124 T26 120 T90 110" fill="none" stroke={A.hex} strokeWidth={14} /></Fol><g opacity={n > 1 ? 1 : 0.4}><Cld x={186} y={-4} s={1.12} d="?" k={n > 1 ? A.hex : "#C9CDD4"} /></g></g>;
/** Quem resolve quando ele fica: `n` 0–2. */
export const Adv: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["advogado", "corretor"].map((a, i) => { const on = n > i, k = i ? DS.cor.alerta.hex : A.hex; return <g key={a} transform={`translate(0 ${-94 + i * 188})`} opacity={on ? 1 : 0.4}><rect x={-300} y={-76} width={600} height={152} rx={30} fill={on ? k : "#C9CDD4"} />{i ? <path d="M-248 -34 L-182 34 M-182 -34 L-248 34" strokeWidth={24} /> : <path d="M-252 0 l28 32 l52 -66" fill="none" strokeWidth={24} />}<Tx x={58} y={26} s={78} cor={INK}>{a}</Tx></g>; })}</g>;
/** Favor sem data vira problema com endereço: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.55 : 1}><Cld x={-186} y={-30} s={0.98} d={n > 0 ? "?" : ""} k={n > 0 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={-186} y={190} s={52} cor="#F4F4F2">sem data</Tx></g><path d="M-14 -10 H40 m-22 -22 l22 22 l-22 22" fill="none" stroke="#F4F4F2" strokeWidth={18} /><g opacity={n > 1 ? 1 : 0.4}><Lar x={196} y={124} s={1.2} k={n > 1 ? DS.cor.alerta.hex : "#C9CDD4"} /><Tx x={196} y={190} s={52} cor="#F4F4F2">endereço</Tx></g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_favor - 1.1;
  const t3 = c.p_cafe - 1.6;
  const t4 = c.v_acordo - 2.3;
  const t5 = c.a_dorme - 1.9;
  const t6 = c.a_conversar - 1.0;
  const t7 = c.a_linhas - 0.75;
  const t8 = c.a_assinam - 0.6;
  const t9 = c.a_prazo - 1.95;
  const t10 = c.a_advogado - 1.6;
  const t11 = c.a_comprador - 1.0;
  const t12 = c.d_data - 0.75;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 sofa", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_vender, c.h_sofa], punch: [{ at: c.h_vender, s: 1.0 }, { at: c.h_sofa, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Sfi n={(t > c.h_vender - 0.3 ? 1 : 0) + (t > c.h_sofa - 1.3 ? 1 : 0)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O DONO QUER VENDER" size={62} />,
    },
    {
      id: "2 favor", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_favor, c.t_assinou], punch: [{ at: c.t_favor, s: 1.0 }, { at: c.t_assinou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fvr n={(t > c.t_favor + 0.5 ? 1 : 0) + (t > c.t_assinou - 1.2 ? 1 : 0) + (t > c.t_assinou - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.B} seed={6} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ELE MORA DE FAVOR" size={64} />,
    },
    {
      id: "3 cafe", a: t3, b: t4, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_cafe, c.p_silencio], punch: [{ at: c.p_cafe, s: 1.0 }, { at: c.p_silencio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Caf n={(t > c.p_cafe - 0.3 ? 1 : 0) + (t > c.p_silencio - 1.7 ? 1 : 0)} t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="A PERGUNTA NA VISITA" cor="red" size={58} />,
    },
    {
      id: "4 acordo", a: t4, b: t5, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_acordo, c.v_combinado], punch: [{ at: c.v_acordo, s: 1.0 }, { at: c.v_combinado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Aco n={(t > c.v_acordo - 0.3 ? 1 : 0) + (t > c.v_combinado - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t4, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="TAMBÉM É ACORDO" cor="green" size={70} />,
    },
    {
      id: "5 dorme", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_dorme], punch: [{ at: c.a_dorme, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t5 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Quem dorme</Tx><Tx y={80} s={100}>aqui hoje?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="PERGUNTE NA CAPTAÇÃO" cor="green" size={56} />,
    },
    {
      id: "6 conversa", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_conversar], punch: [{ at: c.a_conversar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cnv n={(t > c.a_conversar - 0.3 ? 1 : 0) + (t > c.a_conversar + 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="NESTA ORDEM" cor="green" size={80} />,
    },
    {
      id: "7 linhas", a: t7, b: t8, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_linhas], punch: [{ at: c.a_linhas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tln n={(t > c.a_linhas + 0.1 ? 1 : 0) + (t > c.a_linhas + 1.0 ? 1 : 0) + (t > c.a_linhas + 1.9 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="3 LINHAS NO PAPEL" size={64} />,
    },
    {
      id: "8 assinam", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_assinam], punch: [{ at: c.a_assinam, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tln n={3} as={prog(t, c.a_assinam - 0.3, 0.8, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.B} seed={6} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="OS DOIS ASSINAM" cor="green" size={70} />,
    },
    {
      id: "9 prazo", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_prazo], punch: [{ at: c.a_prazo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Avs n={(t > c.a_prazo - 1.5 ? 1 : 0) + (t > c.a_prazo - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="NÃO TEM DATA?" size={76} />,
    },
    {
      id: "10 advogado", a: t10, b: t11, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_advogado], punch: [{ at: c.a_advogado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Adv n={(t > c.a_advogado - 0.3 ? 1 : 0) + (t > c.a_advogado + 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="PASSOU E ELE FICOU?" cor="red" size={60} />,
    },
    {
      id: "11 comprador", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_comprador], punch: [{ at: c.a_comprador, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t11 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={80}>Ele sai dia 30,</Tx><Tx y={80} s={80}>está assinado.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="DIGA AO COMPRADOR" cor="green" size={64} />,
    },
    {
      id: "12 data", a: t12, b: tFim, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.d_data, c.d_endereco], punch: [{ at: c.d_data, s: 1.0 }, { at: c.d_endereco, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_data - 0.3 ? 1 : 0) + (t > c.d_endereco - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="FAVOR SEM DATA" cor="red" size={72} />,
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
