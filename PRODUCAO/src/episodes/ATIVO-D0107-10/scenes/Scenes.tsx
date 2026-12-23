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
 * ATIVO-D0107-10 — "Eu também quero" (grade 07/01/2027 · 10h · CORRETOR NA VIDA REAL · Cartoon explicativo).
 * Proposta assinada → a porta abre e o inquilino também quer → a preferência na Lei do Inquilinato → a venda trava e todos olham para o corretor →
 * ele estava lá desde o começo → carta com preço e forma de pagamento → 30 dias → preço caiu, avise de novo → a chave na mão. Cena ilustrativa.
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
const Suor: React.FC<{ x: number; y: number; t: number }> = ({ x, y, t }) => <g>{[0, 1, 2].map((i) => { const k = (t * 1.3 + i / 3) % 1; return <path key={i} transform={`translate(${x + (i - 1) * 96} ${y + 90 * k}) scale(${1 - 0.4 * k})`} d="M0 -26 Q22 6 0 20 Q-22 6 0 -26 Z" fill="#8FA7B8" stroke={INK} strokeWidth={5} opacity={1 - k} />; })}</g>;
const Tx: React.FC<{ y: number; s?: number; x?: number; cor?: string; children: React.ReactNode }> = ({ y, s = 60, x = 0, cor = INK, children }) => <text x={x} y={y} textAnchor="middle" fontFamily={F.sans} fontWeight={800} fontSize={s} fill={cor} stroke="none">{children}</text>;
const Lar: React.FC = () => <g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-170} y={-40} width={340} height={220} fill="#C9B79C" /><path d="M-215 -30 L0 -190 L215 -30 Z" fill="#6E3A2C" /><rect x={-34} y={60} width={78} height={120} fill="#9A6444" /><rect x={-134} y={24} width={70} height={66} fill="#8FA7B8" /><rect x={74} y={24} width={70} height={66} fill="#8FA7B8" /></g>;
/** Folha de proposta ou carta; as linhas entram em `l`. */
const Papel: React.FC<{ titulo: string; w?: number; h?: number; children?: React.ReactNode }> = ({ titulo, w = 520, h = 400, children }) => <g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={18} fill="#E8E2D6" /><Tx y={-h / 2 + 72} s={52}>{titulo}</Tx><path d={`M${-w / 2 + 40} ${-h / 2 + 100} H${w / 2 - 40}`} strokeWidth={7} />{children}</g>;
const Item: React.FC<{ y: number; p: number; k: string; w?: number }> = ({ y, p, k, w = 450 }) => p < 0.01 ? null : <g opacity={p} transform={`translate(0 ${y}) scale(${0.85 + 0.15 * p})`}><rect x={-w / 2} y={-46} width={w} height={92} rx={18} fill={A.hex} stroke={INK} strokeWidth={8} /><Tx y={18} s={50} cor={DS.cor.acento.ink}>{k}</Tx></g>;
/** Porta que abre (`k` 0→1) e mostra a luz de dentro. */
export const Porta: React.FC<{ k: number }> = ({ k }) => <g stroke={INK} strokeWidth={12} strokeLinejoin="round"><rect x={-190} y={-620} width={380} height={620} fill="#5D4636" /><rect x={-160} y={-590} width={320} height={590} fill="#2B3448" /><path d={`M-160 -590 L${160 - 270 * k} ${-590 - 34 * k} V${34 * k} L-160 0 Z`} fill="#9A6444" /><circle cx={118 - 250 * k} cy={-290} r={15} fill="#E8E2D6" strokeWidth={7} /></g>;
const Chave: React.FC<{ s?: number }> = ({ s = 1 }) => <g transform={`scale(${s})`} stroke={INK} strokeWidth={9} strokeLinejoin="round"><path d="M40 -16 H210 V44 H176 V16 H150 V44 H118 V16 H40 Z" fill={A.hex} /><circle r={62} fill={A.hex} /><circle r={24} fill="#0E1512" /></g>;

