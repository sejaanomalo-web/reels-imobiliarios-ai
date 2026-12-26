import React from "react";
import type { Timeline } from "../../types";
import { A, aa } from "../../NOV26/kit";
import { ease, prog } from "../../../lib/anim";
import { DS, F } from "../../../theme";
import {
  CamCartoon, type Clima, Flash, Holofote,
  Personagem, Pop, Raios, Selo, VIS, acentosDe, gesto,
} from "../../../estilos/cartoon";

/**
 * ATIVO-D0125-21 — "O seguro que não cobre a geladeira" (grade 25/01/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * O guarda-chuva do prédio e a geladeira molhada → a linha no boleto → de quem é aquele seguro → a frase da entrega, a apólice e
 * a escolha livre → a chave e o aviso. A cobertura varia por apólice (dito na fala). Sem marca nem seguradora.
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
/** Guarda-chuva (centro no topo do cabo; ~560 de largura em s = 1). */
export const Chuva: React.FC<{ s?: number; verde?: boolean; ab?: number }> = ({ s = 1, verde = false, ab = 1 }) => <g transform={`scale(${s * (0.35 + 0.65 * ab)} ${s})`} stroke={INK} strokeWidth={13} strokeLinejoin="round"><path d="M0 -20 V250 Q0 300 46 300 Q90 300 90 258" fill="none" strokeWidth={34} strokeLinecap="round" /><path d="M0 -20 V250 Q0 300 46 300 Q90 300 90 258" fill="none" stroke="#C9CDD4" strokeWidth={14} strokeLinecap="round" /><path d="M-280 40 Q-270 -190 0 -200 Q270 -190 280 40 Q234 -6 187 40 Q140 -6 94 40 Q47 -6 0 40 Q-47 -6 -94 40 Q-140 -6 -187 40 Q-234 -6 -280 40 Z" fill={verde ? A.hex : "#8E9096"} /><path d="M0 -200 Q-110 -90 -94 40 M0 -200 Q110 -90 94 40 M0 -200 V-226" fill="none" /></g>;
/** Prédio de quatro andares (base em 0, 420 × 520); `ac` acende a janela do cliente. */
export const Pred: React.FC<{ ac?: number; s?: number }> = ({ ac = 0, s = 1 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={13} strokeLinejoin="round"><rect x={-210} y={-520} width={420} height={520} fill="#59606E" />{Array.from({ length: 9 }, (_, i) => <rect key={i} x={-165 + (i % 3) * 120} y={-470 + Math.floor(i / 3) * 120} width={90} height={78} fill={i === 4 && ac > 0.5 ? A.hex : "#22252C"} strokeWidth={9} />)}<rect x={-50} y={-116} width={100} height={116} fill="#3A4A60" /></g>;
/** Geladeira (base em 0, 230 × 440). `tr` treme; `q` apaga e risca. */
export const Gel: React.FC<{ s?: number; triste?: boolean }> = ({ s = 1, triste = false }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-115} y={-440} width={230} height={430} rx={30} fill="#F4F4F2" /><path d="M-115 -290 H115 M-78 -390 V-330 M-78 -250 V-160 M-80 -10 V10 M80 -10 V10" strokeLinecap="round" strokeWidth={16} /><circle cx={-14} cy={-205} r={11} fill={INK} /><circle cx={56} cy={-205} r={11} fill={INK} /><path d={triste ? "M-20 -130 Q21 -166 62 -130" : "M-20 -150 Q21 -112 62 -150"} fill="none" strokeWidth={11} strokeLinecap="round" /></g>;
const Tv: React.FC = () => <g stroke={INK} strokeWidth={14}><rect x={-170} y={-230} width={340} height={200} rx={16} fill="#8E9096" /><rect x={-145} y={-207} width={290} height={154} rx={8} fill="#3A4A60" strokeWidth={8} /><path d="M-60 0 L-30 -30 H30 L60 0 Z" fill="#8E9096" /></g>;
const Sofa: React.FC = () => <g stroke={INK} strokeWidth={14} strokeLinejoin="round"><rect x={-150} y={-190} width={300} height={130} rx={30} fill="#6E7480" /><rect x={-190} y={-120} width={380} height={100} rx={34} fill="#8E9096" /><path d="M-140 -20 V0 M140 -20 V0" strokeWidth={18} strokeLinecap="round" /></g>;
const Pingos: React.FC<{ t: number; x: number; w: number; y0: number; y1: number }> = ({ t, x, w, y0, y1 }) => <g stroke="#C9CDD4" strokeWidth={11} strokeLinecap="round">{Array.from({ length: 12 }, (_, i) => { const k = (t * 1.5 + i * 0.37) % 1; return <path key={i} d="M0 0 V38" transform={`translate(${x - w / 2 + ((i * 83) % 100) * w / 100} ${y0 + (y1 - y0) * k})`} opacity={0.85 * Math.sin(Math.PI * k)} />; })}</g>;
/** Boleto do condomínio; `lz` acende a linha do seguro. */
const Boleto: React.FC<{ lz: number }> = ({ lz }) => <g stroke={INK} strokeWidth={13}><rect x={-330} y={-230} width={660} height={470} rx={22} fill="#F4F4F2" /><text x={-285} y={-150} fontFamily={F.sans} fontWeight={800} fontSize={54} fill={INK} strokeWidth={0}>Condomínio</text><path d="M-285 -110 H285" strokeWidth={8} />{["Água", "Seguro", "Limpeza"].map((k, i) => <g key={k}>{i === 1 && lz > 0.02 ? <rect x={-300} y={-66 + i * 96} width={600} height={88} rx={14} fill={A.hex} strokeWidth={9} opacity={lz} /> : null}<text x={-275} y={-2 + i * 96} fontFamily={F.sans} fontWeight={800} fontSize={56} fill={INK} strokeWidth={0}>{k}</text><path d={`M130 ${-20 + i * 96} H270`} stroke={i === 1 && lz > 0.5 ? DS.cor.acento.ink : "#8E9096"} strokeWidth={14} strokeLinecap="round" /></g>)}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_geladeira - 0.3;
  const t3 = c.t_boleto - 0.75;
  const t4 = c.t_tranquilo - 0.9;
  const t5 = c.p_edificio - 1.5;
  const t6 = c.p_moveis - 0.15;
  const t7 = c.p_fora - 0.6;
  const t8 = c.v_descobrir - 0.9;
  const t9 = c.v_dia - 0.6;
  const t10 = c.a_avise - 1.2;
  const t11 = c.a_predio - 1.1;
  const t12 = c.a_residencial - 1.3;
  const t13 = c.a_apolice - 1.0;
  const t14 = c.a_cada - 0.3;
  const t15 = c.a_escolha - 0.9;
  const t16 = c.d_chave - 0.15;
  const t17 = c.d_aviso - 0.15;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 o prédio tem seguro", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_seguro], punch: [{ at: c.h_seguro, s: 1.05 }],
      svg: (t) => (<><Pingos t={t} x={540} w={900} y0={380} y1={700} /><g transform={`translate(400 ${FLOOR})`}><Pred s={0.96} /></g><g transform={`translate(400 ${680 - 60 * prog(t, -0.2, 0.4, ease.out)})`}><Chuva s={0.92} ab={prog(t, -0.3, 0.5, ease.out)} /></g><Personagem t={t} x={860} y={FLOOR} s={0.86} v={CLI} seed={2} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O PRÉDIO: COBERTO" size={54} />,
    },
    {
      id: "2 a geladeira não", a: t2, b: t3, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.h_geladeira], punch: [{ at: c.h_geladeira, s: 1.07 }],
      svg: (t) => (<><Pingos t={t} x={540} w={420} y0={420} y1={960} /><Pop t={t} at={t2} x={540} y={760}><g transform={`translate(0 120) rotate(${2.4 * Math.sin(t * 26)})`}><Gel s={1.0} triste /></g></Pop><Personagem t={t} x={230} y={FLOOR} s={0.8} v={CLI} seed={2} humor="espanto" olhar={0.7} /><Personagem t={t} x={860} y={FLOOR} s={0.8} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={-0.7} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="A GELADEIRA: NÃO" cor="red" size={54} />,
      flash: c.h_geladeira,
    },
    {
      id: "3 o boleto", a: t3, b: t4, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.t_boleto], punch: [{ at: c.t_boleto, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={650}><g transform="scale(0.86)"><Boleto lz={prog(t, c.t_boleto + 1.6, 0.25)} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.94} v={CLI} seed={2} humor="neutro" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="ELE ABRE O BOLETO" size={54} />,
    },
    {
      id: "4 tranquilo", a: t4, b: t5, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_tranquilo], punch: [{ at: c.t_tranquilo, s: 1.06 }],
      svg: (t) => (<><Pop t={t} at={t4} x={540} y={620}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Estou</Tx><Tx y={80} s={104}>coberto!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} braco={gesto(t, t4, 10, 150)} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E FICA TRANQUILO" size={54} />,
    },
    {
      id: "5 do edifício", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.p_edificio], punch: [{ at: c.p_edificio, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(540 ${FLOOR})`}><Pred s={1.05} /></g><g transform="translate(540 620)"><Chuva s={0.94} /></g><Pop t={t} at={c.p_edificio - 0.3} x={540} y={1400}><g transform="scale(0.6)"><Cartao k="DO EDIFÍCIO" on={false} s={100} /></g></Pop></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="AQUELE SEGURO É" size={56} />,
    },
    {
      id: "6 móveis e aparelhos", a: t6, b: t7, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.p_moveis], punch: [{ at: c.p_moveis, s: 1.05 }],
      svg: (t) => (<><g transform="translate(210 870) scale(0.82)"><Sofa /></g><g transform="translate(540 870) scale(0.86)"><Gel /></g><g transform="translate(870 870) scale(0.82)"><Tv /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0.8 * Math.sin(t * 3)} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="O QUE É DELE" size={58} />,
    },
    {
      id: "7 de fora", a: t7, b: t8, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_fora], punch: [{ at: c.p_fora, s: 1.07 }],
      svg: (t) => (<><g transform="translate(540 610)"><Chuva s={0.72} /></g><g transform="translate(180 870) scale(0.62)"><Sofa /></g><g transform="translate(900 870) scale(0.62)"><Tv /></g><Pingos t={t} x={180} w={240} y0={440} y1={780} /><Pingos t={t} x={900} w={240} y0={440} y1={780} /><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="FICA DE FORA" cor="red" size={58} />,
      flash: c.p_fora,
    },
    {
      id: "8 só descobre", a: t8, b: t9, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.v_descobrir], punch: [{ at: c.v_descobrir, s: 1.06 }],
      svg: (t) => (<><g transform="translate(540 890) scale(0.82)"><Gel triste /></g><g transform="translate(540 512) scale(0.55)" fill="none" stroke="#C9CDD4" strokeWidth={16} strokeLinecap="round">{[-60, 0, 60].map((x, i) => <path key={x} d="M0 0 q24 -30 0 -60 q-24 -30 0 -60" transform={`translate(${x} ${-10 - 30 * ((t * 0.9 + i * 0.3) % 1)})`} opacity={0.9 - 0.8 * ((t * 0.9 + i * 0.3) % 1)} />)}</g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="espanto" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="E ELE SÓ DESCOBRE" size={54} />,
    },
    {
      id: "9 pior dia", a: t9, b: t10, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_dia], punch: [{ at: c.v_dia, s: 1.08 }],
      svg: (t) => (<><Pop t={t} at={t9} x={540} y={620}><g transform="scale(0.98)"><Cartao k="NO PIOR DIA" on={false} s={96} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.04} v={CLI} seed={2} humor="triste" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="QUANDO?" cor="red" size={62} />,
      flash: c.v_dia,
    },
    {
      id: "10 na entrega", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_avise], punch: [{ at: c.a_avise, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(${420 + 200 * prog(t, t10 + 0.1, 0.6, ease.inOut)} 640) rotate(-12)`} stroke={INK} strokeWidth={13}><circle cx={-110} r={86} fill={A.hex} /><circle cx={-110} r={32} fill={INK} /><path d="M-24 -26 H210 V26 H180 V72 H136 V26 H98 V60 H60 V26 H-24 Z" fill={A.hex} strokeLinejoin="round" /></g><Personagem t={t} x={270} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={125} /><Personagem t={t} x={810} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NA ENTREGA DAS CHAVES" cor="green" size={48} />,
    },
    {
      id: "11 cuida do prédio", a: t11, b: t12, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_predio], punch: [{ at: c.a_predio, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={560}><g transform="scale(0.78)"><Cartao k="CONDOMÍNIO" on={false} s={92} /></g></Pop><Pop t={t} at={c.a_predio - 0.3} x={540} y={780}><g transform="scale(0.78)"><Cartao k="cuida do prédio" on={false} s={82} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="DIGA ASSIM" cor="green" size={58} />,
    },
    {
      id: "12 residencial", a: t12, b: t13, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_residencial], punch: [{ at: c.a_residencial, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t12} x={540} y={560}><g transform="scale(0.78)"><Cartao k="O QUE É SEU" on={false} s={96} /></g></Pop><Pop t={t} at={c.a_residencial - 0.3} x={540} y={780}><g transform="scale(0.86)"><Cartao k="RESIDENCIAL" on={true} s={92} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="E COMPLETE" cor="green" size={58} />,
      flash: c.a_residencial,
    },
    {
      id: "13 a apólice", a: t13, b: t14, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_apolice], punch: [{ at: c.a_apolice, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t13} x={540} y={640}><g stroke={INK} strokeWidth={13}><rect x={-230} y={-220} width={460} height={440} rx={24} fill="#F4F4F2" /><path d="M-170 -60 H170 M-170 10 H170 M-170 80 H60" stroke="#C9CDD4" strokeWidth={20} strokeLinecap="round" /><circle cx={150} cy={150} r={52} fill={A.hex} /></g><Tx y={-112} s={78} cor={INK}>APÓLICE</Tx></Pop><Personagem t={t} x={290} y={FLOOR} s={0.9} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.5} braco={130} /><Personagem t={t} x={800} y={FLOOR} s={0.9} v={CLI} seed={2} humor="neutro" olhar={-0.5} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="PEÇA AO SÍNDICO" cor="green" size={56} />,
    },
    {
      id: "14 cada uma", a: t14, b: t15, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.a_cada], punch: [{ at: c.a_cada, s: 1.04 }],
      svg: (t) => (<>{[0, 1, 2].map((i) => <g key={i} transform={`translate(${210 + i * 330} 640) scale(${Math.max(0.01, prog(t, t14 + 0.12 * i, 0.25, ease.out))})`} stroke={INK} strokeWidth={13}><rect x={-140} y={-190} width={280} height={380} rx={22} fill="#F4F4F2" />{[0, 1, 2].map((j) => <g key={j} transform={`translate(0 ${-110 + j * 110})`}><circle cx={-86} r={28} fill={j <= (i + 1) % 3 ? A.hex : "#C9CDD4"} strokeWidth={9} /><path d="M-36 0 H100" stroke="#C9CDD4" strokeWidth={18} strokeLinecap="round" /></g>)}</g>)}<Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0.8 * Math.sin(t * 3)} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="CADA UMA COBRE UMA COISA" cor="green" size={44} />,
    },
    {
      id: "15 a escolha é dele", a: t15, b: t16, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.a_escolha], punch: [{ at: c.a_escolha, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t15} x={540} y={620}><g transform="scale(0.95)"><Cartao k="ELE ESCOLHE" on={true} s={94} /></g></Pop><Personagem t={t} x={270} y={FLOOR} s={0.9} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} /><Personagem t={t} x={800} y={FLOOR} s={0.96} v={CLI} seed={2} humor="feliz" olhar={-0.4} braco={gesto(t, c.a_escolha - 0.3, 10, 150)} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="A SEGURADORA" cor="green" size={58} />,
    },
    {
      id: "16 a chave", a: t16, b: t17, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.d_chave], punch: [{ at: c.d_chave, s: 1.05 }],
      svg: (t) => (<><g transform={`translate(540 640) rotate(${-90 + 90 * prog(t, t16, 0.5, ease.out)})`} stroke={INK} strokeWidth={13}><circle cx={-130} r={100} fill="#C9CDD4" /><circle cx={-130} r={38} fill={INK} /><path d="M-30 -30 H240 V30 H206 V84 H156 V30 H112 V70 H68 V30 H-30 Z" fill="#C9CDD4" strokeLinejoin="round" /></g><Personagem t={t} x={540} y={FLOOR} s={0.96} v={CLI} seed={2} humor="feliz" olhar={0} /></>),
      selo: (t) => <Selo t={t} at={t16 + 0.02} texto="A CHAVE ABRE" size={58} />,
    },
    {
      id: "17 o aviso", a: t17, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_aviso], punch: [{ at: c.d_aviso, s: 1.05 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform={`translate(540 ${660 - 20 * prog(t, t17, 0.4, ease.out)})`}><Chuva s={0.98} verde ab={prog(t, t17 - 0.05, 0.45, ease.out)} /></g><g transform="translate(540 1545) scale(1.02)"><Gel /></g><Personagem t={t} x={230} y={FLOOR} s={0.86} v={CLI} seed={2} humor="feliz" olhar={0.6} /><Personagem t={t} x={860} y={FLOOR} s={0.86} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={-0.6} /></>),
      selo: (t) => <Selo t={t} at={t17 + 0.02} texto="O AVISO CUIDA" cor="green" size={58} />,
      flash: c.d_aviso,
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
