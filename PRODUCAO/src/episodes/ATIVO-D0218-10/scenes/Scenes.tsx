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
 * ATIVO-D0218-10 — "Quando eu vender o meu, eu te procuro" (grade 18/02/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * A frase → combinado e esperou → outro vende → chave da casa nova → era um aviso → onde fica o seu, folha de duas pontas → dois negócios.
 * Cliente, casas e prazos ilustrativos.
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
/** Casa de frente (~300 × 330): `cor` da parede. */
const Csa: React.FC<{ cor?: string }> = ({ cor = "#F4F4F2" }) => <g><rect x={-125} y={-40} width={250} height={190} fill={cor} /><path d="M-160 -30 L0 -170 L160 -30 Z" fill="#59606E" /><rect x={-26} y={50} width={62} height={100} fill="#3A4A60" /><rect x={-98} y={-6} width={54} height={50} fill="#C9CDD4" strokeWidth={9} /><rect x={58} y={-6} width={48} height={50} fill="#C9CDD4" strokeWidth={9} /></g>;
/** Meses passando: `n` 1–3. */
export const Meses: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["mês 1", "mês 3", "mês 6"].map((x, i) => n > i ? <g key={x} transform={`translate(${-60 + i * 60} ${-20 + i * 20}) rotate(${-6 + i * 6})`}><rect x={-240} y={-190} width={480} height={380} rx={24} fill="#F4F4F2" /><path d="M-240 -96 V-166 Q-240 -190 -216 -190 H216 Q240 -190 240 -166 V-96 Z" fill={i === 2 ? DS.cor.alerta.hex : "#59606E"} /><Tx y={86} s={116} cor={INK}>{x}</Tx></g> : null)}</g>;
/** Casa do cliente com a placa VENDIDO: `p` 0–1 placa batendo. */
export const Vend: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={26} fill="#3A4A60" /><path d="M-345 160 H345" strokeWidth={14} /><g transform="translate(-130 10)"><Csa /></g><g transform={`translate(180 ${-20 - 60 * (1 - p)}) rotate(${-8 * p})`} opacity={p}><path d="M0 20 V170" strokeWidth={20} /><rect x={-138} y={-90} width={276} height={124} rx={16} fill={DS.cor.alerta.hex} /><Tx y={-8} s={62} cor={INK}>vendido</Tx></g></g>;
/** Foto recebida no celular: chave da casa nova; `p` 0–1. */
export const Foto: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-310} y={-215} width={620} height={430} rx={30} fill="#F4F4F2" /><rect x={-280} y={-185} width={560} height={300} rx={18} fill="#59606E" /><g transform={`translate(0 -36) rotate(${-14 + 14 * p}) scale(${0.8 + 0.3 * p})`}><circle cx={-110} r={62} fill="none" strokeWidth={56} /><circle cx={-110} r={62} fill="none" stroke="#C9CDD4" strokeWidth={30} /><path d="M-48 0 H168 V52 M110 0 V44" fill="none" strokeWidth={54} /><path d="M-48 0 H168 V52 M110 0 V44" fill="none" stroke="#C9CDD4" strokeWidth={28} /></g><Tx y={186} s={62} cor={INK}>casa nova!</Tx></g>;
/** Duas casas ligadas a um corretor: `n` 0–2 casas acesas; `v` verde. */
export const Dupla: React.FC<{ n: number; v?: boolean }> = ({ n, v = false }) => { const f = v ? A.hex : DS.cor.alerta.hex; return <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-190 60 Q0 -260 190 60" fill="none" strokeWidth={30} /><path d="M-190 60 Q0 -260 190 60" fill="none" stroke={n > 1 ? f : "#8E9096"} strokeWidth={14} />{["a antiga", "a nova"].map((x, i) => <g key={x} transform={`translate(${-190 + 380 * i} 30) scale(0.92)`} opacity={n > i ? 1 : 0.4}><Csa cor={n > i ? (v ? A.hex : "#F4F4F2") : "#8E9096"} /><rect x={-150} y={128} width={300} height={78} rx={16} fill="#F4F4F2" strokeWidth={9} /><Tx y={186} s={54} cor={INK}>{x}</Tx></g>)}<circle cy={-120} r={82} fill={f} /><circle cy={-140} r={26} fill={v ? DS.cor.acento.ink : INK} stroke="none" /><path d="M-46 -72 Q0 -122 46 -72 Z" fill={v ? DS.cor.acento.ink : INK} stroke="none" /></g>; };
/** O balão da despedida por dentro: a casa À VENDA; `p` 0–1. */
export const Aviso: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-300 -215 H300 Q340 -215 340 -175 V110 Q340 150 300 150 H60 L10 212 L-30 150 H-300 Q-340 150 -340 110 V-175 Q-340 -215 -300 -215 Z" fill="#F4F4F2" /><g transform={`translate(-150 10) scale(${0.6 + 0.35 * p})`} opacity={p}><Csa cor="#C9CDD4" /></g><g transform={`translate(160 ${-20 - 50 * (1 - p)})`} opacity={p}><path d="M0 40 V128" strokeWidth={18} /><rect x={-134} y={-86} width={268} height={130} rx={16} fill={A.hex} /><Tx y={2} s={66} cor={DS.cor.acento.ink}>à venda</Tx></g></g>;
/** Semana de segunda a sexta: `p` 0–1 dia marcado. */
export const Sem: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-200} width={690} height={400} rx={26} fill="#F4F4F2" /><path d="M-345 -100 V-174 Q-345 -200 -319 -200 H319 Q345 -200 345 -174 V-100 Z" fill="#3A4A60" /><Tx y={-128} s={62} cor="#F4F4F2">esta semana</Tx>{["S", "T", "Q", "Q", "S"].map((x, i) => <g key={i} transform={`translate(${-256 + i * 128} 50)`}><rect x={-54} y={-100} width={108} height={200} rx={16} fill={i === 2 && p > 0.3 ? A.hex : "#C9CDD4"} strokeWidth={10} /><Tx y={-26} s={62} cor={i === 2 && p > 0.3 ? DS.cor.acento.ink : INK}>{x}</Tx>{i === 2 && p > 0.3 ? <path d="M-28 44 L-8 66 L32 18" fill="none" stroke={DS.cor.acento.ink} strokeWidth={16} /> : null}</g>)}</g>;
/** Folha com as duas pontas: `n` 0–4 itens acesos. */
export const Pontas: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-345} y={-215} width={690} height={430} rx={26} fill="#F4F4F2" /><path d="M0 -200 V200" strokeWidth={10} />{["o dele", "a nova"].map((x, i) => <g key={x} transform={`translate(${-172 + 344 * i} 0)`}><rect x={-146} y={-188} width={292} height={96} rx={16} fill={n > (i ? 2 : 0) ? A.hex : "#C9CDD4"} strokeWidth={10} /><Tx y={-120} s={62} cor={n > (i ? 2 : 0) ? DS.cor.acento.ink : INK}>{x}</Tx></g>)}{[["preço", -172, -10, 1], ["prazo", -172, 90, 2], ["quanto falta", 172, -10, 3]].map(([x, px, y, k]) => n > Number(k) - 0.5 ? <Tx key={String(x)} x={Number(px)} y={Number(y)} s={52} cor={INK}>{String(x)}</Tx> : <path key={String(x)} d={`M${Number(px) - 100} ${Number(y) - 16} h200`} stroke="#C9CDD4" strokeWidth={18} />)}<path d="M72 90 h200 M72 150 h140 M-272 160 h150" stroke="#C9CDD4" strokeWidth={18} /></g>;
/** Vender ou comprar primeiro: `p` 0–1. */
export const Ordem: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["vender", "comprar"].map((x, i) => <g key={x} transform={`translate(${-178 + 356 * i} 0) scale(${0.9 + 0.1 * p})`}><rect x={-160} y={-150} width={320} height={300} rx={28} fill={i ? "#F4F4F2" : A.hex} /><Tx y={-20} s={68} cor={i ? INK : DS.cor.acento.ink}>{x}</Tx><circle cy={74} r={50} fill="#F4F4F2" strokeWidth={10} /><Tx y={96} s={62} cor={INK}>?</Tx></g>)}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_ouviu - 0.75;
  const t3 = c.t_combinado - 0.7;
  const t4 = c.t_esperou - 0.2;
  const t5 = c.t_alguem - 0.35;
  const t6 = c.p_foto - 1.75;
  const t7 = c.p_antiga - 1.45;
  const t8 = c.v_despedindo - 1.2;
  const t9 = c.v_avisando - 0.55;
  const t10 = c.a_espere - 1.6;
  const t11 = c.a_fica - 0.65;
  const t12 = c.a_semana - 1.25;
  const t13 = c.a_folha - 1.0;
  const t14 = c.a_primeiro - 1.5;
  const t15 = c.d_dois - 0.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 a frase", a: 0, b: t2, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.h_vender], punch: [{ at: c.h_vender, s: 1.02 }],
      svg: (t) => (<><Pop t={t} at={0} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={80}>Quando vender o</Tx><Tx y={80} s={80}>meu, te procuro!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={CLI} seed={2} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O CLIENTE DIZ" size={70} />,
      flash: c.h_vender - 0.05,
    },
    {
      id: "2 já ouviu", a: t2, b: t3, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.h_ouviu], punch: [{ at: c.h_ouviu, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><g transform="scale(0.98)"><Cartao k="JÁ OUVIU ESSA?" on={false} s={68} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="TODA SEMANA" size={70} />,
    },
    {
      id: "3 combinado", a: t3, b: t4, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.t_combinado], punch: [{ at: c.t_combinado, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t3} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={100}>Combinado!</Tx><Tx y={80} s={100}>Eu espero.</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="VOCÊ RESPONDE" cor="green" size={68} />,
    },
    {
      id: "4 esperou", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.t_esperou], punch: [{ at: c.t_esperou, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Meses n={1 + Math.min(2, Math.floor((t - t4) / 0.28))} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="E ESPEROU" cor="red" size={72} />,
    },
    {
      id: "5 outro vende", a: t5, b: t6, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.t_alguem], punch: [{ at: c.t_alguem, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Vend p={prog(t, c.t_alguem + 0.5, 0.25, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={gesto(t, t5, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="OUTRO VENDEU" cor="red" size={70} />,
    },
    {
      id: "6 foto da chave", a: t6, b: t7, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_foto, c.p_nova], punch: [{ at: c.p_foto, s: 1.02 }, { at: c.p_nova, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 648)"><Foto p={prog(t, c.p_foto - 0.3, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="SEIS MESES DEPOIS" size={64} />,
    },
    {
      id: "7 com outro", a: t7, b: t8, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_antiga], punch: [{ at: c.p_antiga, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Dupla n={2} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="triste" olhar={0} braco={30} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="AS DUAS COM OUTRO" cor="red" size={64} />,
    },
    {
      id: "8 não era tchau", a: t8, b: t9, clima: "neutra", vin: 0.8, push: 0.015, hits: [c.v_despedindo], punch: [{ at: c.v_despedindo, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t8} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NÃO ERA TCHAU" on={false} s={72} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="REPARE NA FRASE" size={66} />,
    },
    {
      id: "9 era um aviso", a: t9, b: t10, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.v_avisando], punch: [{ at: c.v_avisando, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Aviso p={prog(t, c.v_avisando - 0.1, 0.35, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="ERA UM AVISO" cor="green" size={70} />,
    },
    {
      id: "10 não espere", a: t10, b: t11, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_espere], punch: [{ at: c.a_espere, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t10} x={540} y={610}><g transform="scale(0.98)"><Cartao k="NÃO ESPERE" on={true} s={96} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="DA PRÓXIMA VEZ" cor="green" size={68} />,
    },
    {
      id: "11 onde fica", a: t11, b: t12, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_fica], punch: [{ at: c.a_fica, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t11} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={104}>Onde fica</Tx><Tx y={80} s={104}>o seu?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={1.0} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="PERGUNTE" cor="green" size={72} />,
    },
    {
      id: "12 nesta semana", a: t12, b: t13, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_semana], punch: [{ at: c.a_semana, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Sem p={prog(t, c.a_semana - 0.3, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t12 + 0.02} texto="MARQUE A VISITA" size={68} />,
    },
    {
      id: "13 duas pontas", a: t13, b: t14, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_folha, c.a_preco, c.a_falta], punch: [{ at: c.a_folha, s: 1.02 }, { at: c.a_preco, s: 1.02 }, { at: c.a_falta, s: 1.02 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pontas n={(t > c.a_folha + 0.8 ? 1 : 0) + (t > c.a_preco + 0.5 ? 1 : 0) + (t > c.a_falta - 0.4 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} fala braco={150} /></>),
      selo: (t) => <Selo t={t} at={t13 + 0.02} texto="UMA FOLHA SÓ" cor="green" size={70} />,
    },
    {
      id: "14 o que vem antes", a: t14, b: t15, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_primeiro], punch: [{ at: c.a_primeiro, s: 1.05 }],
      svg: (t) => (<><g transform="translate(540 648)"><Ordem p={prog(t, c.a_primeiro - 0.3, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t14 + 0.02} texto="O QUE VEM ANTES?" size={66} />,
    },
    {
      id: "15 dois negócios", a: t15, b: tFim, clima: "ganho", vin: 0.74, push: 0.015, hits: [c.d_dois, c.d_esperando], punch: [{ at: c.d_dois, s: 1.02 }, { at: c.d_esperando, s: 1.02 }],
      svg: (t) => (<><Holofote x={540} chao={FLOOR} w={960} cor={aa(1)} p={0.75} /><g transform="translate(540 648)"><Dupla n={2} v /></g><Personagem t={t} x={330} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0.6} braco={150} /><Personagem t={t} x={750} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={-0.6} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t15 + 0.02} texto="SÃO DOIS NEGÓCIOS" cor="green" size={64} />,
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
