import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, Carimbo, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0122-10 — "Minha esposa ainda não sabe" (grade 22/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * O pedido de segredo → a pilha que cresce → ela descobre e diz não → o que ela recusou foi ficar de fora →
 * presente ou conversa → decidem juntos. Situação ilustrativa.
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
const ELE = { ...VIS.comprador, cabeloTipo: "curto" as const, terno: "#6E7480", sombraTerno: "#59606E" };
const ELA = { ...VIS.comprador, terno: "#4F6A8C", sombraTerno: "#405878", camisa: "#4F6A8C" };
/** Celular de frente com a conversa; `pts` = pontinhos (0–1), `msg` = linhas do balão. */
const Cel: React.FC<{ t: number; pts?: number; msg?: string[]; fs?: number; verde?: boolean; st?: string }> = ({ t, pts = 0, msg, fs = 60, verde = false, st = "" }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-400} y={-225} width={800} height={450} rx={60} fill="#22252C" /><rect x={-366} y={-192} width={732} height={384} rx={34} fill="#3A4A60" strokeWidth={8} /><path d="M-366 -110 H366" strokeWidth={6} /><circle cx={-310} cy={-150} r={24} fill="#C9CDD4" strokeWidth={6} /><text x={-268} y={-136} fontFamily={F.sans} fontWeight={700} fontSize={42} fill="#F4F4F2" strokeWidth={0}>Corretor</text>{st ? <text x={340} y={-136} textAnchor="end" fontFamily={F.sans} fontWeight={700} fontSize={38} fill={pts > 0.5 ? A.hex : "#C9CDD4"} strokeWidth={0}>{st}</text> : null}
  {pts > 0.02 ? <g opacity={pts} transform="translate(0 45)"><rect x={-200} y={-80} width={400} height={160} rx={70} fill="#F4F4F2" strokeWidth={10} />{[0, 1, 2].map((i) => <circle key={i} cx={-96 + i * 96} cy={-26 * Math.max(0, Math.sin(t * 7 - i * 0.9))} r={28} fill="#22252C" strokeWidth={0} />)}</g> : null}
  {msg ? <g transform="translate(0 45)"><rect x={-345} y={-122} width={690} height={244} rx={34} fill={verde ? A.hex : "#F4F4F2"} strokeWidth={10} />{msg.map((m, i) => <Tx key={i} y={(i - (msg.length - 1) / 2) * fs * 1.22 + fs * 0.35} s={fs} cor={verde ? DS.cor.acento.ink : INK}>{m}</Tx>)}</g> : null}
</g>;
const Cadeado: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><path d="M-80 -40 V-110 A80 80 0 0 1 80 -110 V-40" fill="none" strokeWidth={56} transform={`translate(0 ${-50 * p}) rotate(${-24 * p} -80 -40)`} /><path d="M-80 -40 V-110 A80 80 0 0 1 80 -110 V-40" fill="none" stroke="#C9CDD4" strokeWidth={30} transform={`translate(0 ${-50 * p}) rotate(${-24 * p} -80 -40)`} /><rect x={-150} y={-50} width={300} height={240} rx={34} fill={p > 0.4 ? A.hex : "#8E9096"} /><Tx y={126} s={160} cor={p > 0.4 ? DS.cor.acento.ink : INK}>{""}</Tx></g>;
/** Papel com três linhas; cada `p` acende a linha. */
const Lista: React.FC<{ it: [string, number][] }> = ({ it }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-370} y={-215} width={740} height={430} rx={24} fill="#F4F4F2" />{it.map(([k, p], i) => <g key={i} transform={`translate(0 ${-130 + i * 130})`}><rect x={-325} y={-42} width={84} height={84} rx={18} fill={p > 0.5 ? A.hex : "#F4F4F2"} strokeWidth={10} />{p > 0.5 ? <path d="M-306 0 L-288 20 L-258 -20" fill="none" stroke={DS.cor.acento.ink} strokeWidth={13} strokeLinecap="round" /> : null}<path d="M-205 46 H325" stroke="#C9CDD4" strokeWidth={8} />{p > 0.02 ? <text x={-205} y={26} fontFamily={F.sans} fontWeight={800} fontSize={66} fill={INK} strokeWidth={0} opacity={p}>{k}</text> : null}</g>)}</g>;
/** Caixa de presente; `p` abre a tampa e mostra a chave. */
export const Presente: React.FC<{ p?: number; s?: number }> = ({ p = 0, s = 1 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-190} y={-40} width={380} height={240} rx={18} fill="#8E9096" /><rect x={-34} y={-40} width={68} height={240} fill={A.hex} /><g transform={`translate(0 ${-70 * p}) rotate(${-10 * p})`}><rect x={-215} y={-110} width={430} height={84} rx={18} fill="#C9CDD4" /><rect x={-34} y={-110} width={68} height={84} fill={A.hex} /><path d="M0 -112 C-40 -210 -150 -190 -120 -130 C-100 -100 -40 -106 0 -112 C40 -210 150 -190 120 -130 C100 -100 40 -106 0 -112 Z" fill={A.hex} /></g></g>;
/** Prédio pequeno com janelas; verde quando está tudo certo. */
const Pred: React.FC<{ ok: number }> = ({ ok }) => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-150} y={-200} width={300} height={400} rx={12} fill="#D9D5CB" />{[-140, -40, 60].flatMap((y) => [-90, 0, 90].map((x) => <rect key={`${x}${y}`} x={x - 30} y={y - 30} width={60} height={62} rx={8} fill="#3A4A60" strokeWidth={8} />))}<rect x={-36} y={126} width={72} height={74} fill="#59606E" strokeWidth={8} />{ok > 0.02 ? <g transform={`translate(170 -170) scale(${ok})`}><circle r={86} fill={A.hex} /><path d="M-38 2 L-10 32 L42 -28" fill="none" stroke={DS.cor.acento.ink} strokeWidth={26} strokeLinecap="round" /></g> : null}</g>;
const Chave: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} strokeLinecap="round" strokeLinejoin="round">{([[INK, 62], [A.hex, 36]] as [string, number][]).map(([cor, w]) => <g key={cor} fill="none" stroke={cor} strokeWidth={w}><circle cx={-120} cy={0} r={62} /><path d="M-54 0 H170 M112 0 V54 M168 0 V66" /></g>)}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_esposa - 0.25;
  const t3 = c.t_segredo - 0.75;
  const t4 = c.t_imovel - 0.6;
  const t5 = c.p_descobre - 0.55;
  const t6 = c.p_nao - 1.9;
  const t7 = c.v_recusou - 0.4;
  const t8 = c.v_fora - 1.35;
  const t9 = c.a_pergunta - 0.65;
  const t10 = c.a_presente - 0.55;
  const t11 = c.a_descubra - 0.5;
  const t12 = c.a_espere - 1.25;
  const t13 = c.a_dois - 1.85;
  const t14 = c.d_surpresa - 1.35;
  const t15 = c.d_decisao - 0.3;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 não me liga", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_baixinho, c.h_noite], punch: [{ at: c.h_baixinho, s: 1.05 }, { at: c.h_noite, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={-0.3} x={540} y={620}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={80}>Não me liga</Tx><Tx y={80} s={80}>de noite.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={ELE} seed={2} humor="espanto" olhar={0.7 * Math.sin(t * 4)} braco={165} bracoE={-20} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="BAIXINHO" size={56} />,
    },
    {
      id: "2 a esposa não sabe", a: t2, b: t3, clima: "evento", vin: 0.8, push: 0.015, hits: [c.h_esposa], punch: [{ at: c.h_esposa, s: 1.07 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={620}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={80}>Minha esposa</Tx><Tx y={80} s={80}>não sabe.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={ELE} seed={2} humor="triste" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="AINDA" size={64} />,
    },
    {
      id: "3 o segredo", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_segredo], punch: [{ at: c.t_segredo, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={620}><g transform="scale(1.0)"><Cadeado p={0} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="VOCÊ GUARDA" size={56} />,
    },
    {
      id: "4 a pilha cresce", a: t4, b: t5, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.t_imovel, c.t_visita, c.t_proposta], punch: [{ at: c.t_imovel, s: 1.04 }, { at: c.t_visita, s: 1.04 }, { at: c.t_proposta, s: 1.04 }],
      svg: (t) => (<><Pop t={t} at={c.t_proposta - 0.25} x={540} y={470}><g transform="scale(0.6)"><Cartao k="PROPOSTA" on={true} s={104} /></g></Pop><Pop t={t} at={c.t_visita - 0.25} x={540} y={640}><g transform="scale(0.6)"><Cartao k="VISITA" on={false} s={104} /></g></Pop><Pop t={t} at={c.t_imovel - 0.25} x={540} y={810}><g transform="scale(0.6)"><Cartao k="IMÓVEL" on={false} s={104} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={105 + 10 * Math.sin(t * 9)} /></>),
    },
    {
      id: "5 ela descobre", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_descobre], punch: [{ at: c.p_descobre, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t5} x={540} y={650}><Cel t={t} msg={["Sua visita está", "confirmada!"]} fs={74} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={ELA} seed={4} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="NO CELULAR DELE" cor="red" size={56} />,
    },
    {
      id: "6 não", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_nao], punch: [{ at: c.p_nao, s: 1.08 }],
      svg: (t) => (<><Personagem t={t} x={540} y={FLOOR} s={1.0} v={ELA} seed={4} humor="bravo" olhar={0} braco={gesto(t, c.p_nao - 0.2, 10, 110)} /></>),
      html: (t) => <Carimbo t={t} at={c.p_nao - 0.12} x={540} y={640} texto="NÃO" cor="white" size={230} rot={-6} />,
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="A PRIMEIRA PALAVRA" cor="red" size={56} />,
      flash: c.p_nao,
    },
    {
      id: "7 o apartamento está bem", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_recusou], punch: [{ at: c.v_recusou, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={640}><Pred ok={prog(t, c.v_recusou + 0.7, 0.25)} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={ELA} seed={4} humor="neutro" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="O IMÓVEL? TUDO BEM" size={54} />,
    },
    {
      id: "8 ficou de fora", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_fora], punch: [{ at: c.v_fora, s: 1.06 }],
      svg: (t) => (<><rect x={90} y={470} width={560} height={390} rx={36} fill="none" stroke="#F4F4F2" strokeWidth={12} strokeDasharray="40 28" /><g transform="translate(370 690) scale(1)"><g transform="scale(0.62)"><Cartao k="A COMPRA" on={false} s={100} /></g></g><Personagem t={t} x={230} y={FLOOR} s={0.72} v={ELE} seed={2} humor="feliz" olhar={0.2} /><Personagem t={t} x={490} y={FLOOR} s={0.72} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} /><Personagem t={t} x={860} y={FLOOR} s={0.8} v={ELA} seed={4} humor="triste" olhar={-0.7} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="ELA FICOU DE FORA" cor="red" size={56} />,
    },
    {
      id: "9 pergunte no começo", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_pergunta], punch: [{ at: c.a_pergunta, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={540}><g transform="scale(0.72)"><Cartao k="1ª CONVERSA" on={false} s={78} /></g></Pop><Pop t={t} at={c.a_pergunta - 0.2} x={540} y={750}><g transform="scale(0.8)"><Cartao k="PERGUNTE" on={true} s={100} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, t9, 10, 120)} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="LOGO NO COMEÇO" cor="green" size={56} />,
    },
    {
      id: "10 presente ou conversa", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_presente, c.a_conversar], punch: [{ at: c.a_presente, s: 1.05 }, { at: c.a_conversar, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={c.a_presente - 0.3} x={290} y={650}><Presente s={0.8} /></Pop><Pop t={t} at={c.a_conversar - 0.35} x={770} y={630}><g transform="scale(0.62)"><Balao w={620} h={320} t={t} bico={0}><Tx y={46} s={100}>E aí?</Tx></Balao></g></Pop><g transform="translate(290 880) scale(1)"><Tx y={0} s={56} cor="#F4F4F2">PRESENTE?</Tx></g><g transform="translate(770 880)" opacity={prog(t, c.a_conversar - 0.3, 0.2)}><Tx y={0} s={56} cor="#F4F4F2">CONVERSA?</Tx></g><Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.6 * Math.sin(t * 3)} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="QUAL DOS DOIS?" cor="green" size={56} />,
    },
    {
      id: "11 do que ela não abre mão", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_descubra], punch: [{ at: c.a_descubra, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 665) scale(0.92)"><Lista it={[["Varanda", prog(t, c.a_descubra + 0.1, 0.2)], ["Silêncio", prog(t, c.a_descubra + 0.7, 0.2)], ["Perto da mãe", prog(t, c.a_descubra + 1.3, 0.2)]]} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={105 + 8 * Math.sin(t * 9)} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="ELA NÃO ABRE MÃO" cor="green" size={56} />,
    },
    {
      id: "12 espere por ela", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_espere], punch: [{ at: c.a_espere, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={c.a_espere - 0.25} x={540} y={550}><g transform="scale(0.75)"><Cartao k="1. ELA" on={true} s={104} /></g></Pop><Pop t={t} at={c.a_espere + 1.3} x={540} y={760}><g transform="scale(0.75)"><Cartao k="2. A VISITA" on={false} s={88} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="FALTA CONVERSA?" cor="green" size={56} />,
    },
    {
      id: "13 para os dois", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_dois], punch: [{ at: c.a_dois, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={650}><Cel t={t} msg={["Eu apresento", "para os dois."]} fs={80} verde /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.2} braco={gesto(t, t13, 10, 120)} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="DEIXE CLARO" cor="green" size={56} />,
    },
    {
      id: "14 pode ser surpresa", a: t14, b: t15, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_surpresa], punch: [{ at: c.d_surpresa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t14} x={540} y={650}><Presente p={prog(t, c.d_surpresa - 0.2, 0.3)} s={0.98} /></Pop><Personagem t={t} x={540} y={FLOOR} s={0.96} v={ELA} seed={4} humor="espanto" olhar={0.2} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="A CASA PODE" size={64} />,
    },
    {
      id: "15 decidem juntos", a: t15, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_decisao], punch: [{ at: c.d_decisao, s: 1.05 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><Pop t={t} at={t15} x={540} y={680}><Chave s={1.0} /></Pop><Personagem t={t} x={300} y={FLOOR} s={0.92} v={ELE} seed={2} humor="feliz" olhar={0.6} braco={120} /><Personagem t={t} x={780} y={FLOOR} s={0.92} v={ELA} seed={4} humor="feliz" olhar={-0.6} braco={30} bracoE={-120} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="A DECISÃO É DOS DOIS" cor="green" size={54} />,
      flash: c.d_decisao,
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
