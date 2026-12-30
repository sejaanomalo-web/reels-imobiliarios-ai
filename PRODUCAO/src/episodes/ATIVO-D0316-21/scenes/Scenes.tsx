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
 * ATIVO-D0316-21 — "A folha da geladeira" (grade 16/03/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Torneira pingando às nove → quem paga → um aponta para o outro → dois telefones → a lei separa → ninguém lembra → chave com folha → geladeira → coluna do dono → coluna de quem mora → emergência → foto e sim → contrato → leitura com os dois → folha na porta.
 * Folha de exemplo. Fontes na Parte A do roteiro.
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
/** Pessoa chapada (~160 × 290, base em 0). */
const Pes: React.FC<{ x: number; y: number; s?: number; cor: string; o?: number }> = ({ x, y, s = 1, cor, o = 1 }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}><circle cy={-226} r={54} fill={DS.apoio.pele[0]} /><path d="M-78 0 V-90 Q-78 -160 0 -160 Q78 -160 78 -90 V0 Z" fill={cor} /></g>;
/** Torneira (~260 × 240): `g` fase da gota. */
const Trn: React.FC<{ x: number; y: number; s?: number; g: number }> = ({ x, y, s = 1, g }) => { const k = g % 1; return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-150 -40 H30 Q92 -40 92 24 V62 H36 V30 Q36 14 20 14 H-150 Z" fill="#C9CDD4" /><path d="M-60 -40 V-92 M-122 -104 H2" strokeWidth={28} stroke={INK} /><path d="M-122 -104 H2" strokeWidth={10} stroke="#F4F4F2" /><path transform={`translate(64 ${92 + 96 * k * k}) scale(${0.7 + 0.3 * k})`} d="M0 -30 Q24 0 24 14 A24 24 0 1 1 -24 14 Q-24 0 0 -30 Z" fill="#F4F4F2" strokeWidth={9} /></g>; };
/** Torneira e celular às 21h: `n` 0–1 chega a mensagem. */
export const Tor: React.FC<{ g: number; n: number }> = ({ g, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Trn x={-165} y={-30} s={1.12} g={g} /><path d="M-160 178 H20" stroke="#8E9096" strokeWidth={16} /><g transform="translate(215 0)"><rect x={-120} y={-200} width={240} height={390} rx={36} fill={INK} stroke="#F4F4F2" strokeWidth={12} /><rect x={-96} y={-160} width={192} height={300} rx={14} fill="#F4F4F2" strokeWidth={8} /><Tx y={-92} s={60} cor={INK}>21:00</Tx><g opacity={0.25 + 0.75 * n}><rect x={-80} y={-58} width={160} height={150} rx={20} fill={n > 0.4 ? DS.cor.alerta.hex : "#C9CDD4"} strokeWidth={8} /><path d="M-48 -20 H48 M-48 16 H48 M-48 52 H10" strokeWidth={11} /></g></g></g>;
/** Um aponta para o outro (`n` 0–2). */
export const Apn: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["quem mora", "o dono"].map((a, i) => { const l = i ? 1 : -1, on = n > i; return <g key={a} transform={`translate(${l * 225} 0)`}><Pes x={0} y={130} s={0.98} cor={i ? "#8E9096" : "#6E7480"} /><Tx y={190} s={48} cor="#F4F4F2">{a}</Tx>{on ? <path d={`M${-l * 66} ${i ? 72 : 12} H${-l * 186} m${l * 24} -24 l${-l * 24} 24 l${l * 24} 24`} fill="none" stroke={DS.cor.alerta.hex} strokeWidth={24} /> : null}</g>; })}<Tx y={-110} s={120} cor={DS.cor.alerta.hex}>?</Tx></g>;
/** Dois telefones tocando (`t` treme, `n` 0–2). */
export const Tlf: React.FC<{ t: number; n: number }> = ({ t, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["quem mora", "o dono"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0) rotate(${on ? 5 * Math.sin(t * 34 + i) : 0})`} opacity={on ? 1 : 0.4}><rect x={-140} y={-195} width={280} height={385} rx={40} fill={INK} stroke="#F4F4F2" strokeWidth={13} /><rect x={-114} y={-152} width={228} height={294} rx={16} fill={on ? DS.cor.alerta.hex : "#59606E"} strokeWidth={8} /><circle cy={-66} r={46} fill={DS.apoio.pele[0]} strokeWidth={9} /><path d="M-70 40 Q-70 -8 0 -8 Q70 -8 70 40 Z" fill={i ? "#8E9096" : "#6E7480"} strokeWidth={9} /><Tx y={106} s={38} cor={INK}>{a}</Tx></g>; })}</g>;
/** A lei em duas metades (`n` 0–2): dono e quem mora. */
export const Lei: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["do dono", ["antigo", "estrutura"]], ["de quem usou", ["estrago", "mau uso"]]] as [string, string[]][]).map(([a, l], i) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}><rect x={-165} y={-200} width={330} height={390} rx={26} fill="#F4F4F2" /><rect x={-165} y={-200} width={330} height={96} rx={24} fill={on ? (i ? "#C9CDD4" : A.hex) : "#8E9096"} /><Tx y={-134} s={44} cor={INK}>{a}</Tx>{l.map((b, k) => <g key={b} transform={`translate(0 ${-30 + k * 118})`}><rect x={-138} y={-48} width={276} height={96} rx={20} fill="#C9CDD4" strokeWidth={9} /><Tx y={18} s={52} cor={INK}>{b}</Tx></g>)}</g>; })}</g>;
/** Chave e folha juntas: `p` 0–1 traz a folha. */
export const Chf: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-205 0) rotate(-24)"><circle cy={-96} r={82} fill={A.hex} /><circle cy={-112} r={28} fill={INK} strokeWidth={0} /><path d="M-22 -20 V180 L0 200 L22 180 V148 H58 V112 H22 V88 H46 V54 H22 V-20 Z" fill={A.hex} /></g><Tx x={-20} y={30} s={110} cor="#F4F4F2">+</Tx><g transform={`translate(${190 + 160 * (1 - p)} 0)`} opacity={0.3 + 0.7 * p}><rect x={-140} y={-195} width={280} height={385} rx={22} fill="#F4F4F2" /><Tx y={-126} s={54} cor={INK}>a folha</Tx><path d="M0 -92 V160 M-140 -92 H140" stroke="#8E9096" strokeWidth={11} />{[-1, 1].map((l) => [0, 1, 2, 3].map((k) => <path key={`${l}${k}`} d={`M${l * 72 - 40} ${-46 + k * 54} H${l * 72 + 40}`} stroke={l < 0 ? A.hex : "#8E9096"} strokeWidth={18} />))}</g></g>;
/** Geladeira com a folha na porta: `p` 0–1 prende a folha. */
export const Gel: React.FC<{ p: number; on?: boolean }> = ({ p, on = false }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-190} y={-210} width={380} height={400} rx={34} fill="#C9CDD4" /><path d="M-190 -92 H190" /><path d="M-150 -168 V-126 M-150 -54 V40" strokeWidth={22} /><path d="M-140 190 V206 M140 190 V206" strokeWidth={26} /><g transform={`translate(${46 + 150 * (1 - p)} ${44 - 40 * (1 - p)}) rotate(${-4 + 14 * (1 - p)})`} opacity={0.35 + 0.65 * p}><rect x={-104} y={-112} width={208} height={232} rx={14} fill={on ? A.hex : "#F4F4F2"} /><path d="M0 -62 V98 M-84 -62 H84" stroke={on ? INK : "#8E9096"} strokeWidth={9} />{[-1, 1].map((l) => [0, 1, 2].map((k) => <path key={`${l}${k}`} d={`M${l * 50 - 28} ${-28 + k * 46} H${l * 50 + 28}`} strokeWidth={13} />))}<circle cy={-104} r={22} fill={DS.cor.alerta.hex} strokeWidth={9} /></g></g>;
/** Uma coluna da folha: título, três linhas e a cor (`n` 0–3). */
export const Col: React.FC<{ tit: string; li: string[]; n: number; k: string }> = ({ tit, li, n, k }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-320} y={-205} width={640} height={400} rx={28} fill="#F4F4F2" /><rect x={-320} y={-205} width={640} height={94} rx={26} fill={k} /><Tx y={-136} s={60} cor={INK}>{tit}</Tx>{li.map((a, i) => { const on = n > i; return <g key={a} transform={`translate(0 ${-52 + i * 94})`} opacity={on ? 1 : 0.3}><circle cx={-252} r={30} fill={on ? k : "#C9CDD4"} strokeWidth={9} />{on ? <path d="M-265 1 l10 11 l18 -23" fill="none" strokeWidth={9} /> : null}<Tx x={38} y={19} s={54} cor={INK}>{a}</Tx></g>; })}</g>;
/** Emergência: registro que fecha e telefone (`g` giro 0–1, `n` 0–2). */
export const Emg: React.FC<{ g: number; n: number }> = ({ g, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["fecha a água", "quem chamar"].map((a, i) => { const on = n > i; return <g key={a} transform={`translate(${-178 + i * 356} 0)`} opacity={on ? 1 : 0.35}><rect x={-165} y={-200} width={330} height={390} rx={26} fill="#F4F4F2" />{i ? <path d="M-44 -120 Q-66 -76 -14 -20 Q40 34 82 12 L58 -36 L30 -26 Q0 -52 -6 -80 L16 -98 L-8 -148 Z" fill={A.hex} strokeWidth={12} transform="translate(-6 14)" /> : <g><path d="M-140 20 H140" strokeWidth={62} /><path d="M-140 20 H140" stroke="#8E9096" strokeWidth={36} /><path d="M0 0 V-52" strokeWidth={26} /><g transform={`translate(0 -72) rotate(${90 * g})`}><path d="M-82 0 H82" stroke={INK} strokeWidth={50} /><path d="M-82 0 H82" stroke={DS.cor.alerta.hex} strokeWidth={26} /></g></g>}<Tx y={148} s={46} cor={INK}>{a}</Tx></g>; })}</g>;
/** Foto do conserto e a resposta sim (`n` 0–2). */
export const Fsm: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-178 0)" opacity={n > 0 ? 1 : 0.4}><rect x={-160} y={-165} width={320} height={320} rx={24} fill="#F4F4F2" /><rect x={-134} y={-138} width={268} height={210} rx={12} fill="#8E9096" strokeWidth={9} /><Trn x={14} y={-46} s={0.72} g={0.35} /><Tx y={132} s={48} cor={INK}>a foto</Tx></g><path d="M-2 0 H36 m-20 -20 l20 20 l-20 20" fill="none" stroke="#F4F4F2" strokeWidth={16} /><g transform="translate(205 0)" opacity={n > 1 ? 1 : 0.35}><path d="M-130 -110 H130 Q146 -110 146 -94 V64 Q146 80 130 80 H-20 L-84 146 V80 H-130 Q-146 80 -146 64 V-94 Q-146 -110 -130 -110 Z" fill={n > 1 ? A.hex : "#59606E"} /><Tx y={26} s={112} cor={n > 1 ? INK : "#C9CDD4"}>{n > 1 ? "sim" : "..."}</Tx></g></g>;
/** Folha e contrato iguais (`p` 0–1). */
export const Cnf: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["a folha", "o contrato"].map((a, i) => <g key={a} transform={`translate(${-190 + i * 380} 0)`}><rect x={-148} y={-195} width={296} height={385} rx={22} fill="#F4F4F2" /><Tx y={-126} s={50} cor={INK}>{a}</Tx>{[0, 1, 2].map((k) => <rect key={k} x={-112} y={-84 + k * 86} width={224} height={58} rx={14} fill={p * 3 > k + 0.3 ? A.hex : "#C9CDD4"} strokeWidth={8} />)}</g>)}<g transform="translate(0 10)"><circle r={54} fill={p > 0.95 ? A.hex : "#8E9096"} /><path d="M-24 -11 H24 M-24 13 H24" strokeWidth={14} /></g></g>;
/** Leitura com os dois: folha no meio, `p` 0–1 acende. */
export const Ler: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pes x={-245} y={150} s={1.0} cor="#6E7480" /><Pes x={245} y={150} s={1.0} cor="#8E9096" /><g><rect x={-118} y={-180} width={236} height={330} rx={20} fill={p > 0.5 ? A.hex : "#F4F4F2"} /><path d="M0 -120 V120 M-96 -120 H96" strokeWidth={9} />{[-1, 1].map((l) => [0, 1, 2, 3].map((k) => <path key={`${l}${k}`} d={`M${l * 56 - 32} ${-76 + k * 50} H${l * 56 + 32}`} strokeWidth={14} />))}</g><path d="M-340 156 H340" stroke="#8E9096" strokeWidth={14} /></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_paga - 0.5;
  const t3 = c.t_dono - 1.2;
  const t4 = c.t_ligam - 1.0;
  const t5 = c.p_antigo - 1.9;
  const t6 = c.p_hora - 2.2;
  const t7 = c.v_chave - 2.6;
  const t8 = c.v_geladeira - 1.9;
  const t9 = c.a_colunas - 0.7;
  const t10 = c.a_lampada - 2.3;
  const t11 = c.a_emergencia - 0.6;
  const t12 = c.a_foto - 2.6;
  const t13 = c.a_contrato - 1.2;
  const t14 = c.a_leia - 0.4;
  const t15 = c.d_combina - 1.0;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 torneira", a: 0, b: t2, clima: "tensao", vin: 0.74, push: 0.015, hits: [c.h_domingo + 0.4, c.h_pingando], punch: [{ at: c.h_domingo + 0.4, s: 1.0 }, { at: c.h_pingando, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tor g={t * 1.1} n={prog(t, 0.9, 0.25, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="DOMINGO À NOITE" cor="red" size={70} />,
    },
    {
      id: "2 quem paga", a: t2, b: t3, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.h_paga], punch: [{ at: c.h_paga, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>Quem paga</Tx><Tx y={80} s={96}>o conserto?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="QUEM PAGA?" size={80} />,
    },
    {
      id: "3 um aponta", a: t3, b: t4, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_dono], punch: [{ at: c.t_dono, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Apn n={(t > t3 + 0.25 ? 1 : 0) + (t > c.t_dono + 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="UM APONTA O OUTRO" cor="red" size={62} />,
    },
    {
      id: "4 dois ligam", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_ligam], punch: [{ at: c.t_ligam, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tlf t={t} n={(t > t4 + 0.15 ? 1 : 0) + (t > c.t_ligam - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="SOBROU PARA VOCÊ" cor="red" size={66} />,
    },
    {
      id: "5 a lei", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_antigo, c.p_estrago], punch: [{ at: c.p_antigo, s: 1.0 }, { at: c.p_estrago, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lei n={(t > c.p_antigo - 0.4 ? 1 : 0) + (t > c.p_estrago - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t5, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="A LEI SEPARA" size={78} />,
    },
    {
      id: "6 ninguem lembra", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_hora], punch: [{ at: c.p_hora, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t6 + 0.05} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Na hora,</Tx><Tx y={80} s={84}>ninguém lembra.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="E NA HORA?" cor="red" size={80} />,
    },
    {
      id: "7 junto da chave", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_chave], punch: [{ at: c.v_chave, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Chf p={prog(t, c.v_chave - 0.9, 0.5, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="JUNTO COM A CHAVE" cor="green" size={64} />,
    },
    {
      id: "8 geladeira", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_geladeira], punch: [{ at: c.v_geladeira, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Gel p={prog(t, c.v_geladeira - 0.5, 0.4, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="UMA FOLHA SÓ" cor="green" size={76} />,
    },
    {
      id: "9 do dono", a: t9, b: t10, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_colunas, c.a_telhado], punch: [{ at: c.a_colunas, s: 1.0 }, { at: c.a_telhado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Col tit="é do dono" k={A.hex} li={["cano na parede", "telhado", "fiação velha"]} n={(t > c.a_telhado - 1.3 ? 1 : 0) + (t > c.a_telhado - 0.15 ? 1 : 0) + (t > c.a_telhado + 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="COLUNA UM" cor="green" size={80} />,
    },
    {
      id: "10 de quem mora", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_lampada], punch: [{ at: c.a_lampada, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Col tit="é de quem mora" k="#C9CDD4" li={["lâmpada", "limpeza", "o que quebrou"]} n={(t > c.a_lampada - 0.2 ? 1 : 0) + (t > c.a_lampada + 0.6 ? 1 : 0) + (t > c.a_lampada + 1.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="COLUNA DOIS" size={78} />,
    },
    {
      id: "11 emergencia", a: t11, b: t12, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_emergencia], punch: [{ at: c.a_emergencia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Emg g={prog(t, c.a_emergencia + 0.7, 0.6, ease.inOut)} n={(t > t11 + 0.1 ? 1 : 0) + (t > c.a_emergencia + 1.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="EMERGÊNCIA" cor="red" size={80} />,
    },
    {
      id: "12 foto e sim", a: t12, b: t13, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_foto], punch: [{ at: c.a_foto, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fsm n={(t > c.a_foto - 0.4 ? 1 : 0) + (t > c.a_foto + 0.7 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="ANTES DE CONSERTAR" cor="green" size={64} />,
    },
    {
      id: "13 contrato", a: t13, b: t14, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_contrato], punch: [{ at: c.a_contrato, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cnf p={prog(t, t13 + 0.15, 0.9, ease.linear)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="IGUAL AO CONTRATO" size={64} />,
    },
    {
      id: "14 leia junto", a: t14, b: t15, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_leia], punch: [{ at: c.a_leia, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ler p={prog(t, c.a_leia + 0.9, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="LEIA COM OS DOIS" cor="green" size={68} />,
    },
    {
      id: "15 na porta", a: t15, b: tFim, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.d_combina, c.d_domingo], punch: [{ at: c.d_combina, s: 1.0 }, { at: c.d_domingo, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Gel p={1} on={t > c.d_domingo - 0.9} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="DOMINGO TRANQUILO" cor="green" size={64} />,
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
