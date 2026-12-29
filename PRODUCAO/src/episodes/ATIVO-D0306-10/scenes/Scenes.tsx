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
 * ATIVO-D0306-10 — "Metade do preço, com gente dentro" (grade 06/03/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Link de leilão → alguém dentro → compro ou não compro → desconto e letra pequena → sem visita → quatro marcas no edital → soma → advogado → imóvel com chave na mão → primeira metade.
 * Caso inventado. As regras mudam conforme o edital. Fontes na Parte A do roteiro.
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
/** Prédio do link com uma janela acesa: `p` 0–1 etiqueta de metade; `g` 0–1 alguém dentro. */
export const Lnk: React.FC<{ p: number; g: number }> = ({ p, g }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-335} y={-200} width={670} height={400} rx={30} fill="#F4F4F2" /><path d="M-280 160 V-140 H-20 V160 Z" fill="#59606E" />{[0, 1, 2, 3].map((i) => { const on = i === 1 && g > 0.05; return <g key={i} transform={`translate(${-210 + (i % 2) * 120} ${-70 + Math.floor(i / 2) * 130})`}><rect x={-44} y={-48} width={88} height={96} rx={8} fill={on ? A.hex : "#262C38"} strokeWidth={10} />{on ? <g opacity={g}><circle cy={-6} r={18} fill={INK} strokeWidth={0} /><path d="M-32 46 Q-30 16 0 16 Q30 16 32 46 Z" fill={INK} strokeWidth={0} /></g> : null}</g>; })}<g transform={`translate(155 0) scale(${0.7 + 0.3 * p})`} opacity={0.3 + 0.7 * p}><path d="M-140 0 L-84 -96 H140 V96 H-84 Z" fill={DS.cor.alerta.hex} /><circle cx={-84} r={14} fill="#F4F4F2" strokeWidth={9} /><Tx x={40} y={27} s={72} cor={INK}>-50%</Tx></g></g>;
/** Martelo do leilão: `p` 0–1 bate. */
export const Mrt: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-190} y={130} width={280} height={56} rx={16} fill="#59606E" /><g transform={`translate(230 90) rotate(${-34 + 34 * p})`}><path d="M-20 -14 H-300 V14 H-20 Z" fill="#C9CDD4" /><rect x={-350} y={-104} width={120} height={208} rx={18} fill={A.hex} /><path d="M-350 -58 H-230 M-350 58 H-230" strokeWidth={10} /></g>{p > 0.9 ? <path d="M-236 96 L-280 62 M-250 150 H-306 M136 130 L172 104" strokeWidth={16} stroke="#F4F4F2" /> : null}</g>;
/** O desconto e a parte que some: `n` 0–2. */
export const Dsc: React.FC<{ q: number; n: number }> = ({ q, n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><Tx y={-120} s={70} cor="#F4F4F2">o desconto</Tx><rect x={-340} y={-82} width={680} height={140} rx={30} fill={A.hex} />{q > 0.03 ? <path d={`M${340 - 330 * q} -82 H310 Q340 -82 340 -52 V28 Q340 58 310 58 H${340 - 330 * q} Z`} fill={DS.cor.alerta.hex} /> : null}<Tx x={-170} y={8} s={56} cor={INK}>economia</Tx>{q > 0.8 ? <Tx x={176} y={8} s={56} cor={INK}>custos</Tx> : null}<g opacity={n > 1 ? 1 : 0.3}><rect x={-340} y={96} width={680} height={104} rx={26} fill={n > 1 ? "#F4F4F2" : "#59606E"} /><Tx y={166} s={52} cor={n > 1 ? INK : "#C9CDD4"}>tirar o morador: você</Tx></g></g>;
/** Porta fechada na visita: `p` 0–1 proíbe. */
export const Pfc: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><rect x={-150} y={-210} width={300} height={420} rx={14} fill="#59606E" /><rect x={-112} y={-172} width={224} height={382} rx={8} fill="#C9CDD4" /><circle cx={74} cy={24} r={17} fill={INK} /><circle cy={-84} r={24} fill="#262C38" /><g transform={`scale(${0.8 + 0.2 * p})`} opacity={p}><circle r={176} fill="none" stroke={INK} strokeWidth={62} /><path d="M-120 -120 L120 120" stroke={INK} strokeWidth={62} /><circle r={176} fill="none" stroke={DS.cor.alerta.hex} strokeWidth={38} /><path d="M-120 -120 L120 120" stroke={DS.cor.alerta.hex} strokeWidth={38} /></g></g>;
/** Quatro marcas no edital (`n` 0–4). */
export const Edt: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{["está ocupado?", "deve condomínio?", "deve IPTU?", "aceita financiar?"].map((x, i) => { const on = n > i; return <g key={x} transform={`translate(0 ${-156 + i * 110})`}><rect x={-330} y={-47} width={660} height={94} rx={24} fill={on ? "#F4F4F2" : "#59606E"} /><circle cx={-270} r={28} fill={on ? A.hex : "#8E9096"} strokeWidth={9} />{on ? <path d="M-283 0 L-273 11 L-255 -12" fill="none" strokeWidth={11} /> : null}<Tx x={36} y={18} s={54} cor={on ? INK : "#C9CDD4"}>{x}</Tx></g>; })}</g>;
/** A conta completa, em blocos (`n` 0–4). */
export const Som: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["lance", A.hex], ["dívidas", DS.cor.alerta.hex], ["reforma", DS.cor.alerta.hex], ["meses de espera", DS.cor.alerta.hex]] as [string, string][]).map(([x, cor], i) => n > i ? <g key={x} transform={`translate(${i % 2 ? 10 : -10} ${154 - i * 106})`}><rect x={-290} y={-49} width={580} height={98} rx={20} fill={cor} /><Tx y={19} s={56} cor={INK}>{i ? `+ ${x}` : x}</Tx></g> : null)}</g>;
/** Leilão contra imóvel com chave na mão (`n` 0–2). */
export const Cmp: React.FC<{ n: number }> = ({ n }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round">{([["leilão", -178, "#8E9096"], ["chave na mão", 178, A.hex]] as [string, number, string][]).map(([x, px, cor], i) => { const on = n > 1 || (i === 1 && n > 0); return <g key={x} transform={`translate(${px} 0)`} opacity={on ? 1 : 0.4}><path d="M-120 -40 V130 H120 V-40" fill="#C9CDD4" /><path d="M-158 -30 L0 -160 L158 -30 Z" fill={cor} /><Tx y={92} s={i ? 40 : 120} cor={INK}>{i ? " " : "?"}</Tx>{i ? <g transform="translate(-34 52)" stroke={INK} fill="none" strokeWidth={17}><circle r={27} /><path d="M27 0 H104 M80 0 V26 M104 0 V26" /></g> : null}<Tx y={194} s={48} cor="#F4F4F2">{x}</Tx></g>; })}</g>;
/** Etiqueta partida: a segunda metade chega (`p` 0–1). */
export const Etq: React.FC<{ p: number }> = ({ p }) => <g stroke={INK} strokeWidth={13} strokeLinejoin="round" strokeLinecap="round"><g transform={`translate(${-14 * p} 0)`}><path d="M-330 0 L-250 -130 H-6 L-26 -76 L6 -26 L-26 26 L6 76 L-6 130 H-250 Z" fill={A.hex} /><circle cx={-246} r={17} fill="#F4F4F2" strokeWidth={9} /><Tx x={-116} y={-10} s={74} cor={INK}>1ª</Tx><Tx x={-116} y={58} s={46} cor={INK}>metade</Tx></g>{p > 0.03 ? <g transform={`translate(${14 + 120 * (1 - p)} 0)`} opacity={p}><path d="M6 -130 H320 V130 H6 L18 76 L-14 26 L18 -26 L-14 -76 Z" fill={DS.cor.alerta.hex} /><Tx x={168} y={-10} s={74} cor={INK}>2ª</Tx><Tx x={168} y={58} s={50} cor={INK}>metade</Tx></g> : null}</g>;
const Cartao: React.FC<{ k: string; on: boolean; s?: number }> = ({ k, on, s = 104 }) => <g><rect x={-350} y={-130} width={700} height={260} rx={36} fill={on ? A.hex : "#F4F4F2"} stroke={INK} strokeWidth={12} /><Tx y={s * 0.34} s={s} cor={on ? DS.cor.acento.ink : INK}>{k}</Tx></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.t_leilao - 0.45;
  const t3 = c.p_desconto - 0.95;
  const t4 = c.v_visitar - 1.6;
  const t5 = c.a_edital - 0.95;
  const t6 = c.a_some - 0.45;
  const t7 = c.a_advogado - 1.6;
  const t8 = c.a_parecido - 1.4;
  const t9 = c.d_metade - 0.25;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 link pela metade", a: 0, b: t2, clima: "dilema", vin: 0.74, push: 0.015, hits: [c.h_link, c.h_metade, c.h_dentro], punch: [{ at: c.h_link, s: 1.0 }, { at: c.h_metade, s: 1.0 }, { at: c.h_dentro, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Lnk p={prog(t, c.h_metade - 0.4, 0.25)} g={prog(t, c.h_dentro - 0.7, 0.35)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={-0.0 + 0.02} texto="OLHA ESTE LINK" size={72} />,
      flash: c.h_link - 0.05,
    },
    {
      id: "2 compro ou nao", a: t2, b: t3, clima: "evento", vin: 0.8, push: 0.015, hits: [c.t_leilao, c.t_compro], punch: [{ at: c.t_leilao, s: 1.0 }, { at: c.t_compro, s: 1.0 }],
      svg: (t) => (<>{t < c.t_compro - 1.1 ? <g transform="translate(540 660)"><Mrt p={prog(t, c.t_leilao - 0.25, 0.2, ease.in)} /></g> : null}<Pop t={t} at={c.t_compro - 1.0} x={540} y={610}><Balao w={760} h={290} t={t} bico={0}><Tx y={-14} s={96}>compro ou</Tx><Tx y={80} s={96}>não compro?</Tx></Balao></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="É LEILÃO" size={84} />,
    },
    {
      id: "3 letra pequena", a: t3, b: t4, clima: "dados", vin: 0.8, push: 0.015, hits: [c.p_desconto, c.p_pequena, c.p_comprou], punch: [{ at: c.p_desconto, s: 1.0 }, { at: c.p_pequena, s: 1.0 }, { at: c.p_comprou, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Dsc q={prog(t, c.p_pequena - 0.6, 0.6, ease.inOut)} n={t > c.p_comprou - 1.3 ? 2 : t > c.p_desconto ? 1 : 0} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="A LETRA PEQUENA" size={68} />,
    },
    {
      id: "4 sem visita", a: t4, b: t5, clima: "conflito", vin: 0.8, push: 0.015, hits: [c.v_visitar], punch: [{ at: c.v_visitar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 664)"><Pfc p={prog(t, c.v_visitar - 0.45, 0.3)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="triste" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="QUASE SEM VISITA" cor="red" size={64} />,
    },
    {
      id: "5 quatro marcas", a: t5, b: t6, clima: "explicacao", vin: 0.8, push: 0.015, hits: [c.a_edital, c.a_ocupado, c.a_condominio, c.a_iptu, c.a_financiament], punch: [{ at: c.a_edital, s: 1.0 }, { at: c.a_ocupado, s: 1.0 }, { at: c.a_condominio, s: 1.0 }, { at: c.a_iptu, s: 1.0 }, { at: c.a_financiament, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Edt n={(t > c.a_ocupado - 0.3 ? 1 : 0) + (t > c.a_condominio - 0.4 ? 1 : 0) + (t > c.a_iptu - 0.3 ? 1 : 0) + (t > c.a_financiament - 0.3 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="LEIA O EDITAL" size={76} />,
    },
    {
      id: "6 some tudo", a: t6, b: t7, clima: "dados", vin: 0.8, push: 0.015, hits: [c.a_some, c.a_reforma, c.a_espera], punch: [{ at: c.a_some, s: 1.0 }, { at: c.a_reforma, s: 1.0 }, { at: c.a_espera, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 668)"><Som n={(t > c.a_some + 0.35 ? 1 : 0) + (t > c.a_reforma - 0.9 ? 1 : 0) + (t > c.a_reforma - 0.3 ? 1 : 0) + (t > c.a_espera - 0.6 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="espanto" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="SOME TUDO" size={84} />,
    },
    {
      id: "7 advogado antes", a: t7, b: t8, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_advogado], punch: [{ at: c.a_advogado, s: 1.0 }],
      svg: (t) => (<><Pop t={t} at={t7} x={540} y={560}><g transform="scale(0.98)"><Cartao k="AINDA VALE?" on={false} s={90} /></g></Pop><Pop t={t} at={c.a_advogado - 0.4} x={540} y={785}><g transform="scale(0.94)"><Cartao k="ADVOGADO" on={true} s={100} /></g></Pop><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="ANTES DO LANCE" size={70} />,
    },
    {
      id: "8 compare", a: t8, b: t9, clima: "solucao", vin: 0.8, push: 0.015, hits: [c.a_parecido, c.a_comparar], punch: [{ at: c.a_parecido, s: 1.0 }, { at: c.a_comparar, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 656)"><Cmp n={(t > c.a_parecido - 0.4 ? 1 : 0) + (t > c.a_comparar - 0.5 ? 1 : 0)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={CLI} seed={2} humor="feliz" olhar={0} braco={gesto(t, 8, 12, 150)} /></>),
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="MOSTRE OS DOIS" cor="green" size={70} />,
    },
    {
      id: "9 primeira metade", a: t9, b: tFim, clima: "tensao", vin: 0.8, push: 0.015, hits: [c.d_metade, c.d_primeira], punch: [{ at: c.d_metade, s: 1.0 }, { at: c.d_primeira, s: 1.0 }],
      svg: (t) => (<><g transform="translate(540 660)"><Etq p={prog(t, c.d_primeira + 0.15, 0.4, ease.out)} /></g><Personagem t={t} x={540} y={FLOOR} s={0.92} v={VIS.A} seed={3} acentos={ac} humor="neutro" olhar={0} braco={150} /></>),
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="E A OUTRA METADE?" size={60} />,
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
