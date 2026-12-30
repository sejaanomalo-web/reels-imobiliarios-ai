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
 * ATIVO-D0321-21 — "Mande a cara do papel" (grade 21/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Pedido da matrícula e carteirinha da academia → papel que ele nunca viu → vou procurar → uma semana calado → nome × imagem → três modelos no celular → tarja nos dados → círculos → foto, onde e quanto demora → pedido pronto → me mande a foto → papel errado que ajuda → nome some, cara fica.
 * Documentos e conversas ilustrativos, sem dados reais. Fontes na Parte A do roteiro.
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
/** Folha de documento (~220 × 300, centro em 0): `ti` título; `rs` 0–1 tarja; `ci` 0–2 círculos. */
const Fol: React.FC<{ x: number; y: number; s?: number; ti?: string; k?: string; rs?: number; ci?: number }> = ({ x, y, s = 1, ti = "matrícula", k = "#F4F4F2", rs = 0, ci = 0 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-112} y={-150} width={224} height={300} rx={12} fill={k} /><Tx y={-96} s={40} cor={INK}>{ti}</Tx><path d="M-80 -58 H80 M-80 -24 H80 M-80 10 H80 M-80 44 H20" stroke="#8E9096" strokeWidth={12} />{rs > 0.02 ? <path d={`M-84 -24 H${-84 + 168 * Math.min(1, rs * 2)} M-84 10 H${-84 + 168 * Math.max(0.001, rs * 2 - 1)}`} strokeWidth={30} strokeLinecap="butt" /> : null}<Tx x={24} y={118} s={34} cor={INK}>21/03/27</Tx>{ci > 0 ? <ellipse cy={-108} rx={112} ry={36} fill="none" stroke={A.hex} strokeWidth={13} /> : null}{ci > 1 ? <ellipse cx={24} cy={106} rx={88} ry={32} fill="none" stroke={A.hex} strokeWidth={13} /> : null}</g>;
/** Carteirinha da academia (~300 × 190, centro em 0). */
const Aca: React.FC<{ x: number; y: number; s?: number; k: string }> = ({ x, y, s = 1, k }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-160} y={-104} width={320} height={208} rx={24} fill={k} /><Tx y={-38} s={54} cor={INK}>academia</Tx><path d="M-74 36 H74" strokeWidth={18} />{[-96, -72, 72, 96].map((q) => <rect key={q} x={q - 11} y={Math.abs(q) > 80 ? 8 : -6} width={22} height={Math.abs(q) > 80 ? 56 : 84} rx={7} fill={INK} strokeWidth={0} />)}</g>;
/** Pedido e resposta trocada: `n` 0–2. */
export const Ped: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.6}><path d="M-300 -196 H250 Q276 -196 276 -170 V-96 Q276 -70 250 -70 H-300 Q-326 -70 -326 -96 V-170 Q-326 -196 -300 -196 Z" fill="#F4F4F2" /><Tx x={-25} y={-114} s={56} cor={INK}>manda a matrícula?</Tx></g><g transform="translate(150 74)" opacity={n > 1 ? 1 : 0.2}><Aca x={0} y={0} s={1.08} k={n > 1 ? A.hex : "#C9CDD4"} /></g><g opacity={n > 1 ? 1 : 0}><Tx x={-190} y={120} s={150} cor="#F4F4F2">?!</Tx></g></g>;
/** Folhas sem nome e o cliente perdido: `n` 0–2. */
export const Nun: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[-222, 0, 222].map((x, i) => <g key={x} transform={`rotate(${(i - 1) * 5})`}><Fol x={x} y={6} s={i === 1 ? 1.16 : 0.92} ti="papel" k={i === 1 && n > 0 ? "#F4F4F2" : "#C9CDD4"} /></g>)}{n > 1 ? <g><circle cy={30} r={86} fill={DS.cor.alerta.hex} /><Tx y={78} s={140} cor={INK}>?</Tx></g> : null}</g>;
/** Sete dias sem resposta: `n` 0–7. */
export const Som: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-300 -186 H190 Q216 -186 216 -160 V-86 Q216 -60 190 -60 H-300 Q-326 -60 -326 -86 V-160 Q-326 -186 -300 -186 Z" fill="#F4F4F2" /><Tx x={-55} y={-102} s={62} cor={INK}>vou procurar</Tx>{["seg", "ter", "qua", "qui", "sex", "sáb", "dom"].map((d, i) => <g key={d} transform={`translate(${-294 + i * 98} 66)`} opacity={n > i ? 1 : 0.35}><rect x={-42} y={-56} width={84} height={150} rx={14} fill={n > i ? "#C9CDD4" : "#59606E"} strokeWidth={9} /><Tx y={-10} s={34} cor={INK}>{d}</Tx>{n > i ? <path d="M-20 30 L20 70 M20 30 L-20 70" stroke={DS.cor.alerta.hex} strokeWidth={14} /> : null}</g>)}</g>;
/** Nome × imagem: `n` 0–2. */
export const Nim: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 1 ? 0.55 : 1}><rect x={-340} y={-90} width={324} height={176} rx={26} fill={n > 0 ? "#F4F4F2" : "#C9CDD4"} /><Tx x={-178} y={-18} s={40} cor="#59606E">um nome</Tx><Tx x={-178} y={46} s={56} cor={INK}>matrícula</Tx></g><g opacity={n > 1 ? 1 : 0.35}><rect x={36} y={-200} width={300} height={392} rx={26} fill={n > 1 ? A.hex : "#C9CDD4"} /><Fol x={186} y={-4} s={1.14} /></g></g>;
/** Pasta de modelos no celular: `n` 0–3. */
export const Gal: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-200} width={690} height={392} rx={34} fill={INK} stroke="#F4F4F2" strokeWidth={14} /><Tx y={-132} s={56} cor="#F4F4F2">modelos</Tx>{["matrícula", "renda", "certidão"].map((a, i) => <g key={a} opacity={n > i ? 1 : 0.25}><Fol x={-218 + i * 218} y={44} s={0.86} ti={a} k={n > i ? "#F4F4F2" : "#8E9096"} /></g>)}</g>;
/** Tarja cobrindo nome e números: `p` 0–1. */
export const Ris: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-140 0)"><Fol x={0} y={0} s={1.28} rs={p} /></g><g transform="translate(190 -20)" opacity={0.35 + 0.65 * p}><rect x={-134} y={-92} width={268} height={84} rx={18} fill={p > 0.4 ? A.hex : "#C9CDD4"} /><Tx y={-32} s={46} cor={INK}>sem nome</Tx><rect x={-134} y={24} width={268} height={84} rx={18} fill={p > 0.9 ? A.hex : "#C9CDD4"} /><Tx y={82} s={42} cor={INK}>sem número</Tx></g></g>;
/** Círculos no título e na data: `n` 0–2. */
export const Cir: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-140 0)"><Fol x={0} y={0} s={1.28} rs={1} ci={n} /></g><g transform="translate(200 0)"><g opacity={n > 0 ? 1 : 0.35}><Tx y={-116} s={64} cor={n > 0 ? A.hex : "#F4F4F2"}>título</Tx></g><g opacity={n > 1 ? 1 : 0.35}><Tx y={154} s={64} cor={n > 1 ? A.hex : "#F4F4F2"}>data</Tx></g></g></g>;
/** Três coisas no pedido: `n` 0–3. */
export const Tco: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["a foto", "onde pedir", "quanto demora"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-134 + i * 134})`} opacity={on ? 1 : 0.42}><rect x={-330} y={-58} width={660} height={116} rx={24} fill={on ? "#F4F4F2" : "#C9CDD4"} /><circle cx={-262} r={42} fill={on ? A.hex : "#8E9096"} strokeWidth={10} /><Tx x={-262} y={20} s={56} cor={INK}>{String(i + 1)}</Tx><Tx x={42} y={22} s={64} cor={INK}>{a}</Tx></g>; })}</g>;
/** Pedido pronto na conversa: `n` 0–2. */
export const Pro: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-200} width={690} height={392} rx={34} fill={INK} stroke="#F4F4F2" strokeWidth={14} /><Fol x={-196} y={-4} s={1.08} rs={1} ci={1} /><g opacity={0.4 + (n > 0 ? 0.6 : 0)}><rect x={-46} y={-150} width={356} height={130} rx={24} fill={n > 0 ? A.hex : "#C9CDD4"} /><Tx x={132} y={-98} s={42} cor={INK}>sai no cartório</Tx><Tx x={132} y={-48} s={42} cor={INK}>de registro</Tx></g><g opacity={0.4 + (n > 1 ? 0.6 : 0)}><rect x={-46} y={14} width={356} height={130} rx={24} fill={n > 1 ? A.hex : "#C9CDD4"} /><Tx x={132} y={66} s={42} cor={INK}>dá para pedir</Tx><Tx x={132} y={116} s={42} cor={INK}>pela internet</Tx></g></g>;
/** Papel errado que ajuda: `p` 0–1 a resposta aparece. */
export const Err: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-196 0) rotate(-4)"><Fol x={0} y={0} s={1.2} ti="conta" k="#C9CDD4" /></g><path d="M-36 0 H4 m-20 -20 l20 20 l-20 20" fill="none" stroke="#F4F4F2" strokeWidth={18} /><g opacity={0.25 + 0.75 * p} transform="translate(186 0)"><path d="M-128 -96 H128 Q154 -96 154 -70 V70 Q154 96 128 96 H-128 Q-154 96 -154 70 V-70 Q-154 -96 -128 -96 Z" fill={p > 0.5 ? A.hex : "#C9CDD4"} /><Tx y={-14} s={64} cor={INK}>quase!</Tx><Tx y={56} s={48} cor={INK}>é a outra</Tx></g></g>;
/** Nome que some × cara que fica: `f` 0–1 some; `p` 0–1 acende. */
export const Esq: React.FC<{ f: number; p: number }> = ({ f, p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={1 - 0.72 * f}><rect x={-340} y={-90} width={324} height={176} rx={26} fill="none" stroke="#C9CDD4" strokeWidth={12} strokeDasharray="26 20" /><Tx x={-178} y={20} s={58} cor="#C9CDD4">matrícula</Tx></g><g transform="translate(180 0)" opacity={0.4 + 0.6 * p}><rect x={-158} y={-200} width={316} height={392} rx={26} fill={p > 0.5 ? A.hex : "#8E9096"} /><Fol x={0} y={-4} s={1.14} />{p > 0.3 ? <g transform="translate(112 142)"><circle r={54} fill="#F4F4F2" /><path d="M-24 0 l17 19 l33 -40" fill="none" strokeWidth={17} /></g> : null}</g></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_vontade - 0.65;
  const t3 = c.p_vergonha - 0.65;
  const t4 = c.p_some - 1.4;
  const t5 = c.v_nome - 0.9;
  const t6 = c.a_modelo - 1.2;
  const t7 = c.a_risque - 0.4;
  const t8 = c.a_circulo - 1.0;
  const t9 = c.a_tres - 1.5;
  const t10 = c.a_cartorio - 1.45;
  const t11 = c.a_duvida - 1.0;
  const t12 = c.a_errado - 1.8;
  const t13 = c.d_esquece - 1.05;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 academia", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_matricula, c.h_academia], punch: [{ at: c.h_matricula, s: 1.0 }, { at: c.h_academia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ped n={(t > c.h_matricula - 0.5 ? 1 : 0) + (t > c.h_academia - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="VOCÊ PEDIU" size={84} />,
    },
    {
      id: "2 nunca", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_vontade, c.t_viu], punch: [{ at: c.t_vontade, s: 1.0 }, { at: c.t_viu, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nun n={(t > c.t_vontade - 0.3 ? 1 : 0) + (t > c.t_viu - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="ELE NUNCA VIU ISSO" size={60} />,
    },
    {
      id: "3 vergonha", a: t3, b: t4, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_vergonha], punch: [{ at: c.p_vergonha, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t3 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Hum… vou</Tx><Tx y={80} s={104}>procurar.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="DEU VERGONHA" cor="red" size={74} />,
    },
    {
      id: "4 some", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_some], punch: [{ at: c.p_some, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Som n={[0, 1, 2, 3, 4, 5, 6].filter((i) => t > c.p_some - 0.3 + i * 0.16).length} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E SOME" cor="red" size={96} />,
    },
    {
      id: "5 imagem", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.v_nome, c.v_imagem], punch: [{ at: c.v_nome, s: 1.0 }, { at: c.v_imagem, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Nim n={(t > c.v_nome - 0.3 ? 1 : 0) + (t > c.v_imagem - 0.35 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t5, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="O QUE FALTOU" size={76} />,
    },
    {
      id: "6 modelos", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_modelo], punch: [{ at: c.a_modelo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Gal n={[0, 1, 2].filter((i) => t > c.a_modelo - 0.3 + i * 0.4).length} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="GUARDE UM MODELO" cor="green" size={64} />,
    },
    {
      id: "7 risque", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_risque], punch: [{ at: c.a_risque, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ris p={prog(t, c.a_risque - 0.1, 1.3, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="CUBRA OS DADOS" cor="red" size={70} />,
    },
    {
      id: "8 circulo", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_circulo], punch: [{ at: c.a_circulo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cir n={(t > c.a_circulo - 0.3 ? 1 : 0) + (t > c.a_circulo + 1.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="MOSTRE ONDE OLHAR" cor="green" size={62} />,
    },
    {
      id: "9 tres", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_tres, c.a_demorar], punch: [{ at: c.a_tres, s: 1.0 }, { at: c.a_demorar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tco n={(t > c.a_tres + 0.6 ? 1 : 0) + (t > c.a_tres + 1.9 ? 1 : 0) + (t > c.a_demorar - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="MANDE 3 COISAS" cor="green" size={72} />,
    },
    {
      id: "10 pronto", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_cartorio], punch: [{ at: c.a_cartorio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pro n={(t > c.a_cartorio - 0.4 ? 1 : 0) + (t > c.a_cartorio + 1.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="FICA ASSIM" cor="green" size={84} />,
    },
    {
      id: "11 duvida", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_duvida], punch: [{ at: c.a_duvida, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t11 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={88}>Em dúvida?</Tx><Tx y={80} s={88}>Mande a foto.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="E TERMINE COM ISTO" size={60} />,
    },
    {
      id: "12 errado", a: t12, b: t13, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_errado], punch: [{ at: c.a_errado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Err p={prog(t, c.a_errado - 0.6, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ATÉ O ERRADO AJUDA" cor="green" size={60} />,
    },
    {
      id: "13 cara", a: t13, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_esquece, c.d_reconhece], punch: [{ at: c.d_esquece, s: 1.0 }, { at: c.d_reconhece, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Esq f={prog(t, c.d_esquece - 0.2, 0.7)} p={prog(t, c.d_reconhece - 0.9, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="NOME × CARA" cor="green" size={80} />,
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
