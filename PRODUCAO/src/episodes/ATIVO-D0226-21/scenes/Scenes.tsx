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
 * ATIVO-D0226-21 — "O dono que já morreu" (grade 26/02/2027 · 21h · IDEIA QUE MUDA O JOGO · Cartoon explicativo).
 * Retrato e anúncio no ar → a filha diz que é nossa → fotos, visitas e proposta → o nome do pai e os irmãos → uma pergunta → matrícula, inventário e herdeiros → família inteira.
 * Cena e personagens fictícios; tema tratado com respeito. Fontes na Parte A do roteiro.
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
const FIL = { ...CLI, cabeloTipo: "coque" as const, terno: "#C9CDD4", sombraTerno: "#8E9096", camisa: "#C9CDD4" };
/** Busto simples (~150 × 190): `c` cabelo, `on` aceso. */
const Bst: React.FC<{ x: number; y: number; s?: number; c: string; on?: boolean; r: string }> = ({ x, y, s = 1, c, on = true, r }) => <g transform={`translate(${x} ${y}) scale(${s})`} opacity={on ? 1 : 0.35}><path d="M-84 96 Q-84 20 0 20 Q84 20 84 96 Z" fill={r} /><circle cy={-26} r={54} fill={DS.apoio.pele[0]} /><path d="M-54 -30 Q-58 -90 0 -88 Q58 -90 54 -30 Q30 -58 0 -56 Q-30 -58 -54 -30 Z" fill={c} strokeWidth={9} /><path d="M-20 -22 v8 M20 -22 v8" strokeWidth={9} /></g>;
/** Retrato do pai com flor e anúncio ao lado: `a` 0–1 anúncio aceso. */
export const Ret: React.FC<{ a: number }> = ({ a }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform="translate(-180 0)"><rect x={-150} y={-190} width={300} height={360} rx={18} fill="#8E9096" /><rect x={-116} y={-156} width={232} height={292} rx={10} fill="#F4F4F2" strokeWidth={9} /><Bst x={0} y={36} s={1.1} c="#C9CDD4" r="#59606E" /><path d="M112 190 Q140 120 126 70" fill="none" strokeWidth={13} stroke={A.hex} />{[0, 72, 144, 216, 288].map((k) => <circle key={k} cx={126 + 26 * Math.sin(k / 57.3)} cy={50 - 26 * Math.cos(k / 57.3)} r={19} fill="#F4F4F2" strokeWidth={8} />)}<circle cx={126} cy={50} r={13} fill="#8E9096" strokeWidth={6} /></g><g transform="translate(200 0)" opacity={0.35 + 0.65 * a}><rect x={-145} y={-150} width={290} height={190} rx={22} fill={a > 0.5 ? A.hex : "#59606E"} /><Tx y={-62} s={56} cor={INK}>à venda</Tx><Tx y={2} s={48} cor={INK}>no ar</Tx><path d="M0 46 V176" strokeWidth={22} stroke="#C9CDD4" /></g></g>;
/** Trabalho feito: `n` 0–3 (fotos, visitas, proposta). */
export const Trb: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["fotos", "visitas", "proposta"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-146 + i * 146})`} opacity={on ? 1 : 0.35}><rect x={-320} y={-60} width={640} height={120} rx={28} fill={on ? "#F4F4F2" : "#59606E"} /><path d="M-262 2 l24 26 l48 -56" fill="none" strokeWidth={19} stroke={on ? A.hex : "#8E9096"} /><Tx x={50} y={22} s={66} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Matrícula com o nome: `p` 0–1 nome aceso; `q` 0–1 carimbo de falecido como cruz discreta; `v` cor. */
export const Mtr: React.FC<{ p: number; ruim?: boolean }> = ({ p, ruim = false }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-230 -215 H170 L230 -155 V215 H-230 Z" fill="#F4F4F2" /><path d="M170 -215 V-155 H230" fill="none" strokeWidth={10} /><Tx y={-110} s={66} cor={INK}>matrícula</Tx><Tx y={-34} s={48} cor={INK}>dono:</Tx><rect x={-186} y={0} width={372} height={112} rx={20} fill={p > 0.5 ? (ruim ? DS.cor.alerta.hex : A.hex) : "#C9CDD4"} strokeWidth={11} /><Tx y={78} s={62} cor={INK}>{ruim ? "o pai" : "nome?"}</Tx><path d="M-150 160 H150" strokeWidth={11} stroke="#C9CDD4" /></g>;
/** Três irmãos: `n` 0–3, `x` 0–1 o terceiro discorda. */
export const Irm: React.FC<{ n: number; x: number }> = ({ n, x }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[-224, 0, 224].map((px, i) => <Bst key={px} x={px} y={50} s={1.18} on={n > i} c={["#4A2E1C", "#16181D", "#8E9096"][i]!} r={i === 2 && x > 0.5 ? DS.cor.alerta.hex : ["#C9CDD4", "#3A4A60", "#59606E"][i]!} />)}{x > 0.02 ? <g transform={`translate(224 -150) scale(${x})`}><rect x={-104} y={-52} width={208} height={104} rx={24} fill={DS.cor.alerta.hex} strokeWidth={11} /><Tx y={24} s={70} cor={INK}>não</Tx></g> : null}</g>;
/** Duas perguntas: `n` 0–2 acesas. */
export const Prg: React.FC<{ n: number; a: string; b: string; s?: number }> = ({ n, a, b, s = 58 }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{[a, b].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-92 + i * 190})`}><rect x={-345} y={-80} width={690} height={160} rx={36} fill={on ? (i ? A.hex : "#F4F4F2") : "#59606E"} /><Tx y={20} s={s} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** Pasta do advogado: `p` 0–1 aberta. */
export const Pst: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(0 ${40 - 110 * p})`}><rect x={-170} y={-130} width={340} height={250} rx={14} fill="#F4F4F2" /><Tx y={-62} s={50} cor={INK}>o que falta</Tx><path d="M-120 -22 H120 M-120 20 H60" strokeWidth={11} stroke="#C9CDD4" /></g><path d="M-250 -40 H-90 L-56 -4 H250 V200 H-250 Z" fill="#3A4A60" /><Tx y={126} s={68} cor="#F4F4F2">advogado</Tx></g>;
/** Caminho: inventário primeiro, anúncio depois. `n` 0–2. */
export const Ord: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["1", "inventário"], ["2", "anúncio"]] as [string, string][]).map(([k, x], i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-110 + i * 220})`} opacity={on ? 1 : 0.4}><rect x={-250} y={-74} width={580} height={148} rx={30} fill={on ? (i ? "#F4F4F2" : A.hex) : "#59606E"} /><Tx x={50} y={24} s={72} cor={on ? INK : "#C9CDD4"}>{x}</Tx><circle cx={-262} r={70} fill="#F4F4F2" /><Tx x={-262} y={30} s={84} cor={INK}>{k}</Tx></g>; })}<path d="M50 -28 V24 M24 0 L50 28 L76 0" fill="none" strokeWidth={15} stroke={A.hex} /></g>;
/** Família na frente da casa: `p` 0–1 casa acesa. */
export const Fam: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><path d="M-230 -60 L0 -225 L230 -60 Z" fill={p > 0.5 ? A.hex : "#59606E"} /><rect x={-190} y={-60} width={380} height={230} fill="#F4F4F2" /><rect x={-150} y={-30} width={74} height={66} fill="#C9CDD4" strokeWidth={9} /><rect x={76} y={-30} width={74} height={66} fill="#C9CDD4" strokeWidth={9} />{[-250, 0, 250].map((px, i) => <Bst key={px} x={px} y={92} s={1.0} c={["#4A2E1C", "#16181D", "#8E9096"][i]!} r={p > 0.5 ? A.hex : ["#C9CDD4", "#3A4A60", "#59606E"][i]!} />)}<path d="M-345 194 H345" strokeWidth={16} /></g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_filha - 1.5;
  const t3 = c.p_fotos - 0.7;
  const t4 = c.p_pai - 1.7;
  const t5 = c.p_irmaos - 0.6;
  const t6 = c.v_pergunta - 1.3;
  const t7 = c.a_nome - 0.9;
  const t8 = c.a_inventario - 1.0;
  const t9 = c.a_advogado - 1.4;
  const t10 = c.a_caminho - 1.5;
  const t11 = c.d_familia - 0.6;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 retrato e anuncio", a: 0, b: t2, clima: "dilema", vin: 0.8, push: 0.015, hits: [c.h_dono, c.h_anuncio], punch: [{ at: c.h_dono, s: 1.0 }, { at: c.h_anuncio, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Ret a={prog(t, c.h_anuncio - 0.3, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={gesto(t, 0, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="O DONO MORREU" size={72} />,
      flash: c.h_anuncio - 0.05,
    },
    {
      id: "2 a filha", a: t2, b: t3, clima: "explica", vin: 0.8, push: 0.015, hits: [c.t_filha, c.t_nossa], punch: [{ at: c.t_filha, s: 1.05 }, { at: c.t_nossa, s: 1.05 }],
      svg: (t) => (<><Pop t={t} at={t2} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={84}>A casa é nossa.</Tx><Tx y={80} s={84}>Pode vender!</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={FIL} seed={3} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="A FILHA CHAMOU" size={70} />,
    },
    {
      id: "3 o trabalho", a: t3, b: t4, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.p_fotos, c.p_proposta], punch: [{ at: c.p_fotos, s: 1.0 }, { at: c.p_proposta, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 662)"><Trb n={(t > c.p_fotos - 0.2 ? 1 : 0) + (t > c.p_fotos + 0.6 ? 1 : 0) + (t > c.p_proposta - 0.2 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="TUDO ANDOU" cor="green" size={80} />,
    },
    {
      id: "4 o nome do pai", a: t4, b: t5, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.p_pai], punch: [{ at: c.p_pai, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Mtr p={prog(t, c.p_pai - 0.3, 0.2)} ruim /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NA HORA DO DOCUMENTO" cor="red" size={54} />,
    },
    {
      id: "5 os irmaos", a: t5, b: t6, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.p_irmaos, c.p_queria], punch: [{ at: c.p_irmaos, s: 1.0 }, { at: c.p_queria, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 680)"><Irm n={3} x={prog(t, c.p_queria - 0.4, 0.3, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="MAIS DOIS IRMÃOS" cor="red" size={64} />,
    },
    {
      id: "6 uma pergunta", a: t6, b: t7, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.v_pergunta], punch: [{ at: c.v_pergunta, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t6} x={540} y={590}><g transform="scale(0.98)"><Cartao k="1 PERGUNTA" on={false} s={100} /></g></Pop><Pop t={t} at={c.v_pergunta + 0.6} x={540} y={775}><g transform="scale(0.86)"><Cartao k="ANTES DA FOTO" on={true} s={74} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="CABIA AQUI" cor="green" size={78} />,
    },
    {
      id: "7 nome e vida", a: t7, b: t8, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_nome, c.a_viva], punch: [{ at: c.a_nome, s: 1.0 }, { at: c.a_viva, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prg n={(t > c.a_nome - 0.2 ? 1 : 0) + (t > c.a_viva - 0.4 ? 1 : 0)} a="de quem é o nome?" b="está viva?" s={66} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="OLHE A MATRÍCULA" size={64} />,
    },
    {
      id: "8 inventario e herdeiros", a: t8, b: t9, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_inventario, c.a_herdeiros], punch: [{ at: c.a_inventario, s: 1.0 }, { at: c.a_herdeiros, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Prg n={(t > c.a_inventario - 0.2 ? 1 : 0) + (t > c.a_herdeiros - 0.2 ? 1 : 0)} a="inventário começou?" b="todos querem?" s={62} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="SE NÃO ESTIVER VIVA" size={58} />,
    },
    {
      id: "9 o advogado", a: t9, b: t10, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_advogado], punch: [{ at: c.a_advogado, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 672)"><Pst p={prog(t, c.a_advogado + 0.5, 0.5, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="JÁ COMEÇOU" cor="green" size={76} />,
    },
    {
      id: "10 o caminho", a: t10, b: t11, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_caminho, c.a_depois], punch: [{ at: c.a_caminho, s: 1.0 }, { at: c.a_depois, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Ord n={(t > c.a_caminho - 0.4 ? 1 : 0) + (t > c.a_depois - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t10 + 0.02} texto="NINGUÉM COMEÇOU" size={64} />,
    },
    {
      id: "11 a familia inteira", a: t11, b: tFim, clima: "ganho", vin: 0.8, push: 0.015, hits: [c.d_familia, c.d_inteira], punch: [{ at: c.d_familia, s: 1.0 }, { at: c.d_inteira, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 690)"><Fam p={prog(t, c.d_inteira - 0.3, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t11 + 0.02} texto="A FAMÍLIA INTEIRA" cor="green" size={66} />,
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
