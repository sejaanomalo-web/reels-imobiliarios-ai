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
 * ATIVO-D0423-21 — "Com cinco mil, o que você arrumaria?" (grade 23/04/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Cinco mil e a casa → nenhum defeito → o cano do banheiro → sonho de reforma → perguntar andando → olhar junto → por que esse → pinga → orçamento na gaveta → arrumar, descontar, avisar → cliente achando sozinho → parede azul → torneira → esconde × conta.
 * Cena inventada. Fontes na Parte A do roteiro.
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
/** Pessoa-ícone (base em 0, ~170 × 260). */
const Pes: React.FC<{ x: number; y: number; s?: number; k: string; p: string }> = ({ x, y, s = 1, k, p }) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle cy={-196} r={52} fill={p} /><path d="M-84 0 Q-84 -126 0 -126 Q84 -126 84 0 Z" fill={k} /></g>;
/** Casa de frente (base em 0, ~420 × 390): `g` gente na janela, `v` vidro. */
const Lar: React.FC<{ x: number; y: number; s?: number; k: string; g?: string; v?: string }> = ({ x, y, s = 1, k, g, v = "#F4F4F2" }) => <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-170} y={-230} width={340} height={230} fill={k} /><path d="M-214 -224 L0 -390 L214 -224 Z" fill="#59606E" /><rect x={-96} y={-190} width={192} height={150} rx={10} fill={v} strokeWidth={12} />{g ? <g>{[[-42, 3, 1], [42, 1, 1], [0, 2, 0.72]].map(([q, p, e]) => <g key={q} transform={`translate(${q} -42) scale(${e})`}><circle cy={-86} r={27} fill={DS.apoio.pele[p]} strokeWidth={9} /><path d="M-42 0 Q-42 -56 0 -56 Q42 -56 42 0 Z" fill={g} strokeWidth={9} /></g>)}</g> : null}</g>;
/** Pia com o cano embaixo (centro em 0, ~360 × 380): `k` cor do cano. */
const Pia: React.FC<{ x: number; y: number; s?: number; k: string; g?: number }> = ({ x, y, s = 1, k, g = -1 }) => <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M-20 -110 V-170 Q-20 -196 10 -196 H40 Q62 -196 62 -174 V-160" fill="none" strokeWidth={34} /><path d="M-20 -110 V-170 Q-20 -196 10 -196 H40 Q62 -196 62 -174 V-160" fill="none" stroke="#C9CDD4" strokeWidth={17} /><path d="M-180 -106 H180 Q176 0 90 0 H-90 Q-176 0 -180 -106 Z" fill="#F4F4F2" /><path d="M0 0 V80 Q0 124 46 124 H70 Q110 124 110 84 V60 H180" fill="none" strokeWidth={54} /><path d="M0 4 V80 Q0 124 46 124 H70 Q110 124 110 84 V60 H176" fill="none" stroke={k} strokeWidth={32} />{g >= 0 ? <path d={`M56 ${150 + 26 * g} q-16 24 0 34 q16 -10 0 -34 Z`} fill="#6E86B0" strokeWidth={8} /> : null}</g>;
/** Maço de notas (centro em 0, ~260 × 160). */
const Nts: React.FC<{ x: number; y: number; s?: number; r?: number; k: string }> = ({ x, y, s = 1, r = 0, k }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{[2, 1, 0].map((i) => <rect key={i} x={-130 + i * 12} y={-66 - i * 16} width={260} height={132} rx={14} fill={i ? "#C9CDD4" : k} />)}<Tx y={22} s={62} cor={INK}>5 mil</Tx></g>;
/** Casa e o maço de notas: `q` 0–1. */
export const Cin: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Lar x={-120} y={192} s={0.86} k="#8E9096" /><Nts x={150} y={130 - 20 * q} s={0.92 + 0.14 * q} r={-8} k={q > 0.5 ? A.hex : "#F4F4F2"} /></g>;
/** A pia e o cano apontado: `n` 0–1, `g` gota. */
export const Cno: React.FC<{ n: number; g: number }> = ({ n, g }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pia x={60} y={0} s={1.0} k={n > 0 ? DS.cor.alerta.hex : "#8E9096"} g={n > 0 ? g : -1} /><Nts x={-196} y={120} s={0.64} r={-8} k={A.hex} /></g>;
/** Nuvem de sonho com a torneira nova: `n` 0–1. */
export const Snh: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-190 90 Q-284 80 -270 -10 Q-262 -80 -180 -84 Q-160 -180 -50 -170 Q30 -210 110 -150 Q220 -160 236 -60 Q296 -10 250 60 Q220 104 150 92 Z" fill="#F4F4F2" /><circle cx={-60} cy={140} r={24} fill="#F4F4F2" /><circle cx={-20} cy={186} r={13} fill="#F4F4F2" strokeWidth={9} /><path d="M-60 60 V-50 Q-60 -110 0 -110 Q60 -110 60 -50 V-30" fill="none" strokeWidth={62} /><path d="M-60 56 V-50 Q-60 -110 0 -110 Q60 -110 60 -50 V-34" fill="none" stroke={n > 0 ? A.hex : "#8E9096"} strokeWidth={38} /><path d="M-110 64 H-10" strokeWidth={26} />{n > 0 ? <path d="M140 -100 V-52 M116 -76 H164 M-170 -40 V0 M-190 -20 H-150" strokeWidth={13} /> : null}</g>;
/** Passos do dono da mesa até o banheiro: `q` 0–1. */
export const And: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-284} y={-186} width={568} height={374} fill="#F4F4F2" /><path d="M60 -186 V-60 M60 40 V188 M60 40 H284" strokeWidth={17} /><rect x={-230} y={60} width={140} height={84} rx={12} fill="#A98A6A" /><rect x={130} y={-150} width={120} height={80} rx={16} fill={q > 0.95 ? DS.cor.alerta.hex : "#C9CDD4"} />{[0, 1, 2, 3, 4, 5].map((i) => q * 6 > i ? <ellipse key={i} cx={-130 + i * 48} cy={(i % 2 ? 26 : -4) - i * 8} rx={19} ry={12} fill={A.hex} strokeWidth={8} /> : null)}</g>;
/** Os dois olhando a pia: `g` gota. */
export const Jnt: React.FC<{ g: number }> = ({ g }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pia x={110} y={10} s={0.84} k={DS.cor.alerta.hex} g={g} /><Pes x={-216} y={192} s={0.9} k="#7A5C5C" p={DS.apoio.pele[2]} /><Pes x={-106} y={192} s={0.9} k="#2C3444" p={DS.apoio.pele[1]} /></g>;
/** Pinga no teto de quem mora embaixo: `g` gota 0–1. */
export const Png: React.FC<{ g: number }> = ({ g }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-284} y={-190} width={568} height={60} fill="#8E9096" /><path d="M-90 -130 Q-60 -84 0 -92 Q70 -76 100 -130 Z" fill={DS.cor.alerta.hex} />{[-40, 40].map((x, i) => <path key={x} d={`M${x} ${-70 + 150 * ((g + i * 0.5) % 1)} q-18 28 0 40 q18 -12 0 -40 Z`} fill="#6E86B0" strokeWidth={9} />)}<path d="M-60 120 H60 L46 190 H-46 Z" fill="#C9CDD4" /><Pes x={-196} y={190} s={0.94} k="#6E7480" p={DS.apoio.pele[4]} /></g>;
/** Gaveta com o orçamento: `q` abre 0–1. */
export const Gvt: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-230} y={-60} width={460} height={250} rx={12} fill="#604848" /><g transform={`translate(0 ${80 - 230 * q})`} opacity={q > 0.02 ? 1 : 0}><rect x={-130} y={-30} width={260} height={200} rx={12} fill={q > 0.9 ? A.hex : "#F4F4F2"} /><Tx y={38} s={44} cor={INK}>orçamento</Tx><path d="M-90 74 H90 M-90 108 H40" stroke={INK} strokeWidth={11} /></g><rect x={-200} y={40} width={400} height={120} rx={10} fill="#A98A6A" /><path d="M-50 100 H50" strokeWidth={22} /></g>;
/** As três saídas: `n` 0–3. */
export const Tre: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["arrumar", "descontar", "avisar"].map((a, i) => <g key={a} transform={`translate(0 ${-130 + i * 130})`} opacity={n > i ? 1 : 0.3}><rect x={-286} y={-54} width={572} height={108} rx={16} fill={n > i ? A.hex : "#F4F4F2"} /><Tx x={-220} y={22} s={64} cor={INK}>{i + 1}</Tx><Tx x={40} y={22} s={64} cor={INK}>{a}</Tx></g>)}</g>;
/** O cliente achando sozinho, de lupa: `q` 0–1. */
export const Soz: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Pia x={60} y={0} s={1.0} k={DS.cor.alerta.hex} g={0.4} /><g transform={`translate(${-230 + 330 * q} ${20 + 80 * q})`}><path d="M-46 46 L-116 116" strokeWidth={46} /><path d="M-46 46 L-116 116" stroke="#A98A6A" strokeWidth={26} /><circle r={72} fill="none" strokeWidth={34} /><circle r={72} fill="none" stroke="#F4F4F2" strokeWidth={15} /></g></g>;
/** Parede ganhando azul: `q` 0–1. */
export const Azl: React.FC<{ q: number }> = ({ q }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-284} y={-186} width={568} height={374} fill="#F4F4F2" /><rect x={-278} y={-180} width={Math.max(2, 440 * q)} height={362} fill="#6E86B0" strokeWidth={0} /><rect x={-284} y={-186} width={568} height={374} fill="none" /><g transform={`translate(${-250 + 440 * q} -30)`}><rect x={-26} y={-96} width={62} height={192} rx={18} fill="#C9CDD4" /><path d="M36 0 H74 V80 H30 V150" fill="none" strokeWidth={15} /></g></g>;
/** Torneira aberta: `t` corre. */
export const Trn: React.FC<{ t: number }> = ({ t }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-210 -60 H20 Q90 -60 90 10 V40" fill="none" strokeWidth={92} /><path d="M-210 -60 H20 Q90 -60 90 10 V36" fill="none" stroke="#C9CDD4" strokeWidth={66} /><path d="M-90 -100 V-150 M-150 -160 H-30" strokeWidth={54} /><path d="M-90 -100 V-150 M-150 -160 H-30" stroke={A.hex} strokeWidth={32} /><path d="M70 50 V190 M110 50 V190" stroke="#6E86B0" strokeWidth={22} strokeDasharray="44 16" strokeDashoffset={-t * 190} /></g>;
/** Cadeado no defeito e balão no sonho: `n` 0–2. */
export const Fnl: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g opacity={n > 0 ? 1 : 0.4}><path d="M-210 -20 V-80 Q-210 -150 -150 -150 Q-90 -150 -90 -80 V-20" fill="none" strokeWidth={46} /><path d="M-210 -20 V-80 Q-210 -150 -150 -150 Q-90 -150 -90 -80 V-20" fill="none" stroke="#C9CDD4" strokeWidth={24} /><rect x={-250} y={-30} width={200} height={150} rx={20} fill={DS.cor.alerta.hex} /><circle cx={-150} cy={40} r={20} fill={INK} stroke="none" /></g><g opacity={n > 1 ? 1 : 0.4}><path d="M30 -160 H260 Q284 -160 284 -136 V40 Q284 64 260 64 H150 L90 120 L96 64 H30 Q6 64 6 40 V-136 Q6 -160 30 -160 Z" fill={A.hex} /><path d="M60 -96 H230 M60 -46 H230 M60 4 H160" strokeWidth={17} /></g><Tx x={-150} y={186} s={52} cor="#F4F4F2">defeito</Tx><Tx x={150} y={186} s={52} cor="#F4F4F2">sonho</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_defeito - 1.6;
  const t3 = c.p_dinheiro - 0.6;
  const t4 = c.v_entregar - 1.0;
  const t5 = c.a_incomoda - 1.7;
  const t6 = c.a_lugar - 1.5;
  const t7 = c.a_primeiro - 1.5;
  const t8 = c.a_pinga - 0.6;
  const t9 = c.a_foto - 0.4;
  const t10 = c.a_arrumar - 1.4;
  const t11 = c.a_sozinho - 1.9;
  const t12 = c.a_azul - 1.9;
  const t13 = c.a_torneira - 1.0;
  const t14 = c.d_esconde - 0.9;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 cinco", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_dono, c.h_arrumaria], punch: [{ at: c.h_dono, s: 1.0 }, { at: c.h_arrumaria, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cin q={prog(t, c.h_dono + 0.3, 0.5, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="CINCO MIL NA MÃO" cor="green" size={72} />,
    },
    {
      id: "2 nenhum", a: t2, b: t3, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.t_defeito, c.t_otimo], punch: [{ at: c.t_defeito, s: 1.0 }, { at: c.t_otimo, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t2 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>Nenhum.</Tx><Tx y={80} s={84}>Está tudo ótimo.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="QUAL O DEFEITO?" size={80} />,
    },
    {
      id: "3 cano", a: t3, b: t4, clima: "evento", vin: 0.8, push: 0.015, hits: [c.p_dinheiro, c.p_cano], punch: [{ at: c.p_dinheiro, s: 1.0 }, { at: c.p_cano, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Cno n={t > c.p_cano - 0.3 ? 1 : 0} g={(t * 0.9) % 1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="EU TROCAVA O CANO" cor="red" size={68} />,
    },
    {
      id: "4 sonho", a: t4, b: t5, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.v_entregar, c.v_sonho], punch: [{ at: c.v_entregar, s: 1.0 }, { at: c.v_sonho, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Snh n={t > c.v_sonho - 0.2 ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="SONHO DE REFORMA" cor="green" size={70} />,
    },
    {
      id: "5 andando", a: t5, b: t6, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_incomoda, c.a_andando], punch: [{ at: c.a_incomoda, s: 1.0 }, { at: c.a_andando, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><And q={prog(t, c.a_andando - 0.4, 1.8, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="PERGUNTE ANDANDO" cor="green" size={70} />,
    },
    {
      id: "6 junto", a: t6, b: t7, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_lugar], punch: [{ at: c.a_lugar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Jnt g={(t * 0.9) % 1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="OLHE JUNTO" size={104} />,
    },
    {
      id: "7 porque", a: t7, b: t8, clima: "pergunta", vin: 0.8, push: 0.015, hits: [c.a_primeiro], punch: [{ at: c.a_primeiro, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t7 + 0.1} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={92}>Por que esse</Tx><Tx y={80} s={92}>primeiro?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={gesto(t, t7, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="SÓ MAIS UMA" size={92} />,
    },
    {
      id: "8 pinga", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_pinga], punch: [{ at: c.a_pinga, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Png g={(t * 0.9) % 1} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.lider} seed={4} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="AÍ VEM A HISTÓRIA" cor="red" size={70} />,
    },
    {
      id: "9 gaveta", a: t9, b: t10, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_foto, c.a_orcamento], punch: [{ at: c.a_foto, s: 1.0 }, { at: c.a_orcamento, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Gvt q={prog(t, c.a_orcamento, 0.8, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="TEM ORÇAMENTO?" size={78} />,
    },
    {
      id: "10 tres", a: t10, b: t11, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_arrumar, c.a_descontar, c.a_avisar], punch: [{ at: c.a_arrumar, s: 1.0 }, { at: c.a_descontar, s: 1.0 }, { at: c.a_avisar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Tre n={(t > c.a_arrumar - 0.2 ? 1 : 0) + (t > c.a_descontar - 0.2 ? 1 : 0) + (t > c.a_avisar - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="VOCÊS ESCOLHEM" cor="green" size={78} />,
    },
    {
      id: "11 sozinho", a: t11, b: t12, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.a_sozinho], punch: [{ at: c.a_sozinho, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Soz q={prog(t, t11 + 0.3, 1.4, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.82} v={VIS.comprador} seed={3} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="SOZINHO, NÃO" cor="red" size={84} />,
    },
    {
      id: "12 azul", a: t12, b: t13, clima: "memoria", vin: 0.8, push: 0.015, hits: [c.a_azul], punch: [{ at: c.a_azul, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Azl q={prog(t, c.a_azul - 0.9, 1.3, ease.inOut)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.84} v={VIS.lider} seed={4} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="SÓ A PINTURA?" size={86} />,
    },
    {
      id: "13 torneira", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_torneira], punch: [{ at: c.a_torneira, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Trn t={t} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="MESMO ASSIM, ABRA" size={68} />,
    },
    {
      id: "14 final", a: t14, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_esconde, c.d_conta], punch: [{ at: c.d_esconde, s: 1.0 }, { at: c.d_conta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Fnl n={(t > c.d_esconde - 0.4 ? 1 : 0) + (t > c.d_conta - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="ESCONDE × CONTA" cor="green" size={78} />,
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