export const makeShots = (tl: Timeline): Shot[] => {
  const c = tl.cues;
  const ac = acentosDe(tl.captions);
  const t2 = c.h_inquilino - 0.5;
  const t3 = c.t_pode - 0.45;
  const t4 = c.p_avisou - 0.7;
  const t5 = c.v_fim - 1.5;
  const t6 = c.a_alugado - 0.75;
  const t7 = c.a_trinta - 0.55;
  const t8 = c.a_cair - 0.65;
  const t9 = c.d_perto - 1.5;
  const tFim = c.cta_quer - 0.05;
  return [
    {
      id: "1 proposta assinada", a: 0, b: t2, clima: "ganho", vin: 0.76, push: 0.014, hits: [c.h_assinou], punch: [{ at: c.h_assinou, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={-0.4} x={540} y={610}><Papel titulo="PROPOSTA"><path d="M-200 -40 H200 M-200 10 H120" stroke="#8C939F" strokeWidth={14} strokeLinecap="round" /><path d="M-190 130 H190" strokeWidth={6} /><path d="M-160 112 C-120 40 -100 40 -92 104 C-80 150 -40 40 -20 96 C0 130 40 50 60 100 C80 120 120 80 160 92" fill="none" stroke={DS.cor.acento.deep} strokeWidth={14} strokeLinecap="round" pathLength={1} strokeDasharray={`${prog(t, c.h_assinou - 0.4, 0.5)} 1.01`} /></Papel></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.86} v={VIS.A} seed={3} humor="feliz" olhar={0.6} braco={gesto(t, c.h_assinou - 0.1, 20, 150)} bracoE={-gesto(t, c.h_assinou - 0.1, 10, 150)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.86} v={VIS.comprador} flip seed={2} humor="feliz" olhar={0.5} braco={gesto(t, c.h_assinou - 0.5, 60, 130)} />
        </>
      ),
      selo: (t) => <Selo t={t} at={0.02} texto="PROPOSTA ASSINADA" cor="green" size={52} />,
    },
    {
      id: "2 eu também quero", a: t2, b: t3, clima: "evento", vin: 0.8, push: 0.014, hits: [c.h_porta, c.h_quero], punch: [{ at: c.h_quero, s: 1.07 }],
      svg: (t) => { const k = prog(t, c.h_porta - 0.45, 0.35); return (
        <>
          <g transform={`translate(720 ${FLOOR}) scale(1.0 0.77)`}><Porta k={k} /></g>
          {k > 0.3 ? <Personagem t={t} x={720} y={FLOOR} s={0.86} v={VIS.B} flip seed={1} acentos={ac} humor="feliz" olhar={0.5} braco={gesto(t, c.h_quero - 0.3, 10, 150)} /> : null}
          <Personagem t={t} x={270} y={FLOOR} s={0.86} v={VIS.A} seed={3} humor={t > c.h_quero - 0.2 ? "espanto" : "feliz"} olhar={0.8} braco={gesto(t, c.h_quero - 0.2, 10, 120)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.h_quero - 0.2} x={540} y={640} texto="EU TAMBÉM QUERO" cor="red" size={86} rot={-4} />,
      selo: (t) => <Selo t={t} at={t2 + 0.02} texto="O INQUILINO" cor="red" />,
    },
    {
      id: "3 a preferência", a: t3, b: t4, clima: "dados", vin: 0.78, push: 0.012, hits: [c.t_pode, c.t_preferencia, c.t_mesmas], punch: [{ at: c.t_preferencia, s: 1.05 }],
      svg: (t) => { const k = prog(t, c.t_preferencia - 0.35, 0.5); return (
        <>
          {([["COMPRADOR", 0], ["INQUILINO", 1]] as [string, number][]).map(([n, i]) => { const y = i ? 720 - 170 * k : 550 + 170 * k; const on = i === 1 && k > 0.5; return <Pop key={n} t={t} at={t3 + i * 0.12} x={540} y={y}><g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-390} y={-70} width={780} height={140} rx={24} fill={on ? A.hex : "#E8E2D6"} /><circle cx={-318} r={44} fill="#F4F4F2" strokeWidth={8} /><Tx x={-318} y={19} s={54}>{i === (k > 0.5 ? 1 : 0) ? "1" : "2"}</Tx><Tx x={-52} y={20} s={56} cor={on ? DS.cor.acento.ink : INK}>{n}</Tx><g opacity={prog(t, c.t_mesmas - 0.3, 0.25)}><Tx x={262} y={17} s={42} cor={on ? DS.cor.acento.ink : INK}>R$ 480 mil</Tx></g></g></Pop>; })}
          <Personagem t={t} x={290} y={FLOOR} s={0.84} v={VIS.comprador} seed={2} humor={k > 0.5 ? "espanto" : "neutro"} olhar={0.6} />
          <Personagem t={t} x={790} y={FLOOR} s={0.84} v={VIS.B} flip seed={1} humor="feliz" olhar={0.5} braco={gesto(t, c.t_preferencia - 0.3, 10, 150)} />
        </>
      ); },
      selo: (t) => <Selo t={t} at={t3 + 0.02} texto="LEI DO INQUILINATO" cor="green" size={52} />,
    },
    {
      id: "4 trava", a: t4, b: t5, clima: "tensao", vin: 0.82, push: 0.014, hits: [c.p_trava, c.p_espera, c.p_nervoso, c.p_voce], punch: [{ at: c.p_voce, s: 1.06 }],
      svg: (t) => { const o = t > c.p_voce - 0.6; return (
        <>
          <g opacity={o ? 0.4 : 1}><Pop t={t} at={t4 - 0.05} x={540} y={600}><Papel titulo="PROPOSTA" h={330}><path d="M-200 0 H200 M-200 56 H120" stroke="#8C939F" strokeWidth={14} strokeLinecap="round" /></Papel></Pop></g>
          {o ? <Holofote x={540} chao={FLOOR} w={620} p={0.9} /> : null}
          <Personagem t={t} x={210} y={FLOOR} s={0.78} v={VIS.comprador} seed={2} humor={t > c.p_espera - 0.2 ? "bravo" : "neutro"} olhar={o ? 0.9 : 0.2} braco={gesto(t, c.p_espera - 0.3, 10, 60)} />
          <Personagem t={t} x={870} y={FLOOR} s={0.78} v={VIS.lider} flip seed={6} humor={t > c.p_nervoso - 0.2 ? "bravo" : "neutro"} olhar={o ? 0.9 : 0.2} braco={gesto(t, c.p_nervoso - 0.3, 10, 120)} />
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor={o ? "espanto" : "neutro"} olhar={o ? 0.8 * Math.sin(t * 6) : 0} />
          {o ? <Suor x={540} y={1070} t={t} /> : null}
        </>
      ); },
      html: (t) => (<>{t < c.p_voce - 0.6 ? <Carimbo t={t} at={c.p_trava - 0.15} x={540} y={640} texto="TRAVOU" cor="red" size={120} rot={-5} /> : <Carimbo t={t} at={c.p_voce - 0.3} x={540} y={640} texto="E AGORA, CORRETOR?" cor="red" size={74} rot={-3} />}</>),
      selo: (t) => <Selo t={t} at={t4 + 0.02} texto="NINGUÉM AVISOU" cor="red" />,
    },
    {
      id: "5 desde o começo", a: t5, b: t6, clima: "dilema", vin: 0.8, push: 0.016, hits: [c.v_fim, c.v_comeco], punch: [{ at: c.v_comeco, s: 1.05 }],
      svg: (t) => { const p = prog(t, c.v_comeco - 1.0, 0.4); return (
        <>
          <g transform="translate(540 640) scale(1.15)"><Lar /><g opacity={p}><rect x={74} y={24} width={70} height={66} fill={A.hex} stroke={INK} strokeWidth={9} /><circle cx={109} cy={58} r={17} fill={INK} stroke="none" /><path d="M80 88 Q82 68 109 68 Q136 68 138 88 Z" fill={INK} stroke="none" /></g></g>
          <Personagem t={t} x={400} y={FLOOR} s={0.88} v={VIS.A} seed={3} acentos={ac} humor={p > 0.5 ? "espanto" : "triste"} olhar={0.4} braco={gesto(t, c.v_comeco - 0.5, 10, 130)} />
          <Personagem t={t} x={760} y={FLOOR} s={0.84} v={VIS.B} flip seed={1} humor="neutro" olhar={0.5} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.v_comeco - 0.1} x={540} y={878} texto="JÁ ESTAVA LÁ" cor="green" size={76} rot={-3} />,
      selo: (t) => <Selo t={t} at={t5 + 0.02} texto="A VIRADA" cor="green" />,
    },
    {
      id: "6 a primeira proposta", a: t6, b: t7, clima: "explicacao", vin: 0.76, push: 0.01, hits: [c.a_alugado, c.a_primeira, c.a_escrito, c.a_preco, c.a_forma], punch: [{ at: c.a_escrito, s: 1.04 }],
      svg: (t) => (
        <>
          {t < c.a_escrito - 0.7 ? <g transform="translate(540 600) scale(0.98)"><Lar /></g> : <Pop t={t} at={c.a_escrito - 0.7} x={540} y={630}><Papel titulo="POR ESCRITO" w={640}><g opacity={0.16} stroke="none"><rect x={-280} y={-64} width={560} height={92} rx={18} fill={INK} /><rect x={-280} y={52} width={560} height={92} rx={18} fill={INK} /></g><Item y={-18} p={prog(t, c.a_preco - 0.25, 0.2)} k="PREÇO" w={560} /><Item y={98} p={prog(t, c.a_forma - 0.25, 0.2)} k="FORMA DE PAGAMENTO" w={590} /></Papel></Pop>}
          <Personagem t={t} x={290} y={FLOOR} s={0.86} v={VIS.lider} seed={6} humor="feliz" olhar={0.7} braco={gesto(t, c.a_escrito - 0.6, 10, 95)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.86} v={VIS.B} flip seed={1} acentos={ac} humor="feliz" olhar={0.6} braco={gesto(t, c.a_escrito - 0.2, 10, 95)} />
        </>
      ),
      html: (t) => (<>{t < c.a_escrito - 0.75 ? <Carimbo t={t} at={c.a_mora - 0.35} x={540} y={865} texto="1º: QUEM JÁ MORA" cor="green" size={70} rot={-3} /> : null}</>),
      selo: (t) => <Selo t={t} at={t6 + 0.02} texto="IMÓVEL ALUGADO?" cor="green" size={54} />,
    },
    {
      id: "7 trinta dias", a: t7, b: t8, clima: "explicacao", vin: 0.76, push: 0.012, hits: [c.a_trinta], punch: [{ at: c.a_trinta, s: 1.05 }],
      svg: (t) => (
        <>
          <Pop t={t} at={t7 - 0.05} x={540} y={620}><g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-240} y={-190} width={480} height={390} rx={26} fill="#E8E2D6" /><path d="M-240 -164 q0 -26 26 -26 H214 q26 0 26 26 V-100 H-240 Z" fill={A.hex} /><path d="M-120 -226 V-160 M120 -226 V-160" strokeWidth={22} strokeLinecap="round" /><Tx y={92} s={210}>{Math.max(1, Math.round(30 * prog(t, c.a_trinta - 0.45, 0.45)))}</Tx><Tx y={168} s={58}>DIAS</Tx></g></Pop>
          <Personagem t={t} x={540} y={FLOOR} s={0.88} v={VIS.B} seed={1} acentos={ac} humor="neutro" olhar={0.5 * Math.sin(t * 2)} braco={150} />
        </>
      ),
      selo: (t) => <Selo t={t} at={t7 + 0.02} texto="PRAZO PARA RESPONDER" cor="green" size={50} />,
    },
    {
      id: "8 avise de novo", a: t8, b: t9, clima: "dados", vin: 0.78, push: 0.014, hits: [c.a_cair, c.a_novo], punch: [{ at: c.a_novo, s: 1.05 }],
      svg: (t) => { const k = prog(t, c.a_cair - 0.15, 0.35); return (
        <>
          <Pop t={t} at={t8 - 0.05} x={540} y={570}><g stroke={INK} strokeWidth={10} strokeLinejoin="round"><rect x={-300} y={-130} width={600} height={260} rx={24} fill="#E8E2D6" /><g opacity={1 - 0.55 * k}><Tx y={k > 0.5 ? -40 : 28} s={k > 0.5 ? 56 : 88}>R$ 480 mil</Tx>{k > 0.5 ? <path d="M-160 -58 H160" stroke={DS.cor.alerta.fundo} strokeWidth={10} /> : null}</g>{k > 0.5 ? <Tx y={84} s={96}>R$ 460 mil</Tx> : null}</g></Pop>
          <Personagem t={t} x={290} y={FLOOR} s={0.86} v={VIS.lider} seed={6} humor="feliz" olhar={0.7} braco={gesto(t, c.a_novo - 0.5, 10, 95)} />
          <Personagem t={t} x={790} y={FLOOR} s={0.86} v={VIS.B} flip seed={1} acentos={ac} humor={t > c.a_novo - 0.3 ? "feliz" : "neutro"} olhar={0.6} braco={gesto(t, c.a_novo - 0.3, 10, 130)} />
        </>
      ); },
      html: (t) => <Carimbo t={t} at={c.a_novo - 0.25} x={540} y={840} texto="AVISE DE NOVO" cor="green" size={84} rot={-3} />,
      selo: (t) => <Selo t={t} at={t8 + 0.02} texto="O PREÇO CAIU?" cor="green" />,
    },
    {
      id: "9 a chave na mão", a: t9, b: tFim, clima: "ganho", vin: 0.7, push: 0.012, hits: [c.d_perto, c.d_chave], punch: [{ at: c.d_chave, s: 1.06 }],
      svg: (t) => { const k = prog(t, c.d_perto - 0.6, 0.4); return (
        <>
          <g transform={`translate(590 ${FLOOR}) scale(1.0 0.77)`}><Porta k={k} /></g>
          <Holofote x={580} chao={FLOOR} w={700} cor={aa(1)} p={0.9} />
          {k > 0.3 ? <Personagem t={t} x={590} y={FLOOR} s={0.86} v={VIS.B} flip seed={1} acentos={ac} humor="feliz" olhar={0.4} braco={gesto(t, c.d_chave - 0.4, 10, 150)} /> : null}
          <Personagem t={t} x={215} y={FLOOR} s={0.8} v={VIS.A} seed={3} humor="feliz" olhar={0.8} braco={80} />
          {t > c.d_chave - 0.35 ? <Pop t={t} at={c.d_chave - 0.35} x={470} y={620}><g transform={`rotate(${-8 + 5 * Math.sin(t * 6)})`}><Chave s={1.5} /></g></Pop> : null}
        </>
      ); },
      selo: (t) => <Selo t={t} at={t9 + 0.02} texto="O COMPRADOR MAIS PERTO" cor="green" size={48} />,
      flash: c.d_chave,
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
