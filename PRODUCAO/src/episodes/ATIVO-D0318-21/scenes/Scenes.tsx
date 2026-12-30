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
 * ATIVO-D0318-21 — "Três fotos no dia da chave" (grade 18/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Câmera e foto da família → três relógios → conta de duas cores → ninguém quis enganar → régua sem número → os dois presentes → foto de perto → mensagem para os dois → até aqui e daqui → troca de nome → companhia sem saber → vendedor confere → dívida no CPF → chave e conta.
 * Números e telas ilustrativos. Fontes na Parte A do roteiro.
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
/** Pessoa chapada (~160 × 280, base em 0). */
const Pes: React.FC<{ x: number; y: number; s?: number; cor: string }> = ({ x, y, s = 1, cor }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-226} r={54} fill={DS.apoio.pele[0]} /><path d="M-78 0 V-90 Q-78 -160 0 -160 Q78 -160 78 -90 V0 Z" fill={cor} /></g>;
/** Chave deitada (~230 × 90). */
const Chv: React.FC<{ x: number; y: number; s?: number; r?: number; cor?: string }> = ({ x, y, s = 1, r = 0, cor = A.hex }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><circle cx={-70} r={46} fill={cor} /><circle cx={-78} r={15} fill={INK} strokeWidth={0} /><path d="M-26 -14 H112 V44 H84 V14 H62 V36 H36 V14 H-26 Z" fill={cor} /></g>;
/** Relógio de consumo (~190 × 230, centro em 0): `k` 0 luz, 1 água, 2 gás; `v` número. */
const Rel: React.FC<{ x: number; y: number; s?: number; k: number; v: string; on?: boolean }> = ({ x, y, s = 1, k, v, on = false }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-96} y={-116} width={192} height={232} rx={k === 1 ? 96 : 24} fill="#C9CDD4" /><rect x={-68} y={-46} width={136} height={58} rx={10} fill={INK} strokeWidth={8} /><Tx y={0} s={46} cor={on ? A.hex : "#F4F4F2"}>{v}</Tx><g transform="translate(0 62) scale(0.62)">{k === 0 ? <path d="M12 -48 L-30 10 H-2 L-12 50 L32 -10 H4 Z" fill={on ? A.hex : "#8E9096"} strokeWidth={10} /> : k === 1 ? <path d="M0 -50 Q38 -4 38 14 A38 38 0 1 1 -38 14 Q-38 -4 0 -50 Z" fill={on ? A.hex : "#8E9096"} strokeWidth={10} /> : <path d="M2 -52 Q42 -10 34 22 Q28 50 0 50 Q-32 50 -34 18 Q-34 -4 -14 -22 Q-10 -6 0 -4 Q12 -22 2 -52 Z" fill={on ? A.hex : "#8E9096"} strokeWidth={10} />}</g></g>;
/** Câmera e foto da família: `n` flashes 0–3; `x` 0–1 risca a foto. */
export const Cfm: React.FC<{ n: number; x: number }> = ({ n, x }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Chv x={-190} y={-140} s={0.9} r={-8} /><g transform="translate(-190 60)"><path d="M-140 -70 H-70 L-46 -108 H46 L70 -70 H140 V100 H-140 Z" fill="#8E9096" /><circle cy={14} r={64} fill="#F4F4F2" /><circle cy={14} r={34} fill={INK} strokeWidth={0} /></g>{[0, 1, 2].map((i) => <circle key={i} cx={-270 + i * 80} cy={196} r={20} fill={n > i ? A.hex : "#59606E"} strokeWidth={8} />)}<g transform="translate(186 0) rotate(4)"><rect x={-150} y={-180} width={300} height={350} rx={12} fill="#F4F4F2" /><rect x={-124} y={-154} width={248} height={240} fill="#59606E" strokeWidth={9} /><g transform="translate(0 82)"><Pes x={-62} y={0} s={0.62} cor="#C9CDD4" /><Pes x={62} y={0} s={0.62} cor="#8E9096" /><Pes x={0} y={0} s={0.42} cor="#F4F4F2" /></g>{x > 0.03 ? <path d="M-130 -160 L130 146 M130 -160 L-130 146" stroke={DS.cor.alerta.hex} strokeWidth={28} opacity={x} /> : null}</g></g>;
/** Três relógios (`n` 0–3). */
export const Tre: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["luz", "4821"], ["água", "0937"], ["gás", "0215"]] as [string, string][]).map(([a, v], i) => <g key={a} opacity={n > i ? 1 : 0.35}><Rel x={-228 + i * 228} y={-56} s={1.08} k={i} v={v} on={n > i} /><Tx x={-228 + i * 228} y={156} s={68} cor={n > i ? A.hex : "#F4F4F2"}>{a}</Tx></g>)}</g>;
/** Conta de duas cores: `p` 0–1 separa o pedaço do antigo dono. */
export const Cta: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-200} width={600} height={390} rx={24} fill="#F4F4F2" /><Tx x={-90} y={-122} s={58} cor={INK}>conta de luz</Tx><path d="M-256 -78 H256" stroke="#C9CDD4" strokeWidth={12} />{Array.from({ length: 10 }, (_, i) => { const d = i < 4 && p > i * 0.2; return <rect key={i} x={-256 + i * 52} y={96 - 60 - ((i * 37) % 70)} width={40} height={60 + ((i * 37) % 70)} rx={6} fill={d ? DS.cor.alerta.hex : A.hex} strokeWidth={8} />; })}<g opacity={0.2 + 0.8 * p}><path d="M-258 116 H-58" stroke={DS.cor.alerta.hex} strokeWidth={14} /><Tx x={-160} y={166} s={38} cor={INK}>antigo dono</Tx></g><path d="M-44 116 H254" stroke={A.hex} strokeWidth={14} /><Tx x={106} y={166} s={38} cor={INK}>novo dono</Tx></g>;
/** Régua de consumo sem o número do meio: `p` 0–1 pisca a falta. */
export const Reg: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-320 40 H320" stroke="#F4F4F2" strokeWidth={22} /><path d="M-320 -10 V90 M320 -10 V90" stroke="#F4F4F2" strokeWidth={20} />{Array.from({ length: 11 }, (_, i) => <path key={i} d={`M${-256 + i * 51} 40 V68`} stroke="#8E9096" strokeWidth={11} />)}<g transform={`translate(0 -76) scale(${0.8 + 0.2 * p})`}><rect x={-108} y={-88} width={216} height={150} rx={22} fill={DS.cor.alerta.hex} strokeDasharray="28 18" /><Tx y={42} s={130} cor={INK}>?</Tx></g><path d="M0 0 V80" stroke={DS.cor.alerta.hex} strokeWidth={20} strokeDasharray="20 16" /><Tx x={-215} y={160} s={52} cor="#F4F4F2">quem saiu</Tx><Tx x={205} y={160} s={52} cor="#F4F4F2">quem entrou</Tx></g>;
/** Os dois na frente do relógio. */
export const Dos: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-240} y={184} s={1.12} cor="#8E9096" /><Pes x={240} y={184} s={1.12} cor="#2F3E6E" /><Rel x={0} y={-40} s={1.2 + 0.08 * p} k={0} v="4821" on={p > 0.5} /><path d="M-340 190 H340" stroke="#8E9096" strokeWidth={14} /></g>;
/** Foto de perto: `p` 0–1 aproxima e a moldura fecha. */
export const Zom: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-200} width={600} height={390} rx={36} fill="#59606E" /><g transform={`scale(${0.7 + 0.55 * p})`}><rect x={-190} y={-74} width={380} height={148} rx={20} fill={INK} stroke="#C9CDD4" strokeWidth={14} /><Tx y={44} s={128} cor={A.hex}>4821</Tx></g>{([[-1, -1], [1, -1], [1, 1], [-1, 1]] as [number, number][]).map(([a, b], i) => <path key={i} transform={`translate(${a * 268} ${b * 158 - 5}) scale(${-a} ${-b})`} d="M0 62 V0 H62" fill="none" stroke="#F4F4F2" strokeWidth={17} />)}</g>;
/** Mensagem que vai para os dois (`n` 0–2). */
export const Msg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-170} y={-205} width={340} height={196} rx={24} fill="#F4F4F2" /><rect x={-142} y={-178} width={150} height={142} rx={10} fill={INK} strokeWidth={8} /><Tx x={-67} y={-90} s={46} cor={A.hex}>4821</Tx><Tx x={86} y={-116} s={42} cor={INK}>dia 18</Tx><Tx x={86} y={-60} s={42} cor={INK}>10h12</Tx>{["quem sai", "quem entra"].map((a, i) => { const on = n > i, k = i ? 1 : -1; return <g key={a} opacity={on ? 1 : 0.35}><path d={`M${k * 90} 6 L${k * 190} 70 m${-k * 34} -2 l${k * 34} 2 l${-k * 14} -32`} fill="none" stroke={on ? A.hex : "#8E9096"} strokeWidth={18} /><rect x={k * 180 - 158} y={92} width={316} height={100} rx={22} fill={on ? A.hex : "#C9CDD4"} /><Tx x={k * 180} y={160} s={52} cor={INK}>{a}</Tx></g>; })}</g>;
/** Até aqui × daqui para a frente (`n` 0–2). */
export const Lin: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-340} y={-60} width={336} height={120} rx={16} fill={n > 0 ? "#C9CDD4" : "#59606E"} /><rect x={4} y={-60} width={336} height={120} rx={16} fill={n > 1 ? A.hex : "#59606E"} /><path d="M0 -130 V120" stroke="#F4F4F2" strokeWidth={20} /><g transform="translate(0 -160)"><rect x={-116} y={-44} width={232} height={92} rx={18} fill="#F4F4F2" /><Tx y={24} s={66} cor={INK}>4821</Tx></g><Tx x={-172} y={18} s={52} cor={INK}>é de um</Tx><Tx x={172} y={18} s={52} cor={INK}>é do outro</Tx><Tx x={-176} y={164} s={42} cor="#F4F4F2">até aqui</Tx><Tx x={172} y={164} s={42} cor={n > 1 ? A.hex : "#F4F4F2"}>daqui em diante</Tx></g>;
/** Conta com o nome trocado: `p` 0–1 troca. */
export const Nom: React.FC<{ p: number; ok?: boolean }> = ({ p, ok = true }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-300} y={-200} width={600} height={390} rx={24} fill="#F4F4F2" /><Tx y={-118} s={66} cor={INK}>conta de água</Tx><path d="M-250 -72 H250" stroke="#C9CDD4" strokeWidth={12} /><Tx x={-190} y={16} s={48} cor="#59606E">nome:</Tx><rect x={-108} y={-42} width={366} height={96} rx={18} fill={p > 0.5 ? (ok ? A.hex : "#C9CDD4") : DS.cor.alerta.hex} strokeWidth={10} /><Tx x={75} y={24} s={52} cor={INK}>{p > 0.5 ? "comprador" : "vendedor"}</Tx><path d="M-250 104 H250 M-250 146 H130" stroke="#C9CDD4" strokeWidth={18} /></g>;
/** A companhia sem saber da venda (`p` 0–1). */
export const Cia: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-320} y={-110} width={300} height={290} fill="#8E9096" /><path d="M-340 -110 H0 L-40 -170 H-300 Z" fill="#C9CDD4" />{[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-290 + (i % 3) * 88} y={-76 + Math.floor(i / 3) * 86} width={58} height={56} rx={6} fill="#F4F4F2" strokeWidth={8} />)}<rect x={-206} y={104} width={72} height={76} fill={INK} strokeWidth={0} /><g transform={`translate(180 -20) scale(${0.6 + 0.4 * p})`} opacity={0.2 + 0.8 * p}><path d="M-150 -120 H150 Q170 -120 170 -100 V70 Q170 90 150 90 H-60 L-120 146 L-112 90 H-150 Q-170 90 -170 70 V-100 Q-170 -120 -150 -120 Z" fill="#F4F4F2" /><Tx y={-22} s={68} cor={INK}>vendeu?</Tx><Tx y={54} s={54} cor="#59606E">não sabia</Tx></g><path d="M-345 186 H345" stroke="#8E9096" strokeWidth={14} /></g>;
/** Dívida caindo no CPF errado (`p` 0–1). */
export const Div: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-205} y={184} s={1.14} cor="#8E9096" /><g transform="translate(150 60)"><rect x={-175} y={-60} width={350} height={180} rx={22} fill="#F4F4F2" /><Tx y={18} s={64} cor={INK}>CPF dele</Tx><path d="M-130 70 H130" stroke="#C9CDD4" strokeWidth={18} /></g><g transform={`translate(150 ${-190 + 118 * p}) rotate(${-12 + 6 * p})`}><rect x={-136} y={-62} width={272} height={124} rx={18} fill={DS.cor.alerta.hex} /><Tx y={24} s={70} cor={INK}>dívida</Tx></g><path d="M-340 190 H340" stroke="#8E9096" strokeWidth={14} /></g>;
/** Chave em um segundo × conta que espera o pedido (`n` 0–2). */
export const Seg: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["1 segundo", 0], ["só pedindo", 1]] as [string, number][]).map(([a, i]) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}><rect x={-165} y={-195} width={330} height={385} rx={26} fill={on && i ? A.hex : "#F4F4F2"} />{i ? <g transform="translate(0 -46)"><rect x={-90} y={-112} width={180} height={206} rx={14} fill="#F4F4F2" /><Tx y={-58} s={46} cor={INK}>conta</Tx><path d="M-56 -26 H56 M-56 10 H30" stroke="#C9CDD4" strokeWidth={15} /><path d="M-40 58 l24 24 l52 -56" fill="none" strokeWidth={17} /></g> : <Chv x={-10} y={-50} s={1.18} r={-14} />}<Tx y={144} s={50} cor={INK}>{a}</Tx></g>; })}</g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_luz - 1.05;
  const t3 = c.p_conta - 1.85;
  const t4 = c.v_enganar - 0.75;
  const t5 = c.v_numero - 1.0;
  const t6 = c.a_perto - 3.15;
  const t7 = c.a_perto - 1.15;
  const t8 = c.a_mande - 0.5;
  const t9 = c.a_outro - 3.8;
  const t10 = c.a_comprador - 0.75;
  const t11 = c.a_companhia - 0.7;
  const t12 = c.a_vendedor - 0.75;
  const t13 = c.a_cpf - 2.85;
  const t14 = c.d_segundo - 1.85;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 tres fotos", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_chave, c.h_fotos, c.h_familia], punch: [{ at: c.h_chave, s: 1.0 }, { at: c.h_fotos, s: 1.0 }, { at: c.h_familia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cfm n={[0, 1, 2].filter((i) => t > c.h_fotos - 0.5 + i * 0.16).length} x={prog(t, c.h_familia - 0.3, 0.25, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="TRÊS FOTOS" cor="green" size={84} />,
    },
    {
      id: "2 relogios", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_luz, c.t_agua, c.t_gas], punch: [{ at: c.t_luz, s: 1.0 }, { at: c.t_agua, s: 1.0 }, { at: c.t_gas, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tre n={(t > c.t_luz - 0.4 ? 1 : 0) + (t > c.t_agua - 0.4 ? 1 : 0) + (t > c.t_gas - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="OS RELÓGIOS" size={80} />,
    },
    {
      id: "3 conta", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_conta, c.p_antigo], punch: [{ at: c.p_conta, s: 1.0 }, { at: c.p_antigo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cta p={prog(t, c.p_antigo - 1.3, 0.9, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="UM MÊS DEPOIS" cor="red" size={72} />,
    },
    {
      id: "4 ninguem", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.v_enganar], punch: [{ at: c.v_enganar, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={90}>Eu não quis</Tx><Tx y={80} s={90}>enganar você.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="SEM CULPADO" size={80} />,
    },
    {
      id: "5 numero", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_numero], punch: [{ at: c.v_numero, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Reg p={prog(t, c.v_numero - 0.35, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="FALTOU O NÚMERO" cor="red" size={68} />,
    },
    {
      id: "6 os dois", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [t6 + 0.9], punch: [{ at: t6 + 0.9, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dos p={prog(t, t6 + 0.6, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="COM OS DOIS ALI" cor="green" size={68} />,
    },
    {
      id: "7 perto", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_perto], punch: [{ at: c.a_perto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Zom p={prog(t, c.a_perto - 0.8, 0.7, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="FOTO DE PERTO" cor="green" size={74} />,
    },
    {
      id: "8 mande", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_mande], punch: [{ at: c.a_mande, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Msg n={(t > c.a_mande + 0.8 ? 1 : 0) + (t > c.a_mande + 1.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={gesto(t, t8, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="MANDE NA HORA" cor="green" size={74} />,
    },
    {
      id: "9 linha", a: t9, b: t10, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_outro], punch: [{ at: c.a_outro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lin n={(t > t9 + 0.7 ? 1 : 0) + (t > c.a_outro - 1.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="E ESCREVA" size={84} />,
    },
    {
      id: "10 nome", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_comprador], punch: [{ at: c.a_comprador, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nom p={prog(t, c.a_comprador + 0.6, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.comprador} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="TROQUE O NOME" cor="green" size={74} />,
    },
    {
      id: "11 companhia", a: t11, b: t12, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_companhia], punch: [{ at: c.a_companhia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cia p={prog(t, c.a_companhia - 0.1, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ELA NÃO ADIVINHA" cor="red" size={66} />,
    },
    {
      id: "12 vendedor", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_vendedor], punch: [{ at: c.a_vendedor, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Meu nome</Tx><Tx y={80} s={104}>já saiu?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="O VENDEDOR CONFERE" size={60} />,
    },
    {
      id: "13 divida", a: t13, b: t14, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_cpf], punch: [{ at: c.a_cpf, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Div p={prog(t, c.a_cpf - 0.5, 0.4, ease.in)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="SENÃO..." cor="red" size={88} />,
    },
    {
      id: "14 so pedindo", a: t14, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_segundo, c.d_pede], punch: [{ at: c.d_segundo, s: 1.0 }, { at: c.d_pede, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Seg n={(t > c.d_segundo - 0.7 ? 1 : 0) + (t > c.d_pede - 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="CHAVE E CONTA" cor="green" size={74} />,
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
